(function () {
  function renderSectionFromPartial(name, replacements) {
    const partials = window.LandingSectionPartials;
    if (!partials) return '';

    const template = partials.getLandingSectionPartialHtml(name);
    if (!template) return '';

    return partials.fillTemplatePlaceholders(template, replacements);
  }

  function renderHeroSectionHtml(context) {
    const { cmsData, colors, labels, helpers } = context;
    const hero = cmsData.hero;
    const heroDesign = helpers.normalizeHeroDesign(cmsData.heroDesign);
    const heroFallback = helpers.fallbackImageFromSeed(helpers.slugify(`${cmsData.brand}-hero`), 1600, 900);
    const heroImageTag = `<img src="${hero.image}" data-fallback="${heroFallback}" onerror="this.onerror=null;this.src=this.dataset.fallback;" alt="Banner ${helpers.escapeAttr(cmsData.brand)}" class="w-full ${heroDesign.imageHeight} object-cover ${heroDesign.imageShape} shadow-lg" />`;

    let heroSectionContent = '';

    if (heroDesign.variant === 'full-banner') {
      heroSectionContent = `
        <div class="absolute inset-0 bg-center bg-cover" style="background-image:url('${helpers.escapeAttr(hero.image)}'),url('${heroFallback}')"></div>
        <div class="absolute inset-0" style="background:linear-gradient(120deg, rgba(0,0,0,.65), rgba(0,0,0,.35))"></div>
        <div class="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 relative text-white">
          <div class="max-w-3xl">
            <p class="font-semibold mb-3" style="color:${colors.secondary}">${labels.badgeText}</p>
            <h1 class="font-display text-3xl md:text-5xl font-extrabold leading-tight mb-4">${hero.title}</h1>
            <p class="text-white/90 text-lg mb-6">${hero.subtitle}</p>
            <a href="#paket" class="inline-block px-6 py-3 rounded-xl text-white font-semibold" style="background:${colors.primary}">${hero.ctaText}</a>
          </div>
        </div>
      `;
    } else if (heroDesign.variant === 'image-top') {
      heroSectionContent = `
        <div class="absolute inset-0 opacity-20" style="background:linear-gradient(120deg, ${colors.primary}, ${colors.accent})"></div>
        <div class="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 relative space-y-6">
          ${heroImageTag}
          <div class="max-w-3xl">
            <p class="font-semibold mb-3" style="color:${colors.secondary}">${labels.badgeText}</p>
            <h1 class="font-display text-3xl md:text-5xl font-extrabold leading-tight mb-4">${hero.title}</h1>
            <p class="text-slate-700 text-lg mb-6">${hero.subtitle}</p>
            <a href="#paket" class="inline-block px-6 py-3 rounded-xl text-white font-semibold" style="background:${colors.primary}">${hero.ctaText}</a>
          </div>
        </div>
      `;
    } else {
      heroSectionContent = `
        <div class="absolute inset-0 opacity-20" style="background:linear-gradient(120deg, ${colors.primary}, ${colors.accent})"></div>
        <div class="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 relative">
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p class="font-semibold mb-3" style="color:${colors.secondary}">${labels.badgeText}</p>
              <h1 class="font-display text-3xl md:text-5xl font-extrabold leading-tight mb-4">${hero.title}</h1>
              <p class="text-slate-700 text-lg mb-6">${hero.subtitle}</p>
              <a href="#paket" class="inline-block px-6 py-3 rounded-xl text-white font-semibold" style="background:${colors.primary}">${hero.ctaText}</a>
            </div>
            <div>${heroImageTag}</div>
          </div>
        </div>
      `;
    }

    return renderSectionFromPartial('hero', { heroSectionContent });
  }

  function renderPackageCatalogSectionHtml(context) {
    const { cmsData, colors, labels, packages, packageKeyword, helpers } = context;

    const packageCardsHtml = packages.length
      ? packages.map((pkg) => `
        <article class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
          ${pkg.image ? `<img src="${pkg.image}" data-fallback="${helpers.fallbackImageFromSeed(helpers.slugify(pkg.title || 'produk'), 1200, 800)}" onerror="this.onerror=null;this.src=this.dataset.fallback;" alt="${helpers.escapeAttr(pkg.title)}" class="w-full h-44 object-cover" />` : ''}
          <div class="p-5 flex-1 flex flex-col">
            <h3 class="font-display text-xl font-bold mb-3">${pkg.title}</h3>
            <div class="text-slate-600 text-sm mb-5 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-5 [&_ol]:pl-5 [&_p]:mb-2">${pkg.description || '<p class="text-slate-400">Belum ada deskripsi.</p>'}</div>
            <div class="mt-auto flex items-center justify-between gap-3">
              <p class="font-extrabold text-lg" style="color:${colors.primary}">${pkg.price === '' ? labels.contactAdminText : helpers.formatCurrency(pkg.price)}</p>
              <a href="${helpers.whatsappUrl(pkg)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-lg text-white font-semibold text-sm" style="background:${colors.secondary}">${labels.orderButtonText}</a>
            </div>
          </div>
        </article>
      `).join('')
      : `<p class="col-span-full text-slate-500">${labels.emptyProductText}</p>`;

    return renderSectionFromPartial('packages', {
      sectionOrderAttr: helpers.sectionOrderAttr('paket'),
      productsTitle: labels.productsTitle,
      productsSubtitle: labels.productsSubtitle,
      searchLabel: labels.searchLabel,
      searchInputValue: helpers.escapeAttr(packageKeyword),
      searchPlaceholder: helpers.escapeAttr(labels.searchPlaceholder),
      ringColor: colors.accent,
      packageCardsHtml
    });
  }

  function renderFeaturesSectionHtml(context) {
    const { cmsData, colors, labels, helpers } = context;
    const items = Array.isArray(cmsData.features) ? cmsData.features : [];
    if (!items.length) return '';

    const featureCardsHtml = items.map((item) => `
      <article class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div class="w-11 h-11 rounded-xl grid place-items-center text-white mb-4" style="background:${colors.primary}">
          <i data-lucide="${helpers.escapeAttr(item.icon || 'sparkles')}" class="w-5 h-5"></i>
        </div>
        <h3 class="font-display text-lg font-bold mb-2">${helpers.escapeHtml(item.title || '')}</h3>
        <p class="text-sm text-slate-600 leading-relaxed">${helpers.escapeHtml(item.description || '')}</p>
      </article>
    `).join('');

    return renderSectionFromPartial('features', {
      sectionOrderAttr: helpers.sectionOrderAttr('features'),
      featuresTitle: labels.featuresTitle || 'Keunggulan Kami',
      featuresSubtitle: labels.featuresSubtitle || '',
      featureCardsHtml
    });
  }

  function renderTestimonialsSectionHtml(context) {
    const { cmsData, colors, labels, helpers } = context;
    const items = Array.isArray(cmsData.testimonials) ? cmsData.testimonials : [];
    if (!items.length) return '';

    const testimonialCardsHtml = items.map((item, idx) => `
      <blockquote class="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
        <div class="flex items-center gap-2 mb-3">
          <span class="inline-flex items-center justify-center w-8 h-8 rounded-full text-white text-sm font-bold" style="background:${idx % 2 === 0 ? colors.primary : colors.accent}">
            ${((item.name || '?').trim().charAt(0).toUpperCase()) || '?'}
          </span>
          <p class="font-semibold text-sm text-slate-800">${helpers.escapeHtml(item.name || 'Jamaah')}</p>
        </div>
        <p class="text-slate-700 leading-relaxed">\"${helpers.escapeHtml(item.quote || '')}\"</p>
      </blockquote>
    `).join('');

    return renderSectionFromPartial('testimonials', {
      sectionOrderAttr: helpers.sectionOrderAttr('testimonials'),
      testimonialsTitle: labels.testimonialsTitle || 'Testimoni',
      testimonialsSubtitle: labels.testimonialsSubtitle || '',
      testimonialCardsHtml
    });
  }

  function renderGallerySectionHtml(context) {
    const { cmsData, labels, helpers } = context;
    const items = Array.isArray(cmsData.gallery) ? cmsData.gallery : [];
    if (!items.length) return '';

    const galleryItemsHtml = items.map((item, idx) => `
      <figure class="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm ${idx % 5 === 0 ? 'col-span-2 lg:col-span-1' : ''}">
        <img
          src="${helpers.escapeAttr(item.image || '')}"
          data-fallback="${helpers.fallbackImageFromSeed(`gallery-${idx + 1}`, 1200, 800)}"
          onerror="this.onerror=null;this.src=this.dataset.fallback;"
          alt="${helpers.escapeAttr(item.alt || item.title || `Galeri ${idx + 1}`)}"
          class="w-full h-44 md:h-56 object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <figcaption class="absolute inset-x-0 bottom-0 p-3 text-white bg-gradient-to-t from-black/70 to-transparent">
          <p class="text-sm font-semibold">${helpers.escapeHtml(item.title || `Galeri ${idx + 1}`)}</p>
        </figcaption>
      </figure>
    `).join('');

    return renderSectionFromPartial('gallery', {
      sectionOrderAttr: helpers.sectionOrderAttr('gallery'),
      galleryTitle: labels.galleryTitle || 'Galeri',
      gallerySubtitle: labels.gallerySubtitle || '',
      galleryItemsHtml
    });
  }

  function renderFaqSectionHtml(context) {
    const { cmsData, colors, labels, helpers } = context;
    const items = Array.isArray(cmsData.faq) ? cmsData.faq : [];
    if (!items.length) return '';

    const faqItemsHtml = items.map((item) => `
      <details class="group bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <summary class="list-none cursor-pointer flex items-center justify-between gap-4">
          <span class="font-semibold text-slate-900">${helpers.escapeHtml(item.question || '')}</span>
          <span class="w-7 h-7 rounded-full text-white grid place-items-center shrink-0 transition duration-150 group-open:rotate-45" style="background:${colors.primary}">+</span>
        </summary>
        <p class="mt-3 text-sm text-slate-600 leading-relaxed">${helpers.escapeHtml(item.answer || '')}</p>
      </details>
    `).join('');

    return renderSectionFromPartial('faq', {
      sectionOrderAttr: helpers.sectionOrderAttr('faq'),
      faqTitle: labels.faqTitle || 'FAQ',
      faqSubtitle: labels.faqSubtitle || '',
      faqItemsHtml
    });
  }

  function renderOrderGuideSectionHtml(context) {
    const { cmsData, colors, labels, helpers } = context;
    const items = Array.isArray(cmsData.orderGuide) ? cmsData.orderGuide : [];

    const orderGuideItemsHtml = items.map((step, idx) => `
      <div class="rounded-xl border border-slate-200 p-4 bg-slate-50 flex gap-3">
        <span class="w-8 h-8 rounded-full text-white grid place-items-center font-bold shrink-0" style="background:${colors.primary}">${idx + 1}</span>
        <p class="text-slate-700">${step}</p>
      </div>
    `).join('');

    return renderSectionFromPartial('order-guide', {
      sectionOrderAttr: helpers.sectionOrderAttr('cara-pesan'),
      orderTitle: labels.orderTitle,
      orderSubtitle: labels.orderSubtitle,
      orderGuideItemsHtml
    });
  }

  window.LandingSectionRenderers = {
    renderHeroSectionHtml,
    renderPackageCatalogSectionHtml,
    renderFeaturesSectionHtml,
    renderTestimonialsSectionHtml,
    renderGallerySectionHtml,
    renderFaqSectionHtml,
    renderOrderGuideSectionHtml
  };
})();
