# Gapura MP — Company Profile

Template company profile berbasis **Vite + React + CSS murni**, dengan tema premium elegan (gelap + aksen emas).

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite (biasanya `http://localhost:5173`).

Build untuk production:

```bash
npm run build
npm run preview
```

> Di Windows dengan execution policy ketat, jalankan `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` sebelum perintah npm.

## Struktur

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Merangkai semua section
├── index.css             # Seluruh styling & responsive
├── data/
│   └── site.js           # ← Semua teks, tautan, dan data konten
├── hooks/
│   └── useReveal.js       # Animasi muncul saat scroll
└── components/
    ├── Navbar.jsx
    ├── Hero.jsx
    ├── About.jsx
    ├── Products.jsx
    ├── Contact.jsx
    └── Footer.jsx
```

## Cara mengubah konten

Edit file `src/data/site.js`. Di sana kamu bisa mengganti:

- Nama brand, inisial, dan tagline
- Menu navigasi dan tautannya
- Teks hero, statistik, dan tombol CTA
- Paragraf "Tentang Kami" dan daftar keunggulan
- Daftar produk (nama, deskripsi, kategori, warna tone: `sand` / `gold` / `ink`)
- Detail kontak dan tautan sosial

Warna, font, dan spacing diatur lewat variabel CSS di bagian `:root` dari `src/index.css`.

## Catatan

- Form kontak **belum terhubung ke backend**. Saat ini hanya menampilkan pesan sukses di sisi klien. Hubungkan `handleSubmit` di `src/components/Contact.jsx` ke API atau layanan email sesuai kebutuhan.
- Visual produk dan hero dibuat murni dengan CSS (tanpa file gambar), jadi bisa langsung dipakai. Ganti dengan foto asli jika tersedia.
- Font dimuat dari Google Fonts (Cormorant Garamond + Inter). Jika ingin sepenuhnya offline, unduh font tersebut dan host lokal.
"# Kaos-Gapura-Company" 
