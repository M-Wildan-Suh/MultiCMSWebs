const STORAGE_KEY_PREFIX = 'umroh_cms_site_data_v1_';
const SITES_KEY = 'umroh_cms_sites_v1';
const USERS_KEY = 'umroh_cms_users_v1';
const SESSION_KEY = 'umroh_cms_session_v1';
const OPENAI_API_KEY_STORAGE_KEY = 'umroh_cms_openai_api_key_v1';
const OPENAI_MODEL = 'gpt-4.1-mini';
const CURRENT_PATH = decodeURIComponent(window.location.pathname);
const APP_BASE_PATH = resolveBasePath();
const RESERVED_ROUTES = new Set(['', 'index.html', 'login', 'admin', 'image', 'js', 'sections', 'node_modules']);
const APP_ROUTE = resolveAppRoute();
let ACTIVE_SITE_SLUG = APP_ROUTE.type === 'slug' ? APP_ROUTE.slug : null;
const CONTENT_SECTION_KEYS = ['paket', 'features', 'gallery', 'testimonials', 'faq', 'cara-pesan'];
const CONTENT_SECTION_DOM_MAP = {
  paket: { pageId: 'paket', cmsId: 'cms-packages' },
  features: { pageId: 'keunggulan', cmsId: 'cms-features' },
  gallery: { pageId: 'galeri', cmsId: 'cms-gallery' },
  testimonials: { pageId: 'testimoni', cmsId: 'cms-testimonials' },
  faq: { pageId: 'faq', cmsId: 'cms-faq' },
  'cara-pesan': { pageId: 'cara-pesan', cmsId: 'cms-order-guide' }
};

const defaultData = {
  brand: 'UmrohBarokah',
  navLinks: [
    { id: 'beranda', label: 'Beranda' },
    { id: 'paket', label: 'Paket' },
    { id: 'cara-pesan', label: 'Cara Pesan' },
    { id: 'kontak', label: 'Kontak' }
  ],
  hero: {
    title: 'Wujudkan Umroh Impian Anda Bersama Travel Amanah',
    subtitle: 'Pilih paket umroh terbaik dengan harga transparan, hotel dekat Masjid, dan pembimbing berpengalaman.',
    ctaText: 'Lihat Paket Umroh',
    image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1400&q=80'
  },
  heroDesign: {
    variant: 'split',
    imageShape: 'rounded-2xl',
    imageHeight: 'h-[360px]'
  },
  colors: {
    primary: '#0f766e',
    secondary: '#f59e0b',
    accent: '#0ea5e9'
  },
  labels: {
    badgeText: 'Travel Umroh Resmi & Terpercaya',
    productsTitle: 'Daftar Produk',
    productsSubtitle: 'Produk fleksibel untuk paket, barang, atau layanan sesuai kebutuhan bisnis Anda.',
    featuresTitle: 'Kenapa Memilih Kami',
    featuresSubtitle: 'Layanan dirancang agar ibadah Anda lebih tenang, nyaman, dan terarah sejak pendaftaran hingga pulang.',
    galleryTitle: 'Galeri Perjalanan',
    gallerySubtitle: 'Cuplikan suasana manasik, keberangkatan, dan kebersamaan jamaah selama perjalanan ibadah.',
    testimonialsTitle: 'Testimoni Jamaah',
    testimonialsSubtitle: 'Pengalaman nyata jamaah yang sudah berangkat bersama tim kami.',
    faqTitle: 'Pertanyaan yang Sering Ditanyakan',
    faqSubtitle: 'Jawaban singkat untuk hal-hal yang paling sering ditanyakan calon jamaah.',
    searchLabel: 'Cari Produk',
    searchPlaceholder: 'Contoh: VIP, koper, perlengkapan',
    emptyProductText: 'Produk tidak ditemukan. Coba kata kunci lain.',
    contactAdminText: 'Hubungi Admin',
    orderButtonText: 'Pesan via WhatsApp',
    orderTitle: 'Tata Cara Pemesanan',
    orderSubtitle: 'Alur pemesanan manual cepat melalui WhatsApp.'
  },
  whatsappNumber: '6281234567890',
  orderGuide: [
    'Pilih paket umroh yang sesuai kebutuhan Anda.',
    'Klik tombol Pesan via WhatsApp pada paket yang dipilih.',
    'Tim kami akan mengirim formulir data jamaah dan rincian pembayaran.',
    'Lakukan pembayaran DP untuk mengamankan kursi keberangkatan.',
    'Tim kami memandu proses manasik, kelengkapan dokumen, hingga keberangkatan.'
  ],
  contentSectionOrder: ['paket', 'features', 'gallery', 'testimonials', 'faq', 'cara-pesan'],
  hiddenContentSections: [],
  footer: {
    company: 'PT Umroh Barokah Nusantara',
    address: 'Jl. Harmoni Ibadah No. 12, Jakarta',
    phone: '+62 812-3456-7890',
    email: 'info@umrohbarokah.id',
    copyright: 'Copyright 2026 UmrohBarokah. All rights reserved.'
  },
  features: [
    {
      title: 'Travel Resmi & Terdaftar',
      description: 'Proses keberangkatan dikelola oleh tim berpengalaman dengan administrasi yang transparan dan pendampingan lengkap.',
      icon: 'shield-check'
    },
    {
      title: 'Hotel Dekat Masjid',
      description: 'Pilihan hotel strategis untuk memudahkan mobilitas ibadah harian selama di Makkah dan Madinah.',
      icon: 'building-2'
    },
    {
      title: 'Pembimbing Berpengalaman',
      description: 'Ustadz dan tour leader mendampingi manasik, perjalanan, hingga pelaksanaan ibadah di tanah suci.',
      icon: 'users'
    },
    {
      title: 'Jadwal Jelas & Transparan',
      description: 'Rincian itinerary, fasilitas, dan biaya disampaikan sejak awal agar Anda bisa merencanakan dengan tenang.',
      icon: 'calendar-check-2'
    }
  ],
  testimonials: [
    {
      name: 'Bapak Ahmad, Bekasi',
      quote: 'Alhamdulillah pelayanannya rapi, pembimbing sabar, dan jadwalnya jelas. Sangat membantu jamaah yang pertama kali umroh.'
    },
    {
      name: 'Ibu Rina, Tangerang',
      quote: 'Tim responsif sejak daftar sampai pulang. Hotel nyaman dan dekat, jadi ibadah terasa lebih fokus.'
    },
    {
      name: 'Keluarga H. Yusuf, Depok',
      quote: 'Dokumen dibantu lengkap, manasik mudah dipahami, dan komunikasi via WhatsApp cepat. Recommended.'
    }
  ],
  gallery: [
    {
      image: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=80',
      title: 'Manasik Sebelum Keberangkatan',
      alt: 'Kegiatan manasik umroh bersama jamaah'
    },
    {
      image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=80',
      title: 'Pendampingan Jamaah',
      alt: 'Pendamping travel membantu jamaah saat perjalanan'
    },
    {
      image: 'https://images.unsplash.com/photo-1542816417-0983670d4df3?auto=format&fit=crop&w=1200&q=80',
      title: 'Kebersamaan Rombongan',
      alt: 'Kebersamaan rombongan jamaah dalam perjalanan'
    },
    {
      image: 'https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=1200&q=80',
      title: 'Persiapan Dokumen & Keberangkatan',
      alt: 'Persiapan keberangkatan jamaah umroh'
    },
    {
      image: 'https://images.unsplash.com/photo-1470217957101-da7150b9b681?auto=format&fit=crop&w=1200&q=80',
      title: 'Layanan Hotel Nyaman',
      alt: 'Suasana hotel nyaman untuk jamaah'
    },
    {
      image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
      title: 'Koordinasi Tim Travel',
      alt: 'Tim travel melakukan koordinasi layanan jamaah'
    }
  ],
  faq: [
    {
      question: 'Apakah bisa cicilan atau pembayaran bertahap?',
      answer: 'Bisa. Umumnya tersedia skema DP lalu pelunasan sesuai jadwal keberangkatan paket yang dipilih.'
    },
    {
      question: 'Dokumen apa saja yang perlu disiapkan?',
      answer: 'Paspor aktif, KTP, KK, pas foto, dan dokumen tambahan sesuai ketentuan terbaru. Tim kami akan kirim checklist lengkap.'
    },
    {
      question: 'Apakah ada manasik sebelum berangkat?',
      answer: 'Ada. Manasik dilaksanakan sebelum keberangkatan agar jamaah memahami alur ibadah dan teknis perjalanan.'
    },
    {
      question: 'Bagaimana jika saya ingin konsultasi paket dulu?',
      answer: 'Silakan hubungi admin lewat WhatsApp. Tim akan membantu rekomendasi paket sesuai budget dan kebutuhan.'
    }
  ],
  packages: [
    {
      id: 'paket-hemat',
      title: 'Paket Umroh Hemat 9 Hari',
      price: 28900000,
      description: '<p>Pilihan ekonomis untuk ibadah lebih tenang dengan fasilitas esensial terbaik.</p>'
    },
    {
      id: 'paket-nyaman',
      title: 'Paket Umroh Nyaman 12 Hari',
      price: 34900000,
      description: '<p>Durasi lebih panjang dengan hotel lebih dekat area masjid dan konsumsi lengkap.</p>'
    },
    {
      id: 'paket-vip',
      title: 'Paket Umroh VIP 13 Hari',
      price: 45900000,
      description: '<p>Fasilitas premium, pendamping khusus, dan jadwal perjalanan lebih eksklusif.</p>'
    }
  ]
};

let cmsData = loadData();
let packageKeyword = '';
let cmsPanelOpen = false;
let cmsMobileNavOpen = false;
let packageModalOpen = false;
let deletePackageModalOpen = false;
let deletingPackageIndex = null;
let editingPackageIndex = null;
let packageDraft = emptyPackage();
let pendingFocus = null;
let generatingTheme = false;
let activeCmsNavSectionId = 'cms-packages';

function isLoginPage() {
  return APP_ROUTE.type === 'login';
}

function isAdminPage() {
  return APP_ROUTE.type === 'admin';
}

function isHomePage() {
  return APP_ROUTE.type === 'home';
}

function isSlugPage() {
  return APP_ROUTE.type === 'slug';
}

function resolveAppRoute() {
  const normalized = CURRENT_PATH.replace(/\/+$/, '');
  const parts = normalized.split('/').filter(Boolean);

  if (!parts.length || normalized.endsWith('/index.html')) {
    return { type: 'home' };
  }

  const last = parts[parts.length - 1];
  if (last === 'login' || normalized.endsWith('/login/index.html')) return { type: 'login' };
  if (last === 'admin' || normalized.endsWith('/admin/index.html')) return { type: 'admin' };

  if (!last.includes('.') && !RESERVED_ROUTES.has(last)) {
    return { type: 'slug', slug: last };
  }

  const qpSlug = new URLSearchParams(window.location.search).get('slug');
  if (qpSlug && !RESERVED_ROUTES.has(qpSlug)) return { type: 'slug', slug: qpSlug };

  return { type: 'home' };
}

function ensureUsersSeeded() {
  const users = getUsers();
  if (!users.length) {
    const seeded = [{ id: crypto.randomUUID(), username: 'admin', password: 'admin123', role: 'admin' }];
    localStorage.setItem(USERS_KEY, JSON.stringify(seeded));
  }
}

function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSessionUser() {
  try {
    const session = localStorage.getItem(SESSION_KEY);
    if (!session) return null;
    const parsed = JSON.parse(session);
    return getUsers().find((u) => u.id === parsed.userId) || null;
  } catch (_) {
    return null;
  }
}

function isAuthenticated() {
  return !!getSessionUser();
}

function isAdmin() {
  const user = getSessionUser();
  return user?.role === 'admin';
}

function setAuthenticated(user) {
  if (user && user.id) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
    return;
  }
  localStorage.removeItem(SESSION_KEY);
}

function getSitesIndex() {
  try {
    const raw = localStorage.getItem(SITES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (_) {
    return {};
  }
}

function saveSitesIndex(index) {
  localStorage.setItem(SITES_KEY, JSON.stringify(index));
}

function ensureSiteSeeded() {
  const index = getSitesIndex();
  if (!Object.keys(index).length) {
    const admin = getUsers().find((u) => u.role === 'admin');
    const slug = 'demo';
    index[slug] = { slug, ownerId: admin?.id || null, title: 'Demo Site', createdAt: new Date().toISOString() };
    saveSitesIndex(index);
    localStorage.setItem(siteStorageKey(slug), JSON.stringify(structuredClone(defaultData), null, 2));
  }
}

function siteStorageKey(slug) {
  return `${STORAGE_KEY_PREFIX}${slug}`;
}

function getActiveSiteMeta() {
  if (!ACTIVE_SITE_SLUG) return null;
  const index = getSitesIndex();
  return index[ACTIVE_SITE_SLUG] || null;
}

function canEditActiveSite() {
  if (!ACTIVE_SITE_SLUG) return false;
  const user = getSessionUser();
  if (!user) return false;
  if (user.role === 'admin') return true;
  const meta = getActiveSiteMeta();
  return !!meta && meta.ownerId === user.id;
}

function goTo(path) {
  const next = String(path || '').trim();
  if (!next) return;
  if (/^[a-zA-Z]+:\/\//.test(next)) {
    window.location.href = next;
    return;
  }
  if (next.startsWith('/')) {
    const base = APP_BASE_PATH.endsWith('/') ? APP_BASE_PATH : `${APP_BASE_PATH}/`;
    window.location.href = `${base}${next.replace(/^\/+/, '')}`;
    return;
  }
  window.location.href = next;
}

function goToHome() {
  const user = getSessionUser();
  if (!user) {
    goTo(`${APP_BASE_PATH}`);
    return;
  }
  if (user.role === 'admin') {
    goTo('/admin');
    return;
  }
  const index = getSitesIndex();
  const own = Object.values(index).find((site) => site.ownerId === user.id);
  goTo(own ? `/${own.slug}` : `${APP_BASE_PATH}`);
}

function resolveBasePath() {
  try {
    const scripts = Array.from(document.getElementsByTagName('script'));
    const appScript = scripts.find((s) => /\/app\.js(?:\?|$)/.test(s.src));
    if (appScript?.src) {
      const path = new URL(appScript.src, window.location.origin).pathname;
      return path.replace(/\/app\.js$/, '/');
    }
  } catch (_) {
    // no-op fallback below
  }
  return '/';
}

function emptyPackage() {
  return {
    id: '',
    title: '',
    price: '',
    image: '',
    description: ''
  };
}

function emptyFeatureItem() {
  return {
    title: '',
    description: '',
    icon: 'sparkles'
  };
}

function emptyGalleryItem() {
  return {
    image: '',
    title: '',
    alt: ''
  };
}

function emptyTestimonialItem() {
  return {
    name: '',
    quote: ''
  };
}

function emptyFaqItem() {
  return {
    question: '',
    answer: ''
  };
}

function createExtraItemByKey(key) {
  if (key === 'features') return emptyFeatureItem();
  if (key === 'gallery') return emptyGalleryItem();
  if (key === 'testimonials') return emptyTestimonialItem();
  if (key === 'faq') return emptyFaqItem();
  return null;
}

function normalizeContentSectionOrder(value) {
  const input = Array.isArray(value) ? value : [];
  const seen = new Set();
  const ordered = [];

  input.forEach((key) => {
    const normalized = String(key || '').trim();
    if (CONTENT_SECTION_KEYS.includes(normalized) && !seen.has(normalized)) {
      seen.add(normalized);
      ordered.push(normalized);
    }
  });

  CONTENT_SECTION_KEYS.forEach((key) => {
    if (!seen.has(key)) ordered.push(key);
  });

  return ordered;
}

function normalizeHiddenContentSections(value) {
  const input = Array.isArray(value) ? value : [];
  const seen = new Set();
  const hidden = [];

  input.forEach((key) => {
    const normalized = String(key || '').trim();
    if (CONTENT_SECTION_KEYS.includes(normalized) && !seen.has(normalized)) {
      seen.add(normalized);
      hidden.push(normalized);
    }
  });

  return hidden;
}

function isContentSectionHidden(key) {
  return normalizeHiddenContentSections(cmsData.hiddenContentSections).includes(key);
}

function sectionOrderIndex(key) {
  const order = normalizeContentSectionOrder(cmsData.contentSectionOrder);
  const idx = order.indexOf(key);
  return idx === -1 ? 999 : idx;
}

function sectionOrderAttr(key) {
  return `style="order:${sectionOrderIndex(key) + 1}"`;
}

function getCustomNavbarLabelMap() {
  const map = new Map();
  (Array.isArray(cmsData.navLinks) ? cmsData.navLinks : []).forEach((item) => {
    const id = String(item?.id || '').trim();
    const label = String(item?.label || '').trim();
    if (id && label) map.set(id, label);
  });
  return map;
}

function defaultNavbarLabelByContentKey(key, labels = {}) {
  if (key === 'paket') return 'Paket';
  if (key === 'features') return 'Keunggulan';
  if (key === 'gallery') return 'Galeri';
  if (key === 'testimonials') return 'Testimoni';
  if (key === 'faq') return 'FAQ';
  if (key === 'cara-pesan') return labels.orderTitle || 'Cara Pesan';
  return key;
}

function buildVisibleNavbarLinks(labels = {}) {
  const customLabelMap = getCustomNavbarLabelMap();
  const orderedContentKeys = normalizeContentSectionOrder(cmsData.contentSectionOrder)
    .filter((key) => !isContentSectionHidden(key));

  const contentLinks = orderedContentKeys.map((key) => {
    const domMap = CONTENT_SECTION_DOM_MAP[key];
    if (!domMap?.pageId) return null;

    const fallbackLabel = defaultNavbarLabelByContentKey(key, labels);
    const label =
      customLabelMap.get(domMap.pageId) ||
      customLabelMap.get(key) ||
      fallbackLabel;

    return { id: domMap.pageId, label };
  }).filter(Boolean);

  const homeLabel = customLabelMap.get('beranda') || 'Beranda';
  const contactLabel = customLabelMap.get('kontak') || 'Kontak';

  return [
    { id: 'beranda', label: homeLabel },
    ...contentLinks,
    { id: 'kontak', label: contactLabel }
  ];
}

function moveContentSection(key, direction) {
  const order = normalizeContentSectionOrder(cmsData.contentSectionOrder);
  const index = order.indexOf(key);
  if (index === -1) return;

  const delta = direction === 'up' ? -1 : direction === 'down' ? 1 : 0;
  if (!delta) return;
  const nextIndex = index + delta;
  if (nextIndex < 0 || nextIndex >= order.length) return;

  [order[index], order[nextIndex]] = [order[nextIndex], order[index]];
  cmsData.contentSectionOrder = order;
  saveData();
}

function toggleContentSectionHidden(key) {
  if (!CONTENT_SECTION_KEYS.includes(key)) return;

  const hidden = normalizeHiddenContentSections(cmsData.hiddenContentSections);
  const index = hidden.indexOf(key);

  if (index >= 0) hidden.splice(index, 1);
  else hidden.push(key);

  cmsData.hiddenContentSections = hidden;
  saveData();
}

function loadData() {
  if (!ACTIVE_SITE_SLUG) return structuredClone(defaultData);
  try {
    const raw = localStorage.getItem(siteStorageKey(ACTIVE_SITE_SLUG));
    if (!raw) return structuredClone(defaultData);
    const parsed = JSON.parse(raw);
    return mergeData(parsed);
  } catch (err) {
    console.error('Gagal memuat data JSON:', err);
    return structuredClone(defaultData);
  }
}

function mergeData(parsed) {
  const mergedHero = { ...defaultData.hero, ...(parsed.hero || {}) };
  const mergedLabels = { ...defaultData.labels, ...(parsed.labels || {}) };
  const normalizedColors = normalizeColors(parsed.colors || defaultData.colors);
  const normalizedHeroDesign = normalizeHeroDesign(parsed.heroDesign || defaultData.heroDesign);
  const normalizedPackages = Array.isArray(parsed.packages) && parsed.packages.length
    ? parsed.packages.map((pkg, idx) => normalizePackage(pkg, idx))
    : defaultData.packages.map((pkg, idx) => normalizePackage(pkg, idx));
  const normalizedContentSectionOrder = normalizeContentSectionOrder(parsed.contentSectionOrder);
  const normalizedHiddenContentSections = normalizeHiddenContentSections(parsed.hiddenContentSections);

  return {
    ...structuredClone(defaultData),
    ...parsed,
    hero: mergedHero,
    heroDesign: normalizedHeroDesign,
    colors: normalizedColors,
    labels: mergedLabels,
    footer: { ...defaultData.footer, ...(parsed.footer || {}) },
    navLinks: Array.isArray(parsed.navLinks) && parsed.navLinks.length ? parsed.navLinks : defaultData.navLinks,
    orderGuide: Array.isArray(parsed.orderGuide) && parsed.orderGuide.length ? parsed.orderGuide : defaultData.orderGuide,
    contentSectionOrder: normalizedContentSectionOrder,
    hiddenContentSections: normalizedHiddenContentSections,
    features: Array.isArray(parsed.features) && parsed.features.length ? parsed.features : defaultData.features,
    testimonials: Array.isArray(parsed.testimonials) && parsed.testimonials.length ? parsed.testimonials : defaultData.testimonials,
    gallery: Array.isArray(parsed.gallery) && parsed.gallery.length ? parsed.gallery : defaultData.gallery,
    faq: Array.isArray(parsed.faq) && parsed.faq.length ? parsed.faq : defaultData.faq,
    packages: normalizedPackages
  };
}

function saveData() {
  if (!ACTIVE_SITE_SLUG) return;
  localStorage.setItem(siteStorageKey(ACTIVE_SITE_SLUG), JSON.stringify(cmsData, null, 2));
  const index = getSitesIndex();
  if (index[ACTIVE_SITE_SLUG]) {
    index[ACTIVE_SITE_SLUG].title = cmsData.brand || index[ACTIVE_SITE_SLUG].title;
    saveSitesIndex(index);
  }
}

function extractJsonObject(text) {
  const raw = String(text || '').trim();
  if (!raw) throw new Error('Respons kosong dari model.');

  const fencedMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fencedMatch ? fencedMatch[1].trim() : raw;

  const start = candidate.indexOf('{');
  const end = candidate.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) {
    throw new Error('Respons model tidak mengandung objek JSON valid.');
  }

  return candidate.slice(start, end + 1);
}

function getResponseText(payload) {
  if (typeof payload?.output_text === 'string' && payload.output_text.trim()) {
    return payload.output_text;
  }

  const chunks = [];
  (payload?.output || []).forEach((item) => {
    (item?.content || []).forEach((contentItem) => {
      if (contentItem?.type === 'output_text' && contentItem?.text) {
        chunks.push(contentItem.text);
      }
      if (contentItem?.type === 'text' && contentItem?.text) {
        chunks.push(contentItem.text);
      }
    });
  });

  return chunks.join('\n').trim();
}

function buildThemePrompt(theme) {
  return `
Kamu adalah generator JSON untuk CMS landing page.
Buat SATU objek JSON valid tanpa markdown, tanpa penjelasan.
Output wajib cocok dengan schema berikut:
- brand: string
- navLinks: array objek { id: string, label: string } (minimal 4 item)
- hero: objek { title: string, subtitle: string, ctaText: string, image: string (URL HTTPS gambar) }
- heroDesign: objek {
  variant: "split" | "image-top" | "full-banner",
  imageShape: "rounded-none" | "rounded-xl" | "rounded-2xl" | "rounded-3xl",
  imageHeight: "h-[280px]" | "h-[360px]" | "h-[440px]"
}
- colors: objek { primary: HEX, secondary: HEX, accent: HEX }
- labels: objek {
  badgeText: string,
  productsTitle: string,
  productsSubtitle: string,
  featuresTitle: string,
  featuresSubtitle: string,
  galleryTitle: string,
  gallerySubtitle: string,
  testimonialsTitle: string,
  testimonialsSubtitle: string,
  faqTitle: string,
  faqSubtitle: string,
  searchLabel: string,
  searchPlaceholder: string,
  emptyProductText: string,
  contactAdminText: string,
  orderButtonText: string,
  orderTitle: string,
  orderSubtitle: string
}
- whatsappNumber: string (hanya angka, format internasional, contoh 6281234567890)
- orderGuide: array string (minimal 4 langkah)
- contentSectionOrder: array string urutan section konten, wajib berisi SEMUA item unik ini:
  ["paket", "features", "gallery", "testimonials", "faq", "cara-pesan"]
  (boleh urutan berbeda, tapi semua item harus ada sekali)
- features: array objek (minimal 4 item) { title: string, description: string, icon: string (nama icon lucide, contoh "shield-check") }
- gallery: array objek (minimal 6 item) { image: string (URL HTTPS gambar), title: string, alt: string }
- testimonials: array objek (minimal 3 item) { name: string, quote: string }
- faq: array objek (minimal 4 item) { question: string, answer: string }
- footer: objek { company: string, address: string, phone: string, email: string, copyright: string }
- packages: array objek (minimal 3 item) dengan field:
  { id: string, title: string, price: number, image: string, description: string (HTML sederhana, misal <p>...</p>) }

Aturan:
- Bahasa Indonesia.
- Data harus realistis untuk landing page bisnis dengan tema: "${theme}".
- id harus slug lowercase dengan tanda minus, unik.
- Jangan kosongkan field wajib.
- Pastikan warna kontras dan mudah dibaca.
- WARNA WAJIB ACCESSIBLE:
  - Untuk elemen tombol dan area berwarna solid, asumsikan teks berwarna putih (#FFFFFF).
  - Pilih colors.primary, colors.secondary, colors.accent yang memiliki kontras kuat terhadap teks putih.
  - Hindari warna terlalu terang/pucat yang membuat teks putih tidak terbaca.
  - Target minimal kontras setara WCAG AA untuk teks normal (>= 4.5:1) terhadap teks putih.
  - Jika ragu, pilih warna yang lebih gelap/saturated agar tombol tetap terlihat jelas.
- Jangan gunakan placeholder seperti "lorem ipsum".
- JSON harus bisa langsung dipakai oleh web, jadi pastikan semua key lengkap.
- Pilih kombinasi hero + heroDesign yang konsisten dengan tema.
- heroDesign WAJIB diisi lengkap (variant, imageShape, imageHeight), jangan dilewati.
- contentSectionOrder WAJIB berisi semua key yang diminta (jangan kurang/jangan duplikat).
- gallery.image dan packages.image gunakan URL HTTPS gambar yang valid.
- features.icon gunakan nama icon Lucide yang umum/valid (contoh: shield-check, users, building-2, calendar-check-2, sparkles).
- heroDesign pada hasil OpenAI boleh diisi, tetapi akan diabaikan karena sistem JS akan mengacak bentuk/sudut/tinggi banner secara otomatis.
`.trim();
}

function isLikelyOpenAiApiKey(value) {
  const normalized = String(value || '').trim();
  return /^sk-[A-Za-z0-9][A-Za-z0-9_-]*$/.test(normalized);
}

function getStoredOpenAiApiKey() {
  try {
    return String(localStorage.getItem(OPENAI_API_KEY_STORAGE_KEY) || '').trim();
  } catch (_) {
    return '';
  }
}

function saveOpenAiApiKey(apiKey) {
  try {
    if (!apiKey) {
      localStorage.removeItem(OPENAI_API_KEY_STORAGE_KEY);
      return;
    }
    localStorage.setItem(OPENAI_API_KEY_STORAGE_KEY, apiKey);
  } catch (_) {
    // Ignore storage failures and fall back to one-time entry.
  }
}

function requestOpenAiApiKey() {
  const existing = getStoredOpenAiApiKey();
  const input = prompt('Masukkan OpenAI API Key untuk generate JSON tema', existing);
  if (input === null) return '';
  const next = String(input || '').trim();
  if (isLikelyOpenAiApiKey(next)) {
    saveOpenAiApiKey(next);
    return next;
  }
  if (next) {
    alert('Format OpenAI API Key tidak valid. Gunakan key yang diawali "sk-".');
  }
  return '';
}

function normalizeHexColor(value, fallback) {
  const normalized = String(value || '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(normalized)) return normalized;
  if (/^#[0-9a-fA-F]{3}$/.test(normalized)) return normalized;
  return fallback;
}

function normalizeColors(colors) {
  return {
    primary: normalizeHexColor(colors?.primary, defaultData.colors.primary),
    secondary: normalizeHexColor(colors?.secondary, defaultData.colors.secondary),
    accent: normalizeHexColor(colors?.accent, defaultData.colors.accent)
  };
}

function normalizeHeroDesign(design, fallbackDesign = defaultData.heroDesign) {
  const allowedVariant = ['split', 'image-top', 'full-banner'];
  const allowedShape = ['rounded-none', 'rounded-xl', 'rounded-2xl', 'rounded-3xl'];
  const allowedHeight = ['h-[280px]', 'h-[360px]', 'h-[440px]'];

  const variant = String(design?.variant || '').trim();
  const imageShape = String(design?.imageShape || '').trim();
  const imageHeight = String(design?.imageHeight || '').trim();

  return {
    variant: allowedVariant.includes(variant) ? variant : fallbackDesign.variant,
    imageShape: allowedShape.includes(imageShape) ? imageShape : fallbackDesign.imageShape,
    imageHeight: allowedHeight.includes(imageHeight) ? imageHeight : fallbackDesign.imageHeight
  };
}

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(String(value || '').trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function inferHeroDesign(theme, heroTitle = '') {
  const seed = hashCode(`${theme}|${heroTitle}`);
  const variants = ['split', 'image-top', 'full-banner'];
  const shapes = ['rounded-xl', 'rounded-2xl', 'rounded-3xl'];
  const heights = ['h-[280px]', 'h-[360px]', 'h-[440px]'];
  return {
    variant: variants[seed % variants.length],
    imageShape: shapes[seed % shapes.length],
    imageHeight: heights[seed % heights.length]
  };
}

function randomHeroDesign(excludeDesign = null) {
  const variants = ['split', 'image-top', 'full-banner'];
  const shapes = ['rounded-xl', 'rounded-2xl', 'rounded-3xl'];
  const heights = ['h-[280px]', 'h-[360px]', 'h-[440px]'];

  let pick = null;
  for (let i = 0; i < 6; i++) {
    pick = {
      variant: variants[Math.floor(Math.random() * variants.length)],
      imageShape: shapes[Math.floor(Math.random() * shapes.length)],
      imageHeight: heights[Math.floor(Math.random() * heights.length)]
    };

    if (!excludeDesign) return pick;

    const sameVariant = pick.variant === excludeDesign?.variant;
    const sameShape = pick.imageShape === excludeDesign?.imageShape;
    const sameHeight = pick.imageHeight === excludeDesign?.imageHeight;
    if (!(sameVariant && sameShape && sameHeight)) return pick;
  }

  return pick || {
    variant: 'split',
    imageShape: 'rounded-2xl',
    imageHeight: 'h-[360px]'
  };
}

function fallbackImageFromSeed(seed = 'landing-page', width = 1600, height = 900) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
}

function hashCode(text) {
  let hash = 0;
  const str = String(text || '');
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function imageTagsFromText(text, max = 4) {
  const words = String(text || '')
    .toLowerCase()
    .replace(/<[^>]*>/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);

  const uniq = [];
  words.forEach((w) => {
    if (!uniq.includes(w)) uniq.push(w);
  });
  return uniq.slice(0, max);
}

function toImageQuery(text) {
  const map = {
    umroh: 'umrah',
    haji: 'hajj',
    masjid: 'mosque',
    islami: 'islamic',
    syariah: 'sharia',
    perjalanan: 'travel',
    wisata: 'tourism',
    produk: 'product',
    jasa: 'service',
    makanan: 'food',
    minuman: 'beverage',
    kecantikan: 'beauty',
    kesehatan: 'health',
    teknologi: 'technology',
    properti: 'real estate',
    pendidikan: 'education',
    keuangan: 'finance'
  };

  const tags = imageTagsFromText(text, 8).map((token) => map[token] || token);
  return [...new Set(tags)].join(',');
}

function keywordList(text) {
  return toImageQuery(text).split(',').map((x) => x.trim()).filter(Boolean);
}

function themedImageUrl(query = 'business landing page', width = 1600, height = 900, seed = 'default') {
  const uniqueSeed = hashCode(`${query}|${seed}`) % 10000;
  const q = toImageQuery(query) || 'business,website';
  return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(q)}&sig=${uniqueSeed}`;
}

function scoreCandidate(candidate, keywords) {
  const haystack = `${candidate?.title || ''} ${(candidate?.tags || []).join(' ')}`.toLowerCase();
  return (keywords || []).reduce((acc, kw) => (haystack.includes(String(kw).toLowerCase()) ? acc + 1 : acc), 0);
}

function pickBySeed(candidates, seed, usedSet, keywords = []) {
  const list = Array.isArray(candidates)
    ? candidates.filter((item) => isValidHttpUrl(item?.url))
    : [];
  if (!list.length) return '';

  const scored = list
    .map((item) => ({ ...item, __score: scoreCandidate(item, keywords) }))
    .sort((a, b) => b.__score - a.__score);

  const filtered = scored.filter((item) => !usedSet.has(item.url));
  const source = filtered.length ? filtered : scored;
  const top = source.slice(0, Math.min(8, source.length));
  const idx = hashCode(seed) % top.length;
  const pick = top[idx]?.url || '';
  if (pick) usedSet.add(pick);
  return pick;
}

async function searchOpenverseImages(query, pageSize = 20) {
  const endpoint = new URL('https://api.openverse.org/v1/images/');
  endpoint.searchParams.set('q', String(query || '').replace(/,/g, ' ').trim());
  endpoint.searchParams.set('page_size', String(Math.max(1, Math.min(pageSize, 50))));
  endpoint.searchParams.set('mature', 'false');
  endpoint.searchParams.set('license_type', 'commercial');

  const response = await fetch(endpoint.toString());
  if (!response.ok) return [];

  const payload = await response.json();
  const results = payload?.results || [];
  const mapped = results.map((item) => ({
    url: item?.url || item?.thumbnail || '',
    title: item?.title || '',
    tags: Array.isArray(item?.tags) ? item.tags.map((t) => t?.name || '').filter(Boolean) : []
  })).filter((item) => isValidHttpUrl(item.url));

  const unique = [];
  const seen = new Set();
  mapped.forEach((item) => {
    if (!seen.has(item.url)) {
      seen.add(item.url);
      unique.push(item);
    }
  });
  return unique;
}

async function enrichImagesFromOpenverse(data, theme) {
  const themed = { ...data };
  const usedImages = new Set();
  const themeText = String(theme || themed.brand || '').trim();
  const themeKeywords = keywordList(themeText);

  const heroQuery = `${themeText} ${themed.brand} hero banner`;
  const heroCandidates = await searchOpenverseImages(heroQuery, 30);
  const heroPick = pickBySeed(heroCandidates, `${themeText}|hero`, usedImages, themeKeywords);
  themed.hero.image = heroPick || themedImageUrl(`${themeText}, ${themed.brand}, hero`, 1600, 900, `${themeText}-hero-fallback`);

  const packages = Array.isArray(themed.packages) ? themed.packages : [];
  const packageQueries = packages.map((pkg, idx) => (
    `${themeText} ${pkg.title} product`
  ));
  const packageCandidates = await Promise.all(packageQueries.map((query) => searchOpenverseImages(query, 30)));

  themed.packages = packages.map((pkg, idx) => {
    const pkgKeywords = keywordList(`${themeText} ${pkg.title}`);
    const pick = pickBySeed(packageCandidates[idx], `${themeText}|${pkg.id || pkg.title}|${idx}`, usedImages, pkgKeywords);
    return {
      ...pkg,
      image: pick || themedImageUrl(`${themeText}, ${pkg.title}, product`, 1200, 800, `${themeText}-product-${idx + 1}-fallback`)
    };
  });

  return themed;
}

function createThemeLabelFallbacks(theme) {
  const labelTheme = String(theme || '').trim() || 'Bisnis';
  return {
    badgeText: `${labelTheme} Profesional & Terpercaya`,
    productsTitle: `Pilihan ${labelTheme}`,
    productsSubtitle: `Temukan produk dan layanan ${labelTheme} terbaik sesuai kebutuhan Anda.`,
    featuresTitle: `Keunggulan ${labelTheme}`,
    featuresSubtitle: `Alasan utama pelanggan memilih layanan ${labelTheme} dengan proses yang rapi dan terpercaya.`,
    galleryTitle: `Galeri ${labelTheme}`,
    gallerySubtitle: `Dokumentasi aktivitas, layanan, dan momen terbaik ${labelTheme}.`,
    testimonialsTitle: `Testimoni ${labelTheme}`,
    testimonialsSubtitle: `Cerita dan pengalaman pelanggan yang sudah menggunakan layanan ${labelTheme}.`,
    faqTitle: `FAQ ${labelTheme}`,
    faqSubtitle: `Jawaban singkat untuk pertanyaan yang paling sering diajukan tentang ${labelTheme}.`,
    searchLabel: 'Cari Produk',
    searchPlaceholder: `Cari ${labelTheme.toLowerCase()}...`,
    emptyProductText: 'Produk tidak ditemukan. Coba kata kunci lain.',
    contactAdminText: 'Hubungi Admin',
    orderButtonText: 'Pesan via WhatsApp',
    orderTitle: 'Tata Cara Pemesanan',
    orderSubtitle: 'Alur pemesanan cepat melalui WhatsApp.'
  };
}

function applyThemeConsistency(data, theme) {
  // Bentuk banner/ukuran diacak dari JS, tidak memakai hasil OpenAI.
  const generatedHeroDesign = randomHeroDesign(cmsData?.heroDesign);
  const base = {
    ...data,
    heroDesign: generatedHeroDesign
  };
  const themed = mergeData(base);
  const themeText = String(theme || themed.brand || 'landing page').trim();
  const fallbackLabels = createThemeLabelFallbacks(themeText);
  const packageList = Array.isArray(themed.packages) ? themed.packages : [];

  themed.colors = normalizeColors(themed.colors);
  themed.labels = { ...fallbackLabels, ...(themed.labels || {}) };
  themed.heroDesign = normalizeHeroDesign(generatedHeroDesign, generatedHeroDesign);
  themed.hero.image = themedImageUrl(`${themeText}, ${themed.brand}, website hero`, 1600, 900, `${themeText}-hero`);
  themed.packages = packageList.map((pkg, idx) => ({
    ...pkg,
    image: themedImageUrl(
      `${themeText}, produk ${idx + 1}, ${pkg.title}, ${stripHtml(pkg.description).slice(0, 90)}, product`,
      1200,
      800,
      `${themeText}-product-${idx + 1}`
    )
  }));
  themed.gallery = (Array.isArray(themed.gallery) ? themed.gallery : []).map((item, idx) => ({
    ...item,
    image: isValidHttpUrl(item?.image)
      ? item.image
      : themedImageUrl(`${themeText}, galeri ${idx + 1}, ${item?.title || 'business'}`, 1200, 800, `${themeText}-gallery-${idx + 1}`),
    alt: String(item?.alt || item?.title || `Galeri ${idx + 1}`).trim()
  }));

  return themed;
}

async function generateJsonFromTheme(theme, apiKey, model) {
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: 'system',
          content: 'Kamu hanya membalas objek JSON valid.'
        },
        {
          role: 'user',
          content: buildThemePrompt(theme)
        }
      ]
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI API error (${response.status}): ${errText || 'Unknown error'}`);
  }

  const payload = await response.json();
  const text = getResponseText(payload);
  const jsonText = extractJsonObject(text);
  return JSON.parse(jsonText);
}

function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function initSummernoteEditor(selector, initialHtml = '') {
  if (!window.jQuery) return;
  const $ = window.jQuery;
  const $editor = $(selector);
  if (!$editor.length) return;

  if ($editor.next('.note-editor').length) {
    $editor.summernote('destroy');
  }

  $editor.summernote({
    height: 220,
    placeholder: 'Tulis deskripsi detail produk di sini...',
    toolbar: [
      ['style', ['style']],
      ['font', ['bold', 'italic', 'underline', 'clear']],
      ['para', ['ul', 'ol', 'paragraph']],
      ['insert', ['link', 'picture', 'video']],
      ['view', ['codeview']]
    ]
  });
  $editor.summernote('code', initialHtml || '');
}

function getSummernoteContent(selector) {
  if (!window.jQuery) return '';
  const $ = window.jQuery;
  const $editor = $(selector);
  if (!$editor.length) return '';
  return $editor.summernote('code') || '';
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}

async function convertImageFileToWebpDataUrl(file, quality = 0.86) {
  const sourceDataUrl = await readFileAsDataUrl(file);
  const img = new Image();

  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = () => reject(new Error('File gambar tidak valid.'));
    img.src = sourceDataUrl;
  });

  const maxWidth = 1600;
  const scale = img.width > maxWidth ? maxWidth / img.width : 1;
  const targetWidth = Math.max(1, Math.round(img.width * scale));
  const targetHeight = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  return canvas.toDataURL('image/webp', quality);
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(Number(value) || 0);
}

function stripHtml(value) {
  return String(value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function normalizePackage(pkg, index = 0) {
  const title = String(pkg?.title || pkg?.name || `Produk ${index + 1}`).trim();
  const rawPrice = pkg?.price;
  const parsedPrice = rawPrice === '' || rawPrice === null || typeof rawPrice === 'undefined'
    ? ''
    : Number(rawPrice);

  return {
    id: String(pkg?.id || slugify(title || `produk-${Date.now()}-${index}`)),
    title,
    price: Number.isFinite(parsedPrice) ? parsedPrice : '',
    image: String(pkg?.image || ''),
    description: String(pkg?.description || '')
  };
}

function packageOrderMessage(pkg) {
  const priceText = pkg.price === '' ? 'Harga belum dicantumkan' : formatCurrency(pkg.price);
  return encodeURIComponent(`Assalamu'alaikum, saya ingin pesan ${pkg.title}. ${priceText}.`);
}

function whatsappUrl(pkg) {
  return `https://wa.me/${cmsData.whatsappNumber}?text=${packageOrderMessage(pkg)}`;
}

function filteredPackages() {
  const keyword = packageKeyword.trim().toLowerCase();
  if (!keyword) return cmsData.packages;

  return cmsData.packages.filter((pkg) => {
    const haystack = `${pkg.title} ${pkg.price} ${stripHtml(pkg.description)}`.toLowerCase();
    return haystack.includes(keyword);
  });
}

function buildLandingSectionRendererContext(c, labels, extra = {}) {
  return {
    cmsData,
    colors: c,
    labels,
    ...extra,
    helpers: {
      normalizeHeroDesign,
      fallbackImageFromSeed,
      slugify,
      escapeAttr,
      escapeHtml,
      sectionOrderAttr,
      whatsappUrl,
      formatCurrency
    }
  };
}

function renderHeroSection(c, labels) {
  return window.LandingSectionRenderers.renderHeroSectionHtml(buildLandingSectionRendererContext(c, labels));
}

function renderPackageCatalogSection(c, labels, packages) {
  return window.LandingSectionRenderers.renderPackageCatalogSectionHtml(
    buildLandingSectionRendererContext(c, labels, {
      packages,
      packageKeyword
    })
  );
}

function renderFeaturesSection(c, labels) {
  return window.LandingSectionRenderers.renderFeaturesSectionHtml(buildLandingSectionRendererContext(c, labels));
}

function renderTestimonialsSection(c, labels) {
  return window.LandingSectionRenderers.renderTestimonialsSectionHtml(buildLandingSectionRendererContext(c, labels));
}

function renderGallerySection(c, labels) {
  return window.LandingSectionRenderers.renderGallerySectionHtml(buildLandingSectionRendererContext(c, labels));
}

function renderFaqSection(c, labels) {
  return window.LandingSectionRenderers.renderFaqSectionHtml(buildLandingSectionRendererContext(c, labels));
}

function renderOrderGuideSection(c, labels) {
  return window.LandingSectionRenderers.renderOrderGuideSectionHtml(buildLandingSectionRendererContext(c, labels));
}

function parseJsonArrayEditor(text, targetName) {
  let parsed;
  try {
    parsed = JSON.parse(String(text || '[]'));
  } catch {
    throw new Error(`JSON ${targetName} tidak valid.`);
  }

  if (!Array.isArray(parsed)) {
    throw new Error(`${targetName} harus berupa array JSON.`);
  }

  return parsed;
}

function normalizeFeatureItems(items) {
  return parseJsonArrayEditor(items, 'features').map((item, idx) => ({
    title: String(item?.title || `Keunggulan ${idx + 1}`).trim(),
    description: String(item?.description || '').trim(),
    icon: String(item?.icon || 'sparkles').trim() || 'sparkles'
  })).filter((item) => item.title && item.description);
}

function normalizeTestimonialItems(items) {
  return parseJsonArrayEditor(items, 'testimonials').map((item, idx) => ({
    name: String(item?.name || `Jamaah ${idx + 1}`).trim(),
    quote: String(item?.quote || '').trim()
  })).filter((item) => item.name && item.quote);
}

function normalizeFaqItems(items) {
  return parseJsonArrayEditor(items, 'faq').map((item) => ({
    question: String(item?.question || '').trim(),
    answer: String(item?.answer || '').trim()
  })).filter((item) => item.question && item.answer);
}

function normalizeGalleryItems(items) {
  return parseJsonArrayEditor(items, 'gallery').map((item, idx) => ({
    image: String(item?.image || '').trim(),
    title: String(item?.title || `Galeri ${idx + 1}`).trim(),
    alt: String(item?.alt || item?.title || `Galeri ${idx + 1}`).trim()
  })).filter((item) => item.image && item.title);
}

function captureScrollState() {
  return {
    windowY: window.scrollY || 0,
    cmsPanelY: document.getElementById('cmsPanelScrollBody')?.scrollTop || document.getElementById('cmsPanel')?.scrollTop || 0
  };
}

function restoreScrollState(state) {
  if (!state) return;
  requestAnimationFrame(() => {
    window.scrollTo(0, state.windowY || 0);
    const panelScroll = document.getElementById('cmsPanelScrollBody') || document.getElementById('cmsPanel');
    if (panelScroll) panelScroll.scrollTop = state.cmsPanelY || 0;
  });
}

function setGenerateButtonLoading(isLoading) {
  const btn = document.getElementById('generateThemeJson');
  if (!btn) return;
  btn.textContent = isLoading ? 'Loading tema...' : 'Generate JSON dari Tema';
  btn.classList.toggle('opacity-80', isLoading);
}

function cmsNavItems() {
  const contentMap = {
    paket: { id: 'cms-packages', label: 'Produk', contentKey: 'paket' },
    features: { id: 'cms-features', label: 'Keunggulan', contentKey: 'features' },
    gallery: { id: 'cms-gallery', label: 'Galeri', contentKey: 'gallery' },
    testimonials: { id: 'cms-testimonials', label: 'Testimoni', contentKey: 'testimonials' },
    faq: { id: 'cms-faq', label: 'FAQ', contentKey: 'faq' },
    'cara-pesan': { id: 'cms-order-guide', label: 'Cara Pesan', contentKey: 'cara-pesan' }
  };

  const orderedContentItems = normalizeContentSectionOrder(cmsData.contentSectionOrder)
    .map((key) => contentMap[key])
    .filter(Boolean);

  return [
    { id: 'cms-brand-hero', label: 'Brand & Hero' },
    { id: 'cms-theme', label: 'Warna' },
    { id: 'cms-contact', label: 'Kontak' },
    ...orderedContentItems,
    { id: 'cms-json', label: 'JSON' }
  ];
}

function renderCmsNavButtons(c, className) {
  return cmsNavItems().map((item) => {
    const isActive = item.id === activeCmsNavSectionId;
    const activeClass = isActive ? 'ring-2 ring-white/80' : '';

    if (!item.contentKey) {
      return `<button data-cms-nav="${item.id}" class="${className} ${activeClass}" style="background:${c.primary}">${item.label}</button>`;
    }

    const isHidden = isContentSectionHidden(item.contentKey);
    const order = normalizeContentSectionOrder(cmsData.contentSectionOrder);
    const index = order.indexOf(item.contentKey);
    const canMoveUp = index > 0;
    const canMoveDown = index > -1 && index < order.length - 1;
    const showMoveArrows = isActive;
    const toggleIcon = isHidden ? 'eye' : 'eye-off';
    const toggleTitle = isHidden ? 'Tampilkan section' : 'Sembunyikan section';

    return `
      <div class="relative">
        <div data-nav-arrows-for="${item.id}" class="absolute -left-9 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-1 ${showMoveArrows ? '' : 'hidden'}">
            <button type="button" data-move-content-section="${item.contentKey}" data-move-direction="up" class="w-7 h-6 rounded-md text-white text-[10px] font-bold ${canMoveUp ? 'hover:brightness-90' : 'opacity-40 cursor-not-allowed'}" style="background:${c.accent}" ${canMoveUp ? '' : 'disabled'}>?</button>
            <button type="button" data-toggle-content-section-visibility="${item.contentKey}" title="${toggleTitle}" aria-label="${toggleTitle}" class="w-7 h-6 rounded-md text-white grid place-items-center hover:brightness-90" style="background:${isHidden ? '#16a34a' : '#dc2626'}"><i data-lucide="${toggleIcon}" class="w-3.5 h-3.5"></i></button>
            <button type="button" data-move-content-section="${item.contentKey}" data-move-direction="down" class="w-7 h-6 rounded-md text-white text-[10px] font-bold ${canMoveDown ? 'hover:brightness-90' : 'opacity-40 cursor-not-allowed'}" style="background:${c.accent}" ${canMoveDown ? '' : 'disabled'}>?</button>
        </div>
        <button data-cms-nav="${item.id}" class="${className} ${activeClass}" style="background:${c.primary}">${item.label}</button>
        ${isHidden ? '<p class="mt-1 text-[10px] leading-tight text-rose-600 font-semibold">section di sembunyikan</p>' : ''}
      </div>
    `;
  }).join('');
}
function updateCmsNavActiveState() {
  document.querySelectorAll('[data-cms-nav]').forEach((btn) => {
    const isActive = btn.getAttribute('data-cms-nav') === activeCmsNavSectionId;
    btn.classList.toggle('ring-2', isActive);
    btn.classList.toggle('ring-white/80', isActive);
  });

  document.querySelectorAll('[data-nav-arrows-for]').forEach((wrap) => {
    const isActive = wrap.getAttribute('data-nav-arrows-for') === activeCmsNavSectionId;
    wrap.classList.toggle('hidden', !isActive);
  });
}

function applyHiddenContentSectionUiState() {
  const hiddenKeys = normalizeHiddenContentSections(cmsData.hiddenContentSections);

  hiddenKeys.forEach((key) => {
    const sectionMap = CONTENT_SECTION_DOM_MAP[key];
    if (!sectionMap) return;

    const pageSection = document.getElementById(sectionMap.pageId);
    if (pageSection) pageSection.classList.add('hidden');

    const cmsSection = document.getElementById(sectionMap.cmsId);
    if (!cmsSection) return;

    Array.from(cmsSection.children).forEach((child, index) => {
      if (index > 0) child.classList.add('hidden');
    });

    cmsSection.querySelectorAll('input, textarea, select, button').forEach((el) => {
      el.classList.add('hidden');
    });

    if (!cmsSection.querySelector('[data-hidden-section-note]')) {
      const note = document.createElement('p');
      note.setAttribute('data-hidden-section-note', key);
      note.className = 'mt-2 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2';
      note.textContent = 'section di sembunyikan';
      cmsSection.appendChild(note);
    }
  });
}

function getTemplateHtml(templateId) {
  const template = document.getElementById(templateId);
  return template?.innerHTML || '';
}

function renderLoginPage() {
  document.body.className = 'font-body bg-slate-100 text-slate-800';
  const app = document.getElementById('app');
  const partials = window.LandingSectionPartials;
  const loginTemplate = partials?.getLandingSectionPartialHtml?.('login-page') || '';
  app.innerHTML = loginTemplate
    ? partials.fillTemplatePlaceholders(loginTemplate, {
      loginTitle: `Login CMS ${cmsData.brand || 'Website'}`,
      loginSubtitle: 'Masuk untuk mengakses menu CMS.'
    })
    : `
      <main class="min-h-screen grid place-items-center px-4">
        <section class="w-full max-w-md bg-white border border-slate-200 shadow-lg rounded-2xl p-6">
          <h1 class="font-display text-2xl font-bold mb-2">Login CMS ${cmsData.brand || 'Website'}</h1>
          <p class="text-sm text-slate-600 mb-5">Masuk untuk mengakses menu CMS.</p>
          <form id="loginForm" class="space-y-4">
            <label class="block text-sm">
              <span class="font-semibold text-slate-700">Username</span>
              <input id="loginUsername" type="text" required class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
            </label>
            <label class="block text-sm">
              <span class="font-semibold text-slate-700">Password</span>
              <input id="loginPassword" type="password" required class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
            </label>
            <p id="loginError" class="hidden text-sm text-rose-600">Username atau password salah.</p>
            <button type="submit" class="w-full px-4 py-2 rounded-lg text-white font-semibold bg-teal-700 hover:bg-teal-900 transition duration-150">Login</button>
          </form>
        </section>
      </main>
    `;

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    const user = getUsers().find((u) => u.username === username && u.password === password);
    if (user) {
      setAuthenticated(user);
      const next = new URLSearchParams(window.location.search).get('next');
      if (next) {
        goTo(next);
      } else if (user.role === 'admin') {
        goTo('/admin');
      } else {
        const index = getSitesIndex();
        const own = Object.values(index).find((site) => site.ownerId === user.id);
        goTo(own ? `/${own.slug}` : '/');
      }
      return;
    }

    document.getElementById('loginError').classList.remove('hidden');
  });

  initIcons();
}

function render() {
  document.body.className = 'font-body bg-slate-50 text-slate-800';
  const app = document.getElementById('app');
  const packages = filteredPackages();
  const c = cmsData.colors;
  const labels = cmsData.labels || defaultData.labels;
  const visibleNavbarLinks = buildVisibleNavbarLinks(labels);
  const hasCmsAccess = canEditActiveSite();
  const canGenerateTheme = isAdmin();
  if (!hasCmsAccess) {
    cmsPanelOpen = false;
    cmsMobileNavOpen = false;
    packageModalOpen = false;
    deletePackageModalOpen = false;
    deletingPackageIndex = null;
  }

  app.innerHTML = `
    ${getTemplateHtml('navbarTemplate')}

    <main class="flex flex-col">
      ${renderHeroSection(c, labels)}

      ${renderPackageCatalogSection(c, labels, packages)}

      ${renderFeaturesSection(c, labels)}

      ${renderTestimonialsSection(c, labels)}

      ${renderGallerySection(c, labels)}

      ${renderFaqSection(c, labels)}

      ${renderOrderGuideSection(c, labels)}
    </main>

    ${getTemplateHtml('footerTemplate')}

    ${hasCmsAccess ? getTemplateHtml('cmsMenuTemplate') : ''}

    ${hasCmsAccess ? `
    <div id="cmsPanelContentSource" class="hidden">
      <div class="bg-white border-b border-slate-200 p-4 flex items-center justify-between shrink-0">
        <h2 class="font-display text-xl font-bold">CMS Editor</h2>
        <div class="flex items-center gap-2">
          <button id="toggleCmsMobileNav" type="button" class="lg:hidden text-sm font-semibold text-slate-700 hover:text-slate-900 transition duration-150">Menu</button>
          <button id="closeCms" class="px-3 py-1 rounded-md bg-slate-200 hover:bg-slate-400 text-slate-700 text-sm transition duration-150">Tutup</button>
        </div>
      </div>
      <div class="lg:hidden fixed top-32 z-[72] flex flex-col items-start gap-2">
        <div data-mobile-cms-nav-list class="flex flex-col gap-2 transition-all duration-200 ${cmsMobileNavOpen ? 'opacity-100 translate-x-0' : 'hidden opacity-0 -translate-x-2 pointer-events-none'}">
          ${renderCmsNavButtons(c, 'w-36 text-left px-3 py-2 rounded-r-lg text-xs font-semibold text-white hover:brightness-90 transition duration-150')}
        </div>
      </div>
      <div id="cmsPanelScrollBody" class="flex-1 overflow-y-auto p-4 space-y-6 lg:pl-4">
        <section id="cms-brand-hero" class="scroll-mt-40">
          <h3 class="font-display text-sm font-extrabold uppercase tracking-wide mb-3 px-3 py-2 rounded-lg text-white" style="background:${c.primary}">Brand & Hero</h3>
          ${inputField('Brand', 'brand', cmsData.brand)}
          ${inputField('Judul Hero', 'hero.title', cmsData.hero.title)}
          ${textareaField('Subjudul Hero', 'hero.subtitle', cmsData.hero.subtitle)}
          ${inputField('Teks Tombol Hero', 'hero.ctaText', cmsData.hero.ctaText)}
          ${inputField('URL Gambar Hero', 'hero.image', cmsData.hero.image)}
          ${selectField('Bentuk Banner', 'heroDesign.variant', cmsData.heroDesign.variant, [
            { value: 'split', label: 'Split (teks + gambar samping)' },
            { value: 'image-top', label: 'Image Top (gambar di atas)' },
            { value: 'full-banner', label: 'Full Banner (gambar background)' }
          ])}
          ${selectField('Sudut Gambar Banner', 'heroDesign.imageShape', cmsData.heroDesign.imageShape, [
            { value: 'rounded-none', label: 'Kotak (tanpa radius)' },
            { value: 'rounded-xl', label: 'Rounded XL' },
            { value: 'rounded-2xl', label: 'Rounded 2XL' },
            { value: 'rounded-3xl', label: 'Rounded 3XL' }
          ])}
          ${selectField('Tinggi Gambar Banner', 'heroDesign.imageHeight', cmsData.heroDesign.imageHeight, [
            { value: 'h-[280px]', label: 'Pendek (280px)' },
            { value: 'h-[360px]', label: 'Sedang (360px)' },
            { value: 'h-[440px]', label: 'Tinggi (440px)' }
          ])}
          <label class="block mb-2 text-sm">
            <span class="font-semibold text-slate-700">Upload Gambar Hero (Auto WebP)</span>
            <input id="heroImageUpload" type="file" accept="image/*" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
          </label>
          <div class="rounded-lg border border-slate-200 p-2 bg-slate-50">
            <p class="text-xs text-slate-500 mb-2">Preview Hero</p>
            <img id="heroImagePreview" src="${escapeAttr(cmsData.hero.image)}" alt="Preview Hero" class="w-full h-36 object-cover rounded-md border border-slate-200" />
          </div>
          <p class="text-xs text-slate-500">Catatan: file diubah otomatis ke format WebP dan disimpan di JSON (localStorage).</p>
        </section>
        <div class="border-t border-dashed border-slate-300"></div>

        <section id="cms-theme" class="scroll-mt-40">
          <h3 class="font-display text-sm font-extrabold uppercase tracking-wide mb-3 px-3 py-2 rounded-lg text-white" style="background:${c.primary}">Warna Tema</h3>
          ${colorField('Warna Utama', 'colors.primary', cmsData.colors.primary)}
          ${colorField('Warna Sekunder', 'colors.secondary', cmsData.colors.secondary)}
          ${colorField('Warna Aksen', 'colors.accent', cmsData.colors.accent)}
        </section>
        <div class="border-t border-dashed border-slate-300"></div>

        <section id="cms-contact" class="scroll-mt-40">
          <h3 class="font-display text-sm font-extrabold uppercase tracking-wide mb-3 px-3 py-2 rounded-lg text-white" style="background:${c.primary}">Kontak</h3>
          ${inputField('Nomor WhatsApp (format internasional)', 'whatsappNumber', cmsData.whatsappNumber)}
          ${inputField('Nama Perusahaan', 'footer.company', cmsData.footer.company)}
          ${textareaField('Alamat', 'footer.address', cmsData.footer.address)}
          ${inputField('Telepon', 'footer.phone', cmsData.footer.phone)}
          ${inputField('Email', 'footer.email', cmsData.footer.email)}
        </section>
        <div class="border-t border-dashed border-slate-300"></div>

        <section id="cms-order-guide" class="scroll-mt-40">
          <h3 class="font-display text-sm font-extrabold uppercase tracking-wide mb-3 px-3 py-2 rounded-lg text-white" style="background:${c.primary}">Tata Cara Pemesanan</h3>
          <div class="flex gap-2 mb-3">
            <input id="newOrderStep" type="text" class="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Tambah langkah pemesanan" />
            <button id="addOrderStep" class="px-4 py-2 rounded-md text-white text-sm font-semibold hover:brightness-90 transition duration-150" style="background:${c.primary}">Tambah</button>
          </div>
          <div class="flex flex-col gap-2">
            ${cmsData.orderGuide.map((step, idx) => `
              <span class="inline-flex justify-between items-center gap-2 max-w-full px-3 py-1.5 rounded-full text-sm text-white" style="background:${c.accent}">
                <span class="truncate flex-grow" title="${escapeAttr(step)}">${step}</span>
                <button data-remove-step="${idx}" class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/20 hover:bg-black/20 transition duration-150" aria-label="Hapus langkah">
                  <i data-lucide="x" class="w-3.5 h-3.5"></i>
                </button>
              </span>
            `).join('') || '<p class="text-sm text-slate-500">Belum ada langkah pemesanan.</p>'}
          </div>
        </section>
        <div class="border-t border-dashed border-slate-300"></div>

        <section id="cms-packages" class="scroll-mt-40">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-display text-sm font-extrabold uppercase tracking-wide px-3 py-2 rounded-lg text-white" style="background:${c.primary}">Daftar Produk</h3>
            <button id="addPackageBtn" class="px-3 py-2 rounded-md text-white text-sm font-semibold hover:brightness-90 transition duration-150" style="background:${c.primary}">Tambah Produk</button>
          </div>
          <div class="space-y-2">
            ${cmsData.packages.map((pkg, idx) => `
              <div class="border border-slate-200 rounded-lg p-3 flex items-center justify-between gap-2">
                <div>
                  <p class="font-semibold text-sm">${pkg.title}</p>
                  <p class="text-xs text-slate-500">${pkg.price === '' ? 'Harga opsional' : formatCurrency(pkg.price)}</p>
                </div>
                <div class="flex gap-2">
                  <button data-edit-package="${idx}" class="inline-flex items-center justify-center w-8 h-8 rounded-md text-white hover:brightness-90 transition duration-150" style="background:${c.accent}" aria-label="Edit produk">
                    <i data-lucide="pencil" class="w-4 h-4"></i>
                  </button>
                  <button data-delete-package="${idx}" class="inline-flex items-center justify-center w-8 h-8 rounded-md bg-rose-600 hover:bg-rose-800 text-white transition duration-150" aria-label="Hapus produk">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
        <div class="border-t border-dashed border-slate-300"></div>

        <section id="cms-features" class="scroll-mt-40">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-display text-sm font-extrabold uppercase tracking-wide px-3 py-2 rounded-lg text-white" style="background:${c.primary}">Keunggulan</h3>
            <button type="button" data-add-extra-item="features" class="px-3 py-2 rounded-md text-white text-sm font-semibold hover:brightness-90 transition duration-150" style="background:${c.primary}">Tambah Item</button>
          </div>
          ${inputField('Judul Section', 'labels.featuresTitle', labels.featuresTitle || '')}
          ${textareaField('Subjudul Section', 'labels.featuresSubtitle', labels.featuresSubtitle || '')}
          <div class="space-y-3">
            ${(cmsData.features || []).map((item, idx) => `
              <div class="rounded-xl border border-slate-200 p-3 bg-slate-50">
                <div class="flex items-center justify-between mb-2">
                  <p class="text-xs font-bold uppercase tracking-wide text-slate-600">Item ${idx + 1}</p>
                  <button type="button" data-remove-extra-item="features" data-remove-extra-index="${idx}" class="px-2.5 py-1 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition duration-150">Hapus</button>
                </div>
                <label class="block mb-2 text-sm">
                  <span class="font-semibold text-slate-700">Judul</span>
                  <input data-cms="features.${idx}.title" type="text" value="${escapeAttr(item.title)}" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                </label>
                <label class="block mb-2 text-sm">
                  <span class="font-semibold text-slate-700">Icon Lucide</span>
                  <input data-cms="features.${idx}.icon" type="text" value="${escapeAttr(item.icon || 'sparkles')}" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                </label>
                <label class="block text-sm">
                  <span class="font-semibold text-slate-700">Deskripsi</span>
                  <textarea data-cms="features.${idx}.description" rows="3" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">${escapeHtml(item.description)}</textarea>
                </label>
              </div>
            `).join('') || '<p class="text-sm text-slate-500">Belum ada item keunggulan.</p>'}
          </div>
        </section>
        <div class="border-t border-dashed border-slate-300"></div>

        <section id="cms-gallery" class="scroll-mt-40">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-display text-sm font-extrabold uppercase tracking-wide px-3 py-2 rounded-lg text-white" style="background:${c.primary}">Galeri</h3>
            <button type="button" data-add-extra-item="gallery" class="px-3 py-2 rounded-md text-white text-sm font-semibold hover:brightness-90 transition duration-150" style="background:${c.primary}">Tambah Foto</button>
          </div>
          ${inputField('Judul Section', 'labels.galleryTitle', labels.galleryTitle || '')}
          ${textareaField('Subjudul Section', 'labels.gallerySubtitle', labels.gallerySubtitle || '')}
          <div class="space-y-3">
            ${(cmsData.gallery || []).map((item, idx) => `
              <div class="rounded-xl border border-slate-200 p-3 bg-slate-50">
                <div class="flex items-center justify-between mb-2">
                  <p class="text-xs font-bold uppercase tracking-wide text-slate-600">Foto ${idx + 1}</p>
                  <button type="button" data-remove-extra-item="gallery" data-remove-extra-index="${idx}" class="px-2.5 py-1 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition duration-150">Hapus</button>
                </div>
                <label class="block mb-2 text-sm">
                  <span class="font-semibold text-slate-700">URL Gambar</span>
                  <input data-cms="gallery.${idx}.image" type="text" value="${escapeAttr(item.image)}" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                </label>
                <label class="block mb-2 text-sm">
                  <span class="font-semibold text-slate-700">Judul Caption</span>
                  <input data-cms="gallery.${idx}.title" type="text" value="${escapeAttr(item.title)}" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                </label>
                <label class="block text-sm">
                  <span class="font-semibold text-slate-700">Alt Text</span>
                  <input data-cms="gallery.${idx}.alt" type="text" value="${escapeAttr(item.alt || '')}" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                </label>
              </div>
            `).join('') || '<p class="text-sm text-slate-500">Belum ada item galeri.</p>'}
          </div>
        </section>
        <div class="border-t border-dashed border-slate-300"></div>

        <section id="cms-testimonials" class="scroll-mt-40">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-display text-sm font-extrabold uppercase tracking-wide px-3 py-2 rounded-lg text-white" style="background:${c.primary}">Testimoni</h3>
            <button type="button" data-add-extra-item="testimonials" class="px-3 py-2 rounded-md text-white text-sm font-semibold hover:brightness-90 transition duration-150" style="background:${c.primary}">Tambah Testimoni</button>
          </div>
          ${inputField('Judul Section', 'labels.testimonialsTitle', labels.testimonialsTitle || '')}
          ${textareaField('Subjudul Section', 'labels.testimonialsSubtitle', labels.testimonialsSubtitle || '')}
          <div class="space-y-3">
            ${(cmsData.testimonials || []).map((item, idx) => `
              <div class="rounded-xl border border-slate-200 p-3 bg-slate-50">
                <div class="flex items-center justify-between mb-2">
                  <p class="text-xs font-bold uppercase tracking-wide text-slate-600">Testimoni ${idx + 1}</p>
                  <button type="button" data-remove-extra-item="testimonials" data-remove-extra-index="${idx}" class="px-2.5 py-1 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition duration-150">Hapus</button>
                </div>
                <label class="block mb-2 text-sm">
                  <span class="font-semibold text-slate-700">Nama</span>
                  <input data-cms="testimonials.${idx}.name" type="text" value="${escapeAttr(item.name)}" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                </label>
                <label class="block text-sm">
                  <span class="font-semibold text-slate-700">Isi Testimoni</span>
                  <textarea data-cms="testimonials.${idx}.quote" rows="4" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">${escapeHtml(item.quote)}</textarea>
                </label>
              </div>
            `).join('') || '<p class="text-sm text-slate-500">Belum ada testimoni.</p>'}
          </div>
        </section>
        <div class="border-t border-dashed border-slate-300"></div>

        <section id="cms-faq" class="scroll-mt-40">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-display text-sm font-extrabold uppercase tracking-wide px-3 py-2 rounded-lg text-white" style="background:${c.primary}">FAQ</h3>
            <button type="button" data-add-extra-item="faq" class="px-3 py-2 rounded-md text-white text-sm font-semibold hover:brightness-90 transition duration-150" style="background:${c.primary}">Tambah FAQ</button>
          </div>
          ${inputField('Judul Section', 'labels.faqTitle', labels.faqTitle || '')}
          ${textareaField('Subjudul Section', 'labels.faqSubtitle', labels.faqSubtitle || '')}
          <div class="space-y-3">
            ${(cmsData.faq || []).map((item, idx) => `
              <div class="rounded-xl border border-slate-200 p-3 bg-slate-50">
                <div class="flex items-center justify-between mb-2">
                  <p class="text-xs font-bold uppercase tracking-wide text-slate-600">FAQ ${idx + 1}</p>
                  <button type="button" data-remove-extra-item="faq" data-remove-extra-index="${idx}" class="px-2.5 py-1 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition duration-150">Hapus</button>
                </div>
                <label class="block mb-2 text-sm">
                  <span class="font-semibold text-slate-700">Pertanyaan</span>
                  <input data-cms="faq.${idx}.question" type="text" value="${escapeAttr(item.question)}" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
                </label>
                <label class="block text-sm">
                  <span class="font-semibold text-slate-700">Jawaban</span>
                  <textarea data-cms="faq.${idx}.answer" rows="4" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">${escapeHtml(item.answer)}</textarea>
                </label>
              </div>
            `).join('') || '<p class="text-sm text-slate-500">Belum ada FAQ.</p>'}
          </div>
        </section>
        <div class="border-t border-dashed border-slate-300"></div>

        <section id="cms-json" class="scroll-mt-40">
          <h3 class="font-display text-sm font-extrabold uppercase tracking-wide mb-3 px-3 py-2 rounded-lg text-white" style="background:${c.primary}">Manajemen Data JSON</h3>
          <div class="rounded-lg border border-slate-200 p-3 bg-slate-50 mb-3 space-y-2">
            <p class="text-xs font-bold uppercase tracking-wide text-slate-600">Generate Tema Otomatis (OpenAI)</p>
            <label class="block text-sm">
              <span class="font-semibold text-slate-700">Tema Website</span>
              <input id="themePromptInput" type="text" placeholder="Contoh: travel umroh premium modern" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
            </label>
            <button id="generateThemeJson" ${canGenerateTheme ? '' : 'disabled'} class="px-4 py-2 rounded-md text-white hover:brightness-90 transition duration-150 ${generatingTheme ? 'opacity-80' : ''} ${canGenerateTheme ? '' : 'opacity-50 cursor-not-allowed'}" style="background:${c.secondary}">
              ${generatingTheme ? 'Loading tema...' : 'Generate JSON dari Tema'}
            </button>
            <p class="text-xs text-slate-500">${canGenerateTheme ? 'Masukkan tema, klik generate, lalu data halaman akan diperbarui otomatis berdasarkan JSON hasil AI.' : 'Generate JSON hanya tersedia untuk role admin.'}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button id="saveCms" class="px-4 py-2 rounded-md text-white hover:brightness-90 transition duration-150" style="background:${c.primary}">Simpan ke Browser</button>
            <button id="resetCms" class="px-4 py-2 rounded-md bg-rose-600 hover:bg-rose-800 text-white transition duration-150">Reset Default</button>
            <button id="downloadJson" class="px-4 py-2 rounded-md text-white hover:brightness-90 transition duration-150" style="background:${c.accent}">Download JSON</button>
          </div>
          <label class="block mt-3 text-sm font-semibold">Upload JSON</label>
          <input id="uploadJson" type="file" accept="application/json" class="mt-1 block w-full text-sm" />
          <p class="text-xs text-slate-500 mt-2">Data CMS disimpan sebagai JSON di localStorage browser dan bisa diekspor/impor file JSON.</p>
        </section>
        <div class="border-t border-dashed border-slate-300"></div>

        <section id="cms-logout" class="scroll-mt-40 pb-3">
          <button id="logoutCms" class="w-full px-4 py-2 rounded-md bg-rose-600 hover:bg-rose-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition duration-150">
            <i data-lucide="log-out" class="w-4 h-4"></i>
            Logout
          </button>
        </section>
      </div>
    </div>` : ''}

    <div id="packageModal" class="fixed inset-0 z-[80] ${packageModalOpen ? '' : 'hidden'}">
      <div class="absolute inset-0 bg-black/40"></div>
      <div class="relative max-w-2xl mx-auto mt-8 mb-8 bg-white rounded-2xl shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between">
          <h3 class="font-display text-xl font-bold">${editingPackageIndex === null ? 'Tambah Produk' : 'Edit Produk'}</h3>
          <button id="closePackageModal" class="px-3 py-1 rounded-md bg-slate-200 hover:bg-slate-400 text-sm transition duration-150">Tutup</button>
        </div>
        <form id="packageForm" class="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          ${modalInput('Title Produk', 'title', packageDraft.title, true)}
          ${modalInput('Harga (Opsional)', 'price', packageDraft.price, false, 'number')}
          <div class="md:col-span-2">${modalInput('URL Gambar (Opsional)', 'image', packageDraft.image, false)}</div>
          <label class="block text-sm md:col-span-2">
            <span class="font-semibold text-slate-700">Upload Gambar Produk (Auto WebP)</span>
            <input id="packageImageUpload" type="file" accept="image/*" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
          </label>
          <div class="md:col-span-2 rounded-lg border border-slate-200 p-2 bg-slate-50">
            <p class="text-xs text-slate-500 mb-2">Preview Produk</p>
            <img id="packageImagePreview" src="${escapeAttr(packageDraft.image)}" alt="Preview Produk" class="w-full h-40 object-cover rounded-md border border-slate-200" />
          </div>
          <label class="block text-sm md:col-span-2">
            <span class="font-semibold text-slate-700">Deskripsi</span>
            <textarea id="packageDescriptionEditor" class="mt-1">${escapeHtml(packageDraft.description)}</textarea>
          </label>
          <div class="md:col-span-2 flex gap-2 justify-end pt-2">
            <button type="button" id="cancelPackageModal" class="px-4 py-2 rounded-md bg-slate-200 hover:bg-slate-400 transition duration-150">Batal</button>
            <button type="submit" class="px-4 py-2 rounded-md text-white hover:brightness-90 transition duration-150" style="background:${c.primary}">Simpan Produk</button>
          </div>
        </form>
      </div>
    </div>

    <div id="deletePackageModal" class="fixed inset-0 z-[85] ${deletePackageModalOpen ? '' : 'hidden'}">
      <div class="absolute inset-0 bg-black/45"></div>
      <div class="relative max-w-md mx-auto mt-24 px-4">
        <div class="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div class="p-4 border-b border-slate-200">
            <h3 class="font-display text-lg font-bold text-slate-900">Hapus Produk</h3>
            <p class="text-sm text-slate-600 mt-1">
              Yakin ingin menghapus produk
              <span class="font-semibold text-slate-800">${escapeHtml(cmsData.packages[deletingPackageIndex]?.title || '')}</span>?
            </p>
          </div>
          <div class="p-4 flex justify-end gap-2">
            <button type="button" id="cancelDeletePackageModal" class="px-4 py-2 rounded-md bg-slate-200 hover:bg-slate-300 text-slate-800 text-sm font-semibold transition duration-150">Batal</button>
            <button type="button" id="confirmDeletePackageModal" class="px-4 py-2 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition duration-150">Hapus</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const navBrand = document.getElementById('navBrand');
  const navLinks = document.getElementById('navLinks');
  if (navBrand) {
    navBrand.textContent = cmsData.brand;
    navBrand.style.color = c.primary;
  }
  if (navLinks) {
    navLinks.innerHTML = visibleNavbarLinks
      .map((link) => `<li><a href="#${link.id}" data-nav-link="${link.id}" class="hover:opacity-70">${link.label}</a></li>`)
      .join('');
  }

  const footer = document.getElementById('kontak');
  if (footer) footer.style.background = c.primary;
  const footerCompany = document.getElementById('footerCompany');
  const footerAddress = document.getElementById('footerAddress');
  const footerPhone = document.getElementById('footerPhone');
  const footerEmail = document.getElementById('footerEmail');
  const footerCopyright = document.getElementById('footerCopyright');
  if (footerCompany) footerCompany.textContent = cmsData.footer.company;
  if (footerAddress) footerAddress.textContent = cmsData.footer.address;
  if (footerPhone) footerPhone.textContent = cmsData.footer.phone;
  if (footerEmail) footerEmail.textContent = cmsData.footer.email;
  if (footerCopyright) footerCopyright.textContent = cmsData.footer.copyright;

  if (hasCmsAccess) {
    const toggleCmsBtn = document.getElementById('toggleCms');
    const cmsRail = document.getElementById('cmsSectionRail');
    const cmsPanel = document.getElementById('cmsPanel');
    const cmsPanelContentSource = document.getElementById('cmsPanelContentSource');

    if (toggleCmsBtn) {
      toggleCmsBtn.textContent = cmsPanelOpen ? 'Tutup CMS' : 'Mode CMS';
      toggleCmsBtn.style.background = c.primary;
      toggleCmsBtn.classList.toggle('hidden', cmsPanelOpen);
    }

    if (cmsRail) {
      cmsRail.className = `hidden lg:flex fixed right-[430px] top-24 z-[59] flex-col gap-2 transition-all duration-300 ease-out ${cmsPanelOpen ? 'opacity-100 translate-x-0 cms-rail-enter' : 'opacity-0 translate-x-6 pointer-events-none'}`;
      cmsRail.innerHTML = renderCmsNavButtons(c, 'w-36 text-left px-3 py-2 rounded-l-lg text-xs font-semibold text-white hover:brightness-90 transition duration-150');
    }

    if (cmsPanel) {
      cmsPanel.className = `fixed inset-y-0 right-0 w-full md:w-[430px] bg-white shadow-2xl border-l border-slate-200 transition-all duration-300 ease-out z-[60] flex flex-col overflow-hidden ${cmsPanelOpen ? 'translate-x-0 opacity-100 cms-panel-enter' : 'translate-x-full opacity-0 pointer-events-none'}`;
      cmsPanel.innerHTML = cmsPanelContentSource?.innerHTML || '';
    }

    if (cmsPanelContentSource) {
      cmsPanelContentSource.remove();
    }
  }

  applyHiddenContentSectionUiState();
  bindEvents();
  applyPendingFocus();
  initIcons();
}

function inputField(label, key, value) {
  return window.CmsFormFieldRenderers.renderTextInputField(label, key, value, { escapeAttr });
}

function textareaField(label, key, value) {
  return window.CmsFormFieldRenderers.renderTextareaField(label, key, value, { escapeHtml });
}

function colorField(label, key, value) {
  return window.CmsFormFieldRenderers.renderColorField(label, key, value, { escapeAttr });
}

function selectField(label, key, value, options) {
  return window.CmsFormFieldRenderers.renderSelectField(label, key, value, options, { escapeAttr });
}

function modalInput(label, key, value, required, type = 'text') {
  return window.CmsFormFieldRenderers.renderPackageModalInput(label, key, value, required, type, { escapeAttr });
}

function escapeAttr(value) {
  return String(value || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function escapeHtml(value) {
  return String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function setByPath(obj, path, value) {
  const keys = path.split('.');
  let current = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    current = current[keys[i]];
  }
  current[keys[keys.length - 1]] = value;
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function openModalForAdd() {
  editingPackageIndex = null;
  packageDraft = emptyPackage();
  packageModalOpen = true;
  cmsPanelOpen = true;
  pendingFocus = { id: 'packageTitleField' };
  render();
}

function openModalForEdit(index) {
  editingPackageIndex = index;
  const pkg = normalizePackage(cmsData.packages[index], index);
  packageDraft = { ...pkg };
  packageModalOpen = true;
  cmsPanelOpen = true;
  render();
}

function closePackageModal() {
  packageModalOpen = false;
  packageDraft = emptyPackage();
  editingPackageIndex = null;
  cmsPanelOpen = true;
  render();
}

function openDeletePackageModal(index) {
  deletingPackageIndex = index;
  deletePackageModalOpen = true;
  cmsPanelOpen = true;
  render();
}

function closeDeletePackageModal() {
  deletePackageModalOpen = false;
  deletingPackageIndex = null;
  cmsPanelOpen = true;
  render();
}

function confirmDeletePackage() {
  if (deletingPackageIndex === null) return;
  if (!Array.isArray(cmsData.packages) || !cmsData.packages[deletingPackageIndex]) {
    closeDeletePackageModal();
    return;
  }

  cmsData.packages.splice(deletingPackageIndex, 1);
  saveData();
  closeDeletePackageModal();
}

function applyPendingFocus() {
  if (!pendingFocus) return;
  const target = document.getElementById(pendingFocus.id);
  if (!target) {
    pendingFocus = null;
    return;
  }

  target.focus();
  if (typeof pendingFocus.start === 'number' && typeof target.setSelectionRange === 'function') {
    target.setSelectionRange(pendingFocus.start, pendingFocus.end ?? pendingFocus.start);
  }
  pendingFocus = null;
}

function updatePublicNavbarActiveLink(activeId) {
  const normalizedActiveId = String(activeId || '').replace(/^#/, '') || 'beranda';
  document.querySelectorAll('[data-nav-link]').forEach((linkEl) => {
    const linkId = linkEl.getAttribute('data-nav-link');
    const isActive = linkId === normalizedActiveId;
    linkEl.classList.toggle('font-extrabold', isActive);
    linkEl.classList.toggle('opacity-100', isActive);
    linkEl.classList.toggle('opacity-70', !isActive);
    linkEl.setAttribute('aria-current', isActive ? 'page' : 'false');
  });
}

function bindEvents() {
  const bindJsonArrayApply = (buttonId, textareaId, targetKey, normalizer, successMessage) => {
    const button = document.getElementById(buttonId);
    const textarea = document.getElementById(textareaId);
    if (!button || !textarea) return;

    button.addEventListener('click', () => {
      try {
        const normalized = normalizer(textarea.value);
        cmsData[targetKey] = normalized;
        saveData();
        cmsPanelOpen = true;
        render();
        alert(successMessage || `Data ${targetKey} berhasil diperbarui.`);
      } catch (err) {
        console.error(err);
        alert(err.message || `Gagal memperbarui ${targetKey}.`);
      }
    });
  };

  const publicNavLinks = document.querySelectorAll('[data-nav-link]');
  if (publicNavLinks.length) {
    const currentHash = window.location.hash ? window.location.hash.slice(1) : 'beranda';
    updatePublicNavbarActiveLink(currentHash);

    publicNavLinks.forEach((linkEl) => {
      linkEl.addEventListener('click', () => {
        const targetId = linkEl.getAttribute('data-nav-link') || 'beranda';
        updatePublicNavbarActiveLink(targetId);
      });
    });
  }

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const pos = e.target.selectionStart ?? packageKeyword.length;
      packageKeyword = e.target.value;
      pendingFocus = { id: 'searchInput', start: pos, end: pos };
      render();
    });
  }

  if (!canEditActiveSite()) {
    return;
  }

  document.getElementById('toggleCms').addEventListener('click', () => {
    cmsPanelOpen = !cmsPanelOpen;
    render();
  });

  document.getElementById('closeCms').addEventListener('click', () => {
    cmsPanelOpen = false;
    render();
  });

  const toggleCmsMobileNavBtn = document.getElementById('toggleCmsMobileNav');
  if (toggleCmsMobileNavBtn) {
    toggleCmsMobileNavBtn.addEventListener('click', () => {
      cmsMobileNavOpen = !cmsMobileNavOpen;
      cmsPanelOpen = true;
      render();
    });
  }

  document.getElementById('logoutCms').addEventListener('click', () => {
    setAuthenticated(null);
    goTo('/login');
  });

  document.querySelectorAll('[data-cms-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-cms-nav');
      if (!id) return;
      activeCmsNavSectionId = id;
      updateCmsNavActiveState();
      const section = document.getElementById(id);
      if (!section) return;
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('[data-move-content-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      const key = btn.getAttribute('data-move-content-section');
      const direction = btn.getAttribute('data-move-direction');
      if (!key || !direction) return;
      moveContentSection(key, direction);
      cmsPanelOpen = true;
      render();
    });
  });

  document.querySelectorAll('[data-toggle-content-section-visibility]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-toggle-content-section-visibility');
      if (!key) return;
      toggleContentSectionHidden(key);
      cmsPanelOpen = true;
      render();
    });
  });

  document.querySelectorAll('[data-cms]').forEach((el) => {
    el.addEventListener('change', (e) => {
      const key = e.target.getAttribute('data-cms');
      const value = e.target.value;

      setByPath(cmsData, key, value);
      cmsPanelOpen = true;
      saveData();
      render();
    });
  });

  document.querySelectorAll('[data-add-extra-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-add-extra-item');
      const newItem = createExtraItemByKey(key);
      if (!key || !newItem) return;
      if (!Array.isArray(cmsData[key])) cmsData[key] = [];
      cmsData[key].push(newItem);
      saveData();
      cmsPanelOpen = true;
      render();
    });
  });

  document.querySelectorAll('[data-remove-extra-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-remove-extra-item');
      const index = Number(btn.getAttribute('data-remove-extra-index'));
      if (!key || !Array.isArray(cmsData[key])) return;
      if (!Number.isInteger(index) || index < 0 || index >= cmsData[key].length) return;
      cmsData[key].splice(index, 1);
      saveData();
      cmsPanelOpen = true;
      render();
    });
  });

  const heroImageUpload = document.getElementById('heroImageUpload');
  if (heroImageUpload) {
    heroImageUpload.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      try {
        const webpDataUrl = await convertImageFileToWebpDataUrl(file);
        cmsData.hero.image = webpDataUrl;
        saveData();
        cmsPanelOpen = true;
        render();
      } catch (err) {
        console.error(err);
        alert('Gagal upload gambar hero. Pastikan file gambar valid.');
      }

      e.target.value = '';
    });
  }

  document.querySelectorAll('[data-remove-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = Number(btn.getAttribute('data-remove-step'));
      cmsData.orderGuide.splice(index, 1);
      saveData();
      cmsPanelOpen = true;
      render();
    });
  });

  const newOrderStep = document.getElementById('newOrderStep');
  const addOrderStep = () => {
    const step = newOrderStep.value.trim();
    if (!step) return;
    cmsData.orderGuide.push(step);
    saveData();
    cmsPanelOpen = true;
    render();
  };

  document.getElementById('addOrderStep').addEventListener('click', addOrderStep);
  newOrderStep.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addOrderStep();
    }
  });

  document.getElementById('addPackageBtn').addEventListener('click', openModalForAdd);

  document.querySelectorAll('[data-edit-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModalForEdit(Number(btn.getAttribute('data-edit-package')));
    });
  });

  document.querySelectorAll('[data-delete-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = Number(btn.getAttribute('data-delete-package'));
      openDeletePackageModal(index);
    });
  });

  const packageForm = document.getElementById('packageForm');
  if (packageForm) {
    packageForm.querySelectorAll('[data-package-field]').forEach((input) => {
      input.addEventListener('input', (e) => {
        const key = e.target.getAttribute('data-package-field');
        packageDraft[key] = e.target.value;
        if (key === 'image') {
          const preview = document.getElementById('packageImagePreview');
          if (preview) preview.src = e.target.value || '';
        }
      });
    });

    const packageImageUpload = document.getElementById('packageImageUpload');
    if (packageImageUpload) {
      packageImageUpload.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
          const webpDataUrl = await convertImageFileToWebpDataUrl(file);
          packageDraft.image = webpDataUrl;

          const urlField = document.getElementById('packageImageUrlField');
          if (urlField) urlField.value = webpDataUrl;

          const preview = document.getElementById('packageImagePreview');
          if (preview) preview.src = webpDataUrl;
        } catch (err) {
          console.error(err);
          alert('Gagal upload gambar produk. Pastikan file gambar valid.');
        }

        e.target.value = '';
      });
    }

    initSummernoteEditor('#packageDescriptionEditor', packageDraft.description);

    packageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const descriptionHtml = getSummernoteContent('#packageDescriptionEditor');
      const priceRaw = String(packageDraft.price ?? '').trim();

      const normalized = {
        id: packageDraft.id || slugify(packageDraft.title || `produk-${Date.now()}`),
        title: String(packageDraft.title || '').trim(),
        price: priceRaw === '' ? '' : Number(priceRaw),
        image: String(packageDraft.image || '').trim(),
        description: descriptionHtml
      };

      if (!normalized.title || !stripHtml(normalized.description)) {
        alert('Title dan deskripsi wajib diisi.');
        return;
      }

      if (normalized.price !== '' && !Number.isFinite(normalized.price)) {
        alert('Harga harus berupa angka atau kosong.');
        return;
      }

      if (editingPackageIndex === null) {
        cmsData.packages.push(normalized);
      } else {
        cmsData.packages[editingPackageIndex] = normalized;
      }

      saveData();
      closePackageModal();
    });
  }

  const closeModalBtn = document.getElementById('closePackageModal');
  const cancelModalBtn = document.getElementById('cancelPackageModal');
  if (closeModalBtn) closeModalBtn.addEventListener('click', closePackageModal);
  if (cancelModalBtn) cancelModalBtn.addEventListener('click', closePackageModal);

  const cancelDeletePackageBtn = document.getElementById('cancelDeletePackageModal');
  const confirmDeletePackageBtn = document.getElementById('confirmDeletePackageModal');
  if (cancelDeletePackageBtn) cancelDeletePackageBtn.addEventListener('click', closeDeletePackageModal);
  if (confirmDeletePackageBtn) confirmDeletePackageBtn.addEventListener('click', confirmDeletePackage);

  document.getElementById('saveCms').addEventListener('click', () => {
    saveData();
    alert('Perubahan CMS berhasil disimpan ke browser (JSON).');
  });

  document.getElementById('resetCms').addEventListener('click', () => {
    cmsData = structuredClone(defaultData);
    saveData();
    cmsPanelOpen = true;
    packageModalOpen = false;
    render();
    alert('Data CMS direset ke default.');
  });

  document.getElementById('downloadJson').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(cmsData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'content.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('uploadJson').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      cmsData = mergeData(parsed);
      saveData();
      cmsPanelOpen = true;
      packageModalOpen = false;
      render();
      alert('JSON berhasil diupload dan diterapkan.');
    } catch (err) {
      console.error(err);
      alert('File JSON tidak valid.');
    }

    e.target.value = '';
  });

  const generateThemeBtn = document.getElementById('generateThemeJson');
  if (generateThemeBtn) {
    generateThemeBtn.addEventListener('click', async () => {
      if (!isAdmin()) {
        alert('Generate JSON hanya untuk admin.');
        return;
      }
      if (generatingTheme) return;
      const themeInput = document.getElementById('themePromptInput');

      const theme = String(themeInput?.value || '').trim();
      const apiKey = getStoredOpenAiApiKey() || requestOpenAiApiKey();
      const model = String(OPENAI_MODEL || '').trim() || 'gpt-4.1-mini';

      if (!theme) {
        alert('Tema website wajib diisi.');
        return;
      }

      if (!apiKey) {
        alert('OpenAI API Key belum diisi.');
        return;
      }

      if (!isLikelyOpenAiApiKey(apiKey)) {
        alert('Format OpenAI API Key tidak valid. Gunakan key yang diawali "sk-".');
        return;
      }

      const scrollState = captureScrollState();
      try {
        generatingTheme = true;
        setGenerateButtonLoading(true);

        const aiJson = await generateJsonFromTheme(theme, apiKey, model);
        const normalized = applyThemeConsistency(aiJson, theme);
        cmsData = await enrichImagesFromOpenverse(normalized, theme);
        saveData();
        cmsPanelOpen = true;
        packageModalOpen = false;
        generatingTheme = false;
        render();
        restoreScrollState(scrollState);
        alert('JSON tema berhasil dibuat dan diterapkan ke halaman.');
      } catch (err) {
        console.error(err);
        generatingTheme = false;
        render();
        restoreScrollState(scrollState);
        alert(`Gagal generate JSON tema: ${err.message}`);
      }
    });
  }
}

function renderHomePage() {
  const app = document.getElementById('app');
  document.body.className = 'font-body bg-slate-50 text-slate-800';
  app.innerHTML = `<main class="min-h-screen"></main>`;
}

function renderSiteNotFound() {
  const app = document.getElementById('app');
  document.body.className = 'font-body bg-slate-50 text-slate-800';
  app.innerHTML = `
    <main class="min-h-screen grid place-items-center px-4">
      <section class="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-6 text-center">
        <h1 class="font-display text-2xl font-bold mb-2">Landing page tidak ditemukan</h1>
        <p class="text-slate-600 mb-4">Slug <code>${APP_ROUTE.slug || ''}</code> belum tersedia.</p>
        <a href="${APP_BASE_PATH}admin" class="inline-block px-4 py-2 rounded-lg text-white font-semibold bg-teal-700">Buka Admin</a>
      </section>
    </main>
  `;
}

function renderAdminPage() {
  if (!isAuthenticated()) {
    goTo(`/login?next=${encodeURIComponent('/admin')}`);
    return;
  }

  const user = getSessionUser();
  if (user?.role !== 'admin') {
    const app = document.getElementById('app');
    document.body.className = 'font-body bg-slate-50 text-slate-800';
    app.innerHTML = `
      <main class="min-h-screen grid place-items-center px-4">
        <section class="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-6 text-center">
          <h1 class="font-display text-2xl font-bold mb-2">Akses ditolak</h1>
          <p class="text-slate-600 mb-4">Halaman admin hanya untuk role admin.</p>
          <a href="${APP_BASE_PATH}" class="inline-block px-4 py-2 rounded-lg text-white font-semibold bg-teal-700">Kembali</a>
        </section>
      </main>
    `;
    return;
  }

  const users = getUsers();
  const sites = getSitesIndex();
  const app = document.getElementById('app');
  document.body.className = 'font-body bg-slate-50 text-slate-800';

  app.innerHTML = `
    <main class="max-w-6xl mx-auto px-4 md:px-8 py-8 space-y-8">
      <div class="flex items-center justify-between">
        <h1 class="font-display text-3xl font-bold">Admin Multisite</h1>
        <button id="adminLogout" class="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold">Logout</button>
      </div>

      <section class="bg-white border border-slate-200 rounded-2xl p-5">
        <h2 class="font-display text-xl font-bold mb-4">Landing Pages (Slug)</h2>
        <form id="siteForm" class="grid md:grid-cols-5 gap-3 mb-4">
          <input name="slug" placeholder="slug: umroh-jakarta" class="rounded-lg border border-slate-300 px-3 py-2" required />
          <input name="title" placeholder="judul site" class="rounded-lg border border-slate-300 px-3 py-2" required />
          <input name="theme" placeholder="tema: umroh premium modern" class="rounded-lg border border-slate-300 px-3 py-2" />
          <select name="ownerId" class="rounded-lg border border-slate-300 px-3 py-2">
            ${users.map((u) => `<option value="${u.id}">${u.username} (${u.role})</option>`).join('')}
          </select>
          <button id="createSiteBtn" class="rounded-lg bg-teal-700 text-white font-semibold px-3 py-2">Tambah Site</button>
        </form>
        <div class="space-y-2">
          ${Object.values(sites).map((site) => {
            const owner = users.find((u) => u.id === site.ownerId);
            return `
              <div class="border border-slate-200 rounded-lg p-3 flex items-center justify-between gap-3">
                <div>
                  <p class="font-semibold">${site.slug}</p>
                  <p class="text-xs text-slate-500">Judul: ${site.title || '-'} | Owner: ${owner ? owner.username : '-'} | Tema: ${site.theme || '-'}</p>
                </div>
                <div class="flex gap-2">
                  <a href="${APP_BASE_PATH}${site.slug}" class="px-3 py-1.5 rounded-md bg-sky-600 text-white text-xs font-semibold">Buka</a>
                  <button data-delete-site="${site.slug}" class="px-3 py-1.5 rounded-md bg-rose-600 text-white text-xs font-semibold">Hapus</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="bg-white border border-slate-200 rounded-2xl p-5">
        <h2 class="font-display text-xl font-bold mb-4">Data User</h2>
        <form id="userForm" class="grid md:grid-cols-4 gap-3 mb-4">
          <input name="username" placeholder="username" class="rounded-lg border border-slate-300 px-3 py-2" required />
          <input name="password" placeholder="password" class="rounded-lg border border-slate-300 px-3 py-2" required />
          <select name="role" class="rounded-lg border border-slate-300 px-3 py-2">
            <option value="user">user</option>
            <option value="admin">admin</option>
          </select>
          <button class="rounded-lg bg-teal-700 text-white font-semibold px-3 py-2">Tambah User</button>
        </form>
        <div class="space-y-2">
          ${users.map((u) => `
            <div class="border border-slate-200 rounded-lg p-3 flex items-center justify-between gap-3">
              <div>
                <p class="font-semibold">${u.username}</p>
                <p class="text-xs text-slate-500">Role: ${u.role}</p>
              </div>
              <div class="flex gap-2">
                <button data-reset-password="${u.id}" class="px-3 py-1.5 rounded-md bg-slate-700 text-white text-xs font-semibold">Reset Password</button>
                <button data-delete-user="${u.id}" class="px-3 py-1.5 rounded-md bg-rose-600 text-white text-xs font-semibold">Hapus</button>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    </main>
  `;

  document.getElementById('adminLogout')?.addEventListener('click', () => {
    setAuthenticated(null);
    goTo('/login');
  });

  document.getElementById('siteForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const slug = String(form.slug.value || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
    const title = String(form.title.value || '').trim();
    const theme = String(form.theme.value || '').trim();
    const ownerId = String(form.ownerId.value || '');
    const submitBtn = document.getElementById('createSiteBtn');
    if (!slug || RESERVED_ROUTES.has(slug)) {
      alert('Slug tidak valid atau bentrok dengan route sistem.');
      return;
    }
    const sitesIndex = getSitesIndex();
    if (sitesIndex[slug]) {
      alert('Slug sudah dipakai.');
      return;
    }
    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Membuat...';
        submitBtn.classList.add('opacity-80', 'cursor-not-allowed');
      }

      let nextData = structuredClone(defaultData);
      if (theme) {
        const apiKey = getStoredOpenAiApiKey();
        const model = String(OPENAI_MODEL || '').trim() || 'gpt-4.1-mini';
        if (!apiKey || !isLikelyOpenAiApiKey(apiKey)) {
          alert('Site dibuat dengan default karena OpenAI API Key belum tersimpan atau belum valid.');
        } else {
          const aiJson = await generateJsonFromTheme(theme, apiKey, model);
          const normalized = applyThemeConsistency(aiJson, theme);
          nextData = await enrichImagesFromOpenverse(mergeData(normalized), theme);
        }
      }

      sitesIndex[slug] = { slug, title, ownerId, theme, createdAt: new Date().toISOString() };
      saveSitesIndex(sitesIndex);
      localStorage.setItem(siteStorageKey(slug), JSON.stringify(nextData, null, 2));
      renderAdminPage();
    } catch (err) {
      console.error(err);
      alert(`Gagal membuat site dari tema: ${err.message}`);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Tambah Site';
        submitBtn.classList.remove('opacity-80', 'cursor-not-allowed');
      }
    }
  });

  document.getElementById('userForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const username = String(form.username.value || '').trim();
    const password = String(form.password.value || '');
    const role = String(form.role.value || 'user');
    if (!username || !password) return;
    const list = getUsers();
    if (list.some((u) => u.username === username)) {
      alert('Username sudah ada.');
      return;
    }
    list.push({ id: crypto.randomUUID(), username, password, role: role === 'admin' ? 'admin' : 'user' });
    saveUsers(list);
    renderAdminPage();
  });

  app.querySelectorAll('[data-delete-site]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slug = btn.getAttribute('data-delete-site');
      if (!slug) return;
      if (!confirm(`Hapus site ${slug}?`)) return;
      const sitesIndex = getSitesIndex();
      delete sitesIndex[slug];
      saveSitesIndex(sitesIndex);
      localStorage.removeItem(siteStorageKey(slug));
      renderAdminPage();
    });
  });

  app.querySelectorAll('[data-delete-user]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-delete-user');
      const list = getUsers();
      const target = list.find((u) => u.id === id);
      if (!target) return;
      if (target.role === 'admin' && list.filter((u) => u.role === 'admin').length <= 1) {
        alert('Minimal harus ada 1 admin.');
        return;
      }
      saveUsers(list.filter((u) => u.id !== id));
      const sitesIndex = getSitesIndex();
      Object.values(sitesIndex).forEach((site) => {
        if (site.ownerId === id) site.ownerId = null;
      });
      saveSitesIndex(sitesIndex);
      renderAdminPage();
    });
  });

  app.querySelectorAll('[data-reset-password]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-reset-password');
      const list = getUsers();
      const target = list.find((u) => u.id === id);
      if (!target) return;
      const next = prompt(`Password baru untuk ${target.username}`, target.password || '');
      if (next === null || !next) return;
      target.password = next;
      saveUsers(list);
      alert('Password diperbarui.');
    });
  });
}

async function initializeApplication() {
  ensureUsersSeeded();
  ensureSiteSeeded();

  if (window.LandingSectionPartials?.preloadLandingSectionPartials) {
    try {
      await window.LandingSectionPartials.preloadLandingSectionPartials({ basePath: APP_BASE_PATH });
    } catch (err) {
      console.error('Gagal preload partial section:', err);
    }
  }

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('logout') === '1') {
    setAuthenticated(null);
  }

  if (isLoginPage()) {
    if (isAuthenticated()) {
      const user = getSessionUser();
      if (user?.role === 'admin') goTo('/admin');
      else goToHome();
    } else {
      renderLoginPage();
    }
    return;
  }

  if (isAdminPage()) {
    renderAdminPage();
    return;
  }

  if (isHomePage()) {
    renderHomePage();
    return;
  }

  if (isSlugPage()) {
    const site = getActiveSiteMeta();
    if (!site) {
      renderSiteNotFound();
      return;
    }
    cmsData = loadData();
    render();
    return;
  }

  renderHomePage();
}

initializeApplication();

