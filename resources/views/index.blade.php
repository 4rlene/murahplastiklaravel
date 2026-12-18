<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>Murah Plastik - Prototipe Toko Grosir</title>
  <meta name="description" content="Prototipe interaktif toko kemasan plastik OPP grosir Murah Plastik: beranda, katalog dengan filter teknis, detail produk multi-ukuran dengan harga grosir campur, keranjang, checkout transfer manual BCA via WhatsApp, akun pelanggan, dan dashboard admin.">
  <meta property="og:title" content="Murah Plastik - Toko Grosir Kemasan Plastik OPP">
  <meta property="og:description" content="Beli eceran mudah, belanja grosir campur ukuran lebih hemat. Cek ukuran & pesan langsung via WhatsApp.">
  <meta property="og:type" content="website">
  <meta property="og:image" content="{{ asset('assets/img/packing-lifestyle.jpg') }}">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 34'%3E%3Crect x='3' y='6' width='24' height='24' rx='3' fill='%23fff' stroke='%23059669' stroke-width='2.5'/%3E%3Crect x='3' y='3' width='24' height='6' rx='2' fill='%23047857'/%3E%3Cpath d='M9 21l4 4 8-9' fill='none' stroke='%23059669' stroke-width='2.5' stroke-linecap='round'/%3E%3C/svg%3E">
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{{ asset('css/styles.css') }}">
</head>
<body>
  <div id="bar" class="top-nav"></div>
  <div id="app"></div>
  <div id="md" class="hidden fixed inset-0 z-[60] bg-black/50 items-center justify-center p-4"></div>
  <div id="ts" class="hidden fixed bottom-20 left-1/2 -translate-x-1/2 z-[70] bg-neutral-900 text-white text-sm px-4 py-2 rounded-lg"></div>
  <script src="{{ asset('js/data.js') }}"></script>
  <script src="{{ asset('js/app.js') }}"></script>
</body>
</html>
