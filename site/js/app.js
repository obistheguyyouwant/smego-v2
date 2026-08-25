'use strict';

/* ============================== DATA ============================== */

const PRODUCTS = [
  { id: 'p1', name: 'ผ้าไหมมัดหมี่ทอมือ ลายโบราณ ขนาด 2 เมตร', cat: 'งานหัตถกรรม', shop: 'บ้านไหมขอนแก่น', province: 'ขอนแก่น', price: 1290, old: 1720, rating: 4.9, sold: 1240, stock: 48, flash: true },
  { id: 'p2', name: 'กาแฟอาราบิก้าดอยช้าง คั่วกลาง 500 กรัม', cat: 'อาหารและเครื่องดื่ม', shop: 'ดอยช้าง โรสเตอร์', province: 'เชียงราย', price: 420, old: 520, rating: 4.8, sold: 8600, stock: 230, flash: true },
  { id: 'p3', name: 'น้ำพริกกุ้งเสียบสูตรต้นตำรับ 200 กรัม', cat: 'อาหารและเครื่องดื่ม', shop: 'ครัวคุณย่าภูเก็ต', province: 'ภูเก็ต', price: 180, old: 0, rating: 4.7, sold: 3120, stock: 410, flash: false },
  { id: 'p4', name: 'เซรั่มสมุนไพรไทย สารสกัดขมิ้นชัน 30 มล.', cat: 'ความงาม', shop: 'สยามเฮิร์บแล็บ', province: 'นครปฐม', price: 690, old: 890, rating: 4.6, sold: 2050, stock: 87, flash: true },
  { id: 'p5', name: 'กระเป๋าสานย่านลิเภา ทรงถือ งานคราฟต์', cat: 'งานหัตถกรรม', shop: 'ลิเภานครฯ', province: 'นครศรีธรรมราช', price: 2450, old: 2900, rating: 5.0, sold: 340, stock: 12, flash: true },
  { id: 'p6', name: 'ข้าวหอมมะลิทุ่งกุลาร้องไห้ 5 กิโลกรัม', cat: 'อาหารและเครื่องดื่ม', shop: 'สหกรณ์ข้าวร้อยเอ็ด', province: 'ร้อยเอ็ด', price: 320, old: 0, rating: 4.8, sold: 12400, stock: 900, flash: false },
  { id: 'p7', name: 'เครื่องปั้นดินเผาด่านเกวียน แจกันทรงสูง', cat: 'ของตกแต่งบ้าน', shop: 'ด่านเกวียนสตูดิโอ', province: 'นครราชสีมา', price: 1580, old: 1980, rating: 4.7, sold: 210, stock: 24, flash: true },
  { id: 'p8', name: 'สบู่สมุนไพรมังคุด แพ็ก 3 ก้อน', cat: 'ความงาม', shop: 'มังคุดโฮม', province: 'จันทบุรี', price: 245, old: 0, rating: 4.5, sold: 5600, stock: 520, flash: false },
  { id: 'p9', name: 'ผ้าขาวม้าทอมือย้อมคราม ผืนใหญ่', cat: 'แฟชั่น', shop: 'ครามสกล', province: 'สกลนคร', price: 390, old: 490, rating: 4.9, sold: 1870, stock: 140, flash: true },
  { id: 'p10', name: 'ทุเรียนหมอนทองอบกรอบ ฟรีซดราย 100 กรัม', cat: 'อาหารและเครื่องดื่ม', shop: 'สวนระยองแท้', province: 'ระยอง', price: 560, old: 0, rating: 4.8, sold: 4300, stock: 260, flash: false },
  { id: 'p11', name: 'โคมไฟไม้สักแกะสลัก ขนาดตั้งพื้น', cat: 'ของตกแต่งบ้าน', shop: 'สักทองลำปาง', province: 'ลำปาง', price: 3200, old: 3800, rating: 4.6, sold: 96, stock: 8, flash: false },
  { id: 'p12', name: 'ชาอู่หลงดอยแม่สลอง เกรดพรีเมียม 200 กรัม', cat: 'อาหารและเครื่องดื่ม', shop: 'แม่สลองที', province: 'เชียงราย', price: 480, old: 0, rating: 4.7, sold: 2760, stock: 180, flash: false },
  { id: 'p13', name: 'เครื่องเงินสลักลาย กำไลข้อมือ', cat: 'แฟชั่น', shop: 'เงินวัวลาย', province: 'เชียงใหม่', price: 1850, old: 2200, rating: 4.9, sold: 430, stock: 31, flash: false },
  { id: 'p14', name: 'น้ำผึ้งดอกลำไยแท้ 100% ขวด 1 กิโลกรัม', cat: 'อาหารและเครื่องดื่ม', shop: 'ผึ้งหลวงลำพูน', province: 'ลำพูน', price: 450, old: 0, rating: 4.8, sold: 6100, stock: 340, flash: false },
  { id: 'p15', name: 'หมอนขิดยัดนุ่น งานทอพื้นบ้าน', cat: 'ของตกแต่งบ้าน', shop: 'ขิดอุบล', province: 'อุบลราชธานี', price: 890, old: 1100, rating: 4.6, sold: 520, stock: 64, flash: false }
];

const PRODUCT_QUERY = {
  p1: 'Thai silk fabric', p2: 'roasted coffee beans', p3: 'chili sauce jar',
  p4: 'essential oil bottle', p5: 'rattan bag', p6: 'jasmine rice',
  p7: 'ceramic vase', p8: 'bar soap', p9: 'indigo fabric',
  p10: 'durian fruit', p11: 'wooden table lamp', p12: 'green tea leaves',
  p13: 'silver bracelet', p14: 'honey jar', p15: 'cushion pillow'
};

const CAT_KEYWORDS = {
  'อาหารและเครื่องดื่ม': 'Thai food', 'ความงาม': 'natural cosmetics', 'แฟชั่น': 'Thai textile fashion',
  'ของตกแต่งบ้าน': 'home decor ceramic', 'งานหัตถกรรม': 'handicraft craft', 'สุขภาพ': 'wellness herbal',
  'เกษตร': 'farm agriculture', 'แม่และเด็ก': 'baby products', 'ของฝาก OTOP': 'Thailand souvenir', 'อุตสาหกรรม': 'factory industry'
};
function catKeyword(cat) { return CAT_KEYWORDS[cat] || 'Thailand'; }
function productQuery(p) { return PRODUCT_QUERY[p.id] || catKeyword(p.cat); }

const CATS = [
  { n: 'อาหารและเครื่องดื่ม', g: 'อ', icon: 'food' }, { n: 'ความงาม', g: 'ค', icon: 'beauty' }, { n: 'แฟชั่น', g: 'ฟ', icon: 'fashion' }, { n: 'ของตกแต่งบ้าน', g: 'บ', icon: 'home' }, { n: 'งานหัตถกรรม', g: 'ห', icon: 'craft' },
  { n: 'สุขภาพ', g: 'ส', icon: 'health' }, { n: 'เกษตร', g: 'ก', icon: 'farm' }, { n: 'แม่และเด็ก', g: 'ม', icon: 'baby' }, { n: 'ของฝาก OTOP', g: 'ฝ', icon: 'gift' }, { n: 'อุตสาหกรรม', g: 'ต', icon: 'industry' }
];

const PROVINCES = ['ทั้งหมด', 'เชียงใหม่', 'ขอนแก่น', 'ภูเก็ต', 'นครศรีธรรมราช', 'ระยอง'];
const ALL_PROVINCES = ['กรุงเทพมหานคร', 'เชียงใหม่', 'ขอนแก่น', 'ภูเก็ต', 'นครราชสีมา', 'สงขลา', 'อุบลราชธานี'];

const HEROES = [
  { t: 'AirPods Max เสียงคุณภาพระดับพรีเมียม', s: 'ตัดเสียงรบกวนอัจฉริยะ เสียงใสทุกรายละเอียด สวมสบายได้ตลอดวัน', video: 'assets/uploads/hero-airpods.mp4' },
  { t: 'ลูกตุ้มแรงเฉื่อยตกแต่งโต๊ะทำงาน', s: 'ของแต่งโต๊ะทำงานสไตล์มินิมอล ช่วยผ่อนคลายและเพิ่มโฟกัสระหว่างวัน', video: 'assets/uploads/hero-cradle.mp4' },
  { t: 'สมาร์ทโฟนและอุปกรณ์ไอทีลดสูงสุด 25%', s: 'เลือกซื้อสมาร์ทโฟนและแก็ดเจ็ตแท้จากผู้ขายที่ผ่านการยืนยัน พร้อมประกันศูนย์ไทย', image: 'assets/uploads/hero-iphone.jpg' },
  { t: 'MacBook Air บางเฉียบ แบตอึดทั้งวัน', s: 'ชิปประสิทธิภาพสูง น้ำหนักเบา พกพาสะดวก ทำงานได้ทุกที่ทุกเวลา', image: 'assets/uploads/hero-macbook.jpg' },
  { t: 'Apple Watch ดีไซน์หรู ฟังก์ชันครบ', s: 'ติดตามสุขภาพและการออกกำลังกายแบบเรียลไทม์ พร้อมสายนาฬิกาสไตล์พรีเมียม', image: 'assets/uploads/hero-watch.jpg' }
];

const FEATURE_TILES = [
  { slot: 'feat-1', theme: 'white', img: 'assets/uploads/white-electronics.png', title: 'ไอทีสุดล้ำ', desc: 'แล็ปท็อป กล้อง หูฟัง' },
  { slot: 'feat-2', theme: 'blue', img: 'assets/uploads/blue-fashion-flatlay.png', title: 'แฟชั่นสุดชิค', desc: 'ดีไซน์ทันสมัย ใส่ได้ทุกวัน' },
  { slot: 'feat-3', theme: 'white', img: 'assets/uploads/white-camping.png', title: 'แคมป์ปิ้งกลางแจ้ง', desc: 'พร้อมลุยทุกการผจญภัย' }
];

const PROMO_TILES = [
  { slot: 'promo-1', theme: 'blue', img: 'assets/uploads/blue-beauty-set.png', title: 'ชุดสปาบำรุงผิวพรีเมียม', desc: 'เทียนหอม โลชั่น และครีมอาบน้ำ กลิ่นวานิลลาพีโอนี ผ่อนคลายทุกวัน' },
  { slot: 'promo-2', theme: 'blue', img: 'assets/uploads/blue-bedding-set.png', title: 'ชุดเครื่องนอนสุดหรู', desc: 'ผ้าปูที่นอนและปลอกหมอนเนื้อนุ่ม โทนสีกรมท่าคลาสสิก หลับสบายทุกคืน' }
];

const NEWS_ITEMS = [
  { slot: 'news-1', img: 'assets/uploads/news-1.png', date: '20 ส.ค. 2569', title: 'สสว. เปิดตัวมาตรการช่วยเหลือ SME ปี 2569' },
  { slot: 'news-2', img: 'assets/uploads/news-2.png', date: '18 ส.ค. 2569', title: 'เทคนิคเพิ่มยอดขายออนไลน์สำหรับผู้ประกอบการรายย่อย' },
  { slot: 'news-3', img: 'assets/uploads/news-3.png', date: '15 ส.ค. 2569', title: 'จัดส่งฟรีทั่วประเทศ เมื่อซื้อครบ 500 บาท ถึงสิ้นเดือนนี้' }
];

/* ============================== STATE ============================== */

const orderId = 'OS' + Math.floor(2e7 + Math.random() * 8e7);
let flashEnd = Date.now() + 5 * 3600e3 + 23 * 60e3;
let qrEnd = 0;

const state = {
  screen: 'home', pid: 'p1', cart: [], query: '', province: 'ทั้งหมด', cat: null,
  mode: 'retail', qty: 1, visible: 12, slide: 0, now: Date.now(),
  ship: 'flash', pay: 'promptpay', voucher: '', voucherOk: false,
  reviewFilter: 'ทั้งหมด', shipTo: 'กรุงเทพมหานคร', cookieOpen: true, menuOpen: false,
  quoteSent: false, addedToast: false, shop: null,
  vw: window.innerWidth, favorites: new Set()
};

function setState(patch) {
  Object.assign(state, typeof patch === 'function' ? patch(state) : patch);
  render();
}

/* ============================== HELPERS ============================== */

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function baht(n) { return '฿' + Math.round(n).toLocaleString('en-US'); }
function compact(n) { return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'พัน' : String(n); }
function find(id) { return PRODUCTS.find(p => p.id === id) || PRODUCTS[0]; }
function pad(n) { return String(n).padStart(2, '0'); }
function unitPrice(p, qty, mode) {
  if (mode !== 'wholesale') return p.price;
  if (qty >= 50) return Math.round(p.price * 0.77);
  if (qty >= 10) return Math.round(p.price * 0.89);
  return p.price;
}
function go(screen) { setState({ screen, menuOpen: false }); window.scrollTo(0, 0); }

function addItem(p, qty, mode) {
  const key = p.id + ':' + mode;
  const cart = state.cart.slice();
  const i = cart.findIndex(c => c.key === key);
  if (i >= 0) cart[i] = { ...cart[i], qty: cart[i].qty + qty };
  else cart.push({ key, id: p.id, qty, mode });
  setState({ cart, addedToast: true });
  clearTimeout(addItem._t);
  addItem._t = setTimeout(() => setState({ addedToast: false }), 2200);
}

/* ============================== IMAGES ============================== */

const IMG_CACHE = new Map();
const IMG_PENDING = new Set();

function commonsSearchUrl(query) {
  const q = encodeURIComponent('filetype:bitmap ' + query);
  return `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${q}&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=640&format=json&origin=*`;
}

function applyResolvedImage(query, url) {
  document.querySelectorAll(`img[data-query="${CSS.escape(query)}"]`).forEach(img => { img.src = url; });
}

function resolveRealImage(query) {
  if (IMG_CACHE.has(query) || IMG_PENDING.has(query)) return;
  IMG_PENDING.add(query);
  fetch(commonsSearchUrl(query)).then(r => r.json()).then(data => {
    const pages = data.query && data.query.pages;
    const first = pages && Object.values(pages)[0];
    const info = first && first.imageinfo && first.imageinfo[0];
    const url = (info && (info.thumburl || info.url)) || null;
    IMG_CACHE.set(query, url);
    IMG_PENDING.delete(query);
    if (url) applyResolvedImage(query, url);
  }).catch(() => { IMG_CACHE.set(query, null); IMG_PENDING.delete(query); });
}

function staticImg(label, extraClass, src) {
  return `<img class="img-slot-photo ${extraClass || ''}" src="${esc(src)}" alt="${esc(label)}" loading="lazy">`;
}

function imgSlot(label, extraClass, query, seed) {
  if (!query) return `<div class="img-slot ${extraClass || ''}">${esc(label)}</div>`;
  const seedStr = encodeURIComponent(query + '-' + String(seed || label));
  const fallback = `https://picsum.photos/seed/${seedStr}/640/640`;
  const src = IMG_CACHE.get(query) || fallback;
  resolveRealImage(query);
  return `<img class="img-slot-photo ${extraClass || ''}" data-extra="${esc(extraClass || '')}" data-query="${esc(query)}" src="${src}" alt="${esc(label)}" loading="lazy">`;
}

function whitebgPlaceholder(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640"><rect width="640" height="640" fill="#ffffff"/><circle cx="320" cy="250" r="86" fill="none" stroke="#E2E8F0" stroke-width="12"/><path d="M232 430h176l-30-70-46 42-38-48-62 76z" fill="#E2E8F0"/></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

function productPhotoFallback(p) {
  const seedStr = encodeURIComponent(productQuery(p) + '-' + p.id);
  return `https://picsum.photos/seed/${seedStr}/640/640`;
}

const WHITE_VERIFIED = new Set();
const WHITE_REJECTED = new Set();

function productImgSlot(p) {
  const query = productQuery(p) + ' white background';
  const fallback = productPhotoFallback(p);
  const resolved = IMG_CACHE.get(query);
  const src = (resolved && !WHITE_REJECTED.has(resolved)) ? resolved : fallback;
  resolveRealImage(query);
  return `<img class="img-slot-photo img-check-white" data-query="${esc(query)}" data-fallback="${esc(fallback)}" crossorigin="anonymous" src="${src}" alt="${esc(p.ph)}" loading="lazy">`;
}

let whiteCheckCanvas = null;
function isWhiteEnough(img) {
  if (!whiteCheckCanvas) whiteCheckCanvas = document.createElement('canvas');
  whiteCheckCanvas.width = 16; whiteCheckCanvas.height = 16;
  const ctx = whiteCheckCanvas.getContext('2d', { willReadFrequently: true });
  const w = img.naturalWidth, h = img.naturalHeight;
  if (!w || !h) return true;
  const corners = [[0, 0], [w - 16, 0], [0, h - 16], [w - 16, h - 16]];
  let whiteCorners = 0;
  corners.forEach(([sx, sy]) => {
    ctx.clearRect(0, 0, 16, 16);
    ctx.drawImage(img, Math.max(0, sx), Math.max(0, sy), 16, 16, 0, 0, 16, 16);
    const data = ctx.getImageData(0, 0, 16, 16).data;
    let sum = 0, n = 0;
    for (let i = 0; i < data.length; i += 4) { sum += (data[i] + data[i + 1] + data[i + 2]) / 3; n++; }
    if (sum / n > 232) whiteCorners++;
  });
  return whiteCorners >= 3;
}

function checkWhiteBackground(img) {
  if (!img || img.tagName !== 'IMG' || !img.classList.contains('img-check-white')) return;
  if (img.src.startsWith('data:')) return;
  if (WHITE_VERIFIED.has(img.src)) return;
  if (WHITE_REJECTED.has(img.src)) { img.src = img.dataset.fallback; return; }
  try {
    if (isWhiteEnough(img)) WHITE_VERIFIED.add(img.src);
    else { WHITE_REJECTED.add(img.src); img.src = img.dataset.fallback; }
  } catch (err) {
    /* cross-origin canvas read blocked — can't verify, leave photo as-is */
  }
}

function heartIcon(filled) {
  if (filled) return `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 21s-7.5-4.6-10.2-9.2C.1 8.9 1.1 5.3 4.3 4.1 6.6 3.2 9 4 12 7c3-3 5.4-3.8 7.7-2.9 3.2 1.2 4.2 4.8 2.5 7.7C19.5 16.4 12 21 12 21z"/></svg>`;
  return `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21s-7.5-4.6-10.2-9.2C.1 8.9 1.1 5.3 4.3 4.1 6.6 3.2 9 4 12 7c3-3 5.4-3.8 7.7-2.9 3.2 1.2 4.2 4.8 2.5 7.7C19.5 16.4 12 21 12 21z"/></svg>`;
}

function cartIcon() {
  return `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1.4" fill="currentColor" stroke="none"/><circle cx="18" cy="21" r="1.4" fill="currentColor" stroke="none"/><path d="M2.5 3h2.5l2.6 12.6a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21.5 7H6"/></svg>`;
}

const CATEGORY_ICONS = {
  food: '<path d="M6 2v8a2 2 0 0 0 2 2v10"/><path d="M6 2v8"/><path d="M9 2v8"/><path d="M18 2c-2 1-3 3-3 6s1 4 3 5v9"/>',
  beauty: '<path d="M12 2c1.8 2.2 2.8 4.3 2.8 6.2A2.8 2.8 0 0 1 12 11a2.8 2.8 0 0 1-2.8-2.8C9.2 6.3 10.2 4.2 12 2z"/><path d="M12 11v11"/><path d="M8 22h8"/>',
  fashion: '<path d="M9 4l3 2 3-2 4 3-2.5 3L15 9v11H9V9l-1.5 1L5 7z"/>',
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',
  craft: '<path d="M12 2a4 4 0 0 1 4 4c0 1.8-1 3-2 4l3 5a3 3 0 0 1-3 4H10a3 3 0 0 1-3-4l3-5c-1-1-2-2.2-2-4a4 4 0 0 1 4-4z"/>',
  health: '<path d="M20 8.5c0 4.5-4.5 8-8 11.5-3.5-3.5-8-7-8-11.5A4.5 4.5 0 0 1 12 5a4.5 4.5 0 0 1 8 3.5z"/><path d="M8.5 11h2l1.2-2.4 1.6 4.8 1.2-2.4h1.5"/>',
  farm: '<path d="M12 22V12"/><path d="M12 12C12 7 8 5 4 5c0 5 3 8 8 8z"/><path d="M12 15c0-4 3-6 7-6 0 4.5-2.8 7-7 7z"/>',
  baby: '<circle cx="12" cy="8" r="4"/><path d="M8 9.5C6 10.5 5 12.5 5 16c2 2 4.5 3 7 3s5-1 7-3c0-3.5-1-5.5-3-6.5"/>',
  gift: '<rect x="4" y="9" width="16" height="12" rx="1.5"/><path d="M4 13h16"/><path d="M12 9v12"/><path d="M12 9c-1.2-3-3-4.5-4.5-4.5A2 2 0 0 0 5.5 6.5C5.5 8.5 8 9 12 9z"/><path d="M12 9c1.2-3 3-4.5 4.5-4.5A2 2 0 0 1 18.5 6.5C18.5 8.5 16 9 12 9z"/>',
  industry: '<path d="M3 21V11l6 4v-4l6 4V8l6 4v9z"/><path d="M3 21h18"/>'
};

function trustIcon(key) {
  const paths = {
    truck: '<path d="M2 7h11v9H2z"/><path d="M13 10h4l4 3v3h-8z"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    returnItem: '<path d="M3 11a9 9 0 1 1 2.6 6.4"/><path d="M3 5v6h6"/>',
    shield: '<path d="M12 2l8 3.5v5.3c0 5-3.4 8.8-8 11.2-4.6-2.4-8-6.2-8-11.2V5.5z"/><path d="M9 12l2 2 4-4.5"/>',
    support: '<circle cx="8.5" cy="8" r="3.2"/><circle cx="16" cy="9" r="2.6"/><path d="M3 20c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6"/><path d="M14 20c.3-2.7 1.8-4.7 4-5.2"/>'
  };
  return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[key] || ''}</svg>`;
}

function categoryIcon(key) {
  const path = CATEGORY_ICONS[key] || CATEGORY_ICONS.gift;
  return `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
}

function scrollArrows(targetId) {
  return `
  <button class="scroll-arrow scroll-arrow-left" data-action="scrollRow" data-target="${targetId}" data-dir="-1" aria-label="เลื่อนไปทางซ้าย">‹</button>
  <button class="scroll-arrow scroll-arrow-right" data-action="scrollRow" data-target="${targetId}" data-dir="1" aria-label="เลื่อนไปทางขวา">›</button>`;
}

function scrollArrowRight(targetId) {
  return `<button class="scroll-arrow scroll-arrow-right" data-action="scrollRow" data-target="${targetId}" data-dir="1" aria-label="เลื่อนไปทางขวา">›</button>`;
}

function imgErrorFallback(e) {
  const img = e.target;
  if (!img || img.tagName !== 'IMG' || !img.classList.contains('img-slot-photo')) return;
  const div = document.createElement('div');
  div.className = 'img-slot ' + (img.dataset.extra || '');
  div.textContent = img.alt || '';
  img.replaceWith(div);
}

/* ============================== QR GRAPHIC ============================== */

function qrGraphicHtml() {
  const N = 25, seed = 7;
  const inBox = (r, c, r0, c0) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
  const ring = (r, c, r0, c0) => {
    const dr = r - r0, dc = c - c0;
    const edge = dr === 0 || dr === 6 || dc === 0 || dc === 6;
    const core = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
    return edge || core;
  };
  const finder = (r, c) => {
    if (inBox(r, c, 0, 0)) return ring(r, c, 0, 0);
    if (inBox(r, c, 0, N - 7)) return ring(r, c, 0, N - 7);
    if (inBox(r, c, N - 7, 0)) return ring(r, c, N - 7, 0);
    return null;
  };
  let cells = '';
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const f = finder(r, c);
      const on = f === null ? ((r * 7 + c * 13 + ((r * c * seed) % 5)) % 3 === 0) : f;
      cells += `<div style="background:${on ? '#1E293B' : 'transparent'}"></div>`;
    }
  }
  return `<div class="qr-grid" style="grid-template-columns:repeat(${N},1fr)">${cells}</div>`;
}

/* ============================== DERIVED VIEW MODEL ============================== */

function view() {
  const st = state;
  const vw = st.vw;
  const pdpWide = vw >= 1180;
  const feedCols = vw < 560 ? 2 : vw < 860 ? 3 : 4;

  const card = p => {
    const hasDisc = !!p.old;
    return {
      ...p,
      ph: p.cat,
      priceText: baht(p.price),
      oldText: hasDisc ? baht(p.old) : '',
      hasDisc,
      discText: hasDisc ? '-' + Math.round((1 - p.price / p.old) * 100) + '%' : '',
      soldText: 'ขายแล้ว ' + compact(p.sold),
      ratingText: p.rating.toFixed(1),
      reviewCountText: Math.round(p.sold / 7).toLocaleString('en-US')
    };
  };

  const q = st.query.trim();
  let feedAll = PRODUCTS.filter(p => {
    if (st.cat && p.cat !== st.cat) return false;
    if (!q) return true;
    return (p.name + p.shop + p.province + p.cat).indexOf(q) >= 0;
  });
  const total = feedAll.length;
  const feed = feedAll.slice(0, st.visible).map(card);

  const remain = Math.max(0, flashEnd - st.now);
  const p = find(st.pid);
  const unit = unitPrice(p, st.qty, st.mode);
  const isWholesale = st.mode === 'wholesale';

  const cartItems = st.cart.map(c => {
    const prod = find(c.id);
    const u = unitPrice(prod, c.qty, c.mode);
    return {
      ...prod, key: c.key, qty: c.qty, mode: c.mode,
      unitText: baht(u) + ' / ชิ้น',
      modeText: c.mode === 'wholesale' ? 'ราคาขายส่ง (B2B)' : 'ราคาปลีก (B2C)',
      lineTotal: baht(u * c.qty),
      line: u * c.qty
    };
  });

  const shipFees = { post: 35, flash: 45, kerry: 60 };
  const subtotal = cartItems.reduce((a, b) => a + b.line, 0);
  const shipFee = cartItems.length ? shipFees[st.ship] : 0;
  const discount = st.voucherOk ? Math.round(subtotal * 0.1) : 0;
  const grand = subtotal + shipFee - discount;

  const groups = [];
  cartItems.forEach(it => {
    let g = groups.find(x => x.shop === it.shop);
    if (!g) { g = { shop: it.shop, province: it.province, items: [], voucherText: 'ส่งฟรีเมื่อซื้อครบ ฿500 จากร้านนี้' }; groups.push(g); }
    g.items.push(it);
  });

  const qrRemain = Math.max(0, qrEnd - st.now);

  return {
    st, vw, pdpWide, feedCols, feed, total, q, remain, p, unit, isWholesale,
    cartItems, subtotal, shipFee, discount, grand, groups, qrRemain, card
  };
}

/* ============================== RENDER: HEADER ============================== */

function renderHeader(vm) {
  const st = vm.st;
  const cartCount = vm.cartItems.reduce((a, b) => a + b.qty, 0);
  const suggestions = vm.q ? PRODUCTS.filter(x => (x.name + x.shop).indexOf(vm.q) >= 0).slice(0, 4) : [];
  const quickLinks = ['อาหารและเครื่องดื่ม', 'งานหัตถกรรม', 'แฟชั่น', 'ของตกแต่งบ้าน'];

  return `
  <div class="utility-bar">
    <div class="wrap">
      <div class="utility-left">
        <span class="gov-label">เว็บไซต์ทางการของ สสว.</span>
        <span class="utility-sep">|</span>
        <a href="#">พอร์ทัล OSMEP</a>
        <a href="#">ศูนย์ช่วยเหลือ</a>
        <a href="#">สมัครเป็นผู้ขาย</a>
      </div>
      <div class="utility-right">
        <div class="hub-icon">รายการ</div>
        <div class="hub-icon" data-action="goCart">
          ตะกร้า
          ${cartCount > 0 ? `<span class="hub-badge">${cartCount}</span>` : ''}
        </div>
        <div class="hub-sep"></div>
        <div class="hub-profile">
          <div class="hub-avatar">ก</div>
          <div class="hub-name">กัญญา<div class="hub-verified">ยืนยันตัวตนแล้ว</div></div>
        </div>
      </div>
    </div>
  </div>

  <div class="site-header">
    <div class="header-row">
      <div class="brand" data-action="goHome">
        <img class="brand-mark" src="assets/logo.svg" alt="SME.GO">
      </div>

      <div class="nav-links">
        ${quickLinks.map(l => `<span class="nav-link" data-action="goHome">${esc(l)}</span>`).join('')}
      </div>

      <div class="search-wrap">
        <input class="search-input" id="searchInput" value="${esc(st.query)}" placeholder="ค้นหาสินค้า ร้านค้า หรือจังหวัด…">
        <div class="search-btn">ค้น</div>
        ${vm.q && st.screen === 'home' ? `
        <div class="suggest-panel">
          <div class="suggest-label">คำค้นหาแนะนำ</div>
          ${suggestions.map(s => `<div class="suggest-item" data-action="pickSuggestion" data-id="${s.id}">${esc(s.name)}</div>`).join('')}
        </div>` : ''}
      </div>

      <button class="menu-toggle-btn" data-action="toggleMenu">
        <span class="menu-icon"><span></span><span></span><span></span></span>
        หมวดหมู่ทั้งหมด
      </button>
    </div>

    ${st.menuOpen ? `
    <div class="menu-panel">
      <div class="menu-grid">
        ${CATS.map(c => `
        <div class="menu-cell" data-action="pickCategory" data-cat="${esc(c.n)}">
          <div class="menu-glyph">${esc(c.g)}</div>
          <div class="menu-name">${esc(c.n)}</div>
        </div>`).join('')}
      </div>
    </div>` : ''}
  </div>`;
}

/* ============================== RENDER: HOME ============================== */

let lastHeroSlideAnimated = -1;

function renderHome(vm) {
  const st = vm.st;
  const hero = HEROES[st.slide];
  const heroAnim = st.slide !== lastHeroSlideAnimated;
  lastHeroSlideAnimated = st.slide;

  const flashItems = PRODUCTS.filter(x => x.flash).map(x => {
    const c = vm.card(x);
    const pct = Math.max(8, Math.min(92, Math.round(100 - x.stock / 5)));
    return { ...c, stockPct: pct + '%', stockText: 'เหลือ ' + x.stock + ' ชิ้น' };
  });

  const feedTabs = [{ n: null, l: 'ทั้งหมด' }, ...CATS.map(c => ({ n: c.n, l: c.n }))];

  return `
  <div data-screen-label="Home">
    <div class="hero-banner hero-banner-full">
        <div class="hero-image" id="heroVideoHost">${hero.video ? '' : (hero.image ? staticImg('ภาพสินค้าแคมเปญ (เต็มแบนเนอร์)', '', hero.image) : imgSlot('ภาพสินค้าแคมเปญ (เต็มแบนเนอร์)', '', hero.query, 'hero-' + st.slide))}</div>
        <div class="hero-scrim"></div>
        <div class="hero-content">
          <div class="hero-title ${heroAnim ? 'hero-anim-title' : ''}">${esc(hero.t)}</div>
          <div class="hero-sub ${heroAnim ? 'hero-anim-sub' : ''}">${esc(hero.s)}</div>
          <button class="hero-cta ${heroAnim ? 'hero-anim-cta' : ''}" data-action="goHome">ช้อปเลย</button>
        </div>
        <div class="hero-dots-row">
          ${HEROES.map((h, i) => `<div class="hero-dot" data-action="pickSlide" data-slide="${i}" style="width:${i === st.slide ? '20px' : '7px'};background:${i === st.slide ? '#FFFFFF' : 'rgba(255,255,255,.5)'}"></div>`).join('')}
        </div>
    </div>

    <div class="feature-tiles reveal-stagger" data-reveal-id="feature-tiles">
      ${FEATURE_TILES.map(t => t.img ? `
      <div class="promo-banner" style="background:${t.theme === 'blue' ? 'var(--brand-blue)' : '#FFFFFF'}">
        <div class="promo-banner-text" style="max-width:34%;padding:20px;text-align:left">
          <div class="promo-banner-title" style="color:${t.theme === 'blue' ? '#FFFFFF' : '#1E293B'};font-size:16px;line-height:1.3">${esc(t.title)}</div>
          <div style="color:${t.theme === 'blue' ? '#DBEAFE' : '#475569'};font-size:11.5px;margin-top:6px;line-height:1.4">${esc(t.desc)}</div>
          <button class="promo-banner-btn" data-action="goHome" style="background:${t.theme === 'blue' ? '#FFFFFF' : '#1D4ED8'};color:${t.theme === 'blue' ? '#1D4ED8' : '#FFFFFF'};white-space:nowrap;font-size:12px;padding:7px 14px;margin-top:10px">ดูสินค้า</button>
        </div>
        <div class="promo-banner-image two-thirds">${staticImg('ภาพสินค้า', '', t.img)}</div>
      </div>` : `
      <div class="feature-tile">
        <div class="feature-tile-image">${imgSlot('ภาพสินค้า', '', t.query, t.slot)}</div>
        <div class="feature-tile-scrim" style="background:${t.theme === 'blue' ? '#1D4ED8' : '#FFFFFF'}"></div>
        <div class="feature-tile-body">
          <div></div>
          <div>
            <div class="feature-tile-title" style="color:${t.theme === 'blue' ? '#FFFFFF' : '#1E293B'}">${esc(t.title)}</div>
            <div class="feature-tile-desc" style="color:${t.theme === 'blue' ? '#DBEAFE' : '#475569'}">${esc(t.desc)}</div>
            <button class="feature-tile-btn" data-action="goHome" style="background:${t.theme === 'blue' ? '#FFFFFF' : '#1D4ED8'};color:${t.theme === 'blue' ? '#1D4ED8' : '#FFFFFF'}">ดูสินค้า</button>
          </div>
        </div>
      </div>`).join('')}
    </div>

    <div class="promo-duo reveal-stagger" data-reveal-id="promo-duo">
      ${PROMO_TILES.map(t => t.img ? `
      <div class="promo-card" style="background:var(--brand-blue);padding:0;display:flex;flex-direction:row;align-items:center;justify-content:flex-start;min-height:0;height:290px">
        <div class="promo-banner-text" style="max-width:34%;position:relative;z-index:2;text-align:left">
          <div class="promo-banner-title" style="color:#FFFFFF;font-size:19px">${esc(t.title)}</div>
          <div style="color:#DBEAFE;font-size:13px;margin-top:8px;line-height:1.5">${esc(t.desc)}</div>
          <button class="promo-banner-btn" data-action="goHome" style="background:#FFFFFF;color:#1D4ED8;white-space:nowrap">เลือกชม</button>
        </div>
        <div class="promo-banner-image two-thirds crop-fixed">${staticImg('ภาพสินค้า', '', t.img)}</div>
      </div>` : `
      <div class="promo-card" style="background:${t.theme === 'blue' ? '#1D4ED8' : '#EFF8FF'};${t.theme === 'blue' ? '' : 'border:1px solid #BFDBFE'}">
        <div>
          <div class="promo-card-title" style="color:${t.theme === 'blue' ? '#FFFFFF' : '#1E293B'}">${esc(t.title)}</div>
          <div class="promo-card-desc" style="color:${t.theme === 'blue' ? '#DBEAFE' : '#475569'}">${esc(t.desc)}</div>
        </div>
        <button class="promo-card-btn" data-action="goHome" style="background:${t.theme === 'blue' ? '#FFFFFF' : '#1D4ED8'};color:${t.theme === 'blue' ? '#1D4ED8' : '#FFFFFF'}">เลือกชม</button>
        <div class="promo-card-image">${imgSlot('ภาพสินค้า', '', t.query, t.slot)}</div>
      </div>`).join('')}
    </div>

    <div class="section">
      <div class="category-rail-title reveal" data-reveal-id="category-title">เลือกตามหมวดหมู่</div>
      <div class="scroll-wrap">
        <div class="category-scroll reveal-stagger" data-reveal-id="category-items" id="categoryScroll">
          ${CATS.map(c => `
          <div class="category-item" data-action="pickCategory" data-cat="${esc(c.n)}">
            <div class="category-circle">${categoryIcon(c.icon)}</div>
            <div class="category-label">${esc(c.n)}</div>
          </div>`).join('')}
        </div>
        ${scrollArrows('categoryScroll')}
      </div>
    </div>

    <div class="section section-flash">
      <div class="flash-panel reveal" data-reveal-id="flash-head">
        <div class="flash-info">
          <span class="flash-badge">⚡ FLASH DEAL</span>
          <div class="flash-title">ดีลเด็ด ประจำวัน</div>
          <div class="flash-subtitle">สินค้าคุณภาพ ราคาพิเศษ</div>
          <div class="countdown" id="flashCountdown">
            <div class="count-box"><div class="count-num">${pad(Math.floor(vm.remain / 86400e3))}</div><div class="count-unit">วัน</div></div>
            <div class="count-box"><div class="count-num">${pad(Math.floor(vm.remain / 3600e3) % 24)}</div><div class="count-unit">ชม.</div></div>
            <div class="count-box"><div class="count-num">${pad(Math.floor(vm.remain / 60e3) % 60)}</div><div class="count-unit">นาที</div></div>
            <div class="count-box"><div class="count-num">${pad(Math.floor(vm.remain / 1000) % 60)}</div><div class="count-unit">วินาที</div></div>
          </div>
          <a href="#" class="flash-cta">ดูดีลทั้งหมด</a>
        </div>
        <div class="scroll-wrap flash-scroll-wrap">
          <div class="flash-scroll reveal-stagger" data-reveal-id="flash-items" id="flashScroll">
            ${flashItems.map(p => `
            <div class="product-card flash-card" data-action="openProduct" data-id="${p.id}">
              <div class="product-media">
                ${imgSlot(p.ph, '', productQuery(p), p.id)}
                <div class="verified-badge-circle ${st.favorites.has(p.id) ? 'is-fav' : ''}" data-action="toggleFavorite" data-id="${p.id}">${heartIcon(st.favorites.has(p.id))}</div>
                <div class="disc-badge">${esc(p.discText)}</div>
              </div>
              <div class="product-body">
                <div class="product-name">${esc(p.name)}</div>
                <div class="price-row">
                  <span class="price-now">${p.priceText}</span>
                  <span class="price-old">${p.oldText}</span>
                </div>
                <div class="stock-track"><div class="stock-fill" style="width:${p.stockPct}"></div></div>
                <div class="stock-text">${esc(p.stockText)}</div>
              </div>
            </div>`).join('')}
          </div>
          ${scrollArrowRight('flashScroll')}
        </div>
      </div>
    </div>

    <div class="section" style="padding-bottom:40px">
      <div class="best-sellers-head reveal" data-reveal-id="best-sellers-head">
        <div class="best-sellers-title">สินค้าขายดีตามหมวดหมู่</div>
      </div>
      <div class="scroll-wrap scroll-wrap-tabs">
        <div class="feed-tabs reveal-stagger" data-reveal-id="feed-tabs" id="feedTabsScroll">
          ${feedTabs.map(c => `<div class="feed-tab" data-action="pickCategory" data-cat="${c.n ? esc(c.n) : ''}" style="background:${st.cat === c.n ? '#1D4ED8' : '#F3F4F6'};color:${st.cat === c.n ? '#FFFFFF' : '#4B5563'}">${esc(c.l)}</div>`).join('')}
        </div>
        ${scrollArrows('feedTabsScroll')}
      </div>
      <div class="feed-grid reveal-stagger" data-reveal-id="feed-grid" style="grid-template-columns:repeat(${vm.feedCols},minmax(0,1fr))">
        ${vm.feed.map(p => `
        <div class="product-card feed-card" data-action="openProduct" data-id="${p.id}">
          <div class="product-media">
            ${productImgSlot(p)}
            <div class="verified-badge-circle ${st.favorites.has(p.id) ? 'is-fav' : ''}" data-action="toggleFavorite" data-id="${p.id}">${heartIcon(st.favorites.has(p.id))}</div>
            ${p.hasDisc ? `<div class="disc-badge">${esc(p.discText)}</div>` : ''}
          </div>
          <div class="product-body">
            <div class="product-name">${esc(p.name)}</div>
            <div class="price-row">
              <span class="price-now">${p.priceText}</span>
              ${p.hasDisc ? `<span class="price-old">${p.oldText}</span>` : ''}
            </div>
            <div class="feed-meta-row">
              <span class="feed-rating"><span class="star">★</span> ${p.ratingText} (${p.reviewCountText})</span>
              <button class="feed-cart-btn" data-action="quickAddToCart" data-id="${p.id}" aria-label="เพิ่มลงตะกร้า">${cartIcon()}</button>
            </div>
          </div>
        </div>`).join('')}
      </div>
      ${st.visible < vm.total ? `
      <div class="load-more-wrap">
        <button class="btn btn-outline pill" data-action="loadMore">โหลดสินค้าเพิ่มเติม</button>
      </div>` : ''}
    </div>

    <div class="section">
      <div class="newsletter-home-card reveal-stagger" data-reveal-id="newsletter">
        <div>
          <div class="newsletter-home-title">รับข่าวสารและส่วนลดสินค้า SME ใหม่ๆ</div>
          <div class="newsletter-home-desc">สมัครรับอีเมลอัปเดตสินค้าและโปรโมชันจากผู้ประกอบการ SME ทั่วประเทศ</div>
          <div class="newsletter-home-form">
            <input class="newsletter-home-input" placeholder="อีเมลของคุณ">
            <button class="newsletter-home-btn">สมัครรับข่าวสาร</button>
          </div>
        </div>
        <div class="newsletter-home-image">${staticImg('ภาพประกอบ', '', 'assets/uploads/newsletter-girl.png')}</div>
      </div>
    </div>

    <div class="section">
      <div class="news-head reveal" data-reveal-id="news-head">
        <div class="news-head-title">ข่าวสารและอัปเดต</div>
        <span class="news-head-link">ดูทั้งหมด</span>
      </div>
      <div class="news-grid reveal-stagger" data-reveal-id="news-grid">
        ${NEWS_ITEMS.map(n => `
        <div class="news-card">
          <div class="news-card-image">${staticImg('ภาพข่าว', '', n.img)}</div>
          <div class="news-card-body">
            <div class="news-card-date">${esc(n.date)}</div>
            <div class="news-card-title">${esc(n.title)}</div>
            <button class="news-card-btn">อ่านต่อ</button>
          </div>
        </div>`).join('')}
      </div>
    </div>

    <div class="section">
      <div class="promo-banner-duo reveal-stagger" data-reveal-id="promo-banner-duo">
        <div class="promo-banner promo-banner-fashion">
          <div class="promo-banner-text">
            <div class="promo-banner-title">แฟชั่นหน้าร้อน<br>คอลใหม่มาแล้ว!</div>
            <div class="promo-banner-discount">ลดสูงสุด 50%</div>
            <button class="promo-banner-btn" data-action="goHome">ช้อปเลย</button>
          </div>
          <div class="promo-banner-image">${staticImg('แฟชั่นฤดูร้อน', '', 'assets/uploads/promo-fashion-girl.png')}</div>
        </div>
        <div class="promo-banner promo-banner-home">
          <div class="promo-banner-text">
            <div class="promo-banner-title">แต่งบ้านให้น่าอยู่<br>ดีต่อใจ ดีต่อชีวิต</div>
            <div class="promo-banner-discount">ลดสูงสุด 40%</div>
            <button class="promo-banner-btn" data-action="goHome">ช้อปเลย</button>
          </div>
          <div class="promo-banner-image">${staticImg('ของแต่งบ้าน', '', 'assets/uploads/promo-home-decor.png')}</div>
        </div>
      </div>
    </div>

    <div class="section" style="padding-bottom:40px">
      <div class="trust-badges reveal-stagger" data-reveal-id="trust-badges">
        <div class="trust-badge">
          <div class="trust-badge-icon">${trustIcon('truck')}</div>
          <div class="trust-badge-text">
            <div class="trust-badge-title">ส่งฟรีทั่วไทย</div>
            <div class="trust-badge-sub">เมื่อสั่งครบ 1,000 บาท</div>
          </div>
        </div>
        <div class="trust-badge">
          <div class="trust-badge-icon">${trustIcon('returnItem')}</div>
          <div class="trust-badge-text">
            <div class="trust-badge-title">คืนสินค้าง่าย</div>
            <div class="trust-badge-sub">ภายใน 7 วัน</div>
          </div>
        </div>
        <div class="trust-badge">
          <div class="trust-badge-icon">${trustIcon('shield')}</div>
          <div class="trust-badge-text">
            <div class="trust-badge-title">ชำระเงินปลอดภัย</div>
            <div class="trust-badge-sub">มั่นใจ 100%</div>
          </div>
        </div>
        <div class="trust-badge">
          <div class="trust-badge-icon">${trustIcon('support')}</div>
          <div class="trust-badge-text">
            <div class="trust-badge-title">ซัพพอร์ต 24/7</div>
            <div class="trust-badge-sub">พร้อมดูแลคุณ</div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ============================== RENDER: PDP ============================== */

function renderPdp(vm) {
  const st = vm.st, p = vm.p, unit = vm.unit, isWholesale = vm.isWholesale;
  const reviewCount = Math.round(p.sold / 7);
  const hasDisc = isWholesale ? unit < p.price : !!p.old;
  const discText = isWholesale ? '-' + Math.round((1 - unit / p.price) * 100) + '%' : (p.old ? '-' + Math.round((1 - p.price / p.old) * 100) + '%' : '');
  const priceNote = isWholesale ? 'ราคาต่อหน่วยปรับอัตโนมัติตามจำนวนที่สั่ง · ยังไม่รวมภาษีมูลค่าเพิ่ม' : 'รวมภาษีมูลค่าเพิ่มแล้ว · จัดส่งจาก จ.' + p.province;
  const pdDesc = 'สินค้าจากผู้ประกอบการที่ขึ้นทะเบียนกับ สสว. ผ่านการตรวจสอบตัวตนด้วย SME One ID และตรวจคุณภาพตามมาตรฐานของโครงการ ผลิตในจังหวัด' + p.province + ' โดยชุมชนผู้ผลิตท้องถิ่น พร้อมใบรับรองแหล่งกำเนิดสินค้าและเอกสารประกอบการส่งออก';

  const specs = [
    { k: 'หมวดหมู่', v: p.cat }, { k: 'แหล่งผลิต', v: 'จ.' + p.province },
    { k: 'ระดับการยืนยัน', v: 'Level 3 — Export Ready' }, { k: 'มาตรฐาน', v: 'OTOP 5 ดาว, อย.' },
    { k: 'พร้อมส่ง', v: p.stock + ' ชิ้น' }, { k: 'รหัสสินค้า', v: p.id.toUpperCase() + '-2569' }
  ];

  const tiers = [
    { range: '1 – 9 ชิ้น', price: baht(p.price), save: '—', lo: 1, hi: 9 },
    { range: '10 – 49 ชิ้น', price: baht(Math.round(p.price * 0.89)), save: '11%', lo: 10, hi: 49 },
    { range: '50 ชิ้นขึ้นไป', price: baht(Math.round(p.price * 0.77)), save: '23%', lo: 50, hi: 1e9 }
  ];

  const ratingBars = [5, 4, 3, 2, 1].map((s, i) => ({ star: s, n: [820, 190, 42, 11, 4][i], pct: [82, 19, 5, 2, 1][i] + '%' }));
  const reviewChips = ['ทั้งหมด', '5 ดาว', 'มีรูปภาพ', 'ผู้ซื้อยืนยันแล้ว'];
  const reviews = [
    { initial: 'ณ', name: 'ณัฐพร ว.', stars: '★★★★★', date: '12 ส.ค. 2569', text: 'งานฝีมือประณีตมาก แพ็กมาอย่างดี ส่งถึงภายในสองวัน ตรงปกทุกอย่าง' },
    { initial: 'ส', name: 'สุริยา ก.', stars: '★★★★★', date: '8 ส.ค. 2569', text: 'สั่งซื้อแบบขายส่งไปทำของชำร่วยบริษัท ผู้ขายออกใบกำกับภาษีให้เรียบร้อย' },
    { initial: 'พ', name: 'พิมพ์ชนก อ.', stars: '★★★★☆', date: '2 ส.ค. 2569', text: 'คุณภาพดีตามราคา อยากให้มีตัวเลือกสีเพิ่มอีกหน่อย' }
  ].filter(r => st.reviewFilter !== '5 ดาว' || r.stars.indexOf('☆') < 0);

  const carriers = [
    { name: 'ไปรษณีย์ไทย', eta: '3–4 วันทำการ', fee: baht(35) },
    { name: 'Flash Express', eta: '1–2 วันทำการ', fee: baht(45) },
    { name: 'Kerry Express', eta: '1 วันทำการ', fee: baht(60) }
  ];

  return `
  <div data-screen-label="Product detail" class="container" style="padding:16px 16px 40px">
    <div class="breadcrumb">
      <span class="crumb-link" data-action="goHome">หน้าแรก</span> / ${esc(p.cat)} / <span class="crumb-current">${esc(p.name)}</span>
    </div>

    <div class="pdp-grid">
      <div class="gallery-card" ${vm.pdpWide ? '' : 'style="max-width:440px"'}>
        <div class="gallery-main">${imgSlot('ภาพสินค้าหลัก 1:1', '', productQuery(p), p.id)}</div>
        <div class="gallery-thumbs">
          ${[0, 1, 2, 3, 4].map(i => `<div class="gallery-thumb ${i === 0 ? 'active' : ''}">${imgSlot('มุมที่ ' + (i + 1), '', productQuery(p), p.id + '-gal-' + i)}</div>`).join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:48px">
        <div class="pdp-info-card">
          <div class="pdp-badges">
            <span class="badge-verified">✓ สสว. Verified SME</span>
            <span class="badge-cat">${esc(p.cat)}</span>
          </div>
          <h1 class="pdp-title">${esc(p.name)}</h1>
          <div class="pdp-meta">
            <span><span class="star">★</span> <b style="color:var(--slate-dark)">${p.rating.toFixed(1)}</b></span>
            <span class="meta-sep">|</span>
            <span>${reviewCount} รีวิว</span>
            <span class="meta-sep">|</span>
            <span>ขายแล้ว ${compact(p.sold)} ชิ้น</span>
          </div>

          <div class="mode-toggle">
            <div class="mode-btn ${!isWholesale ? 'active' : ''}" data-action="setRetail">ซื้อปลีก (B2C)</div>
            <div class="mode-btn ${isWholesale ? 'active' : ''}" data-action="setWholesale">ซื้อส่ง (B2B)</div>
          </div>

          <div class="price-box">
            <div style="display:flex;align-items:baseline;gap:36px;flex-wrap:wrap">
              <span class="price-big">${baht(unit)}</span>
              ${hasDisc ? `
              <span class="price-old" style="font-size:15px">${p.old ? baht(p.old) : baht(p.price)}</span>
              <span class="disc-pill">${discText}</span>` : ''}
            </div>
            <div class="price-note">${priceNote}</div>
          </div>

          ${isWholesale ? `
          <div style="margin-top:16px">
            <div style="font-size:15px;font-weight:500;margin-bottom:10px">ราคาขายส่งแบบขั้นบันได</div>
            <div class="tier-table">
              <div class="tier-head"><span>จำนวน</span><span>ราคาต่อหน่วย</span><span>ประหยัด</span></div>
              ${tiers.map(t => `
              <div class="tier-row ${st.qty >= t.lo && st.qty <= t.hi ? 'active' : ''}">
                <span style="color:#334155">${esc(t.range)}</span>
                <span style="font-weight:700;color:var(--slate-dark)">${t.price}</span>
                <span class="tier-save">${esc(t.save)}</span>
              </div>`).join('')}
            </div>
            <button class="btn btn-outline btn-block" style="margin-top:12px" data-action="requestQuote">ขอใบเสนอราคา (สำหรับองค์กร / จัดซื้อภาครัฐ)</button>
            ${st.quoteSent ? `<div class="notice-green">ส่งคำขอใบเสนอราคาแล้ว ผู้ขายจะติดต่อกลับภายใน 24 ชั่วโมง</div>` : ''}
          </div>` : ''}

          <div class="qty-row">
            <span style="font-size:13.5px;color:var(--slate-body)">จำนวน</span>
            <div class="qty-stepper">
              <div class="qty-btn" data-action="decQty">−</div>
              <div class="qty-val">${st.qty}</div>
              <div class="qty-btn" data-action="incQty">+</div>
            </div>
            <span style="font-size:12.5px;color:var(--slate-body)">คงเหลือ ${p.stock} ชิ้น</span>
            <span style="margin-left:auto;font-size:13.5px;color:var(--slate-body)">รวม <b class="num" style="font-size:17px;color:var(--slate-dark)">${baht(unit * st.qty)}</b></span>
          </div>

          <div class="cta-row">
            <button class="btn btn-outline" data-action="addToCart">เพิ่มลงตะกร้า</button>
            <button class="btn btn-primary" data-action="buyNow">ซื้อทันที</button>
          </div>
          ${st.addedToast ? `<div class="notice-green">เพิ่มสินค้าลงตะกร้าแล้ว</div>` : ''}
        </div>

        <div class="pdp-info-card">
          <div style="font-size:16px;font-weight:500;margin-bottom:12px">รายละเอียดสินค้า</div>
          <div class="spec-desc">${esc(pdDesc)}</div>
          <div class="spec-grid">
            ${specs.map(s => `<div class="spec-row"><span class="spec-key">${esc(s.k)}</span><span style="color:var(--slate-dark)">${esc(s.v)}</span></div>`).join('')}
          </div>
        </div>

        <div class="pdp-info-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:36px;flex-wrap:wrap">
            <div style="font-size:16px;font-weight:500">รีวิวจากผู้ซื้อ</div>
            <div class="chip-row" style="display:flex;gap:21px;flex-wrap:wrap">
              ${reviewChips.map(l => `<div class="feed-tab" style="border:1px solid ${st.reviewFilter === l ? 'var(--brand-blue)' : 'var(--border-subtle)'};background:${st.reviewFilter === l ? '#EFF8FF' : '#FFFFFF'};color:${st.reviewFilter === l ? 'var(--brand-blue)' : 'var(--slate-body)'}" data-action="pickReviewFilter" data-filter="${esc(l)}">${esc(l)}</div>`).join('')}
            </div>
          </div>
          <div class="review-summary">
            <div style="text-align:center">
              <div class="review-score">${p.rating.toFixed(1)}</div>
              <div style="color:var(--lime);font-size:13px">★★★★★</div>
              <div style="font-size:11.5px;color:var(--slate-body);margin-top:3px">${reviewCount} รีวิว</div>
            </div>
            <div class="review-bars">
              ${ratingBars.map(b => `
              <div class="bar-row">
                <span style="width:28px">${b.star}★</span>
                <span class="bar-track"><span class="bar-fill" style="width:${b.pct}"></span></span>
                <span style="width:38px;text-align:right">${b.n}</span>
              </div>`).join('')}
            </div>
          </div>
          <div>
            ${reviews.map(r => `
            <div class="review-item">
              <div class="review-avatar">${esc(r.initial)}</div>
              <div style="flex:1">
                <div class="review-head">
                  <span style="font-size:13.5px;color:var(--slate-dark)">${esc(r.name)}</span>
                  <span style="color:var(--lime);font-size:12px">${r.stars}</span>
                  <span class="review-verified">ผู้ซื้อที่ยืนยันแล้ว</span>
                  <span class="review-date">${esc(r.date)}</span>
                </div>
                <div class="review-text">${esc(r.text)}</div>
              </div>
            </div>`).join('')}
          </div>
        </div>
      </div>

      <div class="pdp-side-col">
        <div class="shop-card">
          <div class="shop-head">
            <div class="shop-logo">${imgSlot('โลโก้ร้าน', '', productQuery(p), 'pdp-shop-logo')}</div>
            <div style="min-width:0">
              <div style="font-size:14.5px;font-weight:500;color:var(--slate-dark)">${esc(p.shop)}</div>
              <div style="font-size:11.5px;color:var(--slate-body)">จ.${esc(p.province)}</div>
            </div>
          </div>
          <div class="shop-verify-box">
            <div class="shop-verify-title">✓ ยืนยันตัวตนด้วย SME One ID</div>
            <div class="num" style="font-size:11.5px;color:var(--slate-body);margin-top:5px">Reg. 0105558xxxxx · TSIC 47912</div>
            <div style="font-size:11.5px;color:var(--slate-body);margin-top:3px">ระดับการยืนยัน: Level 3 — Export Ready</div>
          </div>
          <div class="shop-actions">
            <button class="shop-btn">แชทเลย</button>
            <button class="shop-btn" data-action="visitStore" data-shop="${esc(p.shop)}">เยี่ยมชมร้าน</button>
          </div>
        </div>

        <div class="shop-card ship-card">
          <div style="font-size:14.5px;font-weight:500;margin-bottom:10px">คำนวณค่าจัดส่ง</div>
          <select id="shipToSelect">
            ${ALL_PROVINCES.map(v => `<option value="${esc(v)}" ${st.shipTo === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
          </select>
          <div style="margin-top:11px;display:flex;flex-direction:column;gap:24px">
            ${carriers.map(c => `
            <div class="carrier-row">
              <div>
                <div style="color:var(--slate-dark)">${esc(c.name)}</div>
                <div style="font-size:11.5px;color:var(--slate-body)">${esc(c.eta)}</div>
              </div>
              <div class="num" style="font-weight:700;color:var(--slate-dark)">${c.fee}</div>
            </div>`).join('')}
          </div>
        </div>

        <div class="protection-box">
          <div class="protection-title">การคุ้มครองผู้ซื้อ</div>
          <div class="protection-text">เงินจะถูกพักไว้ในระบบ Escrow ของ สสว. จนกว่าคุณจะกดยืนยันรับสินค้า หรือระบบขนส่งยืนยันการส่งมอบ + 3 วัน</div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ============================== RENDER: STORE ============================== */

function renderStore(vm) {
  const st = vm.st;
  const shopName = st.shop || find(st.pid).shop;
  const own = PRODUCTS.filter(x => x.shop === shopName);
  const base = own[0] || PRODUCTS[0];
  const more = PRODUCTS.filter(x => x.cat === base.cat && x.shop !== shopName).slice(0, 4);

  const wrap = x => ({
    ...x, ph: x.cat,
    priceText: baht(x.price), oldText: x.old ? baht(x.old) : '', hasDisc: !!x.old,
    discText: x.old ? '-' + Math.round((1 - x.price / x.old) * 100) + '%' : '',
    soldText: 'ขายแล้ว ' + compact(x.sold), rating: x.rating.toFixed(1),
    province: 'จ.' + x.province,
    open: () => { setState({ pid: x.id, qty: 1, mode: 'retail', quoteSent: false }); go('pdp'); }
  });

  const storeStats = [
    { k: 'คะแนนร้าน', v: base.rating.toFixed(1) },
    { k: 'ออร์เดอร์', v: compact(own.reduce((a, b) => a + b.sold, 0)) },
    { k: 'ตอบแชท', v: '98%' },
    { k: 'สินค้า', v: own.length }
  ];

  const storeProducts = own.map(wrap);
  const storeMore = more.map(wrap);

  const storeGrid = vm.vw < 560 ? 'repeat(2,minmax(0,1fr))' : vm.vw < 1000 ? 'repeat(3,minmax(0,1fr))' : 'repeat(4,minmax(0,1fr))';
  const storeHeadGrid = vm.vw < 1100 ? 'minmax(0,1fr)' : 'minmax(0,1fr) auto auto';
  const storeBodyGrid = vm.vw < 1000 ? 'minmax(0,1fr)' : '300px minmax(0,1fr)';

  return `
  <div data-screen-label="Store" class="container" style="padding:16px 16px 40px">
    <div class="breadcrumb">
      <span class="crumb-link" data-action="goHome">หน้าแรก</span> / ร้านค้า / <span class="crumb-current">${esc(shopName)}</span>
    </div>

    <div class="store-header">
      <div class="store-cover">${imgSlot('ภาพปกร้าน 1280×360', '', 'Thailand shop storefront', 'store-cover-' + base.id)}</div>
      <div class="store-head-content" style="display:grid;grid-template-columns:${storeHeadGrid};gap:60px;align-items:center">
        <div style="display:flex;align-items:center;gap:42px;min-width:0">
          <div class="store-logo-box">${imgSlot('โลโก้', '', productQuery(base), 'logo-' + base.id)}</div>
          <div style="min-width:0">
            <div style="font-size:20px;font-weight:600;color:var(--slate-dark)">${esc(shopName)}</div>
            <div style="font-size:13px;color:var(--slate-body);margin-top:3px">จ.${esc(base.province)} · เข้าร่วมแพลตฟอร์มปี 2565</div>
            <div style="display:inline-flex;align-items:center;gap:18px;margin-top:8px;background:#ECFDF5;border:1px solid #A7F3D0;color:#059669;font-size:12px;padding:4px 10px;border-radius:16px;box-shadow:var(--shadow-soft)">✓ สสว. Verified SME · Level 3</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:36px">
          ${storeStats.map(s => `
          <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:14px;padding:11px 12px;box-shadow:var(--shadow-soft)">
            <div style="font-family:'Satoshi',sans-serif;font-weight:700;font-size:17px;color:var(--slate-dark)">${esc(s.v)}</div>
            <div style="font-size:11.5px;color:var(--slate-body);margin-top:2px">${esc(s.k)}</div>
          </div>`).join('')}
        </div>
        <div style="display:flex;gap:27px;flex-wrap:wrap">
          <button class="btn btn-primary">ติดตามร้าน</button>
          <button class="btn btn-outline">แชทเลย</button>
        </div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:${storeBodyGrid};gap:48px;margin-top:16px;align-items:start">
      <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:16px;box-shadow:var(--shadow-soft)">
        <div style="font-size:15px;font-weight:500;margin-bottom:10px">ข้อมูลร้านค้า</div>
        <div style="font-size:13px;color:var(--slate-body);line-height:1.75">ผู้ประกอบการ SME จากจังหวัด${esc(base.province)} ผลิตและจำหน่าย${esc(base.cat)}ที่ขึ้นทะเบียนกับ สสว. ผ่านการยืนยันตัวตนด้วย SME One ID พร้อมรองรับคำสั่งซื้อทั้งแบบขายปลีกและขายส่งสำหรับองค์กรและการจัดซื้อภาครัฐ</div>
        <div style="margin-top:14px;display:flex;flex-direction:column;gap:0">
          ${[
            { k: 'เลขทะเบียนนิติบุคคล', v: '0105558xxxxx' },
            { k: 'รหัส TSIC', v: '47912' },
            { k: 'ระดับการยืนยัน', v: 'Level 3' },
            { k: 'มาตรฐานที่ได้รับ', v: 'OTOP 5 ดาว, อย.' },
            { k: 'เวลาจัดส่งโดยเฉลี่ย', v: 'ภายใน 1 วัน' }
          ].map(i => `
          <div style="display:flex;justify-content:space-between;gap:36px;padding:10px 0;border-top:1px solid #E2E8F0;font-size:12.5px">
            <span style="color:var(--slate-body)">${esc(i.k)}</span>
            <span style="color:var(--slate-dark);text-align:right">${esc(i.v)}</span>
          </div>`).join('')}
        </div>
        <div style="margin-top:14px;background:#EFF8FF;border:1px solid #BFDBFE;border-radius:14px;padding:13px;font-size:12.5px;color:#334155;line-height:1.7;box-shadow:var(--shadow-soft)">
          ร้านนี้ผ่านการตรวจสอบข้อมูลนิติบุคคลจากกรมพัฒนาธุรกิจการค้า (DBD) และฐานข้อมูล สสว. ทุกคำสั่งซื้อได้รับความคุ้มครองผ่านระบบ Escrow
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:48px">
        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;box-shadow:var(--shadow-soft)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:36px;flex-wrap:wrap;margin-bottom:14px">
            <div style="font-size:17px;font-weight:600">สินค้าของร้าน</div>
            <div style="font-size:12.5px;color:var(--slate-body);font-family:'Satoshi',sans-serif">${storeProducts.length} รายการ</div>
          </div>
          <div style="display:grid;gap:42px;grid-template-columns:${storeGrid}">
            ${storeProducts.map(p => `
            <div class="product-card" data-action="openProduct" data-id="${p.id}">
              <div class="product-media">
                ${imgSlot(p.cat, '', productQuery(p), p.id + '-store')}
                ${p.hasDisc ? `<div class="disc-badge">${esc(p.discText)}</div>` : ''}
              </div>
              <div style="padding:11px 12px 13px;display:flex;flex-direction:column;gap:21px;flex:1">
                <div style="font-size:13.5px;color:#334155;line-height:1.4;height:38px;overflow:hidden">${esc(p.name)}</div>
                <div style="display:flex;align-items:baseline;gap:21px;margin-top:auto">
                  <span style="font-family:'Satoshi',sans-serif;font-weight:700;font-size:17px;color:var(--slate-dark)">${p.priceText}</span>
                  ${p.hasDisc ? `<span style="font-family:'Satoshi',sans-serif;font-size:12px;color:#94A3B8;text-decoration:line-through">${p.oldText}</span>` : ''}
                </div>
                <div style="display:flex;align-items:center;gap:24px;font-size:11.5px;color:var(--slate-body);font-family:'Satoshi',sans-serif">
                  <span style="color:var(--lime)">★</span>${p.rating}
                  <span style="color:#CBD5E1">|</span>
                  <span>${p.soldText}</span>
                </div>
              </div>
            </div>`).join('')}
          </div>
        </div>

        ${storeMore.length > 0 ? `
        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px;box-shadow:var(--shadow-soft)">
          <div style="font-size:17px;font-weight:600;margin-bottom:14px">สินค้าอื่นในหมวด ${esc(base.cat)}</div>
          <div style="display:grid;gap:42px;grid-template-columns:${storeGrid}">
            ${storeMore.map(p => `
            <div class="product-card" data-action="openProduct" data-id="${p.id}">
              <div class="product-media">
                ${imgSlot(p.cat, '', productQuery(p), p.id + '-more')}
              </div>
              <div style="padding:11px 12px 13px;display:flex;flex-direction:column;gap:18px;flex:1">
                <div style="font-size:13.5px;color:#334155;line-height:1.4;height:38px;overflow:hidden">${esc(p.name)}</div>
                <div style="font-family:'Satoshi',sans-serif;font-weight:700;font-size:16px;color:var(--slate-dark);margin-top:auto">${p.priceText}</div>
                <div style="font-size:11.5px;color:var(--slate-body)">${esc(p.shop)} · ${p.province}</div>
              </div>
            </div>`).join('')}
          </div>
        </div>` : ''}
      </div>
    </div>
  </div>`;
}

/* ============================== RENDER: CART ============================== */

function renderCart(vm) {
  const cartEmpty = vm.cartItems.length === 0;
  return `
  <div data-screen-label="Cart" class="container" style="padding:22px 16px 40px">
    <h2 style="margin:0 0 16px;font-size:22px;font-weight:500">ตะกร้าสินค้า</h2>
    ${cartEmpty ? `
    <div class="empty-cart">
      <div style="font-size:16px;color:#334155">ยังไม่มีสินค้าในตะกร้า</div>
      <button class="btn btn-primary" style="margin-top:16px" data-action="goHome">เลือกซื้อสินค้า</button>
    </div>` : `
    <div class="side-grid">
      <div style="display:flex;flex-direction:column;gap:42px">
        ${vm.groups.map(g => `
        <div class="cart-group">
          <div class="cart-group-head">
            <span class="verified-dot">✓</span>
            <span style="font-size:14.5px;font-weight:500">${esc(g.shop)}</span>
            <span style="font-size:12px;color:var(--slate-body)">· ${esc(g.province)}</span>
          </div>
          ${g.items.map(it => `
          <div class="cart-item">
            <div class="cart-thumb">${imgSlot('สินค้า', '', productQuery(it), it.id)}</div>
            <div style="flex:1;min-width:0">
              <div style="font-size:14px;color:#334155;line-height:1.45">${esc(it.name)}</div>
              <div style="font-size:12px;color:var(--slate-body);margin-top:4px">${esc(it.modeText)}</div>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <div class="qty-btn" data-action="cartDec" data-key="${esc(it.key)}">−</div>
                  <div class="qty-val" style="width:44px">${it.qty}</div>
                  <div class="qty-btn" data-action="cartInc" data-key="${esc(it.key)}">+</div>
                </div>
                <span class="cart-remove" data-action="cartRemove" data-key="${esc(it.key)}">ลบ</span>
              </div>
            </div>
            <div style="text-align:right;flex-shrink:0">
              <div class="cart-line-total">${it.lineTotal}</div>
              <div class="cart-unit">${it.unitText}</div>
            </div>
          </div>`).join('')}
          <div class="voucher-note">
            <span class="voucher-pill">คูปองร้านค้า</span>
            ${esc(g.voucherText)}
          </div>
        </div>`).join('')}
      </div>

      <div class="summary-card">
        <div class="summary-title">สรุปคำสั่งซื้อ</div>
        <div class="summary-rows">
          <div class="summary-row"><span class="summary-label">ยอดรวมสินค้า</span><span class="num" style="color:var(--slate-dark)">${baht(vm.subtotal)}</span></div>
          <div class="summary-row"><span class="summary-label">ค่าจัดส่ง</span><span class="num" style="color:var(--slate-dark)">${baht(vm.shipFee)}</span></div>
          <div class="summary-row"><span class="summary-label">ส่วนลดคูปองแพลตฟอร์ม</span><span class="num" style="color:var(--emerald-verified)">${vm.discount ? '−' + baht(vm.discount) : '฿0'}</span></div>
          <div class="summary-divider"></div>
          <div class="summary-total"><span class="summary-total-label">ยอดชำระทั้งหมด</span><span class="summary-total-value">${baht(vm.grand)}</span></div>
        </div>
        <button class="btn btn-primary btn-block" style="margin-top:16px;padding:13px" data-action="goCheckout">ดำเนินการชำระเงิน</button>
        <div class="summary-fineprint">คุ้มครองด้วยระบบ Escrow ของ สสว. · ชำระผ่าน PromptPay, บัตรเครดิต หรือ e-Wallet</div>
      </div>
    </div>`}
  </div>`;
}

/* ============================== RENDER: CHECKOUT ============================== */

function renderCheckout(vm) {
  const st = vm.st;
  const steps = [
    { n: '1', label: 'ตะกร้า' }, { n: '2', label: 'ชำระเงิน' }, { n: '3', label: 'สำเร็จ' }
  ];
  const idx = { cart: 0, checkout: 1, qr: 1, paid: 2 }[st.screen] ?? 1;

  const shipOptions = [
    { v: 'post', name: 'ไปรษณีย์ไทย — ลงทะเบียน', eta: 'ถึงภายใน 3–4 วันทำการ', fee: baht(35) },
    { v: 'flash', name: 'Flash Express', eta: 'ถึงภายใน 1–2 วันทำการ', fee: baht(45) },
    { v: 'kerry', name: 'Kerry Express — ด่วนพิเศษ', eta: 'ถึงภายในวันถัดไป', fee: baht(60) }
  ];
  const payOptions = [
    { v: 'promptpay', name: 'PromptPay QR', note: 'ยืนยันอัตโนมัติภายในไม่กี่วินาที', badge: true },
    { v: 'card', name: 'บัตรเครดิต / เดบิต', note: 'รองรับ Visa, Mastercard, JCB ผ่าน Omise', badge: false },
    { v: 'wallet', name: 'e-Wallet', note: 'TrueMoney Wallet, LINE Pay', badge: false },
    { v: 'bank', name: 'โอนผ่านบัญชีธนาคาร', note: 'ยืนยันภายใน 1–2 ชั่วโมงทำการ', badge: false }
  ];
  const payLabel = st.pay === 'promptpay' ? 'สร้าง QR PromptPay' : 'ยืนยันการชำระเงิน';

  return `
  <div data-screen-label="Checkout" class="container" style="padding:22px 16px 40px">
    <div class="steps-row">
      ${steps.map((s, i) => `
      <div class="step">
        <span class="step-num" style="background:${i <= idx ? 'var(--brand-blue)' : 'var(--border-subtle)'};color:${i <= idx ? '#fff' : 'var(--slate-body)'}">${s.n}</span>
        <span class="step-label" style="color:${i <= idx ? 'var(--slate-dark)' : 'var(--slate-body)'}">${s.label}</span>
        <span class="step-line"></span>
      </div>`).join('')}
    </div>

    <div class="side-grid">
      <div style="display:flex;flex-direction:column;gap:42px">
        <div class="summary-card">
          <div class="summary-title">ที่อยู่จัดส่ง</div>
          <div class="address-box">
            <div class="address-name">กัญญา ศรีสุวรรณ · <span class="num">081-234-5678</span></div>
            <div class="address-detail">88/12 ซอยสุขุมวิท 31 แขวงคลองตันเหนือ เขตวัฒนา ${esc(st.shipTo)} 10110</div>
            <div class="address-tags">
              <span class="tag-default">ค่าเริ่มต้น</span>
              <span class="tag-change">เปลี่ยนที่อยู่</span>
            </div>
          </div>
        </div>

        <div class="summary-card">
          <div class="summary-title">รูปแบบการจัดส่ง</div>
          <div style="display:flex;flex-direction:column;gap:30px">
            ${shipOptions.map(o => `
            <div class="option-row ${st.ship === o.v ? 'selected' : ''}" data-action="pickShip" data-ship="${o.v}">
              <span class="option-dot"><span class="option-dot-inner"></span></span>
              <div style="flex:1">
                <div class="option-name">${esc(o.name)}</div>
                <div class="option-sub">${esc(o.eta)}</div>
              </div>
              <div class="option-fee">${o.fee}</div>
            </div>`).join('')}
          </div>
        </div>

        <div class="summary-card">
          <div class="summary-title">วิธีการชำระเงิน</div>
          <div style="display:flex;flex-direction:column;gap:30px">
            ${payOptions.map(o => `
            <div class="option-row ${st.pay === o.v ? 'selected' : ''}" data-action="pickPay" data-pay="${o.v}">
              <span class="option-dot"><span class="option-dot-inner"></span></span>
              <div style="flex:1">
                <div class="option-name">${esc(o.name)}</div>
                <div class="option-sub">${esc(o.note)}</div>
              </div>
              ${o.badge ? `<span class="option-badge">แนะนำ</span>` : ''}
            </div>`).join('')}
          </div>
        </div>
      </div>

      <div class="summary-card">
        <div class="summary-title">สรุปการชำระเงิน</div>
        <div class="voucher-form">
          <input id="voucherInput" value="${esc(st.voucher)}" placeholder="กรอกโค้ดส่วนลด">
          <button class="voucher-apply" data-action="applyVoucher">ใช้โค้ด</button>
        </div>
        <div class="summary-rows">
          <div class="summary-row"><span class="summary-label">ยอดรวมสินค้า (${vm.cartItems.reduce((a, b) => a + b.qty, 0)} ชิ้น)</span><span class="num">${baht(vm.subtotal)}</span></div>
          <div class="summary-row"><span class="summary-label">ค่าจัดส่ง</span><span class="num">${baht(vm.shipFee)}</span></div>
          <div class="summary-row"><span class="summary-label">ส่วนลด</span><span class="num" style="color:var(--emerald-verified)">${vm.discount ? '−' + baht(vm.discount) : '฿0'}</span></div>
          <div class="summary-divider"></div>
          <div class="summary-total"><span class="summary-total-label">ยอดชำระ</span><span class="summary-total-value">${baht(vm.grand)}</span></div>
        </div>
        <button class="btn btn-primary btn-block" style="margin-top:16px;padding:13px" data-action="payNow">${esc(payLabel)}</button>
        <div class="summary-fineprint">การกดชำระเงินถือว่าคุณยอมรับเงื่อนไขการใช้งานและนโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)</div>
      </div>
    </div>
  </div>`;
}

/* ============================== RENDER: QR ============================== */

function renderQr(vm) {
  const qrRemain = vm.qrRemain;
  const qrCountdown = pad(Math.floor(qrRemain / 60e3)) + ':' + pad(Math.floor(qrRemain / 1000) % 60);
  return `
  <div data-screen-label="PromptPay QR" class="qr-screen">
    <div class="qr-card">
      <div class="qr-title">สแกนเพื่อชำระด้วย PromptPay</div>
      <div class="qr-sub">เปิดแอปธนาคารของคุณและสแกน QR ด้านล่าง</div>
      <div class="qr-graphic-wrap">${qrGraphicHtml()}</div>
      <div class="qr-total">${baht(vm.grand)}</div>
      <div class="qr-ref">Ref. ${orderId} · CRC verified</div>
      <div class="qr-status">
        <span class="qr-dot"></span>
        <span class="qr-status-text">กำลังรอการยืนยันการชำระเงิน · หมดอายุใน <b class="num" id="qrCountdownNum" style="color:var(--slate-dark)">${qrCountdown}</b></span>
      </div>
      <button class="btn btn-green btn-block" style="margin-top:16px;padding:13px" data-action="confirmPaid">จำลองการชำระเงินสำเร็จ</button>
      <div class="qr-back" data-action="goCart">ย้อนกลับไปแก้ไขคำสั่งซื้อ</div>
    </div>
  </div>`;
}

/* ============================== RENDER: PAID ============================== */

function renderPaid(vm) {
  const timeline = [
    { title: 'ชำระเงินสำเร็จ — เงินเข้าระบบ Escrow', time: 'วันนี้ 14:32 น.', dot: '#059669', ring: '#A7F3D0', fg: '#1E293B' },
    { title: 'ผู้ขายกำลังเตรียมพัสดุ', time: 'คาดการณ์ ภายใน 24 ชั่วโมง', dot: '#1D4ED8', ring: '#BFDBFE', fg: '#1E293B' },
    { title: 'ขนส่งรับพัสดุแล้ว', time: 'รอดำเนินการ', dot: '#CBD5E1', ring: '#E2E8F0', fg: '#475569' },
    { title: 'จัดส่งสำเร็จ — ปลดล็อกเงินให้ผู้ขาย', time: 'รอดำเนินการ', dot: '#CBD5E1', ring: '#E2E8F0', fg: '#475569' }
  ];
  return `
  <div data-screen-label="Order confirmed" style="max-width:760px;margin:0 auto;padding:32px 16px;width:100%">
    <div class="paid-card">
      <div class="paid-head">
        <div class="paid-check">✓</div>
        <div>
          <div class="paid-title">ชำระเงินสำเร็จ</div>
          <div class="paid-order">Order ${orderId} · ${baht(vm.grand)}</div>
        </div>
      </div>
      <div class="escrow-note">เงินของคุณถูกพักไว้ในระบบ Escrow ของ สสว. และจะโอนให้ผู้ขายหลังคุณยืนยันรับสินค้า หรือหลังระบบขนส่งยืนยันการส่งมอบ 3 วัน</div>
      <div class="timeline-title">สถานะการจัดส่ง</div>
      <div>
        ${timeline.map(t => `
        <div class="timeline-item">
          <div class="timeline-marker">
            <span class="timeline-dot" style="background:${t.dot};border-color:${t.ring}"></span>
            <span class="timeline-track"></span>
          </div>
          <div class="timeline-body">
            <div class="timeline-text" style="color:${t.fg}">${esc(t.title)}</div>
            <div class="timeline-time">${esc(t.time)}</div>
          </div>
        </div>`).join('')}
      </div>
      <div class="paid-actions">
        <button class="btn btn-outline solid-hover" data-action="goHome">เลือกซื้อสินค้าต่อ</button>
        <button class="btn btn-primary">ติดตามคำสั่งซื้อ</button>
      </div>
    </div>
  </div>`;
}

/* ============================== RENDER: FOOTER / COOKIE ============================== */

function renderFooter() {
  return `
  <div class="site-footer">
    <div class="footer-grid">
      <div>
        <div class="footer-brand-row">
          <img class="footer-mark" src="assets/logo.svg" alt="SME.GO">
          <div class="footer-title">OSMEP National SME Marketplace</div>
        </div>
        <div class="footer-address">สำนักงานส่งเสริมวิสาหกิจขนาดกลางและขนาดย่อม (สสว.)<br>21 อาคารทีเอสที ถนนวิภาวดีรังสิต แขวงจอมพล เขตจตุจักร กรุงเทพฯ 10900</div>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">สำหรับผู้ซื้อ</div>
        <a href="#">วิธีสั่งซื้อ</a><a href="#">การชำระเงิน</a><a href="#">ติดตามพัสดุ</a><a href="#">คืนสินค้าและคืนเงิน</a>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">สำหรับผู้ขาย</div>
        <a href="#">สมัคร SME One ID</a><a href="#">Seller Centre</a><a href="#">ค่าธรรมเนียม</a><a href="#">ศูนย์สิทธิประโยชน์ สสว.</a>
      </div>
      <div class="footer-col">
        <div class="footer-col-title">นโยบาย</div>
        <a href="#">ข้อกำหนดการใช้งาน</a><a href="#">นโยบายความเป็นส่วนตัว (PDPA)</a><a href="#">นโยบายคุกกี้</a><a href="#">ติดต่อเรา</a>
      </div>
    </div>
    <div class="footer-trust">
      <div class="footer-trust-row">
        <span class="footer-trust-label">ตรวจสอบและรับรองโดย</span>
        <span class="footer-trust-badge">DBD Verified</span>
        <span class="footer-trust-badge">PDPA Compliant</span>
        <span class="footer-trust-badge">Mastercard</span>
        <span class="footer-trust-badge">VISA</span>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="footer-bottom-row">
        <span>© 2569 OSMEP. All rights reserved.</span>
        <span>ข้อมูลจัดเก็บในประเทศไทย · TLS 1.3 · AES-256</span>
      </div>
    </div>
  </div>`;
}

function renderCookie(st) {
  if (!st.cookieOpen) return '';
  return `
  <div class="cookie-banner">
    <div class="cookie-card">
      <div class="cookie-text">เว็บไซต์นี้ใช้คุกกี้เพื่อพัฒนาประสบการณ์การใช้งานตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) คุณสามารถเลือกยินยอมได้</div>
      <div class="cookie-actions">
        <button class="cookie-secondary" data-action="closeCookie">ตั้งค่าคุกกี้</button>
        <button class="cookie-primary" data-action="closeCookie">ยอมรับทั้งหมด</button>
      </div>
    </div>
  </div>`;
}

/* ============================== MAIN RENDER ============================== */

function render() {
  const vm = view();
  const st = vm.st;

  let screenHtml = '';
  if (st.screen === 'home') screenHtml = renderHome(vm);
  else if (st.screen === 'pdp') screenHtml = renderPdp(vm);
  else if (st.screen === 'store') screenHtml = renderStore(vm);
  else if (st.screen === 'cart') screenHtml = renderCart(vm);
  else if (st.screen === 'checkout') screenHtml = renderCheckout(vm);
  else if (st.screen === 'qr') screenHtml = renderQr(vm);
  else if (st.screen === 'paid') screenHtml = renderPaid(vm);

  const scrollIds = ['categoryScroll', 'flashScroll', 'feedTabsScroll'];
  const savedScroll = {};
  scrollIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) savedScroll[id] = el.scrollLeft;
  });

  document.getElementById('app').innerHTML = `
    ${renderHeader(vm)}
    <div style="flex:1">${screenHtml}</div>
    ${renderFooter()}
    ${renderCookie(st)}
  `;

  scrollIds.forEach(id => {
    const el = document.getElementById(id);
    if (el && savedScroll[id]) el.scrollLeft = savedScroll[id];
  });

  syncHeroVideo(st.screen === 'home' ? HEROES[st.slide] : null);
  if (st.screen === 'home') setupScrollReveal();
  syncHeaderScroll();
}

function syncHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (header) header.classList.toggle('scrolled', window.scrollY > 10);
}

/* ============================== SCROLL-TRIGGERED REVEAL ============================== */

const revealedSections = new Set();
let revealObserver = null;

function setupScrollReveal() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.dataset.revealId;
      entry.target.classList.add('revealed');
      revealedSections.add(id);
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('[data-reveal-id]').forEach(el => {
    if (revealedSections.has(el.dataset.revealId)) {
      el.classList.add('revealed');
    } else {
      revealObserver.observe(el);
    }
  });
}

/* ============================== HERO VIDEO (persistent across re-renders) ============================== */

let heroVideoEl = null;

function advanceHeroSlide() {
  setState(s => ({ slide: (s.slide + 1) % HEROES.length }));
}

function syncHeroVideo(hero) {
  const host = document.getElementById('heroVideoHost');
  if (!host) return;

  if (!hero || !hero.video) {
    return;
  }

  if (!heroVideoEl) {
    heroVideoEl = document.createElement('video');
    heroVideoEl.className = 'img-slot-photo';
    heroVideoEl.muted = true;
    heroVideoEl.autoplay = true;
    heroVideoEl.loop = false;
    heroVideoEl.playsInline = true;
    heroVideoEl.setAttribute('playsinline', '');
  }

  if (heroVideoEl.dataset.src !== hero.video) {
    heroVideoEl.dataset.src = hero.video;
    heroVideoEl.src = hero.video;
  }

  heroVideoEl.onended = () => {
    if (HEROES[state.slide].video === hero.video) advanceHeroSlide();
  };

  if (heroVideoEl.parentNode !== host) {
    host.appendChild(heroVideoEl);
  }

  if (heroVideoEl.paused && !heroVideoEl.ended) {
    heroVideoEl.play().catch(() => {});
  }
}

/* ============================== ACTIONS ============================== */

const ACTIONS = {
  goHome: () => { setState({ cat: null, query: '' }); go('home'); },
  goCart: () => go('cart'),
  goCheckout: () => go('checkout'),
  toggleMenu: () => setState(s => ({ menuOpen: !s.menuOpen })),
  closeCookie: () => setState({ cookieOpen: false }),
  scrollRow: (el) => {
    const target = document.getElementById(el.dataset.target);
    if (!target) return;
    const dir = Number(el.dataset.dir);
    target.scrollBy({ left: dir * target.clientWidth * 0.8, behavior: 'smooth' });
  },

  pickSuggestion: (el) => {
    setState({ pid: el.dataset.id, qty: 1, mode: 'retail', query: '' });
    go('pdp');
  },
  pickCategory: (el) => {
    const cat = el.dataset.cat || null;
    setState({ cat, query: '', visible: 12, menuOpen: false, screen: 'home' });
    window.scrollTo(0, 520);
  },
  pickSlide: (el) => setState({ slide: Number(el.dataset.slide) }),
  loadMore: () => setState(s => ({ visible: s.visible + 6 })),
  openProduct: (el) => {
    setState({ pid: el.dataset.id, qty: 1, mode: 'retail', quoteSent: false });
    go('pdp');
  },
  visitStore: (el) => { setState({ shop: el.dataset.shop }); go('store'); },

  setRetail: () => setState({ mode: 'retail', qty: 1 }),
  setWholesale: () => setState({ mode: 'wholesale', qty: 10 }),
  requestQuote: () => setState({ quoteSent: true }),
  incQty: () => setState(s => ({ qty: Math.min(find(s.pid).stock, s.qty + 1) })),
  decQty: () => setState(s => ({ qty: Math.max(1, s.qty - 1) })),
  addToCart: () => addItem(find(state.pid), state.qty, state.mode),
  buyNow: () => { addItem(find(state.pid), state.qty, state.mode); go('cart'); },
  pickReviewFilter: (el) => setState({ reviewFilter: el.dataset.filter }),
  quickAddToCart: (el) => addItem(find(el.dataset.id), 1, 'retail'),
  toggleFavorite: (el) => setState(s => {
    const favorites = new Set(s.favorites);
    const id = el.dataset.id;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    return { favorites };
  }),

  cartInc: (el) => setState(s => ({ cart: s.cart.map(x => x.key === el.dataset.key ? { ...x, qty: x.qty + 1 } : x) })),
  cartDec: (el) => setState(s => ({ cart: s.cart.map(x => x.key === el.dataset.key ? { ...x, qty: Math.max(1, x.qty - 1) } : x) })),
  cartRemove: (el) => setState(s => ({ cart: s.cart.filter(x => x.key !== el.dataset.key) })),

  pickShip: (el) => setState({ ship: el.dataset.ship }),
  pickPay: (el) => setState({ pay: el.dataset.pay }),
  applyVoucher: () => setState({ voucherOk: true }),
  payNow: () => { qrEnd = Date.now() + 15 * 60e3; go(state.pay === 'promptpay' ? 'qr' : 'paid'); },
  confirmPaid: () => { setState({ cart: [] }); go('paid'); }
};

/* ============================== EVENT DELEGATION ============================== */

function initEvents() {
  const app = document.getElementById('app');

  app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const fn = ACTIONS[el.dataset.action];
    if (fn) fn(el);
  });

  app.addEventListener('input', (e) => {
    if (e.target.id === 'searchInput') {
      setState({ query: e.target.value, visible: 12, cat: null, screen: 'home' });
      const input = document.getElementById('searchInput');
      if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
    } else if (e.target.id === 'voucherInput') {
      state.voucher = e.target.value;
    }
  });

  app.addEventListener('change', (e) => {
    if (e.target.id === 'shipToSelect') setState({ shipTo: e.target.value });
  });

  app.addEventListener('error', imgErrorFallback, true);
  app.addEventListener('load', (e) => checkWhiteBackground(e.target), true);
}

/* ============================== BOOT ============================== */

function tickClock() {
  state.now = Date.now();

  if (state.screen === 'home') {
    const remain = Math.max(0, flashEnd - state.now);
    const nums = document.querySelectorAll('#flashCountdown .count-num');
    if (nums.length === 4) {
      nums[0].textContent = pad(Math.floor(remain / 86400e3));
      nums[1].textContent = pad(Math.floor(remain / 3600e3) % 24);
      nums[2].textContent = pad(Math.floor(remain / 60e3) % 60);
      nums[3].textContent = pad(Math.floor(remain / 1000) % 60);
    }
  } else if (state.screen === 'qr') {
    const qrRemain = Math.max(0, qrEnd - state.now);
    const el = document.getElementById('qrCountdownNum');
    if (el) el.textContent = pad(Math.floor(qrRemain / 60e3)) + ':' + pad(Math.floor(qrRemain / 1000) % 60);
  }
}

function boot() {
  initEvents();
  render();
  setInterval(tickClock, 1000);
  setInterval(() => { if (!HEROES[state.slide].video) advanceHeroSlide(); }, 6000);
  window.addEventListener('resize', () => setState({ vw: window.innerWidth }));
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
}

document.addEventListener('DOMContentLoaded', boot);
