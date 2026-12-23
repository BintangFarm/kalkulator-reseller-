# Panduan Konfigurasi Biaya Marketplace

Tarif marketplace disimpan terpisah dari calculation engine di:
- `src/config/marketplace/shopee.ts`
- `src/config/marketplace/tokopedia.ts`

## Cara Mengubah Tarif
1. Buka file konfigurasi marketplace terkait.
2. Ubah nilai `percentage`, `fixedAmount`, atau `maxAmount` pada komponen biaya yang diinginkan.
3. Perbarui `effectiveFrom`, `effectiveTo`, `referenceSource`, `verifiedAt`, dan ubah `isVerified: true` jika sudah diverifikasi dari Seller Center resmi.

## Catatan Penting
- Tarif bawaan adalah contoh/fixture pengembangan dan ditandai `isVerified: false` jika belum diverifikasi.
- Pengguna juga dapat mengubah tarif secara langsung melalui UI di halaman Kalkulator atau Pengaturan Biaya (`/settings/fees`).
