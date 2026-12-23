# Peta Struktur Proyek

- `src/app/`: Routing dan halaman Next.js App Router (`page.tsx`, `calculator/shopee/`, `calculator/tokopedia/`, `products/`, `history/`, `settings/`).
- `src/components/`: Komponen UI reusable (`layout/`, `common/`, `ui/`).
- `src/features/`: Komponen bisnis spesifik fitur (`calculator/shopee/`, `calculator/tokopedia/`, `products/`, `history/`, `dashboard/`).
- `src/lib/calculations/`: Calculation engine murni TypeScript + Decimal.js.
- `src/lib/formatters/`: Formatter Rupiah, persentase, dan angka.
- `src/lib/validations/`: Skema validasi Zod untuk produk dan kalkulator.
- `src/config/`: Konfigurasi aplikasi, iklan, dan tarif marketplace.
- `src/types/`: Definisi tipe TypeScript (`product.ts`, `marketplace.ts`, `calculation.ts`, `advertising.ts`).
- `src/hooks/`: Custom React hooks (`use-products.ts`, `use-calculator.ts`, `use-calculation-history.ts`).
- `src/store/`: Repository/state management berbasis LocalStorage.
- `src/data/`: Data contoh dan fixture pengembangan.
- `tests/`: Unit test Vitest (`tests/calculations/`).
- `docs/`: Dokumentasi proyek.
