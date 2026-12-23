import { describe, it, expect } from 'vitest';
import { calculateRoas } from '@/lib/calculations/roas';

describe('calculateRoas', () => {
  it('menghitung ROAS impas dan ROAS target dengan benar', () => {
    const result = calculateRoas(98000, 41605, 13118.69, 6.0);
    expect(result.breakEvenRoas).toBe(2.36);
    expect(result.targetRoas).toBe(7.47);
    expect(result.isActualRoasBelowBreakEven).toBe(false);
  });

  it('mendeteksi ROAS aktual di bawah ROAS impas', () => {
    const result = calculateRoas(98000, 41605, 13118.69, 2.0);
    expect(result.isActualRoasBelowBreakEven).toBe(true);
  });

  it('mencegah pembagian dengan nol', () => {
    const result = calculateRoas(98000, 0, 0);
    expect(result.breakEvenRoas).toBe(0);
    expect(result.targetRoas).toBe(0);
  });
});
