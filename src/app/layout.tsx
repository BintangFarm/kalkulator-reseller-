import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Reseller Profit Calculator | Shopee & Tokopedia',
  description:
    'Kalkulator keuangan real-time untuk menentukan harga jual, anggaran iklan maksimal, ROAS, ROI, dan laba bersih Shopee & Tokopedia.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#0b1120] text-slate-100">{children}</body>
    </html>
  );
}
