# Panduan Pengembangan

1. **Jangan taruh rumus keuangan di UI**: Semua rumus berada di `src/lib/calculations/`.
2. **Gunakan `Decimal.js`**: Jangan gunakan operasi aritmatika JS biasa (`+`, `-`, `*`, `/`) untuk uang dan persentase di calculation engine.
3. **Jalankan Unit Test**: Sebelum menganggap fitur selesai, jalankan `npm run test`.
4. **Type Check & Build**: Pastikan `npx tsc --noEmit` dan `npm run build` bebas error.
