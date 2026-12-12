#!/usr/bin/env python3
"""Derive the app's Android signing key from one secret phrase.

The same phrase always gives the same RSA key and the same certificate, so every
build is signed identically and new versions install over old ones. The phrase
is read from the ANDROID_SIGNING_PHRASE environment variable; the key (PKCS#8 DER)
and certificate (DER) are written to the folder given as the only argument. With
P12_PASSWORD set, a PKCS#12 keystore (alias jambprep) for jarsigner is written too.
Anyone with the phrase can sign as this app, so keep it secret.
"""
import datetime, hashlib, hmac, os, sys
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.hazmat.primitives.serialization import pkcs12
from cryptography.x509.oid import NameOID

SALT = b"jamb-prep android signing key v1"
E = 65537


class Stream:
    """Deterministic byte stream: HMAC-SHA256 in counter mode over a PBKDF2 seed."""
    def __init__(self, phrase: str):
        self.key = hashlib.pbkdf2_hmac("sha256", phrase.encode("utf-8"), SALT, 600_000)
        self.n = 0

    def bytes(self, k: int) -> bytes:
        out = b""
        while len(out) < k:
            self.n += 1
            out += hmac.new(self.key, self.n.to_bytes(8, "big"), hashlib.sha256).digest()
        return out[:k]

    def int(self, bits: int) -> int:
        return int.from_bytes(self.bytes((bits + 7) // 8), "big") >> ((8 - bits % 8) % 8)


SMALL = [p for p in range(3, 2000) if all(p % d for d in range(2, int(p ** 0.5) + 1))]


def probable_prime(n: int, s: Stream) -> bool:
    if any(n % p == 0 for p in SMALL):
        return n in SMALL
    d, r = n - 1, 0
    while d % 2 == 0:
        d //= 2; r += 1
    for _ in range(40):
        a = 2 + s.int(n.bit_length()) % (n - 3)
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(r - 1):
            x = pow(x, 2, n)
            if x == n - 1:
                break
        else:
            return False
    return True


def prime(bits: int, s: Stream) -> int:
    while True:
        c = s.int(bits) | (3 << (bits - 2)) | 1
        if (c - 1) % E and probable_prime(c, s):
            return c


def derive(phrase: str):
    s = Stream(phrase)
    while True:
        p, q = prime(1536, s), prime(1536, s)
        if p != q and (p * q).bit_length() == 3072:
            break
    if p < q:
        p, q = q, p
    phi = (p - 1) * (q - 1)
    d = pow(E, -1, phi)
    nums = rsa.RSAPrivateNumbers(p, q, d, d % (p - 1), d % (q - 1), pow(q, -1, p), rsa.RSAPublicNumbers(E, p * q))
    key = nums.private_key()
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "JAMB Prep"), x509.NameAttribute(NameOID.ORGANIZATION_NAME, "JAMB Prep open source")])
    cert = (x509.CertificateBuilder()
            .subject_name(name).issuer_name(name).public_key(key.public_key())
            .serial_number(1)
            .not_valid_before(datetime.datetime(2026, 1, 1, tzinfo=datetime.timezone.utc))
            .not_valid_after(datetime.datetime(2076, 1, 1, tzinfo=datetime.timezone.utc))
            .sign(key, hashes.SHA256()))  # RSA PKCS#1 v1.5: the same input always gives the same signature
    return key, cert


def main():
    phrase = os.environ.get("ANDROID_SIGNING_PHRASE", "")
    if len(phrase) < 20:
        sys.exit("ANDROID_SIGNING_PHRASE is missing or shorter than 20 characters.")
    out = sys.argv[1]
    key, cert = derive(phrase)
    with open(os.path.join(out, "key.pk8"), "wb") as f:
        f.write(key.private_bytes(serialization.Encoding.DER, serialization.PrivateFormat.PKCS8, serialization.NoEncryption()))
    with open(os.path.join(out, "cert.der"), "wb") as f:
        f.write(cert.public_bytes(serialization.Encoding.DER))
    p12pass = os.environ.get("P12_PASSWORD")
    if p12pass:  # also write a PKCS#12 keystore (alias jambprep) for jarsigner, used for the Play bundle
        data = pkcs12.serialize_key_and_certificates(b"jambprep", key, cert, None, serialization.BestAvailableEncryption(p12pass.encode()))
        with open(os.path.join(out, "upload.p12"), "wb") as f:
            f.write(data)
        with open(os.path.join(out, "p12pass"), "w") as f:
            f.write(p12pass)
    print("Signing certificate SHA-256:", cert.fingerprint(hashes.SHA256()).hex())


if __name__ == "__main__":
    main()
