import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ResultCardProps {
  title: string;
  value: string;
  subtitle?: string;
  status?: 'success' | 'warning' | 'danger' | 'neutral';
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export function ResultCard({
  title,
  value,
  subtitle,
  status = 'neutral',
  icon,
  children,
}: ResultCardProps) {
  const borderClass = {
    success: 'border-emerald-200 dark:border-emerald-800/60',
    warning: 'border-amber-200 dark:border-amber-800/60',
    danger: 'border-rose-200 dark:border-rose-800/60',
    neutral: 'border-slate-200 dark:border-slate-800',
  }[status];

  const valueClass = {
    success: 'text-emerald-600 dark:text-emerald-400',
    warning: 'text-amber-600 dark:text-amber-400',
    danger: 'text-rose-600 dark:text-rose-400',
    neutral: 'text-slate-900 dark:text-slate-50',
  }[status];

  return (
    <Card className={cn('transition-shadow hover:shadow-md', borderClass)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </CardTitle>
        {icon && <div className="text-slate-400">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className={cn('text-2xl font-bold tracking-tight', valueClass)}>{value}</div>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>
        )}
        {children && <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">{children}</div>}
      </CardContent>
    </Card>
  );
}
