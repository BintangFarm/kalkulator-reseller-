'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface CurrencyInputProps {
  id?: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  helperText?: string;
  min?: number;
}

export function CurrencyInput({
  id,
  label,
  value,
  onChange,
  helperText,
  min = 0,
}: CurrencyInputProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500">
          Rp
        </span>
        <Input
          id={id}
          type="number"
          min={min}
          step="100"
          value={Number.isNaN(value) ? '' : value}
          onChange={(e) => {
            const parsed = parseFloat(e.target.value);
            onChange(Number.isNaN(parsed) ? 0 : Math.max(min, parsed));
          }}
          className="pl-9"
        />
      </div>
      {helperText && <p className="text-[11px] text-slate-500">{helperText}</p>}
    </div>
  );
}
