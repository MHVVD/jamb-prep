import { describe, it, expect } from 'vitest';
import { initialCalc, pressCalc, formatNumber, calcKeyFromKeyboard, type CalcKey, type CalcState } from '../src/lib/calculator';

const run = (keys: CalcKey[], s: CalcState = initialCalc) => keys.reduce(pressCalc, s).display;
const split = (s: string) => [...s] as CalcKey[];

describe('calculator', () => {
  it('does the four operations', () => {
    expect(run(split('12+30='))).toBe('42');
    expect(run(split('9−14='))).toBe('-5');
    expect(run(split('2.5×4='))).toBe('10');
    expect(run(split('7÷2='))).toBe('3.5');
  });
  it('chains operations left to right like a basic calculator', () => {
    expect(run(split('2+3×4='))).toBe('20');
    expect(run(split('100÷4−5='))).toBe('20');
  });
  it('hides floating-point noise', () => {
    expect(run(split('0.1+0.2='))).toBe('0.3');
    expect(formatNumber(1 / 3)).toBe('0.333333333333');
  });
  it('shows Error on divide by zero and recovers on the next key', () => {
    const s = split('5÷0=').reduce(pressCalc, initialCalc);
    expect(s.display).toBe('Error');
    expect(run(split('3+4='), s)).toBe('7');
  });
  it('handles square root, sign, percent and backspace', () => {
    expect(run(split('144√'))).toBe('12');
    expect(run(split('5±'))).toBe('-5');
    expect(run(split('200+10%='))).toBe('220');
    expect(run(split('25%'))).toBe('0.25');
    expect(run(split('123⌫'))).toBe('12');
    expect(run(split('12+3C'))).toBe('0');
  });
  it('lets you change the operator before typing the next number', () => {
    expect(run(split('8+×2='))).toBe('16');
  });
  it('only takes digit and symbol keys from the keyboard, never answer letters', () => {
    expect(calcKeyFromKeyboard('7')).toBe('7');
    expect(calcKeyFromKeyboard('*')).toBe('×');
    expect(calcKeyFromKeyboard('Enter')).toBe('=');
    expect(calcKeyFromKeyboard('C')).toBeNull();
    expect(calcKeyFromKeyboard('a')).toBeNull();
  });
});
