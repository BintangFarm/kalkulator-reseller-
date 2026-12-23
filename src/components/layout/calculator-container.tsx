import React from 'react';

export function CalculatorContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#0b1120] py-6 px-4 sm:px-6">
      <div className="mx-auto w-full max-w-2xl space-y-4">{children}</div>
    </main>
  );
}
