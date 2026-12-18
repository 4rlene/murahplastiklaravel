// Data Produk, Kategori, Filter, Pesanan, Artikel Edukasi, Testimoni & State Awal

const P = [
  { n: 'OPP Lem Tipis 15 × 25 cm', sp: '30 mikron · 100 lembar / pak', r: '4,9 (248) · 2,1rb terjual', t: [16000, 15000, 14500, 13000], c: 'Tipis', s: '15×25', m: '30', j: 'OPP', sl: 'Single', l: 'Dengan Lem', w: .22, pr: 1, bg: 'TERLARIS', fl: [12500, 22, 78, 100] },
  { n: 'OPP Lem Tebal 20 × 30 cm', sp: '40 mikron · 100 lembar / pak', r: '4,9 (186) · 1,8rb terjual', t: [30000, 28000, 27000, 25000], c: 'Tebal', s: '20×30', m: '40', j: 'OPP', sl: 'Single', l: 'Dengan Lem', w: .42, pr: 1, bg: 'PILIHAN USAHA', fl: [24000, 20, 56, 80] },
  { n: 'Gusset Roti 12 × 25 cm', sp: 'Sisi 5 cm · 100 lembar / pak', r: '4,8 (112) · 960 terjual', t: [24000, 23000, 21500, 19000], c: 'Gusset', s: '12×25', m: '30', j: 'PP', sl: 'Double', l: 'Tanpa Lem', w: .30, pr: 1, bg: 'FAVORIT BAKERY', fl: [18000, 25, 42, 60] },
  { n: 'Ziplock Bening 10 × 15 cm', sp: '60 mikron · 100 lembar / pak', r: '4,9 (154) · 1,2rb terjual', t: [20000, 19000, 18000, 16000], c: 'Ziplock', s: '10×15', m: '60', j: 'PE', sl: 'Single', l: 'Tanpa Lem', w: .25, pr: 1, fl: [15000, 25, 65, 100] },
  { n: 'OPP Super Tebal 25 × 35 cm', sp: '50 mikron · 100 lembar / pak', r: '4,9 (124) · 870 terjual', t: [45000, 43000, 41000, 38000], c: 'Super', s: '25×35', m: '50', j: 'OPP', sl: 'Double', l: 'Dengan Lem', w: .60 },
  { n: 'OPP Tanpa Lem 10 × 20 cm', sp: '30 mikron · 100 lembar / pak', r: '4,8 (96) · 1,1rb terjual', t: [9500, 9000, 8500, 7500], c: 'Tanpa', s: '10×20', m: '30', j: 'PP', sl: 'Single', l: 'Tanpa Lem', w: .18 },
  { n: 'OPP Lem Tipis 8 × 12 cm', sp: '30 mikron · 100 lembar / pak', r: '4,9 (203) · 3,2rb terjual', t: [7500, 7000, 6500, 5500], c: 'Tipis', s: '8×12', m: '30', j: 'OPP', sl: 'Single', l: 'Dengan Lem', w: .10, bg: 'HEMAT UNTUK UMKM' },
  { n: 'OPP Lem Tebal 30 × 40 cm', sp: '40 mikron · 100 lembar / pak', r: '4,9 (87) · 640 terjual', t: [48000, 46000, 44000, 40000], c: 'Tebal', s: '30×40', m: '40', j: 'OPP', sl: 'Double', l: 'Dengan Lem', w: .70 }
];

const CAT = [
  ['Semua', 'Semua Kategori'],
  ['Tipis', 'OPP Lem Tipis'],
  ['Tebal', 'OPP Lem Tebal'],
  ['Super', 'Super Tebal'],
  ['Tanpa', 'Tanpa Lem'],
  ['Gusset', 'Gusset Roti'],
  ['Ziplock', 'Ziplock/Klip']
];

const FG = [
  ['Ukuran', 's', ['8×12', '10×15', '10×20', '12×25', '15×25', '20×30', '25×35', '30×40']],
  ['Ketebalan (Micron)', 'm', ['30', '40', '50', '60']],
  ['Jenis Plastik', 'j', ['PP', 'PE', 'OPP', 'HD']],
  ['Tipe Seal', 'sl', ['Single', 'Double']],
  ['Jenis Lem', 'l', ['Dengan Lem', 'Tanpa Lem']]
];

const SZ = [
  { k: '10 × 15 cm', st: 120, w: .10 },
  { k: '12 × 20 cm', st: 84, w: .15 },
  { k: '15 × 25 cm', st: 92, w: .20 }
];
const TT = [16000, 15000, 14500, 13000];

const O = [
  { id: 'MP-261028-1042', st: 'Dikirim', d: '28 Okt 2026', t: 274500, kurir: 'JNE REG', resi: 'EVP-JNE-8829104', it: [['OPP Lem Tipis 15 × 25 cm', 10], ['OPP Lem Tebal 20 × 30 cm', 5]] },
  { id: 'MP-261102-1107', st: 'Dikemas', d: '2 Nov 2026', t: 512000, kurir: 'SiCepat REG', resi: '', it: [['Gusset Roti 12 × 25 cm', 20]] },
  { id: 'MP-261110-1163', st: 'Menunggu', d: '10 Nov 2026', t: 96500, kurir: 'J&T EZ', resi: '', it: [['OPP Tanpa Lem 10 × 20 cm', 10]] },
  { id: 'MP-260920-0931', st: 'Selesai', d: '20 Sep 2026', t: 388000, kurir: 'JNE REG', resi: 'EVP-JNE-7710293', it: [['OPP Super Tebal 25 × 35 cm', 10]] }
];

const IN = [
  {
    id: 'MP-261215-1042',
    n: 'Nabila Putri',
    wa: '0812-3344-5566',
    addr: 'Jl. Margonda Raya No. 45, Kec. Beji, Kota Depok, Jawa Barat 16424',
    items: [
      { name: 'OPP Lem Tipis', size: '15 × 25 cm · 30 mikron', qty: 15 },
      { name: 'OPP Lem Tebal', size: '20 × 30 cm · 40 mikron', qty: 5 }
    ],
    sub: 357500,
    ongkir: 23000,
    kurir: 'JNE REG',
    berat: 2.4,
    t: 380500,
    st: 'Perlu Verifikasi Bayar',
    resi: '',
    pickup: '',
    date: '15 Des 2026 · 14:18'
  },
  {
    id: 'MP-261215-1039',
    n: 'Rizky Ananda',
    wa: '0813-7788-9900',
    addr: 'Komp. Taman Kopo Indah II Blok C-12, Kab. Bandung, Jawa Barat 40218',
    items: [
      { name: 'Gusset Roti', size: '12 × 25 cm · Sisi 5 cm', qty: 25 },
      { name: 'Ziplock Bening', size: '10 × 15 cm · 60 mikron', qty: 10 }
    ],
    sub: 690000,
    ongkir: 36000,
    kurir: 'JTR Cargo',
    berat: 10.0,
    t: 726000,
    st: 'Perlu Dikirim',
    resi: '',
    pickup: '',
    date: '15 Des 2026 · 11:05'
  },
  {
    id: 'MP-261214-1018',
    n: 'Toko Berkah Jaya',
    wa: '0811-2233-4455',
    addr: 'Jl. Pasar Baru No. 88, Kec. Sawah Besar, Jakarta Pusat 10710',
    items: [
      { name: 'OPP Super Tebal', size: '25 × 35 cm · 50 mikron', qty: 30 }
    ],
    sub: 1200000,
    ongkir: 40000,
    kurir: 'JNE REG',
    berat: 18.0,
    t: 1240000,
    st: 'Sedang Dikirim',
    resi: 'EVP-JNE8829104',
    pickup: '15 Des 2026 · 13:00–16:00 WIB',
    date: '14 Des 2026 · 16:40'
  },
  {
    id: 'MP-261212-0994',
    n: 'Sari Melati Bakery',
    wa: '0856-9988-7766',
    addr: 'Jl. Pemuda No. 19, Kec. Pulogadung, Jakarta Timur 13220',
    items: [
      { name: 'OPP Lem Tipis', size: '8 × 12 cm · 30 mikron', qty: 50 }
    ],
    sub: 275000,
    ongkir: 17000,
    kurir: 'SiCepat REG',
    berat: 5.0,
    t: 292000,
    st: 'Selesai',
    resi: 'EVP-SCP7710293',
    pickup: '12 Des 2026 · 13:00–16:00 WIB',
    date: '12 Des 2026 · 09:30'
  }
];

const COURIERS = [
  { name: 'JNE REG', rate: 9000, eta: '2–3 hari kerja' },
  { name: 'SiCepat REG', rate: 8500, eta: '2–3 hari kerja' },
  { name: 'J&T EZ', rate: 10000, eta: '1–3 hari kerja' },
  { name: 'Anteraja Reguler', rate: 9000, eta: '2–3 hari kerja' }
];

const AD = [
  { n: 'OPP Lem Tipis', c: 'MP-OPP-042', s: [['15×20', 148], ['15×25', 84], ['20×30', 36]], a: 8, b: 12, st: 'Tersedia' },
  { n: 'OPP Lem Tebal', c: 'MP-OPP-056', s: [['15×25', 92], ['20×30', 14], ['25×35', 51]], a: 7, b: 11, st: 'Restock' },
  { n: 'Plastik Ziplock', c: 'MP-ZIP-018', s: [['10×15', 12], ['15×20', 64], ['20×30', 38]], a: 6, b: 10, st: 'Restock' }
];

const EDU = [
  { tag: 'PANDUAN KETEBALAN', title: 'Kapan pakai 30 mikron vs 40 mikron?', desc: 'Pilih ketebalan yang tepat agar kemasan tidak mudah sobek dan biaya tetap efisien.', img: 0, body: '• 30 Mikron (Tipis): Ideal untuk kue kering ringan, stiker, kartu ucapan, dan aksesori kecil.\n• 40 Mikron (Tebal): Lebih kaku dan mengkilap, cocok untuk kaos, hijab, dan kemasan produk retail.\n• 50–60 Mikron: Direkomendasikan untuk barang berat, kemeja tebal, atau produk bersudut.' },
  { tag: 'TIPS UKURAN', title: 'Cara ukur produk sebelum pilih plastik', desc: 'Rumus sederhana menambah toleransi 2–3 cm agar produk mudah masuk dan rapi.', img: 4, body: '1. Ukur lebar dan tinggi/panjang produk Anda.\n2. Tambahkan 1–2 cm pada lebar jika produk memiliki ketebalan (seperti kotak kue atau baju lipat).\n3. Untuk plastik dengan lem, pastikan panjang tidak melebihi badan kantong sebelum flap dilipat.' },
  { tag: 'STRATEGI UMKM', title: 'Mengapa kemasan bening naikkan nilai jual', desc: 'Kemasan OPP yang jernih membuat foto produk lebih menarik dan dipercaya pembeli.', img: 1, body: 'Pembeli online menilai kualitas produk dari foto pertama. Plastik OPP dengan tingkat kejernihan tinggi memantulkan cahaya lebih baik, menjaga produk higienis, dan memberi kesan profesional sejak paket dibuka.' }
];

const TESTI = [
  { name: 'Rina A.', biz: 'Kue Kering Dapur Rina · Bekasi', text: 'Kemasan bening banget dan lemnya rekat sempurna. Kue kering saya jadi tampil lebih rapi dan premium.', img: 2 },
  { name: 'Budi S.', biz: 'Distro Kaos Lokal · Bandung', text: 'Ambil grosir campur ukuran 20×30 dan 25×35 langsung dapat harga tier. Pengiriman ke Bandung juga cepat.', img: 1 },
  { name: 'Sari M.', biz: 'Roti Senja Bakery · Depok', text: 'Gusset rotinya pas dan tebalnya konsisten. Sudah langganan tiap bulan karena stoknya selalu aman.', img: 0 }
];

const INFO_MAP = {
  'Cara Belanja': '1. Pilih produk & ukuran di Katalog atau menu Order Cepat Grosir.\n2. Masukkan jumlah pak tiap ukuran (bisa campur ukuran untuk dapat harga grosir).\n3. Cek Keranjang, masukkan kode voucher (MUPABARU / GROSIR10), lalu Checkout.\n4. Transfer ke rekening BCA & konfirmasi bukti transfer via WhatsApp Admin.',
  'Pembayaran': 'Pembayaran menggunakan Transfer Manual Bank BCA ke rekening 1234 567 890 a.n. MUPA Group. Setelah transfer, kirim foto bukti transfer melalui tombol Konfirmasi WhatsApp agar Admin segera memverifikasi pesanan Anda.',
  'Pengiriman': 'Pengiriman dilakukan dari gudang Tangerang menggunakan JNE REG atau J&T EZ ke seluruh Indonesia. Pesanan yang diverifikasi sebelum pukul 15.00 WIB diproses di hari yang sama.',
  'Retur & Pengembalian': 'Jika barang yang diterima rusak, bocor, atau ukuran tidak sesuai pesanan, Anda dapat mengajukan Retur / Refund maksimal 3×24 jam setelah paket tiba melalui menu Akun Pelanggan > Ajukan Retur / Refund.',
  'Cerita Kami': 'Murah Plastik by MUPA Group berdiri untuk membantu pelaku UMKM, bakery, dan toko online mendapatkan kemasan plastik OPP, PP, PE, dan Gusset berkualitas dengan harga grosir yang transparan dan mudah diakses.',
  'Tips & Edukasi': '• 30 mikron: Cocok untuk kue kering ringan, stiker, dan aksesoris.\n• 40 mikron: Ideal untuk pakaian, hijab, dan kemasan paket.\n• 50–60 mikron: Sangat kuat untuk barang berat atau produk berujung tajam.',
  'Affiliate & Reseller': 'Dapatkan komisi hingga 5% dan harga khusus reseller untuk pembelian rutin minimal 100 pak/bulan. Hubungi tim grosir kami melalui tombol Minta Penawaran Harga.',
  'Hubungi Kami': 'WhatsApp Admin: 0812-8888-6720\nEmail: halo@murahplastic.id\nJam Operasional: Senin–Sabtu, 08.00–17.00 WIB\nGudang: Tangerang, Banten.',
  'Chat Admin': 'Butuh bantuan memilih ukuran plastik atau cek stok grosir? Hubungi Admin kami di WhatsApp 0812-8888-6720 (Senin–Sabtu 08.00–17.00 WIB).',
  'Kebijakan Privasi': 'Data nama, alamat, dan nomor WhatsApp Anda hanya digunakan untuk memproses pengiriman pesanan dan konfirmasi pembayaran di Murah Plastik by MUPA Group.',
  'Syarat & Ketentuan': 'Harga grosir campur berlaku otomatis untuk varian produk yang sama dalam satu keranjang. Batas waktu pembayaran transfer manual BCA adalah 24 jam setelah pesanan dibuat.'
};

const S = {
  m: 'd',
  pg: 'home',
  cat: 'Semua',
  f: {},
  pf: 0,
  pmin: '',
  pmax: '',
  ps: 'pop',
  kw: '',
  akw: '',
  cpage: 1,
  tab: 'Semua',
  detIdx: 0,
  detImg: 0,
  qs: { 0: { 0: 4, 1: 3, 2: 3 } },
  dt: 'Deskripsi',
  cart: [
    { n: 'OPP Lem Tipis 15 × 25 cm', sp: '15 × 25 cm · 30 mikron', t: TT, f: 'P0', q: 10, w: .22 },
    { n: 'OPP Lem Tebal 20 × 30 cm', sp: '20 × 30 cm · 40 mikron', t: P[1].t, f: 'P1', q: 5, w: .42 }
  ],
  sh: 18000,
  courier: 'JNE REG',
  lastOrder: 'MP-261028-1042',
  pay: 'BCA',
  pt: 0,
  vc: 'MUPABARU',
  vo: 1,
  ok: 0,
  otab: 'Semua',
  sel: 0,
  ap: 'Dashboard',
  admOrdTab: 'Semua',
  everproSaldo: 1250000,
  adminRole: 0,
  subAccounts: [
    { id: 1, name: 'Murah Plastik', email: 'owner@murahplastic.id · 0812-8888-6720', role: 'Owner', perms: ['Dashboard Omzet', 'Pesanan & Everpro', 'Stok & Harga', 'Tim & Hak Akses'], on: 1 },
    { id: 2, name: 'Rina Gudang', email: 'gudang@murahplastic.id · 0813-1122-3344', role: 'Staff Gudang', perms: ['Pesanan & Everpro', 'Stok Produk'], on: 1 },
    { id: 3, name: 'Dina CS', email: 'cs@murahplastic.id · 0812-9900-1122', role: 'Admin WA', perms: ['Verifikasi Transfer WA', 'Pesanan & Everpro'], on: 1 }
  ],
  ex: {},
  ver: {},
  fav: {},
  followed: 0,
  loggedIn: false,
  ret: {},
  rfq: [
    { nm: 'Bakery Harapan Baru', wa: '0812-9090-1122', it: 'OPP Lem Tipis 15×25 cm (30 mikron)', q: 250, at: '10:15' }
  ],
  promos: [
    { code: 'MUPABARU', desc: 'Diskon 10% pesanan pertama (Min. Rp100.000)', type: 'pct', val: 10, pct: 10, min: 100000, on: 1 },
    { code: 'GROSIR50', desc: 'Potongan langsung Rp25.000 untuk belanja grosir', type: 'flat', val: 25000, pct: 0, min: 100000, on: 1 },
    { code: 'ONGKIR10', desc: 'Subsidi ongkos kirim Rp10.000 ke seluruh Indonesia', type: 'ship', val: 10000, pct: 0, min: 0, on: 1 },
    { code: 'GROSIR10', desc: 'Diskon 10% belanja grosir semua produk', type: 'pct', val: 10, pct: 10, min: 0, on: 1 }
  ],
  ad: {
    em: 'nadia.putri@example.com',
    wa: '0812-3456-7890',
    nm: 'Nadia Putri',
    us: 'Roti Senja',
    al: 'Jl. Melati No. 18, RT 03/RW 02',
    pv: 'Jawa Barat',
    kt: 'Kota Depok',
    pos: '16415',
    kc: 'Cilodong / Sukamaju',
    ct: 'Rumah pagar putih, dekat toko roti.'
  }
};
