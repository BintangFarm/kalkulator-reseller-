# Reseller Profit Calculator

Aplikasi kalkulator keuangan untuk reseller, dropshipper, dan seller marketplace Indonesia (Shopee & Tokopedia / TikTok Shop).

## Fitur Utama

1. **Kalkulator Shopee**: Cari Harga Jual, Cari ROAS, ROAS Impas, ROAS Target, Anggaran Iklan Maksimal, Laba Setelah Iklan, Margin Bersih.
2. **Kalkulator Tokopedia / TikTok Shop**: Cari Harga Jual, Hitung ROI (ROI Iklan & ROI Bisnis), Komisi Platform & Dinamis dengan batas maksimal, Anggaran Iklan Maksimal, Laba Setelah Iklan.
3. **Manajemen Produk (SKU)**: Simpan, edit, hapus produk, riwayat kalkulasi, dan ekspor CSV/PDF (via LocalStorage).
4. **Dashboard & Simulasi Bulanan**: Simulasi 7, 30, dan 90 hari dengan skenario penurunan/kenaikan penjualan ±20%.

## Teknologi

- **Framework**: Next.js App Router (TypeScript)
- **Styling**: Tailwind CSS + komponen UI modular
- **Icon**: Lucide React
- **Perhitungan Presisi**: Decimal.js
- **Form & Validasi**: React Hook Form + Zod
- **Grafik**: Recharts
- **Testing**: Vitest (Unit Test)

## Cara Instalasi & Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Perintah Penting

- `npm run dev` — Menjalankan server development
- `npm run build` — Build aplikasi untuk produksi
- `npm run test` — Menjalankan seluruh unit test dengan Vitest
- `npm run lint` — Menjalankan ESLint

## Lokasi File Penting

- `src/lib/calculations/` — Seluruh rumus keuangan (tanpa ketergantungan React)
- `src/config/marketplace/` — Konfigurasi tarif Shopee & Tokopedia
- `src/features/calculator/` — UI kalkulator Shopee & Tokopedia
- `docs/HOW-TO-EDIT.md` — Panduan cepat lokasi file yang perlu diedit
