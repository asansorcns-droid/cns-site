/* CNS Yazılım — Dynamic, XSS-safe site renderer (ES2020+) */
'use strict';

(() => {
  const BRAND_NAME = 'CNS Yazılım';
  const STORAGE_KEY = 'cns_lang';

  const UI_TEXT = {
    tr: {
      skipLink: 'Ana içeriğe geç',
      navLabel: 'Ana menü',
      home: 'Ana Sayfa',
      gamesMenu: 'Oyunlar',
      privacyMenu: 'Gizlilik',
      contactMenu: 'İletişim',
      langButtonAria: 'Dili İngilizce olarak değiştir',
      heroKicker: 'CNS Yazılım • Mobil Oyun Stüdyosu',
      heroCtaGames: 'Oyunları Keşfet',
      heroCtaContact: 'Bize Ulaşın',
      gamesHeading: 'Oyunlarımız',
      playButton: "Google Play'de İndir",
      linkUnavailable: 'Bağlantı mevcut değil',
      emptyGames: 'Şu anda listelenecek oyun bulunmuyor.',
      privacyHeading: 'Gizlilik Politikası',
      privacyFallback: 'Gizlilik politikası metni yakında eklenecek.',
      contactHeading: 'İletişim',
      contactText: 'Sorularınız, geri bildirimleriniz ve iş birliği teklifleriniz için bize e-posta gönderebilirsiniz.',
      emailMissing: 'İletişim e-posta adresi henüz eklenmemiş.',
      footerTagline: 'Klasik arcade ruhu, modern rekabet.',
      footerNavLabel: 'Alt bilgi menüsü',
      footerRights: 'Tüm hakları saklıdır.',
      loading: 'İçerik yükleniyor…',
      loadErrorHeading: 'İçerik yüklenemedi',
      loadErrorText: 'Veriler alınırken bir sorun oluştu. İnternet bağlantınızı kontrol edip tekrar deneyin.',
      retry: 'Tekrar dene',
      notFoundHeading: 'Sayfa bulunamadı',
      notFoundText: 'Aradığınız sayfa mevcut değil, kaldırılmış veya bağlantı hatalı olabilir.',
      backHome: 'Ana Sayfa'
    },
    en: {
      skipLink: 'Skip to main content',
      navLabel: 'Main menu',
      home: 'Home',
      gamesMenu: 'Games',
      privacyMenu: 'Privacy',
      contactMenu: 'Contact',
      langButtonAria: 'Switch language to Turkish',
      heroKicker: 'CNS Software • Indie Game Studio',
      heroCtaGames: 'Explore Games',
      heroCtaContact: 'Contact Us',
      gamesHeading: 'Our Games',
      playButton: 'Get it on Google Play',
      linkUnavailable: 'Link unavailable',
      emptyGames: 'No games are listed yet.',
      privacyHeading: 'Privacy Policy',
      privacyFallback: 'Our privacy policy will be published here soon.',
      contactHeading: 'Contact',
      contactText: 'For questions, feedback, or collaboration inquiries, feel free to email us.',
      emailMissing: 'Contact email address has not been added yet.',
      footerTagline: 'Classic arcade spirit, modern competition.',
      footerNavLabel: 'Footer menu',
      footerRights: 'All rights reserved.',
      loading: 'Loading content…',
      loadErrorHeading: 'Failed to load content',
      loadErrorText: 'Something went wrong while loading data. Please check your connection and try again.',
      retry: 'Try again',
      notFoundHeading: 'Page not found',
      notFoundText: 'The page you are looking for does not exist, was removed, or has an invalid link.',
      backHome: 'Home'
    }
  };

  const state = {
    lang: readInitialLang(),
    status: 'loading', // 'loading' | 'ready' | 'error'
    data: null
  };

  let headerEl = null;
  let mainEl = null;
  let footerEl = null;
  let skipLinkEl = null;
  let pageType = 'home';

  function readInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'tr' || saved === 'en') return saved;
    } catch (_err) {
      // localStorage can be unavailable (privacy mode, sandboxed iframe, etc.)
    }
    return 'tr';
  }

  function t() {
    return UI_TEXT[state.lang];
  }

  function toSafeText(value) {
    if (typeof value === 'string') return value;
    if (typeof value === 'number' && Number.isFinite(value)) return String(value);
    return '';
  }

  // Pick localized field (nameTr/nameEn) with fallback to the other language.
  function pickLocalized(obj, baseKey, fallback = '') {
    if (!obj || typeof obj !== 'object') return fallback;
    const preferredKey = baseKey + (state.lang === 'tr' ? 'Tr' : 'En');
    const alternateKey = baseKey + (state.lang === 'tr' ? 'En' : 'Tr');
    const preferred = toSafeText(obj[preferredKey]).trim();
    if (preferred) return preferred;
    const alternate = toSafeText(obj[alternateKey]).trim();
    return alternate || fallback;
  }

  // Create an element and assign plain text safely (never HTML).
  function createEl(tagName, className, text) {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function appendParagraphs(container, rawText, fallbackText) {
    const source = typeof rawText === 'string' ? rawText : '';
    const lines = source
      .split(/\r?\n+/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (lines.length === 0) {
      if (fallbackText) container.append(createEl('p', '', fallbackText));
      return;
    }

    const fragment = document.createDocumentFragment();
    lines.forEach((line) => {
      fragment.append(createEl('p', '', line));
    });
    container.append(fragment);
  }

  // Relative, segment-encoded image path only (blocks external/data/javascript URLs and traversal).
  function toSafeImagePath(rawPath) {
    if (typeof rawPath !== 'string') return null;
    const trimmed = rawPath.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.includes('\\')) return null;
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return null;

    const relative = trimmed.replace(/^\/+/, '');
    const segments = relative.split('/').filter((segment) => segment.length > 0);
    if (!segments.length) return null;

    for (const segment of segments) {
      if (segment === '.' || segment === '..') return null;
    }

    try {
      return segments.map((segment) => encodeURIComponent(segment)).join('/');
    } catch (_err) {
      return null;
    }
  }

  // Only allow http:// or https:// links (blocks javascript:, data:, etc.).
  function toSafeHttpUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return null;
    const trimmed = rawUrl.trim();
    if (!/^https?:\/\//i.test(trimmed)) return null;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
      return parsed.href;
    } catch (_err) {
      return null;
    }
  }

  // Strict email check (also avoids '%' header-injection payloads in mailto links).
  function toSafeEmail(rawEmail) {
    if (typeof rawEmail !== 'string') return null;
    const email = rawEmail.trim();
    if (!/^[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) return null;
    if (email.includes('..')) return null;
    return email;
  }

  function buildPageHref(slug) {
    try {
      return 'sayfa.html?slug=' + encodeURIComponent(slug);
    } catch (_err) {
      return 'index.html';
    }
  }

  function getCurrentSlug() {
    try {
      return new URLSearchParams(window.location.search).get('slug');
    } catch (_err) {
      return null;
    }
  }

  function getInitialLetter(name) {
    const clean = (name || '').trim();
    return clean ? clean.charAt(0).toUpperCase() : 'C';
  }

  function createBanner(game, gameName) {
    const isSquare = game.isSquareBanner === true;
    const banner = createEl(
      'div',
      isSquare ? 'game-banner game-banner--square' : 'game-banner'
    );

    const fallback = createEl('div', 'game-banner-fallback');
    fallback.hidden = true;
    fallback.setAttribute('aria-hidden', 'true');
    fallback.append(
      createEl('span', 'game-banner-fallback__letter', getInitialLetter(gameName)),
      createEl('span', 'game-banner-fallback__name', gameName)
    );

    const src = toSafeImagePath(game.banner) || toSafeImagePath(game.icon);

    if (src) {
      const img = document.createElement('img');
      img.className = isSquare
        ? 'game-banner__img game-banner__img--square'
        : 'game-banner__img';
      img.alt = gameName;
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');

      // Broken-image fallback: hide the failed image once and reveal the placeholder.
      img.onerror = () => {
        img.onerror = null;
        img.hidden = true;
        fallback.hidden = false;
      };

      img.src = src;
      banner.append(img, fallback);
    } else {
      fallback.hidden = false;
      banner.append(fallback);
    }

    return banner;
  }

  function createIconFrame(game, gameName) {
    const frame = createEl('div', 'game-icon-frame');
    const initial = getInitialLetter(gameName);
    const fallback = createEl('div', 'game-icon-fallback', initial);
    fallback.hidden = true;
    fallback.setAttribute('aria-hidden', 'true');

    const src = toSafeImagePath(game.icon);

    if (src) {
      const img = document.createElement('img');
      img.className = 'game-icon';
      // Decorative icon next to the visible game title.
      img.alt = '';
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');

      img.onerror = () => {
        img.onerror = null;
        img.hidden = true;
        fallback.hidden = false;
      };

      img.src = src;
      frame.append(img, fallback);
    } else {
      fallback.hidden = false;
      frame.append(fallback);
    }

    return frame;
  }

  function createPlayAction(game, gameName) {
    const playUrl = toSafeHttpUrl(game.playUrl);

    if (!playUrl) {
      const disabled = createEl('span', 'play-button play-button--disabled', t().linkUnavailable);
      disabled.setAttribute('aria-disabled', 'true');
      return disabled;
    }

    const link = createEl('a', 'play-button');
    link.setAttribute('href', playUrl);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
    link.setAttribute('aria-label', `${t().playButton} — ${gameName}`);
    link.setAttribute('lang', state.lang);

    const icon = createEl('span', 'play-button__icon');
    icon.setAttribute('aria-hidden', 'true');
    const label = createEl('span', '', t().playButton);

    link.append(icon, label);
    return link;
  }

  function getValidPages() {
    if (!state.data || !Array.isArray(state.data.pages)) return [];
    return state.data.pages.filter(
      (item) => item && typeof item === 'object' && toSafeText(item.slug).trim().length > 0
    );
  }

  function createNavLink(href, label, isCurrent) {
    const li = createEl('li');
    const link = createEl('a', 'nav-link', label);
    link.setAttribute('href', href);
    if (isCurrent) link.setAttribute('aria-current', 'page');
    li.append(link);
    return li;
  }

  function renderHeader() {
    const labels = t();
    headerEl.replaceChildren();
    headerEl.classList.add('site-header');

    const inner = createEl('div', 'site-header__inner');

    // Brand links to the home page.
    const brand = createEl('a', 'site-brand');
    brand.setAttribute('href', 'index.html');
    const mark = createEl('span', 'site-brand__mark', 'C');
    mark.setAttribute('aria-hidden', 'true');
    const brandName = createEl('span', 'site-brand__name', BRAND_NAME);
    brand.append(mark, brandName);

    // Navigation: home, section anchors, and custom pages from data.json.
    const nav = createEl('nav', 'site-nav');
    nav.setAttribute('aria-label', labels.navLabel);
    const list = createEl('ul', 'nav-list');
    const isHome = pageType === 'home';
    const currentSlug = getCurrentSlug();

    list.append(
      createNavLink('index.html', labels.home, isHome),
      createNavLink(isHome ? '#oyunlar' : 'index.html#oyunlar', labels.gamesMenu, false),
      createNavLink(isHome ? '#gizlilik' : 'index.html#gizlilik', labels.privacyMenu, false),
      createNavLink(isHome ? '#iletisim' : 'index.html#iletisim', labels.contactMenu, false)
    );

    getValidPages().forEach((page) => {
      const slug = toSafeText(page.slug);
      const title = pickLocalized(page, 'title', slug);
      const isCurrentPage = !isHome && currentSlug !== null && page.slug === currentSlug;
      list.append(createNavLink(buildPageHref(slug), title, isCurrentPage));
    });

    nav.append(list);

    // Instant language toggle: shows target language code (EN when TR active, TR when EN active).
    const langButton = createEl('button', 'lang-button', state.lang === 'tr' ? 'EN' : 'TR');
    langButton.setAttribute('type', 'button');
    langButton.setAttribute('aria-label', labels.langButtonAria);
    langButton.addEventListener('click', handleLanguageToggle);

    inner.append(brand, nav, langButton);
    headerEl.append(inner);
  }

  function createSectionHeading(id, text) {
    const head = createEl('div', 'section-head');
    const heading = createEl('h2', 'section-title', text);
    heading.id = id;
    head.append(heading);
    return head;
  }

  function createGameCard(game) {
    const name = pickLocalized(game, 'name', 'CNS');
    const desc = pickLocalized(game, 'desc', '');
    const card = createEl('article', 'game-card');

    card.append(createBanner(game, name));

    const body = createEl('div', 'game-card__body');
    const cardHeader = createEl('div', 'game-card__header');
    const title = createEl('h3', 'game-card__title', name);
    cardHeader.append(createIconFrame(game, name), title);
    body.append(cardHeader);

    const rawBadges = pickLocalized(game, 'badges', '');
    const badges = rawBadges
      .split(',')
      .map((badge) => badge.trim())
      .filter(Boolean);

    if (badges.length > 0) {
      const badgeList = createEl('ul', 'badge-list');
      badges.forEach((badgeText) => {
        badgeList.append(createEl('li', 'badge', badgeText));
      });
      body.append(badgeList);
    }

    if (desc) {
      body.append(createEl('p', 'game-card__desc', desc));
    }

    body.append(createPlayAction(game, name));
    card.append(body);
    return card;
  }

  function renderHome(main) {
    const labels = t();
    const settings = state.data.settings || {};
    const title = pickLocalized(settings, 'title', BRAND_NAME);
    const subtitle = pickLocalized(settings, 'subtitle', '');
    const privacy = pickLocalized(settings, 'privacy', '');
    const email = toSafeEmail(settings.email);

    // Hero
    const hero = createEl('section', 'hero');
    hero.setAttribute('aria-labelledby', 'hero-title');
    const heroInner = createEl('div', 'container hero__inner');
    heroInner.append(
      createEl('p', 'hero__kicker', labels.heroKicker),
      (() => {
        const h1 = createEl('h1', 'hero__title', title);
        h1.id = 'hero-title';
        return h1;
      })()
    );

    if (subtitle) {
      heroInner.append(createEl('p', 'hero__subtitle', subtitle));
    }

    const heroActions = createEl('div', 'hero__actions');
    const gamesCta = createEl('a', 'btn-primary', labels.heroCtaGames);
    gamesCta.setAttribute('href', '#oyunlar');
    const contactCta = createEl('a', 'btn-secondary', labels.heroCtaContact);
    contactCta.setAttribute('href', '#iletisim');
    heroActions.append(gamesCta, contactCta);
    heroInner.append(heroActions);
    hero.append(heroInner);
    main.append(hero);

    // Games grid
    const gamesSection = createEl('section', 'section games-section');
    gamesSection.id = 'oyunlar';
    gamesSection.setAttribute('aria-labelledby', 'games-title');
    const gamesContainer = createEl('div', 'container');
    gamesContainer.append(createSectionHeading('games-title', labels.gamesHeading));

    const validGames = state.data.games.filter((game) => game && typeof game === 'object');
    if (validGames.length > 0) {
      const grid = createEl('div', 'games-grid');
      validGames.forEach((game) => grid.append(createGameCard(game)));
      gamesContainer.append(grid);
    } else {
      const emptyBox = createEl('div', 'info-box');
      emptyBox.append(createEl('p', '', labels.emptyGames));
      gamesContainer.append(emptyBox);
    }
    gamesSection.append(gamesContainer);
    main.append(gamesSection);

    // Privacy policy
    const privacySection = createEl('section', 'section');
    privacySection.id = 'gizlilik';
    privacySection.setAttribute('aria-labelledby', 'privacy-title');
    const privacyContainer = createEl('div', 'container');
    privacyContainer.append(createSectionHeading('privacy-title', labels.privacyHeading));
    const privacyBox = createEl('div', 'info-box');
    appendParagraphs(privacyBox, privacy, labels.privacyFallback);
    privacyContainer.append(privacyBox);
    privacySection.append(privacyContainer);
    main.append(privacySection);

    // Contact
    const contactSection = createEl('section', 'section');
    contactSection.id = 'iletisim';
    contactSection.setAttribute('aria-labelledby', 'contact-title');
    const contactContainer = createEl('div', 'container');
    contactContainer.append(createSectionHeading('contact-title', labels.contactHeading));
    const contactBox = createEl('div', 'info-box');
    contactBox.append(createEl('p', '', labels.contactText));

    if (email) {
      const emailLink = createEl('a', 'email-link', email);
      emailLink.setAttribute('href', 'mailto:' + email);
      contactBox.append(emailLink);
    } else {
      contactBox.append(createEl('p', '', labels.emailMissing));
    }

    contactContainer.append(contactBox);
    contactSection.append(contactContainer);
    main.append(contactSection);
  }

  function renderCustomPage(main) {
    const labels = t();
    const slug = getCurrentSlug();
    const pages = getValidPages();
    const page = slug !== null && slug !== ''
      ? pages.find((p) => p.slug === slug)
      : undefined;

    const section = createEl('section', 'section page-section');
    const container = createEl('div', 'container');

    if (page) {
      const title = pickLocalized(page, 'title', slug);
      const content = pickLocalized(page, 'content', '');
      const article = createEl('article', 'info-box page-card');
      article.setAttribute('aria-labelledby', 'page-heading');

      const heading = createEl('h1', 'page-title', title);
      heading.id = 'page-heading';
      article.append(heading);
      appendParagraphs(article, content, '');

      const backRow = createEl('p', 'page-back');
      const backLink = createEl('a', 'back-link', labels.backHome);
      backLink.setAttribute('href', 'index.html');
      backRow.append(backLink);
      article.append(backRow);

      container.append(article);
    } else {
      const notFoundBox = createEl('div', 'info-box page-card');
      const heading = createEl('h1', 'page-title', labels.notFoundHeading);
      heading.id = 'not-found-heading';
      notFoundBox.setAttribute('aria-labelledby', 'not-found-heading');

      const homeLink = createEl('a', 'btn-primary', labels.backHome);
      homeLink.setAttribute('href', 'index.html');

      const linkRow = createEl('p', 'page-back');
      linkRow.append(homeLink);

      notFoundBox.append(heading, createEl('p', '', labels.notFoundText), linkRow);
      container.append(notFoundBox);
    }

    section.append(container);
    main.append(section);
  }

  function renderStatusBox(main) {
    const labels = t();
    const section = createEl('section', 'section');
    const container = createEl('div', 'container');
    const isError = state.status === 'error';
    const box = createEl('div', isError ? 'info-box info-box--error' : 'info-box');

    if (isError) {
      box.setAttribute('role', 'alert');
      box.append(
        createEl('h1', 'info-box__title', labels.loadErrorHeading),
        createEl('p', '', labels.loadErrorText)
      );
      const retryButton = createEl('button', 'retry-button', labels.retry);
      retryButton.setAttribute('type', 'button');
      retryButton.addEventListener('click', () => {
        loadData();
      });
      box.append(retryButton);
    } else {
      box.setAttribute('role', 'status');
      box.append(createEl('h1', 'info-box__title', BRAND_NAME), createEl('p', '', labels.loading));
    }

    container.append(box);
    section.append(container);
    main.append(section);
  }

  function renderMain() {
    mainEl.replaceChildren();

    if (state.status !== 'ready' || !state.data) {
      renderStatusBox(mainEl);
      return;
    }

    if (pageType === 'page') {
      renderCustomPage(mainEl);
    } else {
      renderHome(mainEl);
    }
  }

  function renderFooter() {
    const labels = t();
    footerEl.replaceChildren();
    footerEl.classList.add('site-footer');

    const inner = createEl('div', 'container site-footer__inner');
    const brandBlock = createEl('div');
    brandBlock.append(
      createEl('p', 'site-footer__brand', BRAND_NAME),
      createEl('p', 'site-footer__tagline', labels.footerTagline)
    );

    const footerNav = createEl('nav');
    footerNav.setAttribute('aria-label', labels.footerNavLabel);
    const linksList = createEl('ul', 'site-footer__links');
    const prefix = pageType === 'home' ? '' : 'index.html';

    [
      { href: 'index.html', text: labels.home },
      { href: prefix + '#oyunlar', text: labels.gamesMenu },
      { href: prefix + '#gizlilik', text: labels.privacyMenu },
      { href: prefix + '#iletisim', text: labels.contactMenu }
    ].forEach((item) => {
      const li = createEl('li');
      const link = createEl('a', '', item.text);
      link.setAttribute('href', item.href);
      li.append(link);
      linksList.append(li);
    });

    footerNav.append(linksList);

    const year = new Date().getFullYear();
    const copyright = createEl(
      'p',
      'site-footer__copyright',
      `© ${year} ${BRAND_NAME} — ${labels.footerRights}`
    );

    inner.append(brandBlock, footerNav, copyright);
    footerEl.append(inner);
  }

  function updateDocumentMeta() {
    const labels = t();
    document.documentElement.lang = state.lang;

    if (state.status !== 'ready' || !state.data) {
      document.title = BRAND_NAME;
      return;
    }

    const settings = state.data.settings || {};
    const metaDesc = document.querySelector('meta[name="description"]');

    if (pageType === 'page') {
      const slug = getCurrentSlug();
      const page = slug ? getValidPages().find((p) => p.slug === slug) : undefined;
      if (page) {
        const pageTitle = pickLocalized(page, 'title', slug);
        document.title = `${pageTitle} | ${BRAND_NAME}`;
        if (metaDesc) {
          const desc = pickLocalized(page, 'content', '').split(/\r?\n/)[0] || pageTitle;
          metaDesc.setAttribute('content', desc);
        }
      } else {
        document.title = `${labels.notFoundHeading} | ${BRAND_NAME}`;
      }
      return;
    }

    const siteTitle = pickLocalized(settings, 'title', BRAND_NAME);
    document.title = `${siteTitle} | ${BRAND_NAME}`;
    if (metaDesc) {
      const subtitle = pickLocalized(settings, 'subtitle', '');
      if (subtitle) metaDesc.setAttribute('content', subtitle);
    }
  }

  function renderAll(options = {}) {
    // Keep skip link first in <body> and localized.
    if (skipLinkEl) {
      skipLinkEl.textContent = t().skipLink;
      if (document.body.firstElementChild !== skipLinkEl) {
        document.body.insertBefore(skipLinkEl, document.body.firstChild);
      }
    }

    updateDocumentMeta();
    renderHeader();
    renderMain();
    renderFooter();

    // Restore keyboard focus to the new language button after a toggle.
    if (options.focusLanguageButton) {
      const button = headerEl.querySelector('.lang-button');
      if (button) {
        try {
          button.focus({ preventScroll: true });
        } catch (_err) {
          button.focus();
        }
      }
    }
  }

  function handleLanguageToggle() {
    state.lang = state.lang === 'tr' ? 'en' : 'tr';
    try {
      localStorage.setItem(STORAGE_KEY, state.lang);
    } catch (_err) {
      // Persisting preference is optional; UI language switch still applies immediately.
    }
    renderAll({ focusLanguageButton: true });
  }

  async function loadData() {
    state.status = 'loading';
    renderAll();

    try {
      const response = await fetch('data.json', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const rawData = await response.json();
      if (!rawData || typeof rawData !== 'object' || Array.isArray(rawData)) {
        throw new Error('Invalid data.json root object');
      }
      if (!Array.isArray(rawData.games) || !Array.isArray(rawData.pages)) {
        throw new Error('Expected games and pages to be arrays');
      }

      const settings =
        rawData.settings && typeof rawData.settings === 'object' && !Array.isArray(rawData.settings)
          ? rawData.settings
          : {};

      state.data = {
        settings,
        games: rawData.games,
        pages: rawData.pages
      };
      state.status = 'ready';
    } catch (err) {
      state.data = null;
      state.status = 'error';
      if (window.console && typeof window.console.warn === 'function') {
        window.console.warn('[CNS] data.json could not be loaded:', err);
      }
    }

    renderAll();
  }

  function init() {
    headerEl = document.getElementById('site-header');
    mainEl = document.getElementById('main');
    footerEl = document.getElementById('site-footer');

    if (!headerEl || !mainEl || !footerEl) return;

    pageType = document.body.getAttribute('data-page') === 'page' ? 'page' : 'home';
    mainEl.setAttribute('tabindex', '-1');

    skipLinkEl = createEl('a', 'skip-link', t().skipLink);
    skipLinkEl.setAttribute('href', '#main');
    document.body.insertBefore(skipLinkEl, document.body.firstChild);

    renderAll();
    loadData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
