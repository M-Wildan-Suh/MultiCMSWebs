(function () {
  const PARTIAL_NAMES = [
    'hero',
    'packages',
    'features',
    'testimonials',
    'gallery',
    'faq',
    'order-guide',
    'login-page'
  ];

  const partialCache = new Map();

  function normalizeBasePath(basePath) {
    const value = String(basePath || '/').trim();
    if (!value) return '/';
    return value.endsWith('/') ? value : `${value}/`;
  }

  async function fetchSectionPartialHtml(name, basePath) {
    const url = `${normalizeBasePath(basePath)}sections/${name}.html`;
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Gagal memuat partial section: ${name} (${response.status})`);
    }
    return response.text();
  }

  async function preloadLandingSectionPartials(options) {
    const basePath = options && options.basePath ? options.basePath : '/';

    await Promise.all(PARTIAL_NAMES.map(async (name) => {
      if (partialCache.has(name)) return;
      const html = await fetchSectionPartialHtml(name, basePath);
      partialCache.set(name, html);
    }));
  }

  function getLandingSectionPartialHtml(name) {
    return partialCache.get(name) || '';
  }

  function fillTemplatePlaceholders(template, replacements) {
    const source = String(template || '');
    const values = replacements || {};

    return source.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key) => {
      if (!Object.prototype.hasOwnProperty.call(values, key)) return '';
      return String(values[key] ?? '');
    });
  }

  window.LandingSectionPartials = {
    PARTIAL_NAMES,
    preloadLandingSectionPartials,
    getLandingSectionPartialHtml,
    fillTemplatePlaceholders
  };
})();
