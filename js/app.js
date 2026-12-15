// Murah Plastik - SPA Prototype Logic (Vanilla JS)

const R = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
const $ = s => document.querySelector(s);
const D = n => n.toFixed(2).replace('.', ',');
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const IC = {
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  bell: '<path d="M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 004 0"/>',
  bag: '<path d="M5 8h14l-1 12H6zM9 8a3 3 0 016 0"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 017-2 4 4 0 017 2c0 5.6-7 10-7 10z"/>',
  bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  gift: '<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13"/>',
  shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',
  tag: '<path d="M4 4h8l8 8-8 8-8-8zM8 8h.01"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  home: '<path d="M4 11l8-7 8 7v9H4z"/>',
  star: '<path d="M12 3l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2-5.6-3.2-5.6 3.2 1.3-6.2L3 9.5l6.3-.7z"/>',
  play: '<polygon points="6,4 20,12 6,20"/>',
  printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'
};
const ic = (n, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">${IC[n]}</svg>`;

const tp = (t, n) => n >= 50 ? t[3] : n >= 10 ? t[2] : n >= 5 ? t[1] : t[0];
const M = () => S.m == 'm';
const fq = f => S.cart.reduce((a, c) => c.f == f ? a + c.q : a, 0);
const un = c => tp(c.t, fq(c.f));
function getPromo(code) { return S.promos.find(x => x.code === String(code || '').toUpperCase() && x.on); }

function T() {
  const sub = S.cart.reduce((a, c) => a + un(c) * c.q, 0);
  const base = S.cart.reduce((a, c) => a + c.t[0] * c.q, 0);
  const pr = S.vo ? getPromo(S.vc) : null;
  let v = 0, vShip = 0;
  if (pr && sub >= pr.min) {
    if (pr.type === 'pct') v = Math.round(sub * (pr.val / 100));
    else if (pr.type === 'flat') v = Math.min(sub, pr.val);
    else if (pr.type === 'ship') vShip = pr.val;
  }
  const p = S.pt ? 25000 : 0;
  const w = S.cart.reduce((a, c) => a + c.w * c.q, 0);
  const cr = (typeof COURIERS !== 'undefined' && COURIERS.find(x => x.name === S.courier)) || { rate: 9000 };
  const calcSh = Math.max(1, Math.ceil(w)) * cr.rate;
  const rawSh = S.cart.length ? calcSh : 0;
  const sh = Math.max(0, rawSh - (S.cart.length ? vShip : 0));
  return { sub, hemat: base - sub, v, vShip, p, w, sh, rawSh, n: S.cart.reduce((a, c) => a + c.q, 0), tot: Math.max(sub - v - p, 0) + sh };
}

const STORE_KEY = 'mp_proto_v3';
function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ S, O, IN, AD }));
  } catch (e) { }
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const d = JSON.parse(raw);
    if (d.S) Object.assign(S, d.S);
    if (Array.isArray(d.O)) { O.length = 0; O.push(...d.O); }
    if (Array.isArray(d.IN)) { IN.length = 0; IN.push(...d.IN); }
    if (Array.isArray(d.AD)) { AD.length = 0; AD.push(...d.AD); }
  } catch (e) { }
}
function resetDemo() {
  try { localStorage.removeItem(STORE_KEY); } catch (e) { }
  location.reload();
}
loadState();

function tt(m) {
  const e = $('#ts');
  e.textContent = m;
  e.classList.remove('hidden');
  clearTimeout(tt.t);
  tt.t = setTimeout(() => e.classList.add('hidden'), 2200);
}
function mdl(h) { const m = $('#md'); m.innerHTML = h; m.classList.remove('hidden'); m.classList.add('flex'); }
function cl() { const m = $('#md'); m.classList.add('hidden'); m.classList.remove('flex'); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') cl(); });
$('#md').addEventListener('click', e => { if (e.target.id === 'md') cl(); });

const IMG = [
  'assets/img/opp-tebal.jpg',
  'assets/img/opp-super.jpg',
  'assets/img/gusset-roti.jpg',
  'assets/img/ziplock.jpg',
  'assets/img/opp-super.jpg',
  'assets/img/opp-tanpa-lem.jpg',
  'assets/img/opp-tebal.jpg',
  'assets/img/gusset-roti.jpg',
  'assets/img/packing-lifestyle.jpg'
];
const pic = (v = 0, st = '') => `<img src="${IMG[v % IMG.length]}" alt="Foto kemasan plastik Murah Plastik" style="${st}">`;
const defs = '';
const pv = c => c.f && c.f[0] == 'P' ? +c.f.slice(1) : 0;

// Modals & Helpers
function menu() {
  mdl(`<div class="c p-5 w-full" style="max-width:340px"><div class="flex justify-between mb-3"><b>Menu</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div><div class="grid gap-3">${CAT.map(([k, t]) => `<a onclick="cl();S.cat='${k}';go('cat')">${t}</a>`).join('')}<a onclick="cl();go('home');setTimeout(()=>$('#fs')&&$('#fs').scrollIntoView(),50)">Flash Sale</a>${S.loggedIn ? `<a onclick="cl();go('acc')">Akun Saya (${esc(S.ad.nm.split(' ')[0])})</a><a onclick="S.loggedIn=false;cl();tt('Berhasil keluar');go('home')">Keluar</a>` : `<a onclick="cl();go('login')">Masuk</a><a onclick="cl();go('reg')">Daftar Akun</a>`}<a onclick="cl();go('adm')">Admin Dashboard</a></div></div>`);
}
function sq() {
  mdl(`<div class="c p-4 w-full" style="max-width:340px"><div class="flex justify-between items-center mb-2"><b>Cari Kemasan</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:20px">×</button></div><input id="msq" class="in" aria-label="Cari" value="${esc(S.kw)}" placeholder="Cari kemasan, ukuran, atau kebutuhan usaha…" onkeydown="if(event.key=='Enter'){S.kw=this.value;S.cpage=1;cl();S.cat='Semua';go('cat')}"><button class="bt k w-full mt-3" onclick="S.kw=$('#msq').value;S.cpage=1;cl();S.cat='Semua';go('cat')">Cari</button></div>`);
  setTimeout(() => $('#msq') && $('#msq').focus(), 40);
}
function runSearch(v) { S.kw = v; S.cpage = 1; if (S.pg !== 'cat') { S.cat = 'Semua'; go('cat'); } else { rn(); } }
function onSearchInput(el) {
  S.kw = el.value; S.cpage = 1;
  if (S.pg === 'cat') {
    const pos = el.selectionStart; rn();
    const d = $('#dsearch'); if (d) { d.focus(); try { d.setSelectionRange(pos, pos); } catch (e) { } }
  }
}

const AVAIL_SZ = [
  { s: '8×12', w: 8, h: 12 }, { s: '10×15', w: 10, h: 15 }, { s: '10×20', w: 10, h: 20 },
  { s: '12×25', w: 12, h: 25 }, { s: '15×25', w: 15, h: 25 }, { s: '20×30', w: 20, h: 30 },
  { s: '25×35', w: 25, h: 35 }, { s: '30×40', w: 30, h: 40 }
];
let szType = 'lem';
function setSizeType(t) {
  szType = t;
  const bL = $('#sz-t-lem'), bN = $('#sz-t-nonlem');
  if (bL && bN) {
    bL.className = `bt flex-1 ${t === 'lem' ? 'k' : 'o'}`;
    bN.className = `bt flex-1 ${t === 'nonlem' ? 'k' : 'o'}`;
  }
  calcSize();
}
function goToSize(sz) {
  cl();
  S.f = { s: [sz] };
  S.cat = 'Semua';
  S.kw = '';
  S.cpage = 1;
  go('cat');
}
function calcSize() {
  const lb = Math.max(0, parseFloat($('#sz-l')?.value) || 0);
  const pj = Math.max(0, parseFloat($('#sz-p')?.value) || 0);
  const tb = Math.max(0, parseFloat($('#sz-t')?.value) || 0);
  const reqW = +(lb + tb + 2).toFixed(1);
  const reqL = +(pj + tb + (szType === 'lem' ? 4 : 3)).toFixed(1);
  const match = AVAIL_SZ.find(x => x.w >= reqW && x.h >= reqL);
  const overMax = !match;
  const bestSize = match ? match.s : '30×40';
  const bestLabel = bestSize.replace('×', ' × ') + ' cm';
  if ($('#sz-res')) {
    $('#sz-res').innerHTML = `
      <div class="text-xs mu">Ukuran Ideal Minimal: <b style="color:#111">${reqW} × ${reqL} cm</b></div>
      <div class="mt-2 flex items-center justify-between gap-2 flex-wrap">
        <span class="text-xs font-semibold">Rekomendasi Ukuran Tersedia:</span>
        <span class="px-3 py-1 rounded-lg text-base font-extrabold" style="background:#059669;color:#fff">${bestLabel}</span>
      </div>
      ${overMax ? `<div class="text-xs font-semibold mt-2 px-2.5 py-1.5 rounded" style="background:#FEF3C7;color:#92400E">Untuk ukuran ekstra besar, hubungi Admin</div>` : ''}
      <div class="text-xs mu mt-2 leading-5">Sudah termasuk kelonggaran ketebalan barang &amp; lipatan perekat agar plastik tidak mudah sobek.</div>`;
  }
  const btn = $('#sz-btn');
  if (btn) {
    btn.textContent = `Lihat Produk Ukuran ${bestLabel}`;
    btn.setAttribute('onclick', `goToSize('${bestSize}')`);
  }
}
function openSizeCalc() {
  szType = 'lem';
  mdl(`<div class="c p-5 w-full" style="max-width:420px"><div class="flex justify-between items-center mb-3"><b class="text-base">Cek Ukuran Plastik yang Pas</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px;line-height:1">×</button></div><div class="grid gap-3 text-[13px]"><div class="grid grid-cols-3 gap-2"><label class="text-xs font-semibold">Lebar Barang (cm)<input id="sz-l" class="in mt-1" type="number" min="1" placeholder="10" value="10" oninput="calcSize()"></label><label class="text-xs font-semibold">Panjang / Tinggi (cm)<input id="sz-p" class="in mt-1" type="number" min="1" placeholder="15" value="15" oninput="calcSize()"></label><label class="text-xs font-semibold">Tebal Barang (cm)<input id="sz-t" class="in mt-1" type="number" min="0" placeholder="3" value="3" oninput="calcSize()"></label></div><div><div class="text-xs font-semibold mb-1.5">Tipe Kemasan</div><div class="flex gap-2"><button type="button" id="sz-t-lem" class="bt k flex-1" style="height:36px;font-size:12px" onclick="setSizeType('lem')">Dengan Lem (OPP)</button><button type="button" id="sz-t-nonlem" class="bt o flex-1" style="height:36px;font-size:12px" onclick="setSizeType('nonlem')">Tanpa Lem / Ziplock</button></div></div><button type="button" class="bt y w-full" style="height:38px;font-size:13px" onclick="calcSize()">Hitung Ukuran</button></div><div id="sz-res" class="p-3.5 mt-3 rounded-lg border" style="background:#E8F7F0;border-color:#CBEAD9"></div><button id="sz-btn" class="bt gr w-full mt-3" onclick="goToSize('15×25')">Lihat Produk Ukuran 15 × 25 cm</button></div>`);
  calcSize();
}
const modalUkuran = openSizeCalc;

function modalVoucher() {
  const cards = S.promos.filter(p => ['MUPABARU', 'GROSIR50', 'ONGKIR10'].includes(p.code));
  mdl(`<div class="c p-5 w-full" style="max-width:460px"><div class="flex justify-between items-center mb-3"><b class="text-base">Klaim Voucher Belanja</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div><p class="mu text-xs mb-3">Pilih salah satu voucher untuk langsung diaktifkan di keranjang Anda.</p><div class="grid gap-3">${cards.map(p => `<div class="c p-3 flex justify-between items-center gap-3" style="background:var(--sf)"><div><b style="color:var(--g)">${p.code}</b><div class="text-xs mu mt-0.5">${p.desc}</div></div><button class="bt k" style="height:34px;padding:0 12px;font-size:12px" onclick="S.vc='${p.code}';S.vo=1;cl();tt('Voucher ${p.code} diaktifkan di keranjang');rn()">Pakai Voucher</button></div>`).join('')}</div><button class="bt o w-full mt-4" onclick="cl()">Tutup</button></div>`);
}

function modalRFQ(preset) {
  const isLogo = preset === 'logo';
  mdl(`<div class="c p-5 w-full" style="max-width:440px"><div class="flex justify-between items-center mb-3"><b class="text-base">${isLogo ? 'Minta Penawaran Cetak Logo' : 'Minta Penawaran Partai Besar'}</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div><p class="mu text-xs mb-3">${isLogo ? 'Cetak kemasan dengan logo usaha Anda. Konsultasikan jumlah warna, ukuran, dan minimal order.' : 'Dapatkan harga khusus grosir untuk pembelian partai besar atau ukuran custom.'}</p><div class="grid gap-2.5 text-[13px]"><label>Nama / Nama Usaha<input id="rfq-nm" class="in mt-1" value="${esc(S.ad.us || S.ad.nm)}"></label><label>Jenis Plastik<select id="rfq-jp" class="in mt-1"><option>OPP Lem Tipis (30 mikron)</option><option>OPP Lem Tebal (40 mikron)</option><option>OPP Super Tebal (50 mikron)</option><option>Gusset Roti (PP)</option><option>Ziplock Bening (PE)</option><option>OPP Tanpa Lem</option></select></label><label>Perkiraan Jumlah Pak<input id="rfq-q" class="in mt-1" type="number" min="50" value="${isLogo ? 300 : 150}"></label><label>Catatan<input id="rfq-ct" class="in mt-1" value="${isLogo ? 'Cetak logo custom 1-2 warna' : ''}" placeholder="Contoh: ukuran 15×25 cm, kirim ke Depok"></label></div><div class="flex gap-2 mt-4"><button class="bt gr flex-1" onclick="submitRFQ()">Kirim ke WhatsApp Admin</button><button class="bt o" onclick="cl()">Batal</button></div></div>`);
}
function submitRFQ() {
  const nm = $('#rfq-nm').value.trim(), jp = $('#rfq-jp').value, q = $('#rfq-q').value || 100, ct = $('#rfq-ct').value.trim();
  if (!nm) return tt('Lengkapi nama atau nama usaha');
  S.rfq.push({ nm, jp, q, ct, at: new Date().toLocaleTimeString('id-ID') });
  const msg = `Halo Admin Murah Plastik, saya ingin minta penawaran harga grosir partai besar.\n\nNama / Usaha: ${nm}\nJenis Plastik: ${jp}\nPerkiraan Jumlah: ${q} pak${ct ? '\nCatatan: ' + ct : ''}\n\nMohon info harga terbaiknya. Terima kasih.`;
  mdl(`<div class="c p-5 max-w-md w-full"><div class="flex justify-between items-center mb-1"><b>Pratinjau Pesan Penawaran WA</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:20px">×</button></div><p class="mu text-xs mb-2">Ke Tim Grosir Murah Plastik · 0812-8888-6720</p><div class="wa">${esc(msg)}</div><div class="flex gap-2 flex-wrap mt-3"><a class="bt gr flex items-center justify-center flex-1" target="_blank" rel="noopener" href="https://wa.me/6281288886720?text=${encodeURIComponent(msg)}">Buka WhatsApp</a><button class="bt o" onclick="cl()">Tutup</button></div></div>`);
}

function modalProfileMenu() {
  mdl(`<div class="c p-5 w-full" style="max-width:340px"><div class="flex justify-between items-center mb-3"><b>Halo, ${esc(S.ad.nm.split(' ')[0])}</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div><p class="mu text-xs mb-4">${esc(S.ad.us)} · ${esc(S.ad.em)}</p><div class="grid gap-2"><button class="bt y w-full" onclick="cl();go('acc')">Akun &amp; Pesanan Saya</button><button class="bt o w-full" onclick="S.loggedIn=false;cl();tt('Anda telah keluar');go('home')">Keluar (Logout)</button></div></div>`);
}

function modalInfo(title) {
  const txt = INFO_MAP[title] || 'Informasi tersedia di layanan pelanggan Murah Plastik.';
  mdl(`<div class="c p-5 w-full" style="max-width:440px"><div class="flex justify-between items-center mb-3"><b class="text-base">${esc(title)}</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div><p class="text-[13px] mu" style="white-space:pre-line;line-height:1.7">${esc(txt)}</p><div class="flex gap-2 mt-4">${title === 'Retur & Pengembalian' ? `<button class="bt y flex-1" onclick="cl();go('acc')">Buka Akun &amp; Ajukan Retur</button>` : `<a class="bt gr flex items-center justify-center flex-1" target="_blank" rel="noopener" href="https://wa.me/6281288886720?text=${encodeURIComponent('Halo Admin Murah Plastik, saya ingin bertanya tentang ' + title)}">Chat WhatsApp Admin</a>`}<button class="bt o" onclick="cl()">Tutup</button></div></div>`);
}

function modalEdu(idx) {
  const e = EDU[idx];
  mdl(`<div class="c p-5 w-full" style="max-width:480px"><div class="flex justify-between items-center mb-2"><span class="eb">${e.tag}</span><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div><h2 class="h2 mb-3" style="font-size:22px">${e.title}</h2><div class="th mb-3" style="height:150px">${pic(e.img)}</div><p class="text-[13px] mu" style="white-space:pre-line;line-height:1.7">${esc(e.body)}</p><div class="flex gap-2 mt-4"><button class="bt y flex-1" onclick="cl();S.cat='Semua';go('cat')">Lihat Produk di Katalog</button><button class="bt o" onclick="cl()">Tutup</button></div></div>`);
}

// Top/Bottom Floating Preview Navbar (putih dengan teks hitam, mengambang di bawah)
const B = (on, t, a) => `<button onclick="${a}" class="nav-btn ${on ? 'active' : ''}">${t}</button>`;
const PGS = [['home', 'Beranda'], ['cat', 'Katalog'], ['det', 'Detail Produk'], ['cart', 'Keranjang'], ['chk', 'Checkout'], ['cfm', 'Konfirmasi'], ['login', 'Login'], ['reg', 'Daftar'], ['acc', 'Akun'], ['adm', 'Admin']];
function bar() {
  const el = $('#bar');
  if (S.hideBar) {
    el.className = 'top-nav-mini';
    el.innerHTML = `<button onclick="S.hideBar=0;rn()" class="nav-btn" title="Tampilkan navigasi prototipe">☰ Prototipe</button>`;
    return;
  }
  el.className = 'top-nav';
  el.innerHTML = `<span class="mode-toggle flex items-center gap-1">${B(S.m == 'd', 'Desktop', "S.m='d';rn()")}${B(S.m == 'm', 'Mobile', "S.m='m';rn()")}<span class="nav-sep"></span></span>` + PGS.map(([k, t]) => B(S.pg == k, t, `go('${k}')`)).join('') + `<span class="nav-sep"></span><button onclick="resetDemo()" class="nav-btn" title="Reset data demo ke awal">Reset</button><button onclick="S.hideBar=1;rn()" class="nav-btn" title="Sembunyikan bar untuk mode presentasi">Sembunyikan</button>`;
}
const go = k => {
  if (k === 'acc' && !S.loggedIn) {
    tt('Silakan masuk untuk melihat akun & poin member');
    k = 'login';
  }
  S.pg = k;
  rn();
  scrollTo(0, 0);
  const f = $('.fr');
  if (f) f.scrollTop = 0;
};

const lg = () => `<a onclick="go('home')" class="flex items-center gap-2 shrink-0"><svg width="30" height="34" viewBox="0 0 30 34" fill="none" aria-hidden="true"><rect x="3" y="6" width="24" height="24" rx="3" stroke="#059669" stroke-width="2.2"/><rect x="3" y="3" width="24" height="6" rx="2" fill="#047857"/><path d="M9 21l4 4 8-9" stroke="#059669" stroke-width="2.2" stroke-linecap="round"/></svg><span class="leading-none"><b style="font-size:${M() ? 18 : 26}px;font-weight:800;letter-spacing:-.02em">Murah <span style="color:var(--g)">Plastik</span></b><br><span style="font-size:10px">BY MUPA GROUP</span></span></a>`;

const hd = () => M()
  ? `<header class="w flex items-center gap-3 py-3 border-b hr">${lg()}<span class="flex-1"></span><button aria-label="Cari" onclick="sq()" style="background:none;border:0">${ic('search', 22)}</button><a onclick="go('cart')" class="flex items-center gap-1">${ic('bag', 22)}<b>${S.cart.length}</b></a>${S.loggedIn ? `<a onclick="go('acc')" class="text-xs font-bold px-2 py-1 rounded" style="background:#E8F7F0;color:#047857">${esc(S.ad.nm.split(' ')[0])}</a>` : `<a onclick="go('login')" class="text-xs font-bold">Masuk</a>`}<button aria-label="Menu" onclick="menu()" style="background:none;border:0;font-size:22px">≡</button></header>`
  : `<header class="w flex items-center gap-4 py-3">${lg()}<div class="flex-1 relative"><input id="dsearch" class="in" aria-label="Cari" value="${esc(S.kw)}" placeholder="Cari kemasan, ukuran, atau kebutuhan usaha…" style="padding-right:44px" oninput="onSearchInput(this)" onkeydown="if(event.key=='Enter')runSearch(this.value)"><button aria-label="Cari" onclick="runSearch($('#dsearch').value)" class="absolute right-3 top-3" style="background:none;border:0;cursor:pointer;padding:0">${ic('arrow')}</button></div>${S.loggedIn ? `<a class="flex items-center gap-1.5 font-semibold" onclick="go('acc')">${ic('bell')} Lacak Pesanan</a>` : ''}<a onclick="go('cart')" class="flex items-center gap-1.5 font-semibold">${ic('bag')} Keranjang <span class="mu">${S.cart.length}</span></a>${S.loggedIn ? `<button class="bt o" style="height:40px;padding:0 16px" onclick="modalProfileMenu()">Halo, ${esc(S.ad.nm.split(' ')[0])} ▾</button>` : `<a class="font-semibold text-[13px]" onclick="go('reg')">Daftar</a><button class="bt o" style="height:40px;padding:0 18px" onclick="go('login')">Masuk</button>`}</header><nav class="border-y hr"><div class="w flex justify-between items-center text-[13px]" style="height:46px"><a class="font-semibold" onclick="S.cat='Semua';S.kw='';go('cat')">▦ Semua Kategori ⌄</a>${CAT.slice(1).map(([k, t]) => `<a onclick="S.cat='${k}';go('cat')">${t}</a>`).join('')}<a class="font-semibold flex items-center gap-1" onclick="go('home');setTimeout(()=>$('#fs')&&$('#fs').scrollIntoView(),50)">${ic('bolt', 15)} Flash Sale</a></div></nav>`;

const FCAT = { 'OPP Lem Tipis': 'Tipis', 'OPP Lem Tebal': 'Tebal', 'Gusset Roti': 'Gusset', 'Ziplock/Klip': 'Ziplock' };
const ft = () => {
  const linkCols = [['Belanja', 'OPP Lem Tipis,OPP Lem Tebal,Gusset Roti,Ziplock/Klip'], ['Bantuan Pelanggan', 'Cara Belanja,Pembayaran,Pengiriman,Retur & Pengembalian'], ['Tentang MUPA', 'Cerita Kami,Tips & Edukasi,Affiliate & Reseller,Hubungi Kami']].map(([h, l]) => `<div class="text-[13px]"><b>${h}</b><div class="grid gap-1.5 mt-3">${l.split(',').map(x => `<a onclick="${h === 'Belanja' ? `S.cat='${FCAT[x]}';go('cat')` : `modalInfo('${x}')`}">${x.replace('&', '&amp;')}</a>`).join('')}</div></div>`).join('');
  const brandBlk = `<div>${lg()}<p class="mu my-3 text-[13px] leading-6">Partner kemasan untuk setiap tahap usaha Anda. Pilihan plastik OPP berkualitas, dari eceran hingga grosir, untuk seluruh Indonesia.</p><p class="text-[13px]">0812-8888-6720<br>halo@murahplastic.id<br>Senin–Sabtu · 08.00–17.00 WIB</p></div>`;
  return `<footer style="background:#EFEFE9;border-top:2px solid #DCDCD6;margin-top:${M() ? 40 : 56}px;${M() ? 'padding-bottom:76px' : ''}"><div class="w py-10">${M() ? `<div style="margin-bottom:24px">${brandBlk}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">${linkCols}</div>` : `<div class="gh" style="grid-template-columns:1.2fr 1fr 1fr 1fr;align-items:start;gap:28px">${brandBlk}${linkCols}</div>`}<div class="border-t mt-8 pt-5 text-[13px] flex flex-wrap gap-4 justify-between items-center" style="border-color:#DCDCD6"><span class="flex flex-wrap items-center gap-2"><b>Pembayaran aman &amp; mudah</b> <span class="ck" style="width:auto;padding:0 10px">Transfer Manual BCA</span></span><span class="mu">© 2026 Murah Plastic by MUPA Group. Seluruh hak cipta dilindungi.</span></div><div class="border-t mt-4 pt-4 text-xs mu flex flex-wrap gap-4 justify-between" style="border-color:#DCDCD6"><span>Butuh bantuan? <a class="underline" onclick="modalInfo('Chat Admin')">WhatsApp 0812-8888-6720</a></span><span class="flex flex-wrap gap-4">${S.loggedIn ? `<a onclick="go('acc')">Lacak Pesanan</a>` : ''}<a onclick="go('adm')">Login Admin</a><a onclick="modalInfo('Kebijakan Privasi')">Kebijakan Privasi</a><a onclick="modalInfo('Syarat & Ketentuan')">Syarat &amp; Ketentuan</a></span></div></div></footer>`;
};

const stp = n => `<div class="flex items-center gap-3 text-[13px] mu mb-8 mt-10">${['Keranjang', 'Checkout', 'Pembayaran'].map((s, i) => `<span class="flex items-center gap-2"><span class="ck ${n == i + 1 ? 'sn' : ''}">${i + 1 < n ? '✓' : i + 1}</span>${s}</span>${i < 2 ? '<span style="width:' + (M() ? 14 : 48) + 'px;border-top:1px solid var(--bd)"></span>' : ''}`).join('')}</div>`;
const bn = () => `<nav class="bn-fixed" aria-label="Navigasi bawah">${[['home', 'Beranda', "go('home')"], ['grid', 'Kategori', "go('cat')"], ['bolt', 'Flash Sale', "go('home');setTimeout(()=>$('#fs')&&$('#fs').scrollIntoView(),50)"], ['chat', 'Chat Admin', "modalInfo('Chat Admin')"], ['user', 'Akun Saya', "go('acc')"]].map(([i, t, a]) => `<a onclick="${a}" class="flex flex-col items-center gap-0.5">${ic(i, 20)}${t}</a>`).join('')}</nav>`;

// Product Card & Cart Add
function openDet(i) { S.detIdx = i; S.detImg = i; if (!S.qs[i]) S.qs[i] = { 0: 4, 1: 3, 2: 3 }; go('det'); }
function pc(p, i, fl) {
  const st = '★★★★★';
  const top = fl ? `<span class="lb" style="background:#FDC93A;border-color:#FDC93A">−${p.fl[1]}%</span>` : `<span class="lb">${p.bg || 'HARGA GROSIR'}</span>`;
  return `<div class="c p-3 pc-card flex flex-col gap-1.5"><div class="th" style="aspect-ratio:4/3;cursor:pointer" onclick="openDet(${i})">${top}<a class="absolute right-2 top-2" style="background:none;border:0;color:${S.fav[i] ? '#059669' : '#555'}" onclick="event.stopPropagation();S.fav[${i}]=!S.fav[${i}];rn();tt(S.fav[${i}]?'Disimpan ke favorit':'Dihapus dari favorit')" aria-label="Favorit">${ic('heart', 16)}</a>${pic(i)}</div><a class="font-bold mt-2" onclick="openDet(${i})" style="font-size:${M() ? 13.5 : 15}px;line-height:1.3">${p.n}</a><div class="mu ${M() ? 'text-[11px]' : 'text-xs'}">${p.sp}</div><div class="${M() ? 'text-[11px] truncate' : 'text-xs'} mu"><span style="color:var(--am)">${M() ? '★' : st}</span> ${p.r}</div><div class="mt-auto flex flex-col gap-1.5 pt-1"><div class="text-xl font-extrabold pp flex items-baseline flex-wrap gap-x-1">${fl ? R(p.fl[0]) : R(p.t[0])}<span class="mu text-xs font-medium">/pak</span>${fl ? `<s class="mu text-[11px] font-normal">${R(p.t[0])}</s>` : ''}</div>${fl ? `<div class="bar"><i style="width:${p.fl[2] / p.fl[3] * 100}%;background:#FDC93A"></i></div><div class="text-[11px] mu mb-0.5">Terjual ${p.fl[2]} dari ${p.fl[3]} pak</div>` : `<div class="text-xs flex justify-between mu pc-tier"><span>${M() ? '≥10 pak' : '10–49 pak'}</span><span>${R(p.t[2])}</span></div><div class="text-xs flex justify-between mu mb-0.5 pc-tier"><span>${M() ? '≥50 pak' : '≥ 50 pak'}</span><span>${R(p.t[3])}</span></div>`}<button class="bt k" onclick="add(${i})">Keranjang</button></div></div>`;
}
function add(i) { const p = P[i], c = S.cart.find(x => x.n == p.n); c ? c.q++ : S.cart.push({ n: p.n, sp: p.s.replace('×', ' × ') + ' cm · ' + p.m + ' mikron', t: p.t, f: 'P' + i, q: 1, w: p.w }); rn(); tt('Ditambahkan ke keranjang'); }

// Beranda (sesuai desain lampiran desktop & mobile)
function home() {
  const grp = { Semua: null, 'OPP Lem': ['Tipis', 'Tebal', 'Super'], 'Tanpa Lem': ['Tanpa'], 'Gusset Roti': ['Gusset'], 'Ziplock/Klip': ['Ziplock'] };
  const L = P.map((p, i) => [p, i]).filter(([p]) => !grp[S.tab] || grp[S.tab].includes(p.c));
  return `<section class="w ${M() ? 'py-4' : 'py-10'}"><div class="gh"><div><div class="eb ${M() ? 'mb-2' : 'mb-3'}">Kemasan pilihan, usaha berkelas</div><h1 class="h1 ${M() ? 'mb-2' : 'mb-3'}">Bening kemasannya.<br>Besar peluangnya.</h1><p class="mu ${M() ? 'mb-3' : 'mb-4'}" style="font-size:${M() ? 13.5 : 15}px;line-height:1.55;max-width:460px">Dari kreasi rumahan hingga bisnis yang terus tumbuh. Temukan kemasan OPP berkualitas, dengan harga yang masuk akal.</p>${M() ? `<div class="c px-3 py-2 mb-3 text-xs flex items-center gap-2" style="background:var(--sf)">${ic('gift', 14)}<span>Hemat 10% pesanan pertama · Kode <b>MUPABARU</b></span></div>` : `<div class="c p-3 mb-4 text-[13px]" style="max-width:420px"><b class="text-[11px] mu">KODE: MUPABARU</b><div class="flex items-center gap-2 mt-1">${ic('gift', 15)} Selamat datang! Hemat 10% untuk pesanan pertama</div><div class="mu text-xs mt-1">Min. belanja Rp100.000 · S&amp;K berlaku</div></div>`}<div class="flex gap-2.5 flex-wrap"><button class="bt y" onclick="S.cat='Semua';go('cat')">Temukan Kemasan →</button><button class="bt o" onclick="openDet(0)">Harga Grosir</button></div>${M() ? '' : '<p class="mu text-xs mt-3">Beli eceran mudah. Belanja grosir lebih hemat.</p>'}</div>
  ${M() ? `<div class="flex flex-col gap-2.5"><div class="th" style="height:148px;border-radius:10px;background:#EFEFED;border:1px solid var(--bd)"><span class="lb" style="left:10px;top:10px;border:0;font-weight:600;z-index:2">Koleksi Andalan Usaha</span>${pic(0, 'width:100%;height:100%;object-fit:cover')}</div><div class="c p-3 text-xs"><div class="flex justify-between items-center mb-2"><b>Harga Grosir OPP Tipis</b><span class="mu">Per pak (100 lbr)</span></div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px">${[['1–4 pak', 0], ['5–9 pak', 1], ['10–49 pak', 2], ['≥ 50 pak', 3]].map(([a, k]) => `<div class="flex justify-between items-center px-2.5 py-1.5 rounded border hr" style="${k == 2 ? 'background:var(--yl);border-color:#F3DF8A;font-weight:700' : 'background:var(--sf)'}"><span>${a}</span><span>${R(TT[k])}</span></div>`).join('')}</div></div></div>` : `<div class="th hth" style="height:400px;border-radius:12px;background:#EFEFED"><span class="lb" style="left:16px;top:16px;border:0;font-weight:600;z-index:2">Koleksi Andalan Usaha</span>${pic(0, 'width:100%;height:100%;object-fit:cover')}<div class="c absolute p-3 text-[13px]" style="right:16px;top:60px;width:210px;z-index:2"><b>Harga Grosir</b><div class="flex justify-between mu text-xs my-1"><span>Jumlah</span><span>Harga / pak</span></div>${[['1–4 pak', 0], ['5–9 pak', 1], ['10–49 pak', 2], ['≥ 50 pak', 3]].map(([a, k]) => `<div class="flex justify-between py-1 px-1.5 rounded ${k == 2 ? 'font-bold' : ''}" style="${k == 2 ? 'background:var(--yl)' : ''}"><span>${a}</span><span>${R(TT[k])}</span></div>`).join('')}</div><span class="absolute bottom-3 left-4 text-xs font-semibold px-2 py-1 rounded" style="background:rgba(255,255,255,.85);z-index:2">Bening · Kuat · Grosir hemat</span></div>`}</div></section>
  <section class="w"><div class="g5">${[['Order Cepat Grosir', "openDet(0)", 'box'], ['Cek Ukuran Plastik', "openSizeCalc()", 'grid'], ['Cetak Logo', "modalRFQ('logo')", 'printer'], ['Voucher', "modalVoucher()", 'tag'], ['Membership', "go('acc')", 'star'], ['Minta Penawaran', "modalRFQ()", 'chat']].map(([t, a, i]) => `<a class="flex items-center gap-2.5 p-2 font-semibold text-[13px]" onclick="${a}"><span class="flex items-center justify-center rounded-lg" style="width:34px;height:34px;background:#E8F7F0;color:var(--g)">${ic(i, 16)}</span>${t}</a>`).join('')}</div></section>
  <section class="w mt-4">${M() ? `<div class="c p-2.5 px-3 text-xs flex items-center justify-between gap-2" style="background:#FDF1C0;border-color:#F3DF8A"><span><b>Grosir Campur:</b> Hemat s/d 20%, boleh campur ukuran</span><span class="font-semibold" style="color:var(--am);white-space:nowrap">✓ Otomatis</span></div>` : `<div class="c p-3 px-4 flex flex-wrap items-center justify-between gap-3 text-[13px]" style="background:#FDF1C0;border-color:#F3DF8A"><div class="flex flex-wrap items-center gap-x-4 gap-y-1"><b>Grosir Campur Otomatis:</b><span>1–4 pak <b>Harga Normal</b></span><span>5–9 pak <b>Hemat s/d 6%</b></span><span>10–49 pak <b>Hemat s/d 10%</b></span><span>≥ 50 pak <b>Hemat s/d 20%</b></span></div><span class="text-xs font-semibold" style="color:var(--am)">✓ Boleh campur berbagai ukuran dalam satu produk</span></div>`}</section>
  <section class="border-y hr mt-6"><div class="w py-5"><div class="g4" style="gap:16px">${[['Kualitas terpilih', 'Bening, rapi, dan konsisten', 'shield'], ['Harga grosir bertingkat', 'Makin banyak, makin hemat', 'tag'], ['Kirim ke seluruh Indonesia', 'Pesanan diproses dengan cepat', 'box'], ['Konsultasi ukuran gratis', 'Kami bantu pilih yang pas', 'chat']].map(([a, b, i]) => `<div class="flex gap-3 items-start">${ic(i, 24)}<div><b class="text-[13px]">${a}</b><div class="mu text-xs">${b}</div></div></div>`).join('')}</div></div></section>
  <section class="w mt-10"><h2 class="h2 mb-5">Semua Kategori</h2><div class="g6">${CAT.slice(1).map(([k, t], i) => `<a class="c p-2 text-center text-[13px]" onclick="S.cat='${k}';go('cat')"><div class="th" style="height:90px;margin-bottom:8px">${pic([0, 1, 4, 5, 2, 3][i])}</div>${t}</a>`).join('')}</div></section>
  <section id="fs" class="mt-12" style="background:#111;color:#fff"><div class="w py-10"><div class="flex flex-wrap items-center justify-between gap-3 mb-6"><div class="flex items-center gap-3"><span style="color:var(--y)">${ic('bolt', 28)}</span><div><h2 class="h2">Flash Sale</h2><div class="text-xs" style="color:#bbb">Kemasan favorit, harga lebih istimewa. Hari ini saja.</div></div></div><div class="flex items-center gap-2 text-xs">Berakhir dalam ${['h', 'm', 's'].map(x => `<b id="cd${x}" class="rounded px-2 py-1" style="background:var(--y);color:#111;font-size:15px">00</b>`).join('')}<a class="ml-3 font-semibold underline" onclick="S.cat='Semua';S.pf=1;go('cat')">Lihat Semua Promo</a></div></div><div class="g4">${[0, 1, 2, 3].map(i => `<div style="color:#111">${pc(P[i], i, 1)}</div>`).join('')}</div></div></section>
  <section class="w mt-12"><div class="eb mb-2">Dipilih untuk usaha Anda</div><h2 class="h2">Kemasan tepat, kesan yang melekat.</h2><p class="mu my-2">Eceran untuk mulai. Grosir untuk tumbuh. Pilih ukuran dan ketebalan yang Anda butuhkan.</p><div class="flex gap-2 flex-wrap my-5">${Object.keys(grp).map(t => `<button class="bt ${S.tab == t ? 'k' : 'o'}" style="height:34px;padding:0 14px;font-size:13px" onclick="S.tab='${t}';rn()">${t == 'Semua' ? 'Semua Produk' : t}</button>`).join('')}</div><div class="g4">${L.map(([p, i]) => pc(p, i)).join('')}</div><div class="text-center mt-6"><button class="bt o" onclick="S.cat='Semua';go('cat')">Jelajahi Semua Kemasan →</button></div><div class="c p-3 mt-5 text-[13px] flex gap-2 items-center">${ic('gift', 16)} Butuh lebih dari 100 pak? Dapatkan penawaran khusus untuk bisnis Anda. <a class="font-semibold underline" onclick="modalRFQ()">Hubungi Tim Grosir</a></div></section>
  <section class="w mt-14"><div class="eb mb-2">Panduan Kemasan</div><div class="flex justify-between items-end mb-5 gap-3 flex-wrap"><h2 class="h2">Kenali kemasannya. Kembangkan usahanya.</h2><a class="text-[13px] font-semibold" style="color:var(--g)" onclick="modalInfo('Tips & Edukasi')">Lihat Semua Panduan →</a></div><div class="g3">${EDU.map((e, idx) => `<a class="c p-4 flex flex-col gap-2" onclick="modalEdu(${idx})"><div class="th mb-1" style="height:140px">${pic(e.img)}</div><span class="eb">${e.tag}</span><b style="font-size:15px">${e.title}</b><p class="mu text-xs leading-5">${e.desc}</p><span class="text-xs font-semibold mt-auto pt-2" style="color:var(--g)">Baca panduan →</span></a>`).join('')}</div></section>
  <section class="w mt-12"><div class="c p-6 gh" style="background:var(--sf);gap:28px"><div><div class="eb mb-2">Kualitas &amp; Kejernihan</div><h2 class="h2 mb-2">Detail kecil. Dampak besar.</h2><p class="mu text-[13px] leading-6 mb-4">Setiap lembar plastik melewati kontrol kualitas untuk memastikan kejernihan maksimal, potongan rapi, dan daya rekat lem yang konsisten.</p><button class="bt o" onclick="openDet(0)">Lihat Detail Material →</button></div><a class="th" style="height:220px;border-radius:10px" onclick="modalEdu(0)"><span class="lb" style="border:0;z-index:2">PREVIEW MATERIAL</span>${pic(8)}<span class="c flex items-center justify-center" style="position:absolute;width:48px;height:48px;border-radius:999px;background:#fff;z-index:2">${ic('play', 18)}</span></a></div></section>
  <section class="w mt-14"><div class="eb mb-2">Dipercaya Pelaku Usaha</div><h2 class="h2 mb-5">Tumbuh bersama, terkemas dengan baik.</h2><div class="g3">${TESTI.map(t => `<div class="c p-4 flex flex-col gap-2"><div class="th mb-1" style="height:120px">${pic(t.img)}</div><div style="color:var(--am);font-size:13px">★★★★★</div><p class="text-[13px] leading-5">"${t.text}"</p><div class="mt-auto pt-2 border-t hr text-xs"><b>${t.name}</b><div class="mu">${t.biz}</div></div></div>`).join('')}</div></section>
  <section class="w mt-14"><div class="c p-6 gh" style="background:#FBF7EC;border-color:#EDE4CC;gap:28px"><div><div class="eb mb-2">Siap Mulai Usaha?</div><h2 class="h2 mb-2">Peluang besar dimulai dari kemasan ini.</h2><p class="mu text-[13px] leading-6 mb-4">Mulai dari 1 pak atau langsung campur ukuran untuk harga grosir. Tim kami siap membantu kebutuhan kemasan bisnis Anda.</p><div class="flex gap-3 flex-wrap"><button class="bt k" onclick="S.cat='Semua';go('cat')">Belanja Sekarang</button><button class="bt o" onclick="modalRFQ()">Minta Penawaran</button></div></div><div class="th" style="height:200px;border-radius:10px;background:#F3EDE0">${pic(8)}</div></div></section>`;
}

// Katalog & Filter (termasuk rentang harga min-max)
const ftr = () => {
  const F = S.f, kw = (S.kw || '').trim().toLowerCase();
  const pmin = S.pmin !== '' ? Number(S.pmin) : null;
  const pmax = S.pmax !== '' ? Number(S.pmax) : null;
  return P.map((p, i) => [p, i]).filter(([p]) =>
    (S.cat == 'Semua' || p.c == S.cat) &&
    FG.every(([, k]) => !(F[k] && F[k].length) || F[k].includes(p[k])) &&
    (!S.pf || p.fl) &&
    (pmin === null || isNaN(pmin) || p.t[0] >= pmin) &&
    (pmax === null || isNaN(pmax) || p.t[0] <= pmax) &&
    (!kw || `${p.n} ${p.sp} ${p.c} ${p.s} ${p.m} mikron ${p.j} ${p.sl} ${p.l}`.toLowerCase().includes(kw))
  ).sort((a, b) => S.ps == 'lo' ? a[0].t[0] - b[0].t[0] : S.ps == 'hi' ? b[0].t[0] - a[0].t[0] : 0);
};
function tg(k, v) { const a = S.f[k] = S.f[k] || []; a.includes(v) ? a.splice(a.indexOf(v), 1) : a.push(v); S.cpage = 1; rn(); }
function resetCat() { S.f = {}; S.cat = 'Semua'; S.pf = 0; S.kw = ''; S.pmin = ''; S.pmax = ''; S.cpage = 1; rn(); }

function catInlineCalc() {
  const lb = Math.max(0, parseFloat($('#cat-sz-l')?.value) || 0);
  const pj = Math.max(0, parseFloat($('#cat-sz-p')?.value) || 0);
  const tb = Math.max(0, parseFloat($('#cat-sz-t')?.value) || 0);
  const jn = $('#cat-sz-j')?.value || 'semua';
  if (!lb || !pj) return tt('Masukkan lebar dan panjang barang terlebih dahulu');
  const reqW = +(lb + tb + 2).toFixed(1);
  const reqL = +(pj + tb + (jn === 'nonlem' ? 3 : 4)).toFixed(1);
  const match = AVAIL_SZ.find(x => x.w >= reqW && x.h >= reqL);
  const best = match ? match.s : '30×40';
  S.f = { s: [best] };
  if (jn === 'lem') S.f.l = ['Dengan Lem'];
  else if (jn === 'nonlem') S.f.l = ['Tanpa Lem'];
  S.cat = 'Semua';
  S.kw = '';
  S.cpage = 1;
  rn();
  tt(match ? `Menampilkan ukuran pas: ${best.replace('×', ' × ')} cm` : 'Ukuran > 30×40 cm, hubungi Admin untuk custom');
}

function cat() {
  const L = ftr();
  const logoCard = `<div class="p-4 mt-4 rounded-xl" style="background:#111;color:#fff"><div class="flex items-center gap-2 font-bold text-base">${ic('printer', 18)}<span>Cetak logo</span></div><p class="text-xs mt-1.5 mb-3" style="color:#ccc">Kemasan dengan logo usaha Anda.</p><button class="bt y" style="height:36px;padding:0 16px;font-size:12px" onclick="modalRFQ('logo')">Minta penawaran</button></div>`;
  const fl = `<div><aside class="c p-4 text-[13px]"><div class="flex justify-between"><b>Filter Produk</b><a class="font-semibold" style="color:var(--g)" onclick="resetCat()">Reset</a></div><div class="border-t hr my-3"></div><b class="mu text-xs">Kategori kemasan</b><div class="grid gap-2 my-3">${CAT.map(([k, t]) => `<label class="flex items-center gap-2"><input type="radio" name="kt" ${S.cat == k ? 'checked' : ''} onchange="S.cat='${k}';S.cpage=1;rn()"> ${t}</label>`).join('')}</div>${FG.map(([g, k, vs]) => `<div class="border-t hr pt-3 mt-3"><b class="text-xs">${g}</b><div class="grid gap-1.5 mt-2">${vs.map(v => `<label class="flex items-center gap-2"><input type="checkbox" ${(S.f[k] || []).includes(v) ? 'checked' : ''} onchange="tg('${k}','${v}')"> ${k == 'm' ? v + ' mikron' : v.replace('×', ' × ')}</label>`).join('')}</div></div>`).join('')}<div class="border-t hr pt-3 mt-3"><b class="text-xs">Rentang harga per pak</b><div class="grid gap-2 mt-2"><label class="text-xs mu">Minimum<input class="in mt-1" style="height:36px" type="number" min="0" placeholder="Rp0" value="${esc(S.pmin)}" onchange="S.pmin=this.value;rn()"></label><label class="text-xs mu">Maksimum<input class="in mt-1" style="height:36px" type="number" min="0" placeholder="Rp100.000" value="${esc(S.pmax)}" onchange="S.pmax=this.value;rn()"></label></div></div><div class="border-t hr pt-3 mt-3"><label class="flex items-center gap-2"><input type="checkbox" ${S.pf ? 'checked' : ''} onchange="S.pf=this.checked?1:0;rn()"> Hanya produk promo</label><label class="flex items-center gap-2 mt-1"><input type="checkbox" checked onchange="tt('Semua produk yang tampil stok tersedia')"> Stok tersedia</label></div><button class="bt y w-full mt-4" onclick="rn();tt('Filter diterapkan (${L.length} produk)')">Terapkan Filter</button><button class="bt o w-full mt-2" onclick="resetCat()">Reset Filter</button><div class="c p-3 mt-4 text-xs mu flex gap-2">${ic('gift', 16)} Belanja grosir? Harga otomatis lebih hemat mulai 5 pak.</div></aside>${M() ? '' : logoCard}</div>`;
  const sizeBox = `<div class="c ${M() ? 'p-4' : 'p-5'} mb-5"><b class="text-base">Cek ukuran yang pas</b><p class="mu text-xs mt-1 mb-3">Masukkan ukuran barang. Kami pilihkan plastik dengan kelonggaran ideal, sudah menghitung lipatan perekat.</p><div class="grid gap-2.5 items-end" style="grid-template-columns:${M() ? 'repeat(2,1fr)' : '1fr 1fr 1fr 1.2fr auto'}"><label class="text-xs font-semibold">Lebar barang<div class="relative mt-1"><input id="cat-sz-l" class="in" style="height:38px;padding-right:32px" type="number" min="1" placeholder="10"><span class="absolute right-3 top-2.5 text-xs mu">cm</span></div></label><label class="text-xs font-semibold">Panjang barang<div class="relative mt-1"><input id="cat-sz-p" class="in" style="height:38px;padding-right:32px" type="number" min="1" placeholder="15"><span class="absolute right-3 top-2.5 text-xs mu">cm</span></div></label><label class="text-xs font-semibold">Tebal <span class="mu font-normal">(opsional)</span><div class="relative mt-1"><input id="cat-sz-t" class="in" style="height:38px;padding-right:32px" type="number" min="0" placeholder="0"><span class="absolute right-3 top-2.5 text-xs mu">cm</span></div></label><label class="text-xs font-semibold">Jenis<select id="cat-sz-j" class="in mt-1" style="height:38px"><option value="semua">Semua</option><option value="lem">Dengan Lem (OPP)</option><option value="nonlem">Tanpa Lem / Ziplock</option></select></label><button class="bt y ${M() ? 'col-span-2' : ''}" style="height:38px;padding:0 18px" onclick="catInlineCalc()">Cek ukuran</button></div><div class="mt-3"><a class="text-xs font-semibold underline" style="color:var(--g)" onclick="modalInfo('Chat Admin')">Masih bingung? Tanya Admin via WA →</a></div></div>`;
  return `<section class="w"><p class="text-xs mu mt-8"><a onclick="go('home')">Beranda</a> / Katalog Kemasan</p><div class="eb mt-3">Dipilih untuk usaha Anda</div><h1 class="h2 mt-1" style="font-size:${M() ? 26 : 34}px">Semua kemasan</h1><p class="mu mt-2 mb-5 text-[13px]">Harga per pak. Ukuran ditulis lebar × panjang, dalam cm.</p>${sizeBox}${S.kw ? `<div class="c p-2.5 px-3 text-[13px] mb-4 flex justify-between items-center" style="background:var(--sf)"><span>Hasil pencarian untuk: <b>"${esc(S.kw)}"</b> (${L.length} produk)</span><a class="text-xs font-semibold" style="color:var(--g)" onclick="S.kw='';rn()">Hapus pencarian ×</a></div>` : ''}<div class="gc">${M() ? `<div><button class="bt y w-full" onclick="S.fo=!S.fo;rn()">Filter Produk ${S.fo ? '▴' : '▾'}</button>${S.fo ? '<div class="mt-3">' + fl + '</div>' : ''}</div>` : fl}<div><div class="flex justify-between items-center mb-4 text-[13px] mu"><span>Menampilkan ${L.length ? '1–' + L.length : '0'} dari ${P.length} produk</span><select class="in" style="width:190px;height:38px" aria-label="Urutkan" onchange="S.ps=this.value;rn()"><option value="pop" ${S.ps == 'pop' ? 'selected' : ''}>Urutkan: Paling Populer</option><option value="lo" ${S.ps == 'lo' ? 'selected' : ''}>Harga Terendah</option><option value="hi" ${S.ps == 'hi' ? 'selected' : ''}>Harga Tertinggi</option></select></div>${L.length ? `<div class="g4" style="${M() ? '' : 'grid-template-columns:repeat(3,1fr)'}">${L.map(([p, i]) => pc(p, i)).join('')}</div><div class="flex justify-center gap-2 mt-6">${['‹', 1, 2, 3, '…', 6, '›'].map(x => `<a class="ck ${x == S.cpage ? 'sn' : ''}" style="width:34px;height:34px" onclick="if(typeof ${typeof x === 'number' ? x : "'" + x + "'"}==='number'){S.cpage=${typeof x === 'number' ? x : 1};rn()}else{tt('Menampilkan halaman '+S.cpage)}">${x}</a>`).join('')}</div><p class="text-center mu text-xs mt-3">${P.length} pilihan kemasan aktif untuk setiap tahap usaha Anda.</p>` : `<div class="c p-8 text-center"><b>Belum ada produk yang cocok</b><p class="mu my-2">Kurangi satu filter atau ubah kata kunci pencarian.</p><button class="bt o" onclick="resetCat()">Reset Filter</button></div>`}${M() ? logoCard : ''}<div class="c p-3 mt-5 text-[13px] flex justify-between items-center gap-2 flex-wrap"><span>${ic('gift', 16)} Butuh lebih dari 100 pak?</span><a class="font-semibold underline" onclick="modalRFQ()">Hubungi Tim Grosir · 0812-8888-6720</a></div></div></div></section>`;
}

// Detail Produk Multi-Ukuran
function getSizes(idx) {
  if (idx === 0) return SZ;
  const p = P[idx], s = p.s.replace('×', ' × ') + ' cm';
  return [
    { k: s + ' (Standar)', st: 110, w: p.w },
    { k: s + ' (Sedang)', st: 76, w: +(p.w * 1.25).toFixed(2) },
    { k: s + ' (Besar)', st: 54, w: +(p.w * 1.5).toFixed(2) }
  ];
}
function detQ() { return S.qs[S.detIdx] || (S.qs[S.detIdx] = { 0: 4, 1: 3, 2: 3 }); }
const qd = (i, d) => { const q = detQ(), sz = getSizes(S.detIdx); q[i] = Math.max(0, Math.min(sz[i].st, q[i] + d)); rn(); };
function addAll() {
  const idx = S.detIdx, p = P[idx], sz = getSizes(idx), q = detQ(), baseNm = p.n.replace(/\s*\d+\s*×\s*\d+\s*cm$/, '');
  let added = 0;
  sz.forEach((z, i) => {
    const qty = q[i];
    if (!qty) return;
    added += qty;
    const nm = idx === 0 ? 'OPP Lem Tipis ' + z.k : baseNm + ' ' + z.k;
    const c = S.cart.find(x => x.n == nm);
    c ? c.q += qty : S.cart.push({ n: nm, sp: z.k + ' · ' + p.m + ' mikron', t: p.t, f: 'P' + idx, q: qty, w: z.w });
  });
  if (!added) return tt('Pilih minimal 1 pak terlebih dahulu');
  tt(added + ' pak ditambahkan ke keranjang');
  go('cart');
}
function zoomPic(v) { mdl(`<div class="c p-5 w-full" style="max-width:480px"><div class="flex justify-between items-center mb-3"><b>Detail Foto Kemasan</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div><div class="th" style="height:320px">${pic(v)}</div><button class="bt o w-full mt-3" onclick="cl()">Tutup</button></div>`); }

function det() {
  const idx = S.detIdx, p = P[idx], sz = getSizes(idx), q = detQ();
  const n = q[0] + q[1] + q[2], pr = tp(p.t, n), sub = pr * n;
  const w = sz.reduce((a, z, i) => a + z.w * q[i], 0);
  const nx = [5, 10, 50].find(t => t > n) || 50;
  const act = n >= 50 ? 3 : n >= 10 ? 2 : n >= 5 ? 1 : 0;
  const gal = [idx, (idx + 1) % 8, (idx + 4) % 8, (idx + 2) % 8];
  return `<section class="w"><p class="text-xs mu mt-8 mb-5"><a onclick="go('home')">Beranda</a> / <a onclick="go('cat')">Katalog</a> / ${p.n}</p><div class="gd"><div><div class="c p-4"><div class="th" style="height:${M() ? 260 : 380}px;cursor:pointer" onclick="zoomPic(${S.detImg})"><span class="lb" style="left:12px;top:12px;border:0">${p.bg || 'PILIHAN USAHA'}</span>${pic(S.detImg)}</div><div class="flex gap-2 mt-3">${gal.map(k => `<div class="th" style="height:60px;flex:1;cursor:pointer;${S.detImg === k ? 'outline:2px solid var(--g)' : ''}" onclick="S.detImg=${k};rn()">${pic(k)}</div>`).join('')}</div><p class="text-xs mu mt-2" style="cursor:pointer" onclick="zoomPic(${S.detImg})">⌕ Perbesar foto untuk melihat kejernihan &amp; detail perekat.</p></div><div class="c p-4 mt-4 flex gap-3 items-center text-[13px]"><div class="th" style="width:90px;height:60px">${pic(idx)}</div><div><b>Detail material ${p.j}</b><div class="mu">Bening, kuat, ${p.sl.toLowerCase()} seal, ${p.l.toLowerCase()}. Produk di dalam kemasan tidak termasuk.</div></div></div></div>
  <div class="c p-5"><div class="eb">Murah Plastic · ${p.c}</div><h1 class="h2 mt-1">${p.n}</h1><p class="text-xs mu my-2">★ ${p.r}</p><p class="mu text-[13px] mb-3">Kemasan ${p.j} berkualitas (${p.m} mikron) untuk kue kering, roti, fashion, dan kebutuhan usaha Anda.</p><div class="mb-3"><b style="font-size:24px">${R(pr)}</b> <span class="mu text-xs">/ pak · harga ${n} pak</span></div>
  <div class="flex justify-between text-xs mu px-2 mb-1"><span>Jumlah pembelian</span><span>Harga / pak</span></div>${[['1–4 pak'], ['5–9 pak'], ['10–49 pak'], ['≥ 50 pak']].map(([a], k) => `<div class="flex justify-between px-2 py-2 text-[13px] border ${k == act ? 'font-bold' : ''}" style="border-color:${k == act ? '#111' : 'var(--bd)'};background:${k == act ? 'var(--yl)' : '#fff'}"><span>${k == act ? '✓ ' : ''}${a}</span><span>${R(p.t[k])}</span></div>`).join('')}
  <b class="block mt-4 mb-2 text-[13px]">Spesifikasi produk</b><div class="c p-3 g3 text-[13px]" style="background:var(--sf);grid-template-columns:repeat(2,1fr)">${[['Ukuran Utama', p.s.replace('×', ' × ') + ' cm'], ['Ketebalan', p.m + ' mikron'], ['Tambahan Lem', p.l], ['Tipe Seal', p.sl + ' Seal'], ['Isi per Pack', '100 lembar']].map(([a, b]) => `<div><span class="mu text-xs">${a}</span><br><b>${b}</b></div>`).join('')}</div>
  <b class="block mt-4 text-[13px]">Pesan beberapa ukuran sekaligus</b><p class="mu text-xs mb-2">Masukkan jumlah pak untuk tiap ukuran (grosir campur).</p>${sz.map((z, i) => `<div class="c flex items-center justify-between p-2.5 mb-1.5 text-[13px] mrow"><b>${z.k}</b><span class="text-xs" style="color:var(--g)">● Stok (${z.st} pak)</span><div class="stp"><button class="st" aria-label="Kurangi" onclick="qd(${i},-1)">−</button><b style="width:26px;text-align:center">${q[i]}</b><button class="st" aria-label="Tambah" onclick="qd(${i},1)" style="color:var(--g)">+</button></div></div>`).join('')}
  <div class="p-3 mt-3 rounded-lg" style="background:var(--yl)"><div class="text-xs font-bold" style="color:var(--am)">HARGA GROSIR AKTIF · ${n} PAK</div><div class="text-xs my-1">${n >= 50 ? 'Tier harga termurah (≥ 50 pak) aktif!' : `${n} / ${nx} pak · tambah ${nx - n} pak ke harga berikutnya`}</div><div class="bar"><i style="width:${Math.min(n / nx * 100, 100)}%"></i></div><div class="text-xs mt-1" style="color:var(--am)">Ukuran berbeda dihitung bersama</div></div>
  <div class="c p-3 mt-3 flex justify-between items-end"><div class="text-xs mu">${n} pak · Estimasi berat ${(w * 1000).toFixed(0)} g (${D(w)} kg)<br>Subtotal grosir<br><span style="font-size:10px">*Berat estimasi pengiriman</span></div><b style="font-size:22px">${R(sub)}</b></div>
  <button class="bt gr w-full mt-3" onclick="addAll()" ${n ? '' : 'disabled style="opacity:.5"'}>Tambah Semua ke Keranjang</button><div class="text-xs mu mt-3">Dikirim dari Tangerang · Ke Depok JNE REG mulai Rp18.000<br>Estimasi tiba 30 Okt–1 Nov 2026<br>Butuh ukuran lain? <a class="underline font-semibold" onclick="modalInfo('Chat Admin')">Chat Admin · 0812-8888-6720</a></div></div></div>
  <div class="border-b hr mt-8 flex gap-5 text-[13px]">${['Deskripsi', 'Ulasan'].map(t => `<a class="py-2 ${S.dt == t ? 'font-bold border-b-2' : 'mu'}" style="border-color:#111" onclick="S.dt='${t}';rn()">${t == 'Ulasan' ? 'Ulasan (248)' : 'Deskripsi Produk'}</a>`).join('')}</div>
  ${S.dt == 'Deskripsi' ? `<h2 class="h2 mt-6 mb-2">Bening, rapi, siap menemani usaha.</h2><p class="mu mb-4" style="line-height:1.7">${p.n} membantu produk Anda tampil bersih tanpa menutupi detailnya. Cocok untuk aneka kue kering, roti, fashion, stationery, dan aksesori.</p><div class="c p-4 text-[13px]"><b>Spesifikasi produk</b>${[['Material', p.j + ' bening'], ['Ukuran badan', p.s.replace('×', ' × ') + ' cm'], ['Ketebalan', p.m + ' mikron'], ['Penutup', p.l + ' (' + p.sl + ' Seal)'], ['Isi & berat', '100 lembar / pak · ±' + Math.round(p.w * 1000) + ' g']].map(([a, b]) => `<div class="flex justify-between py-2 border-b hr"><span class="mu">${a}</span><span>${b.replace('&', '&amp;')}</span></div>`).join('')}</div>` : `<h2 class="h2 mt-6 mb-3">Dipercaya pelaku usaha.</h2><p class="mb-3"><b style="font-size:30px">4,9</b> <span style="color:var(--am)">★★★★★</span> <span class="mu text-xs">248 ulasan · Pembelian terverifikasi</span></p>${[['Rina A.', 'Kemasan bening dan lemnya kuat. Pas untuk usaha saya, sudah repeat order.'], ['Dewi S.', 'Isi sesuai, ukuran rapi. Ambil 10 pak campur ukuran jadi lebih hemat untuk stok toko.']].map(([a, b]) => `<div class="c p-3 mb-2 text-[13px]"><div class="flex justify-between"><b>${a} <span style="color:var(--g);font-weight:500">✓ Terverifikasi</span></b><span class="mu">20 Okt 2026</span></div><div style="color:var(--am)">★★★★★</div>${b}<div class="mu text-xs mt-1">Varian ${p.s.replace('×', ' × ')} cm · ${p.m} mikron</div></div>`).join('')}`}
  <h2 class="h2 mt-10 mb-4">Lengkapi kebutuhan kemasan Anda.</h2><div class="g4">${[0, 1, 2, 3].map(i => pc(P[i], i)).join('')}</div></section>${M() ? `<div class="stk"><div class="text-xs mu">${n} pak · ${D(w)} kg<br><b style="color:#111;font-size:15px">${R(sub)}</b></div><button class="bt gr" onclick="addAll()">Tambah Semua</button></div>` : ''}`;
}

// Keranjang, Voucher, Checkout & Pembayaran BCA -> WhatsApp
const cq = (i, d) => { S.cart[i].q += d; if (S.cart[i].q < 1) S.cart.splice(i, 1); rn(); };
function sm(btn) {
  const t = T(), pr = S.vo ? getPromo(S.vc) : null;
  const r = (a, b) => `<div class="flex justify-between py-1.5 text-[13px]"><b>${a}</b><span class="mu">${b}</span></div>`;
  return `<div class="c p-5"><b class="text-base">${btn == 'chk' ? 'Voucher &amp; ringkasan' : 'Ringkasan belanja'}</b>${btn == 'chk' ? `<div class="mt-3"><div class="mu text-xs mb-1">Kode voucher (MUPABARU / GROSIR50 / ONGKIR10)</div><div class="flex gap-2"><input id="vc-chk" class="in" aria-label="Kode voucher" value="${esc(S.vc)}" onchange="S.vc=this.value.trim().toUpperCase()" onkeydown="if(event.key==='Enter'){S.vc=this.value.trim().toUpperCase();av()}"><button class="bt o" style="height:44px;padding:0 14px" onclick="S.vc=$('#vc-chk').value.trim().toUpperCase();av()">Pakai</button></div></div>` : ''}${pr && (t.v || t.vShip) ? `<div class="c p-3 my-3 text-[13px] flex gap-2">${ic('gift', 16)} ✓ ${pr.code} diterapkan · ${pr.desc}</div>` : '<div class="my-3"></div>'}<label class="flex items-center gap-2 text-[13px] mb-2"><input type="checkbox" ${S.pt ? 'checked' : ''} onchange="S.pt=this.checked?1:0;rn()"> Tukar 500 poin (Rp25.000) · saldo ${S.pt ? '750' : '1.250'} poin</label>${r('Subtotal (' + t.n + ' pak)', R(t.sub))}${t.v && pr ? r('Diskon ' + pr.code, '−' + R(t.v)) : ''}${t.p ? r('Tukar poin', '−' + R(t.p)) : ''}${r('Ongkos kirim · ' + (S.sh == 18000 ? 'JNE REG' : 'J&T EZ') + (t.vShip ? ' (Subsidi ' + pr.code + ')' : ''), R(t.sh))}<div class="flex justify-between items-center border-t hr pt-3 mt-2"><b class="text-[13px]">Total pembayaran</b><b style="font-size:24px">${R(t.tot)}</b></div><p class="text-xs mu my-2">Pembayaran aman · Harga sudah termasuk pajak.</p>${btn == 'cart' ? `<button class="bt y w-full" onclick="go('chk')">Lanjut Checkout (${S.cart.length} Produk)</button><p class="text-xs mu mt-3">Estimasi ongkir ke Depok. Alamat dan kurir dapat diubah saat checkout.</p>` : btn == 'chk' ? `<label class="flex gap-2 text-[13px] my-3"><input type="checkbox" id="tm" ${S.ok ? 'checked' : ''} onchange="S.ok=this.checked"> Saya menyetujui Syarat &amp; Ketentuan serta Kebijakan Privasi Murah Plastic.</label><button class="bt y w-full" onclick="place()">Buat Pesanan · ${R(t.tot)}</button><p class="text-xs mu mt-3">Pesanan diproses setelah pembayaran terverifikasi Admin. Data di layar ini merupakan contoh.</p>` : ''}</div>`;
}
function av() {
  const t = T(), pr = getPromo(S.vc);
  S.vo = !!pr;
  tt(pr ? (t.sub >= pr.min ? `Voucher ${pr.code} diaktifkan!` : `Voucher ${pr.code} berlaku min. belanja ${R(pr.min)}`) : 'Kode voucher tidak dikenal (coba MUPABARU, GROSIR50, ONGKIR10)');
  rn();
}
function place() {
  if (!S.cart.length) return tt('Keranjang masih kosong');
  if (!$('#tm').checked) return tt('Centang persetujuan Syarat & Ketentuan dulu');
  const t = T();
  const oid = 'MP-261215-' + String(Math.floor(1000 + Math.random() * 9000));
  S.lastOrder = oid;
  O.unshift({
    id: oid,
    st: 'Menunggu',
    d: '15 Des 2026',
    t: t.tot,
    kurir: S.courier || 'JNE REG',
    resi: '',
    it: S.cart.map(c => [c.n, c.q])
  });
  IN.unshift({
    id: oid,
    n: S.ad.nm,
    wa: S.ad.wa,
    addr: `${S.ad.al}, ${S.ad.kc}, ${S.ad.kt}, ${S.ad.pv} ${S.ad.pos}`,
    items: S.cart.map(c => ({ name: c.n, size: c.sp, qty: c.q })),
    sub: t.sub,
    ongkir: t.sh,
    kurir: S.courier || 'JNE REG',
    berat: +Math.max(0.5, t.w).toFixed(1),
    t: t.tot,
    st: 'Perlu Verifikasi Bayar',
    resi: '',
    pickup: '',
    date: '15 Des 2026 · Baru saja'
  });
  S.sel = 0;
  go('cfm');
}

function cart() {
  const t = T(), e = !S.cart.length;
  return `<section class="w">${stp(1)}<h1 class="h2" style="font-size:${M() ? 28 : 36}px">Keranjang belanja Anda.</h1><p class="mu my-3">${S.cart.length} produk pilihan · ${t.n} pak untuk kebutuhan usaha Anda.</p><div class="g2 mt-6"><div>${e ? `<div class="c p-8 text-center"><b>Keranjang masih kosong</b><p class="mu my-2">Pilih kemasan di katalog untuk mulai belanja.</p><button class="bt y" onclick="go('cat')">Lihat katalog</button></div>` : `<div class="flex justify-between items-center pb-3 border-b hr text-xs mu"><span>Pilih Semua (${S.cart.length})</span><a class="underline" onclick="S.cart=[];rn();tt('Keranjang dikosongkan')">Hapus semua</a></div>` + S.cart.map((c, i) => `<div class="py-4 border-b hr"><div class="flex gap-4"><div class="th cth" style="width:92px;height:80px">${pic(pv(c))}</div><div class="flex-1 min-w-0"><b>${c.n}</b><div class="mu text-xs my-1">${c.sp}<br>100 lembar / pak</div><div class="text-[13px] mu mb-2">${R(un(c))} × ${c.q} pak</div><div class="stp"><button class="st" aria-label="Kurangi" onclick="cq(${i},-1)">−</button><b style="width:30px;text-align:center">${c.q}</b><button class="st" aria-label="Tambah" onclick="cq(${i},1)">+</button></div></div><a onclick="cq(${i},-999)" aria-label="Hapus">${ic('trash')}</a></div><div class="flex justify-between text-[13px] mt-2"><b>Subtotal produk</b><span class="mu">${R(un(c) * c.q)}</span></div></div>`).join('') + (t.hemat ? `<div class="c p-3 my-4 text-[13px] flex gap-2">${ic('gift', 16)} ✓ Harga grosir aktif! Anda hemat ${R(t.hemat)} dibandingkan harga satuan untuk semua produk.</div>` : '') + `<div class="c p-4 mb-4"><b class="text-base">Catatan untuk penjual</b><div class="mu text-xs my-1">Opsional</div><input class="in" aria-label="Catatan" placeholder="Mohon cek jumlah dan kemas dengan rapi."></div><a class="text-[13px] flex gap-2 mb-6" onclick="go('cat')">← Tambah kemasan lainnya</a>`}</div><div>${e ? '' : `<div class="c p-5 mb-4"><b class="text-base">Voucher belanja</b><div class="mu text-xs my-2">Kode voucher (MUPABARU / GROSIR50 / ONGKIR10)</div><input id="vc-cart" class="in mb-2" aria-label="Kode voucher" value="${esc(S.vc)}" onchange="S.vc=this.value.trim().toUpperCase()" onkeydown="if(event.key==='Enter'){S.vc=this.value.trim().toUpperCase();av()}"><button class="bt o w-full" onclick="S.vc=$('#vc-cart').value.trim().toUpperCase();av()">${S.vo && getPromo(S.vc) ? 'Voucher ' + S.vc + ' Digunakan ✓' : 'Pakai Voucher'}</button><p class="text-xs mu mt-2">Gunakan MUPABARU, GROSIR50, atau ONGKIR10 pada subtotal produk.</p></div>${sm('cart')}`}</div></div><h2 class="h2 mt-12 mb-4">Masih ada yang dibutuhkan?</h2><div class="g4">${[0, 1, 2, 3].map(i => pc(P[i], i)).join('')}</div></section>${M() ? `<div class="stk"><div class="text-xs mu">Total pembayaran<br><b style="color:#111;font-size:16px">${R(t.tot)}</b></div><button class="bt y" onclick="go('chk')">Checkout (${S.cart.length})</button></div>` : ''}`;
}

const fld = (l, k, x = '') => `<div class="${x}"><div class="text-[13px] mb-1">${l}</div><input class="in" aria-label="${l}" value="${esc(S.ad[k])}" onchange="S.ad['${k}']=this.value"></div>`;
function chk() {
  const t = T();
  return `<section class="w">${stp(2)}<h1 class="h2" style="font-size:${M() ? 28 : 36}px">Selangkah lagi, siap dikemas.</h1><p class="mu my-3">Lengkapi pengiriman dan pilih pembayaran untuk menyelesaikan pesanan.</p><div class="g2 mt-6"><div class="grid gap-5">
  <div class="c p-5 grid gap-3"><b class="text-base">1. Informasi kontak</b><p class="text-xs mu">Informasi pesanan akan dikirim ke email &amp; WhatsApp Anda.</p>${fld('Alamat email *', 'em')}${fld('Nomor WhatsApp *', 'wa')}</div>
  <div class="c p-5 grid gap-3"><b class="text-base">2. Alamat pengiriman</b><div class="gh" style="gap:12px;grid-template-columns:${M() ? '1fr' : '1fr 1fr'}">${fld('Nama penerima *', 'nm')}${fld('Nama usaha (opsional)', 'us')}</div>${fld('Alamat lengkap *', 'al')}${fld('Provinsi *', 'pv')}<div class="gh" style="gap:12px;grid-template-columns:${M() ? '1fr' : '1fr 1fr'}">${fld('Kota / Kabupaten *', 'kt')}${fld('Kode pos *', 'pos')}</div>${fld('Kecamatan / Kelurahan *', 'kc')}${fld('Catatan pengiriman', 'ct')}<label class="text-[13px] flex gap-2"><input type="checkbox" checked> Simpan alamat untuk belanja berikutnya</label></div>
  <div class="c p-5"><b class="text-base">3. Metode pengiriman</b><p class="text-xs mu my-2">Dari Tangerang · Berat total ±${t.w.toFixed(1).replace('.', ',')} kg (dibulatkan ${Math.ceil(t.w)} kg)</p>${[['JNE REG', 18000], ['J&T EZ', 20000]].map(([a, b]) => `<label class="c flex items-center gap-3 p-3 mb-2 text-[13px]"><input type="radio" name="kr" ${S.sh == b ? 'checked' : ''} onchange="S.sh=${b};rn()"><span class="flex-1"><b>${a.replace('&', '&amp;')}</b><br><span class="mu text-xs">Estimasi tiba 30 Okt–1 Nov 2026</span></span>${R(b)}</label>`).join('')}<p class="text-xs mu">Hanya kurir reguler. COD tidak tersedia.</p></div>
  <div class="c p-5"><b class="text-base">4. Metode pembayaran</b>${[['BCA', 'Transfer manual Bank BCA', 'Konfirmasi bukti transfer langsung lewat chat WhatsApp Admin.'], ['QRIS', 'QRIS / Transfer Instan (Simulasi)', 'Tersedia juga pembayaran manual BCA untuk verifikasi cepat.']].map(([k, title, desc]) => `<label class="c flex items-start gap-3 p-3 mt-2 text-[13px]"><input type="radio" name="pay" ${S.pay == k ? 'checked' : ''} onchange="S.pay='${k}';rn()" style="margin-top:3px"><span><b>${title}</b><div class="mu text-xs mt-1">${desc}</div></span></label>`).join('')}</div></div>
  <div class="grid gap-4"><div class="c p-5"><b class="text-base">Pesanan Anda (${S.cart.length} produk)</b>${S.cart.map(c => `<div class="flex gap-3 mt-3"><div class="th" style="width:72px;height:60px">${pic(pv(c))}</div><div class="text-[13px]"><b>${c.n}</b><div class="mu text-xs">${c.sp} · 100 lembar / pak</div><div class="mu text-xs">${R(un(c))} × ${c.q} pak</div></div></div><div class="flex justify-between text-[13px] border-b hr pb-2 mt-1"><b>Jumlah</b><span class="mu">${R(un(c) * c.q)}</span></div>`).join('')}<a class="text-xs block mt-3" onclick="go('cart')">Ubah keranjang →</a></div>${sm('chk')}<p class="text-xs mu flex gap-2">${ic('shield', 16)} Informasi Anda aman. Bantuan pesanan: 0812-8888-6720.</p></div></div></section>${M() ? `<div class="stk"><div class="text-xs mu">Total pembayaran<br><b style="color:#111;font-size:16px">${R(t.tot)}</b></div><button class="bt y" onclick="place()">Buat Pesanan</button></div>` : ''}`;
}

function wm() {
  const t = T(), pr = S.vo ? getPromo(S.vc) : null;
  return `Halo Admin Murah Plastik, saya ingin konfirmasi pembayaran.\n\nNo. pesanan: MP-261028-1042\nNama: ${S.ad.nm}${S.ad.us ? ' (' + S.ad.us + ')' : ''}\nWhatsApp: ${S.ad.wa}\nAlamat: ${S.ad.al}, ${S.ad.kc}, ${S.ad.kt} ${S.ad.pos}\n\nPesanan:\n${S.cart.map(c => '- ' + c.n + ': ' + c.q + ' pak (' + R(un(c) * c.q) + ')').join('\n')}\n\nSubtotal: ${R(t.sub)}${t.v && pr ? '\nDiskon ' + pr.code + ': -' + R(t.v) : ''}${t.p ? '\nTukar Poin: -' + R(t.p) : ''}\nKurir: ${S.sh == 18000 ? 'JNE REG' : 'J&T EZ'} (${R(t.sh)})\nTotal transfer BCA: ${R(t.tot)}\n\nBukti transfer BCA saya kirim di chat ini. Terima kasih.`;
}
function wa() {
  mdl(`<div class="c p-5 max-w-md w-full"><div class="flex justify-between items-center mb-1"><b>Pratinjau pesan WhatsApp</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:20px">×</button></div><p class="mu text-xs mb-2">Ke Admin Murah Plastik · 0812-8888-6720</p><div class="wa">${esc(wm())}</div><p class="mu text-xs my-2">Lampirkan foto bukti transfer langsung di chat WhatsApp.</p><div class="flex gap-2 flex-wrap"><a class="bt gr flex items-center justify-center flex-1" target="_blank" rel="noopener" href="https://wa.me/6281288886720?text=${encodeURIComponent(wm())}">Buka WhatsApp</a><button class="bt o" onclick="cpText(wm(),'Pesan WhatsApp berhasil disalin')">Salin Pesan</button><button class="bt o" onclick="cl()">Tutup</button></div></div>`);
}
function cpText(txt, msg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(() => tt(msg)).catch(() => cpFallback(txt, msg));
  } else { cpFallback(txt, msg); }
}
function cpFallback(txt, msg) {
  const ta = document.createElement('textarea');
  ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch (e) { }
  document.body.removeChild(ta); tt(msg);
}
const cp = () => cpText('1234567890', 'Nomor rekening berhasil disalin');

function cfm() {
  const t = T(), pr = S.vo ? getPromo(S.vc) : null;
  return `<section class="w">${stp(3)}<div class="c p-6 mb-5"><div class="c flex items-center justify-center mb-4" style="width:56px;height:56px">${ic('box', 26)}</div><h1 class="h2" style="font-size:${M() ? 26 : 34}px">Terima kasih, ${esc(S.ad.nm.split(' ')[0])}. Pesanan Anda diterima.</h1><p class="mu my-2">Selesaikan pembayaran agar kami dapat menyiapkan kemasan pilihan Anda.</p><p class="text-[13px] font-semibold">◷ Menunggu Pembayaran</p><p class="text-xs mu mt-2">No. pesanan MP-261028-1042 · 28 Oktober 2026</p></div><div class="g2"><div class="grid gap-5"><div class="c p-5"><b class="text-base">Selesaikan pembayaran Anda</b><div class="flex justify-between items-center mt-3"><b style="font-size:20px">BCA</b><span class="mu text-xs">Transfer manual</span></div><div class="p-4 my-3 rounded-lg flex flex-wrap justify-between items-center gap-3" style="background:var(--sf)"><div><div class="mu text-xs">Nomor rekening</div><div style="font-size:26px;font-weight:800;letter-spacing:.02em">1234 567 890</div><div class="text-xs mt-1">Atas nama MUPA Group (nomor contoh)</div></div><button class="bt o" style="height:38px" onclick="cp()">Salin No. Rekening</button></div><div class="flex justify-between items-center mb-3"><b class="text-[13px]">Total yang harus ditransfer</b><b style="font-size:22px">${R(t.tot)}</b></div><div class="c p-3 text-[13px] flex gap-2">${ic('gift', 16)}<span>Bayar sebelum 29 Oktober 2026, 14.32 WIB.<br>Sisa waktu pembayaran: 23 jam 59 menit</span></div><div class="border-t hr mt-4 pt-4 text-[13px]"><b>Cara bayar</b><p class="mu mt-2" style="line-height:1.8">1. Transfer ke rekening BCA di atas.<br>2. Pastikan nama &amp; jumlah ${R(t.tot)} sudah sesuai.<br>3. Simpan bukti transfer.<br>4. Kirim bukti transfer ke chat WhatsApp Admin dengan tombol di bawah.</p></div></div>
  <div class="c p-5"><b class="text-base">Perjalanan pesanan</b>${[['✓', 'Pesanan dibuat', '28 Okt 2026 · 14.32 WIB'], ['◉', 'Menunggu pembayaran', 'Bayar untuk memulai proses pengemasan'], ['○', 'Dikemas & dikirim', 'Nomor resi tersedia setelah paket dikirim']].map(([a, b, c]) => `<div class="flex gap-3 mt-3 text-[13px]"><span>${a}</span><div><b>${b.replace('&', '&amp;')}</b><div class="mu">${c}</div></div></div>`).join('')}</div>
  <div class="flex gap-3 flex-wrap"><button class="bt gr" style="flex:2;min-width:240px" onclick="wa()">Konfirmasi &amp; Kirim Bukti Transfer via WhatsApp</button><button class="bt o" style="flex:1" onclick="go('cat')">Lanjut Belanja</button></div></div><div class="grid gap-4"><div class="c p-5"><b class="text-base">Ringkasan pesanan</b>${S.cart.map(c => `<div class="flex justify-between text-[13px] mt-3"><span>${c.n}<br><span class="mu text-xs">${R(un(c))} × ${c.q} pak</span></span><span>${R(un(c) * c.q)}</span></div>`).join('')}<div class="border-t hr mt-3 pt-2 text-[13px]">${[['Subtotal (' + t.n + ' pak)', R(t.sub)], t.v && pr ? ['Diskon ' + pr.code, '−' + R(t.v)] : 0, t.p ? ['Tukar poin', '−' + R(t.p)] : 0, ['Ongkos kirim' + (t.vShip ? ' (Subsidi ' + pr.code + ')' : ''), R(t.sh)]].filter(Boolean).map(([a, b]) => `<div class="flex justify-between py-1"><b>${a}</b><span class="mu">${b}</span></div>`).join('')}<div class="flex justify-between items-center pt-2"><b>Total pembayaran</b><b style="font-size:22px">${R(t.tot)}</b></div></div></div><div class="c p-5 text-[13px]"><b class="text-base">Dikirim ke</b><p class="mt-3"><b>${esc(S.ad.nm)} · ${esc(S.ad.wa)}</b></p><p class="mu" style="line-height:1.7">${esc(S.ad.us)}<br>${esc(S.ad.al)}<br>${esc(S.ad.kc)}, ${esc(S.ad.kt)}<br>${esc(S.ad.pv)} ${esc(S.ad.pos)}</p><div class="flex justify-between border-t hr mt-3 pt-3"><b>Kurir</b><span class="mu">${S.sh == 18000 ? 'JNE REG' : 'J&amp;T EZ'} · ${R(S.sh)}</span></div></div></div></div></section>${M() ? `<div class="stk"><button class="bt o" onclick="cp()">Salin No. Rekening</button><button class="bt gr" onclick="wa()">Kirim Bukti via WA</button></div>` : ''}`;
}

// Akun Pelanggan
const SN = ['Pesanan dibuat', 'Pembayaran terverifikasi', 'Dikemas', 'Dikirim', 'Tiba'], DN = { Menunggu: 1, Dikemas: 3, Dikirim: 4, Selesai: 5 };
function rep(i) {
  O[i].it.forEach(([n, q]) => {
    const k = P.findIndex(x => x.n == n), p = P[k] || P[0], c = S.cart.find(x => x.n == n);
    c ? c.q += q : S.cart.push({ n, sp: p.s.replace('×', ' × ') + ' cm · ' + p.m + ' mikron', t: p.t, f: 'P' + (k < 0 ? 0 : k), q, w: p.w });
  });
  tt('Item pesanan ditambahkan ke keranjang');
  go('cart');
}
function modalInvoice(i) {
  const o = O[i];
  mdl(`<div class="c p-5 w-full" style="max-width:480px"><div class="flex justify-between items-center mb-3"><div><b class="text-base">Invoice ${o.id}</b><div class="text-xs mu">${o.d} · Status: ${o.st}</div></div><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div><div class="p-3 rounded-lg mb-3 text-[13px]" style="background:var(--sf)"><b>Murah Plastik by MUPA Group</b><br><span class="mu text-xs">Kepada: ${esc(S.ad.nm)} (${esc(S.ad.us)}) · ${esc(S.ad.kt)}</span></div><table class="tbl mb-3"><tr><th>Produk</th><th>Qty</th><th>Harga</th></tr>${o.it.map(([n, q]) => `<tr><td>${n}</td><td>${q} pak</td><td>${R(Math.round(o.t / o.it.length))}</td></tr>`).join('')}</table><div class="flex justify-between items-center border-t hr pt-3 mb-4"><b>Total Pembayaran</b><b style="font-size:20px">${R(o.t)}</b></div><div class="flex gap-2"><button class="bt y flex-1" onclick="window.print()">Cetak / Unduh PDF</button><button class="bt o" onclick="cl()">Tutup</button></div></div>`);
}
function modalRetur(i) {
  const o = O[i];
  mdl(`<div class="c p-5 w-full" style="max-width:440px"><div class="flex justify-between items-center mb-3"><b class="text-base">Ajukan Retur / Refund · ${o.id}</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div><div class="grid gap-2.5 text-[13px]"><label>Alasan Pengajuan<select id="rt-al" class="in mt-1"><option>Barang rusak / kemasan bocor</option><option>Ukuran tidak sesuai pesanan</option><option>Jumlah pak kurang</option><option>Lainnya</option></select></label><label>Solusi yang Diinginkan<select id="rt-sol" class="in mt-1"><option>Kirim ulang barang pengganti</option><option>Refund dana ke rekening BCA</option></select></label><label>Detail Kendala<input id="rt-dt" class="in mt-1" placeholder="Jelaskan kondisi barang yang diterima…"></label></div><div class="flex gap-2 mt-4"><button class="bt gr flex-1" onclick="submitRetur(${i})">Kirim Pengajuan</button><button class="bt o" onclick="cl()">Batal</button></div></div>`);
}
function submitRetur(i) {
  const o = O[i], al = $('#rt-al').value, sol = $('#rt-sol').value, dt = $('#rt-dt').value.trim();
  if (!dt) return tt('Mohon isi detail kendala terlebih dahulu');
  S.ret[o.id] = { al, sol, dt };
  cl(); rn(); tt('Pengajuan retur ' + o.id + ' terkirim ke Admin');
}

function acc() {
  const L = O.map((o, i) => [o, i]).filter(([o]) => S.otab == 'Semua' || o.st == S.otab), o = O[S.sel], dn = DN[o.st];
  return `<section class="w py-8"><h1 class="h2 mb-4">Akun pelanggan</h1><div class="c p-5 mb-5 flex flex-wrap justify-between gap-4 items-center"><div><b class="text-lg">${esc(S.ad.nm)}</b><p class="mu text-[13px]">${esc(S.ad.us)} · Membership Silver</p></div><div class="text-[13px]"><span class="mu">Saldo poin</span><br><b style="font-size:22px">${S.pt ? '750' : '1.250'} poin</b> <span class="mu text-xs">(setara ${S.pt ? 'Rp37.500' : 'Rp62.500'})</span></div><div style="min-width:220px"><div class="bar"><i style="width:62%"></i></div><p class="mu text-xs mt-1">Belanja Rp1,9 jt lagi untuk naik ke Gold</p></div></div><div class="flex gap-2 flex-wrap mb-4">${['Semua', 'Menunggu', 'Dikemas', 'Dikirim', 'Selesai'].map(t => `<button class="bt ${S.otab == t ? 'k' : 'o'}" style="height:34px;padding:0 14px;font-size:13px" onclick="S.otab='${t}';rn()">${t}</button>`).join('')}</div><div class="g2"><div>${L.length ? L.map(([x, i]) => `<div class="c p-4 mb-3" style="${i == S.sel ? 'border-color:#111' : ''}"><div class="flex justify-between"><b>${x.id}</b><span class="text-xs font-bold px-2 py-0.5 rounded" style="background:${x.st == 'Menunggu' ? 'var(--yl)' : '#E8F7F0'}">${x.st}</span></div><p class="mu text-xs my-1">${x.d} · ${x.it.map(a => a[0] + ' (' + a[1] + ' pak)').join(', ')}</p><div class="flex flex-wrap items-center gap-2 mt-2"><b class="mr-2">${R(x.t)}</b><button class="bt o" style="height:34px;padding:0 12px;font-size:12px" onclick="S.sel=${i};rn();setTimeout(()=>$('#track-card')&&$('#track-card').scrollIntoView({behavior:'smooth',block:'nearest'}),30)">Lacak</button><button class="bt k" style="height:34px;padding:0 12px;font-size:12px" onclick="rep(${i})">Repeat Order</button><button class="bt o" style="height:34px;padding:0 12px;font-size:12px" onclick="modalInvoice(${i})">Unduh Invoice</button>${S.ret[x.id] ? `<span class="text-xs font-semibold" style="color:var(--g)">✓ Retur diajukan</span>` : (x.st == 'Dikirim' || x.st == 'Selesai' ? `<a class="text-xs underline" onclick="modalRetur(${i})">Ajukan Retur / Refund</a>` : '')}</div></div>`).join('') : `<div class="c p-8 text-center mu">Belum ada pesanan dengan status ini.</div>`}</div><div id="track-card" class="c p-5"><b class="text-base">Pelacakan ${o.id}</b><div class="text-xs mu mt-1">${o.d} · Status: <b>${o.st}</b></div>${SN.map((s, i) => `<div class="flex items-center gap-3 mt-3 text-[13px]"><span class="ck ${i < dn ? 'sn' : ''}">${i < dn ? '✓' : ''}</span><span class="${i < dn ? 'font-bold' : 'mu'}">${s}</span></div>`).join('')}${dn >= 4 ? '<p class="mu text-xs mt-4">JNE REG · Resi: <b>JNE0012345678</b></p>' : ''}</div></div></section>`;
}

// Halaman Login & Register (Dummy Interaktif)
function doLogin() {
  const em = $('#in-lg-em')?.value.trim();
  if (!em) return tt('Masukkan email atau nomor WhatsApp');
  S.loggedIn = true;
  tt('Selamat datang kembali, ' + S.ad.nm.split(' ')[0] + '!');
  go('acc');
}
function login() {
  return `<section class="w py-12"><div class="c p-6 mx-auto" style="max-width:440px"><div class="eb mb-2">Akun Pelanggan</div><h1 class="h2 mb-2" style="font-size:28px">Masuk ke Murah Plastik</h1><p class="mu text-[13px] mb-5">Masuk untuk melacak pesanan, melihat riwayat grosir, dan menukar poin member.</p><div class="grid gap-3 text-[13px]"><label>Email atau No. WhatsApp<input id="in-lg-em" class="in mt-1" value="${esc(S.ad.em)}" placeholder="contoh@email.com / 0812..."></label><label>Kata Sandi<input id="in-lg-pw" class="in mt-1" type="password" value="••••••••" onkeydown="if(event.key==='Enter')doLogin()"></label></div><button class="bt gr w-full mt-5" onclick="doLogin()">Masuk</button><button class="bt y w-full mt-2.5" onclick="S.loggedIn=true;tt('Masuk sebagai Akun Demo (Nadia Putri)');go('home')">Masuk sebagai Akun Demo</button><p class="text-center text-[13px] mu mt-4">Belum punya akun? <a class="font-semibold underline" style="color:var(--g)" onclick="go('reg')">Daftar sekarang</a></p></div></section>`;
}
function doReg() {
  const nm = $('#rg-nm')?.value.trim(), us = $('#rg-us')?.value.trim(), wa = $('#rg-wa')?.value.trim(), em = $('#rg-em')?.value.trim(), al = $('#rg-al')?.value.trim();
  if (!nm || !wa || !em) return tt('Lengkapi Nama, WhatsApp, dan Email');
  S.ad.nm = nm; if (us) S.ad.us = us; S.ad.wa = wa; S.ad.em = em; if (al) S.ad.al = al;
  S.loggedIn = true;
  tt('Pendaftaran berhasil! Selamat datang, ' + nm.split(' ')[0]);
  go('home');
}
function reg() {
  return `<section class="w py-10"><div class="c p-6 mx-auto" style="max-width:520px"><div class="eb mb-2">Buat Akun Baru</div><h1 class="h2 mb-2" style="font-size:28px">Daftar Akun Pelanggan</h1><p class="mu text-[13px] mb-5">Nikmati harga grosir campur, voucher pelanggan baru, dan pelacakan pesanan otomatis.</p><div class="grid gap-3 text-[13px]"><div class="gh" style="gap:12px;grid-template-columns:${M() ? '1fr' : '1fr 1fr'}"><label>Nama Lengkap *<input id="rg-nm" class="in mt-1" placeholder="Contoh: Siti Aminah"></label><label>Nama Usaha / Toko<input id="rg-us" class="in mt-1" placeholder="Contoh: Kue Berkah"></label></div><div class="gh" style="gap:12px;grid-template-columns:${M() ? '1fr' : '1fr 1fr'}"><label>Nomor WhatsApp *<input id="rg-wa" class="in mt-1" placeholder="0812-xxxx-xxxx"></label><label>Email *<input id="rg-em" class="in mt-1" placeholder="nama@email.com"></label></div><label>Alamat Lengkap Pengiriman<input id="rg-al" class="in mt-1" placeholder="Jl. Contoh No. 10, Kec/Kel, Kota"></label><label>Kata Sandi *<input id="rg-pw" class="in mt-1" type="password" placeholder="Minimal 6 karakter" onkeydown="if(event.key==='Enter')doReg()"></label></div><button class="bt gr w-full mt-5" onclick="doReg()">Daftar Sekarang</button><p class="text-center text-[13px] mu mt-4">Sudah punya akun? <a class="font-semibold underline" style="color:var(--g)" onclick="go('login')">Masuk di sini</a></p></div></section>`;
}

// Dashboard Admin Desktop & Mobile (Seller Centre Ringkas + Everpro + Hak Akses)
const AP = [
  ['Dashboard', 'Dashboard', 'grid'],
  ['Pesanan', 'Pesanan & Everpro', 'bag'],
  ['Produk', 'Produk & Stok Ukuran', 'box'],
  ['Harga', 'Harga & Promo', 'tag'],
  ['Laporan', 'Laporan Penjualan', 'grid'],
  ['Tim', 'Tim & Hak Akses', 'user']
];
const ORD_TABS = ['Semua', 'Perlu Verifikasi Bayar', 'Perlu Dikirim', 'Sedang Dikirim', 'Selesai'];
const ORD_BADGE = {
  'Perlu Verifikasi Bayar': 'background:#FEF3C7;color:#92400E',
  'Perlu Dikirim': 'background:#DBEAFE;color:#1E40AF',
  'Sedang Dikirim': 'background:#E8F7F0;color:#047857',
  'Selesai': 'background:#F4F4F5;color:#3F3F46'
};
const isOwner = () => S.adminRole === 0;
function switchAdminRole(val) {
  S.adminRole = parseInt(val, 10) || 0;
  if (!isOwner() && ['Laporan', 'Tim'].includes(S.ap)) S.ap = 'Pesanan';
  rn();
  tt(isOwner() ? 'Mode Owner (Murah Plastik): Akses penuh aktif' : 'Mode Staff Gudang / Admin WA: Omzet & harga terkunci');
}
function updStock(i, j, val) {
  const v = Math.max(0, parseInt(val, 10) || 0);
  AD[i].s[j][1] = v;
  AD[i].st = AD[i].s.some(x => x[1] < 20) ? 'Restock' : 'Tersedia';
  rn();
  tt(`Stok ${AD[i].n} (${AD[i].s[j][0]}) diperbarui: ${v} pak`);
}
function updTier(i, key, val) {
  if (!isOwner()) return tt('Hanya Owner yang dapat mengubah harga grosir');
  AD[i][key] = Math.max(0, parseInt(val, 10) || 0);
  rn();
  tt('Diskon tier grosir diperbarui');
}
function verifyOrder(i) {
  const o = IN[i];
  if (!o) return;
  o.st = 'Perlu Dikirim';
  S.ver[i] = 1;
  const ord = O.find(x => x.id === o.id);
  if (ord) ord.st = 'Dikemas';
  cl();
  rn();
  tt(`Pembayaran ${o.id} terverifikasi! Siap atur pickup Everpro`);
}
function waLink(phone, text) {
  const num = String(phone || '081288886720').replace(/\D/g, '').replace(/^0/, '62');
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}
function cancelOrder(i) {
  const o = IN[i];
  if (!o) return;
  IN.splice(i, 1);
  const ord = O.find(x => x.id === o.id);
  if (ord) ord.st = 'Dibatalkan';
  rn();
  tt(`Pesanan ${o.id} dibatalkan`);
}
function modalPackingList() {
  const ready = IN.filter(o => o.st === 'Perlu Dikirim');
  const map = {};
  ready.forEach(o => (o.items || []).forEach(it => {
    const key = `${it.name} (${it.size})`;
    map[key] = (map[key] || 0) + it.qty;
  }));
  const rows = Object.entries(map);
  mdl(`<div class="c p-5 w-full" style="max-width:480px;max-height:90vh;overflow:auto">
    <div class="flex justify-between items-center mb-3">
      <div><span class="eb">Rekap Gudang</span><h3 class="text-base font-extrabold">Daftar Packing Siap Kirim (${ready.length} Pesanan)</h3></div>
      <button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button>
    </div>
    ${rows.length ? `<div class="c p-3 mb-3 text-[13px]" style="background:#F2FBF7;border-color:#CBEAD9">
      <div class="text-xs mu mb-2">Total kemasan yang harus disiapkan tim gudang:</div>
      ${rows.map(([k, q]) => `<div class="flex justify-between py-1.5 border-b" style="border-color:#CBEAD9"><span>${esc(k)}</span><b>${q} pak</b></div>`).join('')}
    </div>` : '<p class="mu text-sm mb-3">Belum ada pesanan berstatus Perlu Dikirim.</p>'}
    <div class="flex gap-2">
      ${rows.length ? `<button class="bt k flex-1" onclick="window.print()">Cetak Rekap Gudang</button>` : ''}
      <button class="bt o" onclick="cl()">Tutup</button>
    </div>
  </div>`);
}
function copyDailySummary() {
  const lines = IN.map(o => `• ${o.id} | ${o.n} | ${o.st}${o.resi ? ' | Resi: ' + o.resi : ''} | ${R(o.t)}`);
  const txt = `REKAP PESANAN MURAH PLASTIK (${IN.length} pesanan)\n` + lines.join('\n');
  cpText(txt, 'Rekap pesanan harian disalin ke clipboard');
}
function modalEverpro(i) {
  const o = IN[i];
  const saldoSesudah = S.everproSaldo - (o.ongkir || 0);
  mdl(`<div class="c p-5 w-full" style="max-width:480px;max-height:90vh;overflow:auto">
    <div class="flex justify-between items-center mb-3">
      <div><span class="eb">Integrasi Everpro</span><h3 class="text-base font-extrabold">Atur Pengiriman &amp; Pickup Kurir</h3></div>
      <button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button>
    </div>
    <div class="grid gap-2.5 text-[13px]">
      <div class="c p-3" style="background:#F2FBF7;border-color:#CBEAD9">
        <div class="text-xs mu">Alamat Jemput Gudang</div>
        <b>Gudang Murah Plastik (MUPA Group)</b>
        <div class="text-xs mu">Jl. Industri Raya No. 8, Tangerang, Banten · 0812-8888-6720</div>
      </div>
      <div class="c p-3" style="background:var(--sf)">
        <div class="text-xs mu">Alamat Tujuan Pembeli</div>
        <b>${esc(o.n)} · ${esc(o.wa || '-')}</b>
        <div class="text-xs mu">${esc(o.addr || 'Alamat pembeli')}</div>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <div class="c p-3"><div class="text-xs mu">Kurir &amp; Berat</div><b>${esc(o.kurir)} · ${o.berat || 1} kg</b></div>
        <div class="c p-3"><div class="text-xs mu">Ongkir Everpro</div><b style="color:var(--g)">${R(o.ongkir || 0)}</b></div>
      </div>
      <div class="c p-3 flex justify-between items-center text-xs" style="background:#FFFBEB;border-color:#FDE68A">
        <span>Saldo Everpro: <b>${R(S.everproSaldo)}</b></span>
        <span>Sisa setelah potong: <b>${R(Math.max(0, saldoSesudah))}</b></span>
      </div>
      <label class="font-semibold">Pilih Jam Pickup Kurir
        <select id="evp-jam" class="in mt-1">
          <option value="Hari ini · 13:00–16:00 WIB">Hari ini · 13:00–16:00 WIB (Reguler)</option>
          <option value="Hari ini · 16:00–19:00 WIB">Hari ini · 16:00–19:00 WIB (Sore)</option>
          <option value="Besok · 09:00–12:00 WIB">Besok · 09:00–12:00 WIB (Pagi)</option>
        </select>
      </label>
    </div>
    <div class="flex flex-wrap gap-2 mt-4">
      <button class="bt gr flex-1" onclick="generateEverproResi(${i})">Panggil Kurir &amp; Generate Resi</button>
      <button class="bt o" onclick="cl()">Batal</button>
    </div>
  </div>`);
}
function generateEverproResi(i) {
  const o = IN[i];
  if (!o) return;
  const jam = $('#evp-jam')?.value || 'Hari ini · 13:00–16:00 WIB';
  const pfx = (o.kurir || 'JNE').includes('SiCepat') ? 'SCP' : (o.kurir || '').includes('J&T') ? 'JNT' : (o.kurir || '').includes('JTR') ? 'JTR' : 'JNE';
  const resi = `EVP-${pfx}${Math.floor(1000000 + Math.random() * 8999999)}`;
  o.resi = resi;
  o.pickup = jam;
  o.st = 'Sedang Dikirim';
  S.everproSaldo = Math.max(0, S.everproSaldo - (o.ongkir || 0));
  const ord = O.find(x => x.id === o.id);
  if (ord) { ord.st = 'Dikirim'; ord.resi = resi; }
  cl();
  rn();
  tt(`Kurir dipanggil! Resi ${resi} berhasil dibuat`);
}
function modalLabelResi(i) {
  const o = IN[i];
  mdl(`<div class="c p-5 w-full" style="max-width:460px;max-height:90vh;overflow:auto">
    <div class="flex justify-between items-center mb-3"><b class="text-base">Preview Label Resi Siap Tempel</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div>
    <div class="p-4 rounded-lg text-[12px]" style="border:2px dashed #111;background:#fff">
      <div class="flex justify-between items-center border-b pb-2 mb-2" style="border-color:#111">
        <div><b class="text-sm">MURAH PLASTIK</b> <span class="text-[10px] mu">× EVERPRO</span></div>
        <span class="px-2 py-0.5 rounded font-bold text-xs" style="background:#111;color:#fff">${esc(o.kurir)}</span>
      </div>
      <div class="text-center py-2 mb-2 rounded" style="background:#F4F4F2">
        <div class="text-[10px] mu">NOMOR RESI PENGIRIMAN</div>
        <div class="text-lg font-extrabold tracking-wider">${esc(o.resi || 'EVP-PENDING')}</div>
        <div style="height:22px;margin:4px auto;width:75%;background:repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 5px,#111 5px 8px,transparent 8px 10px)"></div>
      </div>
      <div class="grid grid-cols-2 gap-3 border-b pb-2 mb-2" style="border-color:#E4E4E7">
        <div><div class="text-[10px] mu">PENGIRIM</div><b>Murah Plastik (MUPA)</b><div>Tangerang · 0812-8888-6720</div></div>
        <div><div class="text-[10px] mu">PENERIMA</div><b>${esc(o.n)}</b><div>${esc(o.wa || '-')}</div><div class="mu">${esc(o.addr || '')}</div></div>
      </div>
      <div class="flex justify-between text-[11px] mb-1"><span>No. Pesanan: <b>${o.id}</b></span><span>Berat: <b>${o.berat || 1} kg</b></span></div>
      <div class="text-[11px] mu">Isi Paket: ${(o.items || []).map(x => `${x.name} (${x.size}) × ${x.qty} pak`).join(', ')}</div>
    </div>
    <div class="flex gap-2 mt-4">
      <button class="bt k flex-1" onclick="window.print()">Cetak / Print Label</button>
      <button class="bt o" onclick="cl()">Tutup</button>
    </div>
  </div>`);
}
function modalLacakKurir(i) {
  const o = IN[i];
  mdl(`<div class="c p-5 w-full" style="max-width:440px">
    <div class="flex justify-between items-center mb-3"><b class="text-base">Lacak Kurir · ${esc(o.resi || o.id)}</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div>
    <div class="p-3 rounded-lg text-[13px] mb-3" style="background:var(--sf)"><b>${esc(o.kurir)}</b> · Pickup: ${esc(o.pickup || 'Hari ini')}</div>
    <div class="grid gap-2.5 text-[13px] mb-4">
      <div class="flex gap-2"><span style="color:var(--g)">●</span><div><b>Kurir menuju / pickup di Gudang Tangerang</b><div class="text-xs mu">Everpro · ${esc(o.pickup || 'Terjadwal')}</div></div></div>
      <div class="flex gap-2"><span style="color:var(--g)">●</span><div><b>Resi ${esc(o.resi)} berhasil diterbitkan</b><div class="text-xs mu">Sistem Everpro terintegrasi</div></div></div>
      <div class="flex gap-2"><span class="mu">●</span><div><b>Pembayaran BCA terverifikasi</b><div class="text-xs mu">${esc(o.date || '')}</div></div></div>
    </div>
    <div class="flex flex-wrap gap-2">
      ${o.st === 'Sedang Dikirim' ? `<button class="bt gr flex-1" onclick="completeOrder(${i})">✓ Tandai Selesai (Simulasi)</button>` : ''}
      <button class="bt o" onclick="cl()">Tutup</button>
    </div>
  </div>`);
}
function completeOrder(i) {
  const o = IN[i];
  if (!o) return;
  o.st = 'Selesai';
  const ord = O.find(x => x.id === o.id);
  if (ord) ord.st = 'Selesai';
  cl();
  rn();
  tt(`Pesanan ${o.id} ditandai Selesai`);
}
function modalAddStaff() {
  mdl(`<div class="c p-5 w-full" style="max-width:420px">
    <div class="flex justify-between items-center mb-3"><b class="text-base">Tambah Pekerja (Staff)</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div>
    <div class="grid gap-2.5 text-[13px]">
      <label>Nama Lengkap<input id="st-nm" class="in mt-1" placeholder="Contoh: Andi Wijaya"></label>
      <label>Email / No. WhatsApp<input id="st-em" class="in mt-1" placeholder="Contoh: andi@murahplastic.id · 0812-xxxx"></label>
      <label>Role Pekerja
        <select id="st-rl" class="in mt-1">
          <option value="Staff Gudang">Staff Gudang (Stok &amp; Pickup Everpro)</option>
          <option value="Admin WA">Admin WA (Verifikasi Transfer &amp; CS)</option>
        </select>
      </label>
    </div>
    <div class="flex gap-2 mt-4">
      <button class="bt gr flex-1" onclick="addStaff()">Simpan Akun Staff</button>
      <button class="bt o" onclick="cl()">Batal</button>
    </div>
  </div>`);
}
function addStaff() {
  const name = $('#st-nm')?.value.trim(), email = $('#st-em')?.value.trim(), role = $('#st-rl')?.value || 'Staff Gudang';
  if (!name || !email) return tt('Lengkapi nama dan kontak pekerja');
  const perms = role === 'Admin WA' ? ['Verifikasi Transfer WA', 'Pesanan & Everpro'] : ['Pesanan & Everpro', 'Stok Produk'];
  S.subAccounts.push({ id: Date.now(), name, email, role, perms, on: 1 });
  cl();
  rn();
  tt(`Akun ${name} (${role}) ditambahkan`);
}
function toggleStaff(idx) {
  const acc = S.subAccounts[idx];
  if (!acc || acc.role === 'Owner') return;
  acc.on = acc.on ? 0 : 1;
  rn();
  tt(`Status ${acc.name}: ${acc.on ? 'Aktif' : 'Nonaktif'}`);
}
function modalNewProd() {
  mdl(`<div class="c p-5 w-full" style="max-width:420px"><div class="flex justify-between items-center mb-3"><b class="text-base">Tambah Produk Baru</b><button onclick="cl()" aria-label="Tutup" style="background:none;border:0;font-size:22px">×</button></div><div class="grid gap-2.5 text-[13px]"><label>Nama Produk<input id="np-n" class="in mt-1" placeholder="Contoh: OPP Sablon Bakery"></label><label>Kode SKU<input id="np-c" class="in mt-1" value="MP-NEW-099"></label><div class="grid grid-cols-2 gap-2"><label>Varian Ukuran<input id="np-u" class="in mt-1" value="15×25"></label><label>Stok (pak)<input id="np-s" class="in mt-1" type="number" min="1" value="50"></label></div></div><div class="flex gap-2 mt-4"><button class="bt gr flex-1" onclick="addNewProd()">Simpan Produk</button><button class="bt o" onclick="cl()">Batal</button></div></div>`);
}
function addNewProd() {
  const n = $('#np-n').value.trim(), c = $('#np-c').value.trim() || 'MP-NEW', u = $('#np-u').value.trim() || '15×25', s = Math.max(1, parseInt($('#np-s').value, 10) || 50);
  if (!n) return tt('Isi nama produk terlebih dahulu');
  AD.push({ n, c, s: [[u, s]], a: 8, b: 12, st: s < 20 ? 'Restock' : 'Tersedia' });
  cl(); rn(); tt('Produk ' + n + ' ditambahkan ke tabel');
}
function onAdmSearch(el) {
  S.akw = el.value; const pos = el.selectionStart; rn();
  const inp = $('#adm-search'); if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (e) { } }
}

function renderOrderCard([o, i]) {
  const badge = ORD_BADGE[o.st] || 'background:#F4F4F5;color:#111';
  const itemsHtml = (o.items || []).map(x => `<div>• <b>${esc(x.name)}</b> <span class="mu">(${esc(x.size)})</span> × <b>${x.qty} pak</b></div>`).join('');
  let actions = '';
  if (o.st === 'Perlu Verifikasi Bayar') {
    const msgPay = `Halo Kak ${o.n}, kami dari Murah Plastik mengingatkan pesanan ${o.id} sebesar ${R(o.t)} (Transfer BCA 1234 567 890 a.n. MUPA Group). Jika sudah transfer, mohon kirimkan bukti transfernya di chat ini ya kak.`;
    actions = `<a class="bt o flex items-center" style="height:36px;font-size:12px" target="_blank" rel="noopener" href="${waLink(o.wa, msgPay)}">Chat Pembeli (WA)</a><button class="bt o" style="height:36px;font-size:12px;color:#DC2626;border-color:#FECACA" onclick="cancelOrder(${i})">Batalkan</button><button class="bt gr" style="height:36px;font-size:12px" onclick="verifyOrder(${i})">✓ Verifikasi Pembayaran</button>`;
  } else if (o.st === 'Perlu Dikirim') {
    actions = `<button class="bt y" style="height:36px;font-size:12px" onclick="modalEverpro(${i})">Atur Pengiriman (Everpro)</button>`;
  } else if (o.st === 'Sedang Dikirim') {
    actions = `<button class="bt k" style="height:36px;font-size:12px" onclick="modalLabelResi(${i})">Cetak Label Resi</button><button class="bt o" style="height:36px;font-size:12px" onclick="modalLacakKurir(${i})">Lacak Kurir</button>`;
  } else {
    actions = `<button class="bt o" style="height:36px;font-size:12px" onclick="modalLabelResi(${i})">Lihat Label Resi</button><span class="text-xs font-bold" style="color:#047857">✓ Pesanan Selesai</span>`;
  }
  return `<div class="c p-4 mb-3">
    <div class="flex flex-wrap justify-between items-center gap-2 pb-3 mb-3 border-b" style="border-color:#E2ECE7">
      <div class="flex flex-wrap items-center gap-2">
        <b class="text-sm">${esc(o.id)}</b>
        <span class="text-xs mu">${esc(o.date || '')}</span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        ${o.resi ? `<span class="text-xs px-2 py-0.5 rounded font-semibold" style="background:#F4F4F2">Resi: ${esc(o.resi)}</span>` : ''}
        <span class="text-xs font-bold px-2.5 py-1 rounded-lg" style="${badge}">${esc(o.st)}</span>
      </div>
    </div>
    <div class="gd" style="gap:14px;grid-template-columns:repeat(auto-fit,minmax(210px,1fr))">
      <div class="text-[13px]">
        <div class="text-xs mu mb-1">Pembeli &amp; Alamat</div>
        <b>${esc(o.n)}</b> <span class="text-xs mu">(${esc(o.wa || '-')})</span>
        <div class="text-xs mu mt-0.5 leading-5">${esc(o.addr || '-')}</div>
      </div>
      <div class="text-[13px]">
        <div class="text-xs mu mb-1">Daftar Produk &amp; Ukuran</div>
        <div class="grid gap-1 text-xs">${itemsHtml || '-'}</div>
      </div>
      <div class="text-[13px] p-3 rounded-lg" style="background:#FBF7EC">
        <div class="flex justify-between text-xs"><span>Subtotal</span><span>${R(o.sub || o.t)}</span></div>
        <div class="flex justify-between text-xs mt-1"><span>Ongkir (${esc(o.kurir)} · Everpro)</span><span>${R(o.ongkir || 0)}</span></div>
        <div class="flex justify-between font-extrabold text-sm border-t mt-2 pt-2" style="border-color:#EDE4CC"><span>Total Transfer BCA</span><span style="color:#047857">${R(o.t)}</span></div>
      </div>
    </div>
    <div class="flex flex-wrap justify-between items-center gap-2 mt-3 pt-3 border-t" style="border-color:#E2ECE7">
      <span class="text-xs mu">${o.pickup ? 'Jadwal Pickup: <b>' + esc(o.pickup) + '</b>' : 'Kurir Pilihan: <b>' + esc(o.kurir) + '</b> via Everpro'}</span>
      <div class="flex flex-wrap items-center gap-2">${actions}</div>
    </div>
  </div>`;
}

function adm() {
  const owner = isOwner();
  const visibleAP = owner ? AP : AP.filter(([k]) => !['Laporan', 'Tim'].includes(k));
  const a = (!owner && ['Laporan', 'Tim'].includes(S.ap)) ? 'Pesanan' : S.ap;
  const all = a == 'Dashboard', kw = (S.akw || '').trim().toLowerCase();
  const V = [142, 168, 155, 201, 219, 248.6], Mo = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'];
  const cVer = IN.filter(x => x.st === 'Perlu Verifikasi Bayar').length;
  const cKirim = IN.filter(x => x.st === 'Perlu Dikirim').length;
  const cJalan = IN.filter(x => x.st === 'Sedang Dikirim').length;
  const kp = owner ? [
    ['Penjualan bulan ini', 'Rp248,6 jt', '↗ 12,8%'],
    ['Perlu verifikasi &amp; kirim', (cVer + cKirim) + ' pesanan', `${cVer} verifikasi · ${cKirim} siap pickup`],
    ['Saldo Everpro', R(S.everproSaldo), 'Terhubung kurir pickup'],
    ['Stok menipis', AD.filter(x => x.st === 'Restock').length + ' SKU', 'Perlu restock']
  ] : [
    ['Perlu Verifikasi Bayar', cVer + ' pesanan', 'Cek bukti transfer WA'],
    ['Perlu Dikirim (Everpro)', cKirim + ' pesanan', 'Siap atur pickup kurir'],
    ['Sedang Dikirim', cJalan + ' pesanan', 'Dalam perjalanan'],
    ['Stok Menipis', AD.filter(x => x.st === 'Restock').length + ' SKU', 'Perlu restock gudang']
  ];
  const fIN = IN.map((o, i) => [o, i]).filter(([o]) => !kw || `${o.n} ${o.id} ${o.resi || ''} ${o.kurir}`.toLowerCase().includes(kw));
  const tabIN = a === 'Pesanan' && S.admOrdTab !== 'Semua' ? fIN.filter(([o]) => o.st === S.admOrdTab) : fIN;
  const fAD = AD.map((p, i) => [p, i]).filter(([p]) => !kw || `${p.n} ${p.c} ${p.st}`.toLowerCase().includes(kw));
  return `<div class="ad">${M() ? `<div class="flex items-center justify-between px-3 py-2.5 bg-white border-b" style="border-color:#E2ECE7"><div class="flex items-center gap-2"><span class="rounded-lg flex items-center justify-center" style="width:30px;height:30px;background:#E8F7F0;color:#059669">${ic('box', 16)}</span><b class="text-sm">Admin Toko</b></div><select aria-label="Simulasi Akun Admin" class="in" style="width:auto;height:32px;padding:0 8px;font-size:11px;font-weight:700;border-color:${owner ? '#059669' : '#D97706'};background:${owner ? '#E8F7F0' : '#FEF3C7'}" onchange="switchAdminRole(this.value)"><option value="0" ${owner ? 'selected' : ''}>Owner</option><option value="1" ${!owner ? 'selected' : ''}>Staff Gudang</option></select></div>` : ''}<aside class="p-5 flex flex-col" style="background:#fff;border-right:1px solid #E2ECE7;${M() ? 'flex-direction:row;overflow-x:auto;white-space:nowrap;gap:6px;border-right:0;border-bottom:1px solid #E2ECE7;padding:8px 12px;align-items:center' : ''}"><div class="adm-brand flex items-center gap-2 mb-6" style="${M() ? 'display:none' : ''}"><span class="rounded-lg flex items-center justify-center" style="width:40px;height:40px;background:#E8F7F0;color:#059669">${ic('box', 20)}</span><div class="leading-tight"><b>Murah Plastik</b><br><span class="mu" style="font-size:10px">SELLER CENTRE</span></div></div><div class="mu mb-2" style="font-size:10px;font-weight:700;${M() ? 'display:none' : ''}">MENU UTAMA</div>${visibleAP.map(([k, t, i]) => `<a class="flex items-center gap-2 px-3 py-1.5 rounded-lg ${M() ? 'text-xs' : 'text-[13px] mb-1'} ${a == k ? 'font-bold' : ''}" style="${M() ? 'flex:none;' : ''}${a == k ? 'background:#E8F7F0;color:#047857' : ''}" onclick="S.ap='${k}';rn()">${ic(i, M() ? 14 : 16)}${t.replace('&', '&amp;')}</a>`).join('')}</aside>
  <main class="${M() ? 'p-3.5' : 'p-6'} min-w-0">
    <div class="flex flex-wrap justify-between items-center gap-3 ${M() ? 'mb-3' : 'mb-4'}">
      <input id="adm-search" class="in" style="${M() ? 'height:38px;font-size:13px' : 'max-width:360px'}" aria-label="Cari" value="${esc(S.akw)}" placeholder="Cari pesanan, resi, atau produk" oninput="onAdmSearch(this)">
      ${M() ? '' : `<div class="flex items-center gap-2 flex-wrap">
        <span class="text-xs mu">Simulasi Akun:</span>
        <select aria-label="Simulasi Akun Admin" class="in" style="width:auto;height:38px;font-size:12px;font-weight:700;border-color:${owner ? '#059669' : '#D97706'};background:${owner ? '#E8F7F0' : '#FEF3C7'}" onchange="switchAdminRole(this.value)">
          <option value="0" ${owner ? 'selected' : ''}>● Owner (Murah Plastik)</option>
          <option value="1" ${!owner ? 'selected' : ''}>● Staff Gudang / Admin WA</option>
        </select>
      </div>`}
    </div>
    ${!owner ? `<div class="c p-3 mb-4 text-xs flex flex-wrap justify-between items-center gap-2" style="background:#FFFBEB;border-color:#FDE68A;color:#92400E"><span><b>Mode Staff Gudang / Admin WA Aktif:</b> Laporan omzet disembunyikan &amp; pengaturan harga/voucher terkunci (Read-Only). Fokus pada Pesanan Everpro &amp; Stok.</span><button class="bt o" style="height:30px;padding:0 10px;font-size:11px" onclick="switchAdminRole(0)">Kembali ke Owner</button></div>` : ''}
    <div class="flex flex-wrap justify-between items-center gap-2 ${M() ? 'mb-3' : 'mb-5'}"><div><h1 class="h2" style="font-size:${M() ? 20 : 28}px">${a == 'Dashboard' ? (M() ? 'Ringkasan' : 'Ringkasan operasional') : AP.find(x => x[0] == a)[1].replace('&', '&amp;')}</h1>${M() ? '' : `<p class="mu text-[13px]">${a == 'Pesanan' ? 'Kelola verifikasi transfer BCA dan pickup kurir Everpro dalam satu alur.' : 'Pantau performa toko, stok kemasan, dan aktivitas pesanan hari ini.'}</p>`}</div><span class="c ${M() ? 'px-2.5 py-1 text-xs' : 'px-4 py-2 text-[13px]'}">Everpro: <b style="color:#047857">${R(S.everproSaldo)}</b></span></div>
  ${all ? `<div class="g4 ${M() ? 'mb-4' : 'mb-5'}" style="${M() ? 'grid-template-columns:repeat(2,1fr);gap:10px' : ''}">${kp.map(k => `<div class="c ${M() ? 'p-3' : 'p-4'}"><div class="mu text-xs">${k[0]}</div><div style="font-size:${M() ? 18 : 24}px;font-weight:800">${k[1]}</div><div class="text-[11px] font-semibold" style="color:#059669">${k[2]}</div></div>`).join('')}</div>` : ''}
  ${(all && owner) || a == 'Laporan' ? `<div class="grid gap-5 mb-5 adg" style="grid-template-columns:${all ? '1.5fr 1fr' : '1fr'}"><div class="c p-5"><div class="flex justify-between"><div><b class="text-base">Penjualan bulanan</b><div class="mu text-xs">Tren omzet 6 bulan terakhir</div></div><b style="color:#059669">Rp248.600.000</b></div><div class="flex items-end gap-3 mt-4" style="height:170px">${V.map((v, i) => `<div class="flex-1 text-xs"><div class="rounded-lg" style="height:${v / 250 * 140}px;background:${i == 5 ? '#059669' : '#A7F3D0'}"></div><div class="mu mt-1">${Mo[i]}</div></div>`).join('')}</div></div>${all ? `<div class="c p-5"><div class="flex justify-between"><div><b class="text-base">Antrean Pesanan</b><div class="mu text-xs">Verifikasi WA &amp; Pickup Everpro</div></div><a class="text-xs font-bold underline" style="color:#059669" onclick="S.ap='Pesanan';rn()">Lihat Semua →</a></div>${fIN.slice(0, 3).map(([o, i]) => `<div class="mt-3 pt-3 border-t" style="border-color:#EDE4CC"><div class="flex justify-between text-[13px]"><b>${esc(o.n)}</b><b>${R(o.t)}</b></div><div class="flex justify-between items-center text-xs mu mt-1"><span>${esc(o.id)} · ${esc(o.kurir)}</span><span class="font-semibold">${esc(o.st)}</span></div></div>`).join('')}</div>` : ''}</div>` : ''}
  ${a == 'Pesanan' || (all && !owner) ? `<div class="mb-5"><div class="flex flex-wrap justify-between items-center gap-2 mb-4"><div class="flex flex-wrap gap-2">${ORD_TABS.map(t => {
    const cnt = t === 'Semua' ? fIN.length : fIN.filter(([o]) => o.st === t).length;
    const lbl = t === 'Perlu Dikirim' ? 'Perlu Dikirim (Atur Pickup)' : t;
    const act = S.admOrdTab === t;
    return `<button class="bt ${act ? 'k' : 'o'}" style="height:36px;padding:0 12px;font-size:12px" onclick="S.admOrdTab='${t}';S.ap='Pesanan';rn()">${lbl} (${cnt})</button>`;
  }).join('')}</div><div class="flex flex-wrap gap-2"><button class="bt o" style="height:36px;padding:0 12px;font-size:12px" onclick="modalPackingList()">Rekap Packing Gudang</button><button class="bt o" style="height:36px;padding:0 12px;font-size:12px" onclick="copyDailySummary()">Salin Rekap Harian</button></div></div>${tabIN.length ? tabIN.map(renderOrderCard).join('') : '<div class="c p-6 text-center mu text-sm">Belum ada pesanan pada status ini.</div>'}${S.rfq.length ? `<div class="c p-4 mt-4"><div class="flex flex-wrap justify-between items-center gap-2 mb-3"><div><b class="text-sm">Permintaan Penawaran Grosir (&gt;100 pak / RFQ)</b><div class="text-xs mu">Masuk dari formulir Minta Penawaran Harga di toko</div></div><span class="text-xs font-bold px-2.5 py-1 rounded" style="background:#E8F7F0;color:#047857">${S.rfq.length} permintaan</span></div><div class="grid gap-2">${S.rfq.map(q => `<div class="flex flex-wrap justify-between items-center gap-2 p-3 rounded-lg text-xs" style="background:#F2FBF7"><div><b>${esc(q.nm)}</b> (${esc(q.wa)}) · <span>${esc(q.it)}</span> — <b>${esc(q.q)} pak</b></div><a class="bt gr flex items-center" style="height:32px;padding:0 12px;font-size:11px" target="_blank" rel="noopener" href="${waLink(q.wa, `Halo Kak ${q.nm}, terima kasih atas permintaan penawaran grosir ${q.it} (${q.q} pak). Berikut harga khusus dari Murah Plastik:`)}">Balas Penawaran WA</a></div>`).join('')}</div></div>` : ''}</div>` : ''}
  ${a == 'Harga' ? `<div class="c p-5 mb-5"><div class="flex flex-wrap justify-between items-center gap-2 mb-3"><div><b class="text-base">Voucher &amp; Promo Aktif</b><div class="mu text-xs">Kelola kode promo yang dapat digunakan pelanggan saat checkout</div></div>${!owner ? `<span class="text-xs font-bold px-2.5 py-1 rounded" style="background:#FEF3C7;color:#92400E">Read-Only (Khusus Owner)</span>` : ''}</div><div class="grid gap-2">${S.promos.map((pr, idx) => `<div class="flex flex-wrap justify-between items-center gap-2 p-3 rounded-lg" style="background:#F2FBF7"><div><b>${pr.code}</b> <span class="text-xs mu">· ${pr.desc}</span></div><label class="flex items-center gap-2 text-xs font-semibold"><input type="checkbox" ${pr.on ? 'checked' : ''} ${!owner ? 'disabled' : ''} onchange="S.promos[${idx}].on=this.checked?1:0;rn();tt('Promo ${pr.code} '+(this.checked?'diaktifkan':'dinonaktifkan'))"> ${pr.on ? 'Aktif' : 'Nonaktif'}</label></div>`).join('')}</div></div>` : ''}
  ${a == 'Tim' && owner ? `<div class="c p-5 mb-5"><div class="flex flex-wrap justify-between items-start gap-3 mb-4"><div><b class="text-base">Tim &amp; Hak Akses (Owner vs Pekerja)</b><div class="mu text-xs">Atur akun Admin WA dan Staff Gudang tanpa membuka akses laporan omzet &amp; ubah harga</div></div><button class="bt gr" style="height:36px;font-size:12px" onclick="modalAddStaff()">+ Tambah Pekerja</button></div><div class="overflow-x-auto"><table class="tbl"><tr><th>Nama &amp; Kontak</th><th>Role</th><th>Hak Akses Utama</th><th>Status</th></tr>${S.subAccounts.map((acc, idx) => `<tr><td><b>${esc(acc.name)}</b><div class="text-xs mu">${esc(acc.email)}</div></td><td><span class="text-xs font-bold px-2.5 py-1 rounded" style="background:${acc.role === 'Owner' ? '#E8F7F0;color:#047857' : '#FEF3C7;color:#92400E'}">${esc(acc.role)}</span></td><td class="text-xs mu">${(acc.perms || []).join(' · ')}</td><td>${acc.role === 'Owner' ? `<span class="text-xs font-bold" style="color:#047857">● Aktif Permanen</span>` : `<button class="bt o" style="height:30px;padding:0 10px;font-size:11px" onclick="toggleStaff(${idx})">${acc.on ? '● Aktif' : '○ Nonaktif'}</button>`}</td></tr>`).join('')}</table></div></div>` : ''}
  ${all || a == 'Produk' || a == 'Harga' ? `<div class="c p-5"><div class="flex flex-wrap justify-between items-start gap-2 mb-3"><div><b class="text-base">Produk &amp; stok ukuran</b><div class="mu text-xs">Klik baris ukuran untuk ubah stok${owner ? ' dan harga grosir campuran' : ' (tier harga terkunci untuk Staff)'}</div></div>${owner ? `<button class="bt" style="height:36px;font-size:12px;background:#E8F7F0;border-color:#CBEAD9;color:#047857" onclick="modalNewProd()">+ Produk baru</button>` : ''}</div><div class="overflow-x-auto"><table class="tbl"><tr><th>Produk</th><th>Stok per ukuran</th><th>Tier grosir campuran</th><th>Status</th></tr>${fAD.map(([p, i]) => `<tr><td><div class="flex items-center gap-2"><span class="th" style="width:40px;height:40px">${pic(i)}</span><div><b>${p.n}</b><div class="mu text-xs">${p.c}</div></div></div></td><td><a onclick="S.ex[${i}]=!S.ex[${i}];rn()">${S.ex[i] ? '⌃' : '⌄'} ${p.s.map(s => s[0] + ': ' + s[1] + ' pak').join(' · ')}</a></td><td>20+ pak −${p.a}% · 50+ pak −${p.b}%<div class="mu" style="font-size:10px">Berlaku untuk kombinasi ukuran dalam satu pesanan</div></td><td><span class="text-xs font-bold px-3 py-1 rounded-lg" style="background:${p.st == 'Tersedia' ? '#E8F7F0' : '#FEF3C7'};color:${p.st == 'Tersedia' ? '#047857' : '#92400E'}">${p.st}</span></td></tr>${S.ex[i] ? `<tr><td colspan="4" style="background:#F2FBF7"><div class="flex flex-wrap gap-3 items-end">${p.s.map((s, j) => `<label class="text-xs">Stok ${s[0]}<br><input class="in" style="width:90px;height:36px" type="number" min="0" value="${s[1]}" onchange="updStock(${i},${j},this.value)"></label>`).join('')}<label class="text-xs">Tier 20+ (%)<br><input class="in" style="width:80px;height:36px" type="number" min="0" max="50" value="${p.a}" ${!owner ? 'disabled' : ''} onchange="updTier(${i},'a',this.value)"></label><label class="text-xs">Tier 50+ (%)<br><input class="in" style="width:80px;height:36px" type="number" min="0" max="50" value="${p.b}" ${!owner ? 'disabled' : ''} onchange="updTier(${i},'b',this.value)"></label></div></td></tr>` : ''}`).join('')}</table></div></div>` : ''}</main></div>`;
}

// Render Loop, Auto-Responsive (<=768px) & Countdown Timer
const PG = { home, cat, det, cart, chk, cfm, acc, login, reg };
function rn() {
  bar();
  const a = $('#app');
  const hasStk = ['det', 'cart', 'chk', 'cfm'].includes(S.pg);
  a.className = M() ? 'mob' : '';
  a.innerHTML = defs + (S.pg == 'adm' ? adm() : `<div class="${M() ? 'fr m' : ''}">${hd()}${PG[S.pg]()}${ft()}${M() && !hasStk ? bn() : ''}</div>`);
  tick();
  saveState();
}
let cs = 5 * 3600 + 42 * 60 + 18;
function tick() {
  const p = n => String(n).padStart(2, '0');
  const e = ['h', 'm', 's'].map(x => $('#cd' + x));
  if (e[0]) {
    e[0].textContent = p(cs / 3600 | 0);
    e[1].textContent = p(cs % 3600 / 60 | 0);
    e[2].textContent = p(cs % 60);
  }
}
S.m = innerWidth <= 768 ? 'm' : 'd';
window.addEventListener('resize', () => {
  const nm = innerWidth <= 768 ? 'm' : 'd';
  if (nm !== S.m) { S.m = nm; rn(); }
});
setInterval(() => { cs = cs > 0 ? cs - 1 : 0; tick(); }, 1000);
rn();
