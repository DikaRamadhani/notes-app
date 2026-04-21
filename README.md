# Aplikasi Catatan

Aplikasi catatan sederhana berbasis **React + Vite**.  

## Persyaratan

Pastikan perangkat kamu sudah terpasang:

- **Node.js** versi 18 atau lebih baru (disarankan versi LTS)
- **npm** (biasanya sudah ikut terpasang bersama Node.js)

Untuk cek versi:

```bash
node -v
npm -v
```

## Cara Install & Menjalankan

Ikuti langkah berikut dari terminal:

1. **Masuk ke folder project**

```bash
cd aplikasi-catatan
```

2. **Install semua dependency**

```bash
npm install
```

3. **Jalankan aplikasi di mode development**

```bash
npm run dev
```

4. **Buka di browser**  
   Biasanya aplikasi berjalan di:
   [http://localhost:5173](http://localhost:5173)

## Script yang Tersedia

- `npm run dev` - Menjalankan server development
- `npm run build` - Build aplikasi untuk production
- `npm run preview` - Menjalankan hasil build secara lokal
- `npm run lint` - Menjalankan pengecekan linting

## Build untuk Production

Untuk membuat hasil build:

```bash
npm run build
```

Hasil build akan dibuat di folder `dist/`.

## Troubleshooting Singkat

- Jika install gagal, hapus `node_modules` lalu jalankan `npm install` ulang.
- Jika port `5173` sedang dipakai, Vite biasanya otomatis memilih port lain.
- Jika ada error versi Node.js, upgrade ke Node.js versi LTS terbaru.

## Teknologi yang Digunakan

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
