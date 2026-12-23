# Rumus Perhitungan Keuangan

Seluruh perhitungan menggunakan `Decimal.js` untuk menghindari kesalahan floating point.

## 1. HPP Landed
`HPP Landed = HPP Supplier + Ongkir Supplier per Unit + Packing + Persiapan + Biaya Tambahan`
*(Untuk biaya tetap per pesanan dengan banyak produk, dibagi rata dengan `avgQuantityPerOrder`)*

## 2. Pendapatan Penjual
`Pendapatan Penjual = Harga Jual - Diskon Seller - Voucher Seller`

## 3. Laba Kontribusi Sebelum Iklan
`Laba Kontribusi = Pendapatan Penjual - HPP Landed - Total Biaya Marketplace - Biaya Operasional Variabel - Cadangan Retur`

## 4. Anggaran Iklan
- **Alokasi Laba**: `Budget Iklan Tunai = Laba Kontribusi × Persentase Alokasi Iklan`
- **Target Laba**: `Budget Iklan Maksimal = Laba Kontribusi - Target Laba - Cadangan Risiko`
- **Jika ada PPN Iklan**: `Budget Media = Budget Tunai / (1 + Tarif PPN)`

## 5. Laba Setelah Iklan & Margin Bersih
- `Laba Setelah Iklan = Laba Kontribusi - Budget Media - Pajak Iklan yang Menjadi Beban`
- `Margin Bersih = (Laba Setelah Iklan / Pendapatan Penjual) × 100%`

## 6. ROAS & ROI
- **ROAS Target**: `Pendapatan Teratribusi Iklan / Budget Media`
- **ROAS Impas**: `Pendapatan Penjual / Laba Kontribusi` (ketika seluruh laba kontribusi dipakai untuk iklan)
- **ROI Bisnis**: `(Laba Bersih / Total Modal dan Biaya Investasi) × 100%`
