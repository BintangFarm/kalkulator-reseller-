import { describe, it, expect } from 'vitest';
import { calculateRoi } from '@/lib/calculations/roi';

describe('calculateRoi', () => {
  it('menghitung ROI iklan dan ROI bisnis dengan benar', () => {
    const result = calculateRoi(27043.25, 14561.75, 50000, 0);
    expect(result.adRoiPercent).toBeCloseTo(185.71, 1);
    expect(result.businessRoiPercent).toBeCloseTo(41.89, 1);
    expect(result.totalCapitalInvested).toBe(64561.75);
  });

  it('menangani modal nol tanpa pembagian nol', () => {
    const result = calculateRoi(0, 0, 0, 0);
    expect(result.adRoiPercent).toBe(0);
    expect(result.businessRoiPercent).toBe(0);
  });
});
