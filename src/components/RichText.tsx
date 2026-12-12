import katex from 'katex';
import { useMemo } from 'react';

const ALLOWED = ['i', 'b', 'u', 'em', 'strong', 'sup', 'sub', 'br'];

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Escape everything, then restore a small whitelist of attribute-free formatting tags. */
function safeHtml(s: string) {
  let out = escapeHtml(s);
  for (const t of ALLOWED) {
    out = out.replace(new RegExp(`&lt;(/?)${t}\\s*/?&gt;`, 'gi'), `<$1${t}>`);
  }
  return out.replace(/\n/g, '<br>');
}

/** Renders text with inline LaTeX in $...$ (offline via bundled KaTeX) and simple formatting tags. */
export function toHtml(text: string): string {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((p) => {
    if (p.length > 2 && p.startsWith('$') && p.endsWith('$')) {
      try {
        return katex.renderToString(p.slice(1, -1), { throwOnError: false, output: 'html' });
      } catch {
        return escapeHtml(p);
      }
    }
    return safeHtml(p);
  }).join('');
}

export default function RichText({ text, className = '', as: Tag = 'span' }: { text: string; className?: string; as?: 'span' | 'div' | 'p' }) {
  const html = useMemo(() => toHtml(text), [text]);
  return <Tag className={`rich ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
