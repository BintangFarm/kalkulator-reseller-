import { describe, it, expect } from 'vitest';
import { getProfitStatus } from '@/lib/calculations/profit-status';

describe('getProfitStatus', () => {
  it('Test 1 – Untung: laba bersih Rp6.625 -> Hijau & UNTUNG', () => {
    const res = getProfitStatus(6625, true);
    expect(res.status).toBe('untung');
    expect(res.label).toBe('PROFIT');
    expect(res.textColor).toBe('text-[#10B981]');
  });

  it('Test 2 – Impas: laba bersih Rp0 (toleransi <= Rp1) -> Kuning & IMPAS', () => {
    const resZero = getProfitStatus(0, true);
    expect(resZero.status).toBe('impas');
    expect(resZero.label).toBe('BREAK-EVEN');
    expect(resZero.textColor).toBe('text-[#F59E0B]');

    const resTolerance = getProfitStatus(0.5, true);
    expect(resTolerance.status).toBe('impas');
  });

  it('Test 3 – Rugi: laba bersih -Rp3.500 -> Merah & RUGI', () => {
    const res = getProfitStatus(-3500, true);
    expect(res.status).toBe('rugi');
    expect(res.label).toBe('LOSS');
    expect(res.textColor).toBe('text-[#EF4444]');
  });

  it('Input belum lengkap -> Netral abu-abu & Menunggu data', () => {
    const res = getProfitStatus(0, false);
    expect(res.status).toBe('menunggu');
    expect(res.label).toBe('Waiting for data');
  });
});
