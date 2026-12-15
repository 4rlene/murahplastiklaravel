# Murah Plastik — Prototipe Toko Grosir Kemasan

Prototipe interaktif Single Page Application (SPA) untuk toko grosir kemasan plastik **Murah Plastik by MUPA Group**, lengkap dengan mode **Desktop** dan **Mobile (375px)** serta **Admin Dashboard**.

## Struktur File
- `index.html` — Halaman utama SPA
- `css/styles.css` — Styling kustom & responsif (termasuk frame Mobile 375px, mode presentasi, & tema Emerald Admin)
- `js/data.js` — Data produk, kategori, filter teknis, artikel edukasi, testimoni, pesanan, & state aplikasi
- `js/app.js` — Logika SPA, filter katalog real-time, kalkulator grosir campur multi-ukuran, checkout BCA → WhatsApp, akun pelanggan, penyimpanan demo (`localStorage`), dan dashboard admin
- `assets/img/` — Aset gambar produk kemasan

## Cara Deploy ke Vercel (Disarankan)
1. Push repository ini ke GitHub (branch `main`).
2. Login ke [Vercel](https://vercel.com), klik **Add New… → Project**, lalu pilih repository ini.
3. Biarkan **Framework Preset** di **Other** (tanpa Build Command, Output Directory default).
4. Klik **Deploy**. Link live akan aktif dalam hitungan detik.

## Cara Deploy ke GitHub Pages (Alternatif)
1. Upload seluruh file (`index.html`, `css/`, `js/`, `assets/`, `README.md`) ke branch `main`.
2. Buka **Settings → Pages** pada repository GitHub.
3. Pada **Build and deployment → Source**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`.
4. Klik **Save**. Dalam 1–2 menit, link live akan aktif di `https://<username>.github.io/<nama-repo>/`.
