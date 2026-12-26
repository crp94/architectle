import { describe, it, expect } from 'vitest';
import { compareBase } from '@/lib/axes/base';

const at = (...codes: string[]) => ({ bases: codes.map((countryCode) => ({ city: 'X', countryCode })) });

describe('compareBase', () => {
  it('grades how near two practices were', () => {
    expect(compareBase(at('FR'), at('FR'))).toBe('COUNTRY');
    expect(compareBase(at('FR'), at('DE'))).toBe('REGION');
    expect(compareBase(at('FR'), at('ES'))).toBe('CONTINENT');
    expect(compareBase(at('FR'), at('JP'))).toBe('NONE');
  });
  it('takes the closest pair when someone worked in two places', () => {
    expect(compareBase(at('JP', 'US'), at('US', 'DE'))).toBe('COUNTRY');
  });
  it('claims nothing without a record on both sides', () => {
    expect(compareBase(at(), at('FR'))).toBe('UNKNOWN');
    expect(compareBase(at(), at())).toBe('UNKNOWN');
  });
});
