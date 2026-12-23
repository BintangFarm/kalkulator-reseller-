'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface PercentageInputProps {
  id?: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  helperText?: string;
  max?: number;
}

export function PercentageInput({
  id,
  label,
  value,
  onChange,
  helperText,
  max = 100,
}: PercentageInputProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          type="number"
          min={0}
          max={max}
          step="0.01"
          value={Number.isNaN(value) ? '' : value}
          onChange={(e) => {
            const parsed = parseFloat(e.target.value);
            onChange(Number.isNaN(parsed) ? 0 : Math.min(max, Math.max(0, parsed)));
          }}
          className="pr-8"
        />
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500">
          %
        </span>
      </div>
      {helperText && <p className="text-[11px] text-slate-500">{helperText}</p>}
    </div>
  );
}
