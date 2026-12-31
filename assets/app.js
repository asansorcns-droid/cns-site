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
      heroCtaTest: 'Google Test Grubuna Katıl',
      heroCtaContact: 'Bize Ulaşın',
      gamesHeading: 'Oyunlarımız',
      playButton: "Google Play'de İndir",
      webPlayButton: "Web'de Oyna",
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
      backHome: 'Ana Sayfa',
      testMenu: 'Test & Geri Bildirim',
      testPageTitle: 'Test & Geri Bildirim | CNS Yazılım',
      testPageDesc: 'CNS Yazılım oyunlarının kapalı test (beta) sürümlerine katılın, hata bildirin ve öneri gönderin.',
      reportLink: 'Hata Bildir / Öneri Gönder',
      testHeroKicker: 'Kapalı Test / Beta • Test Ekibi',
      testHeroTitle: '2 Adımda Test Ekibine Katıl',
      testHeroDesc: 'CNS Yazılım oyunlarının Kapalı Test / Beta sürümlerini ilk sen dene! Test grubuna katıl, oyunların test sürümünü indir ve geri bildirimini bizimle paylaş.',
      stepOneBadge: '1. Adım',
      stepOneTitle: 'Google Test Grubuna Katıl',
      stepOneButton: '1. Google Test Grubuna Katıl',
      stepOneHint: "Açılan sayfada 'Gruba katıl' butonuna basın",
      stepTwoBadge: '2. Adım',
      stepTwoTitle: 'Gruba katıldıktan sonra',
      stepTwoDesc: 'Aşağıdaki oyunların test bağlantılarından Google Play Beta sürümlerini cihazına yükle.',
      betaLink: 'Google Play Test Sürümü',
      feedbackSectionTitle: 'Geri Bildirim & Hata Bildir',
      feedbackSectionSubtitle: 'Şu Oyunda Şunu Düzelt',
      feedbackIntro: 'Oynarken karşılaştığın bir hatayı veya aklına gelen öneriyi bizimle paylaş; birlikte oyunları daha iyi hale getirelim.',
      formGameLabel: 'Oyun Seçin',
      formGamePlaceholder: 'Oyun seçiniz',
      formOptionGeneral: 'Genel / Web Sitesi',
      formTopicLabel: 'Konu Türü',
      formTopicBug: 'Hata / Bug Düzeltme',
      formTopicGameplay: 'Oynanış / Denge Önerisi',
      formTopicFeature: 'Yeni Özellik İsteği',
      formTopicOther: 'Diğer',
      formMessageLabel: 'Mesajınız / Ne Düzeltilmeli?',
      formMessagePlaceholder: 'Örn: Şu bölümde/modda şöyle bir hata oluyor veya şu özellik eklenirse harika olur...',
      formContactLabel: 'Adınız veya Gmail Adresiniz',
      formContactPlaceholder: 'Dönüş yapabilmemiz için (opsiyonel)',
      formSubmit: 'Geri Bildirimi Gönder',
      formSubmitting: 'Gönderiliyor...',
      formValidationError: 'Lütfen zorunlu alanları doldurun.',
      formSuccess: 'Geri bildiriminiz CNS Yazılım ekibine iletildi! Katkınız için teşekkür ederiz.',
      formError: 'Geri bildirim gönderilirken bir sorun oluştu. Lütfen tekrar deneyin.',
      deletionMenu: 'Veri Silme',
      deletionPageTitle: 'Hesap ve Veri Silme Talebi | CNS Yazılım',
      deletionPageDesc: 'CNS Yazılım oyunlarında tutulan çevrimiçi skor, oda ve cihaz verilerinin silinmesi için talep gönderin.',
      deletionHeroKicker: 'Google Play Veri Güvenliği • Veri Silme',
      deletionHeroTitle: 'Hesap ve Veri Silme Talebi',
      deletionHeroSubtitle: 'Account & Data Deletion Request',
      deletionHeroDesc: 'CNS Yazılım oyunlarında (CNS Block: Puzzle & Battle, CNS Retro Brick, CNS Yılan Arena) tutulan verilerinizi talebiniz üzerine kalıcı olarak siliyoruz.',
      deletionInfoTitle: 'Hangi Veriler Silinir?',
      deletionExplainP1: 'Oyunlarımızda çevrimiçi skorlar (liderlik tablosu kayıtları), oyun odası kayıtları ve size özel üretilen cihaz/oyuncu kimliği tutulabilir. Bu veriler çok oyunculu deneyimi çalıştırmak için kullanılır.',
      deletionExplainP2: 'Silme talebiniz ulaştığında, belirttiğiniz oyuna ait çevrimiçi skor, oda ve cihaz kayıtları geri alınamayacak şekilde kalıcı olarak silinir. Talep genellikle 7 iş günü içinde tamamlanır ve sonuç e-posta adresinize bildirilir.',
      deletionExplainP3: 'Aşağıdaki formu doldurarak ya da doğrudan e-posta göndererek talep oluşturabilirsiniz.',
      deletionFormTitle: 'Veri Silme Talep Formu',
      deletionGameLabel: 'Oyun Seçimi',
      deletionGamePlaceholder: 'Oyun seçiniz',
      deletionGameAll: 'Tüm Oyunlar / Genel',
      deletionUserLabel: 'Kullanıcı Adı / Cihaz Bilgisi',
      deletionUserPlaceholder: 'Oyundaki kullanıcı adınız veya cihaz bilginiz',
      deletionEmailLabel: 'Gmail Adresi',
      deletionEmailPlaceholder: 'ornek@gmail.com',
      deletionConfirmLabel: 'Bu oyundaki çevrimiçi skor, oda ve cihaz verilerimin kalıcı olarak silinmesini talep ediyorum.',
      deletionSubmit: 'Silme Talebini Gönder',
      deletionSubmitting: 'Gönderiliyor...',
      deletionValidationError: 'Lütfen zorunlu alanları doldurun ve onay kutusunu işaretleyin.',
      deletionSuccess: 'Silme talebiniz CNS Yazılım ekibine iletildi! Verileriniz en kısa sürede kalıcı olarak silinecek ve e-posta adresinize bilgi verilecektir.',
      deletionError: 'Talep gönderilirken bir sorun oluştu. Lütfen tekrar deneyin veya asansorcns@gmail.com adresine e-posta gönderin.',
      deletionDirectEmailText: 'Doğrudan e-posta ile talep göndermek isterseniz:',
      privacyPolicyLink: 'Gizlilik Politikası',
      privacyGameLinksHeading: 'Oyunlara Özel Gizlilik Politikaları',
      privacyPageMissing: 'Gizlilik politikası içeriği yüklenemedi. Lütfen sayfayı yenileyin.'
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
      heroCtaTest: 'Join the Google Test Group',
      heroCtaContact: 'Contact Us',
      gamesHeading: 'Our Games',
      playButton: 'Get it on Google Play',
      webPlayButton: 'Play on Web',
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
      backHome: 'Home',
      testMenu: 'Beta & Feedback',
      testPageTitle: 'Beta & Feedback | CNS Yazılım',
      testPageDesc: 'Join the closed beta test of CNS Yazılım games, report bugs, and send suggestions.',
      reportLink: 'Report a Bug / Send Suggestion',
      testHeroKicker: 'Closed Test / Beta • Test Team',
      testHeroTitle: 'Join the Test Team in 2 Steps',
      testHeroDesc: 'Be the first to try the Closed Test / Beta builds of CNS Yazılım games! Join the test group, install the beta builds, and share your feedback with us.',
      stepOneBadge: 'Step 1',
      stepOneTitle: 'Join the Google Test Group',
      stepOneButton: '1. Join the Google Test Group',
      stepOneHint: "On the page that opens, click 'Join group'.",
      stepTwoBadge: 'Step 2',
      stepTwoTitle: 'After joining the group',
      stepTwoDesc: 'Install the Google Play Beta builds from the test links below.',
      betaLink: 'Google Play Beta',
      feedbackSectionTitle: 'Feedback & Bug Report',
      feedbackSectionSubtitle: 'Tell us what to fix in which game',
      feedbackIntro: 'Share a bug you ran into or an idea you have while playing; together we make the games better.',
      formGameLabel: 'Select Game',
      formGamePlaceholder: 'Select a game',
      formOptionGeneral: 'General / Website',
      formTopicLabel: 'Topic Type',
      formTopicBug: 'Bug / Bug Fix',
      formTopicGameplay: 'Gameplay / Balance Suggestion',
      formTopicFeature: 'New Feature Request',
      formTopicOther: 'Other',
      formMessageLabel: 'Your Message / What should we fix?',
      formMessagePlaceholder: 'E.g. In this level/mode this issue happens, or this feature would be great...',
      formContactLabel: 'Your Name or Gmail Address (optional)',
      formContactPlaceholder: 'So we can get back to you (optional)',
      formSubmit: 'Send Feedback',
      formSubmitting: 'Sending...',
      formValidationError: 'Please fill in the required fields.',
      formSuccess: 'Your feedback has been delivered to the CNS Software team! Thank you for your support.',
      formError: 'Something went wrong while sending your feedback. Please try again.',
      deletionMenu: 'Data Deletion',
      deletionPageTitle: 'Account & Data Deletion Request | CNS Yazılım',
      deletionPageDesc: 'Request deletion of online score, room, and device data stored in CNS Yazılım games.',
      deletionHeroKicker: 'Google Play Data Safety • Data Deletion',
      deletionHeroTitle: 'Account & Data Deletion Request',
      deletionHeroSubtitle: 'Hesap ve Veri Silme Talebi',
      deletionHeroDesc: 'We permanently delete the data stored in CNS Yazılım games (CNS Block: Puzzle & Battle, CNS Retro Brick, CNS Yılan Arena) upon your request.',
      deletionInfoTitle: 'Which Data Is Deleted?',
      deletionExplainP1: 'Our games may store online scores (leaderboard records), game room records, and a randomly generated device/player identifier. This data is used only to run the multiplayer experience.',
      deletionExplainP2: 'When your deletion request arrives, the online score, room, and device records for the game you selected are permanently deleted and cannot be recovered. Requests are usually completed within 7 business days and the result is sent to your email address.',
      deletionExplainP3: 'You can create a request by filling in the form below or by sending an email directly.',
      deletionFormTitle: 'Data Deletion Request Form',
      deletionGameLabel: 'Game Selection',
      deletionGamePlaceholder: 'Select a game',
      deletionGameAll: 'All Games / General',
      deletionUserLabel: 'Username / Device Information',
      deletionUserPlaceholder: 'Your in-game username or device information',
      deletionEmailLabel: 'Gmail Address',
      deletionEmailPlaceholder: 'example@gmail.com',
      deletionConfirmLabel: 'I request the permanent deletion of my online score, room, and device data for this game.',
      deletionSubmit: 'Send Deletion Request',
      deletionSubmitting: 'Sending...',
      deletionValidationError: 'Please fill in the required fields and tick the confirmation checkbox.',
      deletionSuccess: 'Your deletion request has been delivered to the CNS Software team! Your data will be permanently deleted as soon as possible and we will inform you by email.',
      deletionError: 'Something went wrong while sending your request. Please try again or send an email to asansorcns@gmail.com.',
      deletionDirectEmailText: 'If you prefer to send your request by email directly:',
      privacyPolicyLink: 'Privacy Policy',
      privacyGameLinksHeading: 'Game-Specific Privacy Policies',
      privacyPageMissing: 'Privacy policy content could not be loaded. Please refresh the page.'
    }
  };

  const TEST_GROUP_URL = 'https://groups.google.com/g/cns-yazlm-test';
  const PRIVACY_PAGES = [
    { href: 'gizlilik-block.html', name: { tr: 'CNS Block: Puzzle & Battle', en: 'CNS Block: Puzzle & Battle' } },
    { href: 'gizlilik-brick.html', name: { tr: 'CNS Retro Brick', en: 'CNS Retro Brick' } },
    { href: 'gizlilik-yilan.html', name: { tr: 'CNS Yılan Arena', en: 'CNS Snake Arena' } }
  ];
  const TEST_FORM_NAME = 'oyun-geri-bildirim';
  const DELETION_FORM_NAME = 'veri-silme-talebi';
  const CONTACT_EMAIL = 'asansorcns@gmail.com';
  const DELETION_GAME_OPTIONS = [
    'CNS Block: Puzzle & Battle',
    'CNS Retro Brick',
    'CNS Yılan Arena'
  ];
  const TEST_GAME_OPTIONS = [
    'CNS Block: Puzzle & Battle',
    'CNS Retro Brick',
    'CNS Yılan Arena'
  ];
  const TEST_TOPIC_OPTIONS = [
    { value: 'Hata / Bug Düzeltme', labelKey: 'formTopicBug' },
    { value: 'Oynanış / Denge Önerisi', labelKey: 'formTopicGameplay' },
    { value: 'Yeni Özellik İsteği', labelKey: 'formTopicFeature' },
    { value: 'Diğer', labelKey: 'formTopicOther' }
  ];
  const TEST_APPS = [
    {
      name: 'CNS Block: Puzzle & Battle',
      icon: 'images/block.png',
      url: 'https://play.google.com/apps/testing/com.cnsyazilim.blockcns'
    },
    {
      name: 'CNS Retro Brick',
      icon: 'images/brick.png',
      url: 'https://play.google.com/apps/testing/com.cns.cns_retro_brick'
    },
    {
      name: 'CNS Yılan Arena',
      icon: 'images/yilan.png',
      url: 'https://play.google.com/apps/testing/com.cns.yilanarena'
    }
  ];

  function createEmptyDeletionFormDraft() {
    return {
      oyun: '',
      kullanici: '',
      email: '',
      onay: false
    };
  }

  function createEmptyTestFormDraft() {
    return {
      oyun: '',
      konu: TEST_TOPIC_OPTIONS[0].value,
      mesaj: '',
      iletisim: ''
    };
  }

  const state = {
    lang: readInitialLang(),
    status: 'loading', // 'loading' | 'ready' | 'error'
    data: null,
    testFormDraft: createEmptyTestFormDraft(),
    testFormStatus: null, // null | 'validation' | 'success' | 'error'
    deletionFormDraft: createEmptyDeletionFormDraft(),
    deletionFormStatus: null // null | 'validation' | 'success' | 'error'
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

  // Only allow root-relative site paths such as /oyna/block/.
  function toSafeRootPath(rawPath) {
    if (typeof rawPath !== 'string') return null;
    const trimmed = rawPath.trim();
    if (!trimmed || trimmed[0] !== '/') return null;
    if (!/^\/[A-Za-z0-9._~\-/]*$/.test(trimmed)) return null;
    if (trimmed.includes('//') || trimmed.includes('..')) return null;
    return trimmed;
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

  function createWebPlayAction(game, gameName) {
    const webUrl = toSafeRootPath(game.webUrl);
    if (!webUrl) return null;

    const link = createEl('a', 'web-play-button');
    link.setAttribute('href', webUrl);
    link.setAttribute('aria-label', `${t().webPlayButton} — ${gameName}`);
    link.setAttribute('lang', state.lang);

    const icon = createEl('span', 'web-play-button__icon');
    icon.setAttribute('aria-hidden', 'true');
    const label = createEl('span', '', t().webPlayButton);

    link.append(icon, label);
    return link;
  }

  function createReportLink() {
    const link = createEl('a', 'report-link', t().reportLink);
    link.setAttribute('href', 'test.html#geri-bildirim');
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

    list.append(createNavLink('test.html', labels.testMenu, pageType === 'test'));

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

    const actions = createEl('div', 'game-card__actions');
    const webAction = createWebPlayAction(game, name);
    if (webAction) actions.append(webAction);
    actions.append(createPlayAction(game, name));
    body.append(actions);

    const privacyHref = toSafeImagePath(game.privacyUrl);
    if (privacyHref) {
      const privacyRow = createEl('p', 'privacy-row');
      const privacyLink = createEl('a', 'privacy-link', t().privacyPolicyLink);
      privacyLink.setAttribute('href', privacyHref);
      privacyRow.append(privacyLink);
      body.append(privacyRow);
    }

    const reportRow = createEl('p', 'report-row');
    reportRow.append(createReportLink());
    body.append(reportRow);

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
    heroActions.append(gamesCta);
    const testGroupUrl = toSafeHttpUrl(TEST_GROUP_URL);
    if (testGroupUrl) {
      const testCta = createEl('a', 'btn-secondary', labels.heroCtaTest);
      testCta.setAttribute('href', testGroupUrl);
      testCta.setAttribute('target', '_blank');
      testCta.setAttribute('rel', 'noopener noreferrer');
      heroActions.append(testCta);
    }
    heroActions.append(contactCta);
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
    appendPrivacyLinks(privacyBox);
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

    const contactReportRow = createEl('p', 'report-row');
    contactReportRow.append(createReportLink());
    contactBox.append(contactReportRow);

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

  function createTestAppIcon(app) {
    const frame = createEl('div', 'test-app-card__icon');
    const fallback = createEl('div', 'test-app-card__fallback', getInitialLetter(app.name));
    fallback.hidden = true;
    fallback.setAttribute('aria-hidden', 'true');

    const src = toSafeImagePath(app.icon);
    if (src) {
      const img = document.createElement('img');
      img.className = 'test-app-card__img';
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

  function createTestAppCard(app) {
    const labels = t();
    const card = createEl('article', 'test-app-card');
    const header = createEl('div', 'test-app-card__header');
    header.append(
      createTestAppIcon(app),
      createEl('h3', 'test-app-card__name', app.name)
    );
    card.append(header);

    const url = toSafeHttpUrl(app.url);
    if (url) {
      const link = createEl('a', 'test-app-card__link', labels.betaLink);
      link.setAttribute('href', url);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
      link.setAttribute('aria-label', `${labels.betaLink} — ${app.name}`);
      link.setAttribute('lang', state.lang);
      card.append(link);
    }

    return card;
  }

  function appendOption(select, value, label) {
    const option = createEl('option', '', label);
    option.value = value;
    select.append(option);
  }

  function readTestFormDraft(form) {
    const readField = (name) => {
      const control = form.elements.namedItem(name);
      return control ? toSafeText(control.value) : '';
    };
    return {
      oyun: readField('oyun'),
      konu: readField('konu'),
      mesaj: readField('mesaj'),
      iletisim: readField('iletisim')
    };
  }

  function renderTestFormStatus(statusSlot, focusOnSuccess) {
    statusSlot.replaceChildren();
    const status = state.testFormStatus;
    if (status !== 'success' && status !== 'error' && status !== 'validation') return;

    const isSuccess = status === 'success';
    const message = isSuccess
      ? t().formSuccess
      : status === 'validation' ? t().formValidationError : t().formError;
    const box = createEl(
      'div',
      isSuccess ? 'form-status form-status--success' : 'form-status form-status--error',
      message
    );
    box.setAttribute('role', isSuccess ? 'status' : 'alert');
    if (isSuccess) {
      box.setAttribute('aria-live', 'polite');
      box.setAttribute('tabindex', '-1');
    }
    statusSlot.append(box);

    if (isSuccess && focusOnSuccess) {
      try {
        box.focus({ preventScroll: true });
      } catch (_err) {
        box.focus();
      }
    }
  }

  function createTestFeedbackSection() {
    const labels = t();
    const section = createEl('section', 'section feedback-section');
    section.id = 'geri-bildirim';
    section.setAttribute('aria-labelledby', 'feedback-title');

    const container = createEl('div', 'container');
    container.append(createSectionHeading('feedback-title', labels.feedbackSectionTitle));
    container.append(
      createEl('p', 'feedback-subtitle', labels.feedbackSectionSubtitle),
      createEl('p', 'feedback-intro', labels.feedbackIntro)
    );

    const form = createEl('form', 'feedback-form');
    form.setAttribute('name', TEST_FORM_NAME);
    form.setAttribute('data-netlify', 'true');
    form.setAttribute('netlify-honeypot', 'bot-field');
    form.noValidate = true;

    const formNameInput = createEl('input');
    formNameInput.type = 'hidden';
    formNameInput.name = 'form-name';
    formNameInput.value = TEST_FORM_NAME;

    const botInput = createEl('input');
    botInput.type = 'hidden';
    botInput.name = 'bot-field';
    botInput.value = '';
    form.append(formNameInput, botInput);

    const formGrid = createEl('div', 'form-grid');

    const gameField = createEl('div', 'form-field');
    const gameLabel = createEl('label', 'form-label', labels.formGameLabel);
    gameLabel.setAttribute('for', 'feedback-oyun');
    const gameSelect = createEl('select', 'form-control');
    gameSelect.id = 'feedback-oyun';
    gameSelect.name = 'oyun';
    gameSelect.required = true;
    appendOption(gameSelect, '', labels.formGamePlaceholder);
    TEST_GAME_OPTIONS.forEach((gameName) => appendOption(gameSelect, gameName, gameName));
    appendOption(gameSelect, 'Genel / Web Sitesi', labels.formOptionGeneral);
    gameField.append(gameLabel, gameSelect);

    const topicField = createEl('div', 'form-field');
    const topicLabel = createEl('label', 'form-label', labels.formTopicLabel);
    topicLabel.setAttribute('for', 'feedback-konu');
    const topicSelect = createEl('select', 'form-control');
    topicSelect.id = 'feedback-konu';
    topicSelect.name = 'konu';
    TEST_TOPIC_OPTIONS.forEach((topic) => appendOption(topicSelect, topic.value, labels[topic.labelKey]));
    topicField.append(topicLabel, topicSelect);

    const messageField = createEl('div', 'form-field form-field--full');
    const messageLabel = createEl('label', 'form-label', labels.formMessageLabel);
    messageLabel.setAttribute('for', 'feedback-mesaj');
    const messageInput = createEl('textarea', 'form-control');
    messageInput.id = 'feedback-mesaj';
    messageInput.name = 'mesaj';
    messageInput.required = true;
    messageInput.rows = 5;
    messageInput.setAttribute('placeholder', labels.formMessagePlaceholder);
    messageField.append(messageLabel, messageInput);

    const contactField = createEl('div', 'form-field form-field--full');
    const contactLabel = createEl('label', 'form-label', labels.formContactLabel);
    contactLabel.setAttribute('for', 'feedback-iletisim');
    const contactInput = createEl('input', 'form-control');
    contactInput.id = 'feedback-iletisim';
    contactInput.type = 'text';
    contactInput.name = 'iletisim';
    contactInput.setAttribute('placeholder', labels.formContactPlaceholder);
    contactField.append(contactLabel, contactInput);

    formGrid.append(gameField, topicField, messageField, contactField);
    form.append(formGrid);

    const actions = createEl('div', 'form-actions');
    const submitButton = createEl('button', 'btn-primary', labels.formSubmit);
    submitButton.type = 'submit';
    actions.append(submitButton);
    form.append(actions);

    const statusSlot = createEl('div', 'form-status-slot');
    form.append(statusSlot);

    // Restore any in-progress input across language switches / re-renders.
    const draft = state.testFormDraft || createEmptyTestFormDraft();
    if (gameSelect) gameSelect.value = toSafeText(draft.oyun);
    if (topicSelect) {
      const validTopic = TEST_TOPIC_OPTIONS.some((topic) => topic.value === draft.konu);
      topicSelect.value = validTopic ? draft.konu : TEST_TOPIC_OPTIONS[0].value;
    }
    if (messageInput) messageInput.value = toSafeText(draft.mesaj);
    if (contactInput) contactInput.value = toSafeText(draft.iletisim);

    renderTestFormStatus(statusSlot, false);

    function handleDraftChange() {
      state.testFormDraft = readTestFormDraft(form);
      if (state.testFormStatus) {
        state.testFormStatus = null;
        renderTestFormStatus(statusSlot, false);
      }
    }

    form.addEventListener('input', handleDraftChange);
    form.addEventListener('change', handleDraftChange);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const botField = form.elements.namedItem('bot-field');
      if (botField && toSafeText(botField.value).trim() !== '') return;

      state.testFormDraft = readTestFormDraft(form);
      const draftValues = state.testFormDraft;
      const oyun = draftValues.oyun.trim();
      const konu = draftValues.konu;
      const mesaj = draftValues.mesaj.trim();
      const iletisim = draftValues.iletisim.trim();

      if (!oyun || !mesaj) {
        state.testFormStatus = 'validation';
        renderTestFormStatus(statusSlot, false);
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = t().formSubmitting;
      }

      let isSuccess = false;
      const mock = window.__CNS_FORM_MOCK__;
      if (mock === 'success' || mock === 'error') {
        isSuccess = mock === 'success';
      } else {
        try {
          const response = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
              'form-name': TEST_FORM_NAME,
              oyun,
              konu,
              mesaj,
              iletisim,
              'bot-field': ''
            }).toString()
          });
          isSuccess = response.ok;
        } catch (_err) {
          isSuccess = false;
        }
      }

      if (isSuccess) {
        form.reset();
        state.testFormDraft = createEmptyTestFormDraft();
        state.testFormStatus = 'success';
      } else {
        state.testFormStatus = 'error';
      }

      if (submitButton && submitButton.isConnected) {
        submitButton.disabled = false;
        submitButton.textContent = t().formSubmit;
      }
      renderTestFormStatus(statusSlot, isSuccess);
    });

    container.append(form);
    section.append(container);
    return section;
  }

  function renderTestPage(main) {
    const labels = t();

    const hero = createEl('section', 'test-hero');
    hero.setAttribute('aria-labelledby', 'test-hero-title');
    const heroInner = createEl('div', 'container test-hero__inner');
    const heroTitle = createEl('h1', 'test-hero__title', labels.testHeroTitle);
    heroTitle.id = 'test-hero-title';
    heroInner.append(
      createEl('p', 'test-hero__kicker', labels.testHeroKicker),
      heroTitle,
      createEl('p', 'test-hero__desc', labels.testHeroDesc)
    );
    hero.append(heroInner);
    main.append(hero);

    const stepsSection = createEl('section', 'section test-steps');
    const stepsContainer = createEl('div', 'container');
    const stepsGrid = createEl('div', 'steps-grid');

    const stepOne = createEl('article', 'step-card');
    stepOne.append(
      createEl('span', 'step-badge', labels.stepOneBadge),
      createEl('h2', 'step-card__title', labels.stepOneTitle)
    );
    const groupUrl = toSafeHttpUrl(TEST_GROUP_URL);
    if (groupUrl) {
      const groupLink = createEl('a', 'btn-step', labels.stepOneButton);
      groupLink.setAttribute('href', groupUrl);
      groupLink.setAttribute('target', '_blank');
      groupLink.setAttribute('rel', 'noopener noreferrer');
      groupLink.setAttribute('lang', state.lang);
      stepOne.append(groupLink);
    }
    stepOne.append(createEl('p', 'step-hint', labels.stepOneHint));

    const stepTwo = createEl('article', 'step-card');
    stepTwo.append(
      createEl('span', 'step-badge', labels.stepTwoBadge),
      createEl('h2', 'step-card__title', labels.stepTwoTitle),
      createEl('p', 'step-card__desc', labels.stepTwoDesc)
    );
    const appGrid = createEl('div', 'test-app-grid');
    TEST_APPS.forEach((app) => appGrid.append(createTestAppCard(app)));
    stepTwo.append(appGrid);

    stepsGrid.append(stepOne, stepTwo);
    stepsContainer.append(stepsGrid);
    stepsSection.append(stepsContainer);
    main.append(stepsSection);

    main.append(createTestFeedbackSection());
  }

  function readDeletionFormDraft(form) {
    const readField = (name) => {
      const control = form.elements.namedItem(name);
      return control ? toSafeText(control.value) : '';
    };
    const checkbox = form.elements.namedItem('onay');
    return {
      oyun: readField('oyun'),
      kullanici: readField('kullanici'),
      email: readField('email'),
      onay: checkbox ? checkbox.checked === true : false
    };
  }

  function renderPrivacyPage(main) {
    const labels = t();
    const content = getPrivacyContent();

    const hero = createEl('section', 'test-hero');
    hero.setAttribute('aria-labelledby', 'privacy-page-title');
    const heroInner = createEl('div', 'container test-hero__inner');
    const heroTitle = createEl('h1', 'test-hero__title', content ? content.title : '');
    heroTitle.id = 'privacy-page-title';

    if (content) {
      heroInner.append(createEl('p', 'test-hero__kicker', content.kicker));
    }
    heroInner.append(heroTitle);

    if (content) {
      const meta = createEl('div', 'privacy-meta');
      meta.append(
        createEl('span', 'privacy-meta__item', content.packageText),
        createEl('span', 'privacy-meta__item privacy-meta__item--updated', content.updatedText)
      );
      heroInner.append(meta, createEl('p', 'test-hero__desc', content.intro));
    }
    hero.append(heroInner);
    main.append(hero);

    if (!content) {
      const section = createEl('section', 'section');
      const container = createEl('div', 'container');
      const box = createEl('div', 'info-box page-card');
      box.append(createEl('p', '', labels.privacyPageMissing));
      container.append(box);
      section.append(container);
      main.append(section);
      return;
    }

    // Data table
    const tableSection = createEl('section', 'section privacy-section');
    const tableContainer = createEl('div', 'container');
    const tableCard = createEl('article', 'privacy-card');
    tableCard.append(createEl('h2', 'privacy-card__title', content.tableHeading));
    const tableWrap = createEl('div', 'privacy-table-wrap');
    const table = createEl('table', 'privacy-table');
    const thead = createEl('thead');
    const headRow = createEl('tr');
    content.tableHead.forEach((cellText) => {
      const th = createEl('th', '', cellText);
      th.setAttribute('scope', 'col');
      headRow.append(th);
    });
    thead.append(headRow);
    table.append(thead);
    const tbody = createEl('tbody');
    content.tableRows.forEach((row) => {
      const tr = createEl('tr');
      row.forEach((cellText, index) => {
        const cell = createEl(index === 0 ? 'th' : 'td', '', cellText);
        if (index === 0) cell.setAttribute('scope', 'row');
        tr.append(cell);
      });
      tbody.append(tr);
    });
    table.append(tbody);
    tableWrap.append(table);
    tableCard.append(tableWrap);
    tableContainer.append(tableCard);
    tableSection.append(tableContainer);
    main.append(tableSection);

    // Policy sections
    const sectionsWrap = createEl('section', 'section privacy-section');
    const sectionsContainer = createEl('div', 'container privacy-stack');
    content.sections.forEach((item) => {
      const card = createEl('article', 'privacy-card');
      card.append(createEl('h2', 'privacy-card__title', item.heading));
      (item.paragraphs || []).forEach((paragraph) => {
        const p = createEl('p', 'privacy-card__text');
        appendLinkifiedText(p, paragraph);
        card.append(p);
      });
      if (Array.isArray(item.bullets) && item.bullets.length > 0) {
        const ul = createEl('ul', 'privacy-list');
        item.bullets.forEach((bulletText) => {
          const li = createEl('li');
          appendLinkifiedText(li, bulletText);
          ul.append(li);
        });
        card.append(ul);
      }
      sectionsContainer.append(card);
    });
    sectionsWrap.append(sectionsContainer);
    main.append(sectionsWrap);
  }

  function renderDeletionFormStatus(statusSlot, focusOnSuccess) {
    statusSlot.replaceChildren();
    const status = state.deletionFormStatus;
    if (status !== 'success' && status !== 'error' && status !== 'validation') return;

    const labels = t();
    const isSuccess = status === 'success';
    const message = isSuccess
      ? labels.deletionSuccess
      : status === 'validation' ? labels.deletionValidationError : labels.deletionError;
    const box = createEl(
      'div',
      isSuccess ? 'form-status form-status--success' : 'form-status form-status--error',
      message
    );
    box.setAttribute('role', isSuccess ? 'status' : 'alert');
    if (isSuccess) {
      box.setAttribute('aria-live', 'polite');
      box.setAttribute('tabindex', '-1');
    }
    statusSlot.append(box);

    if (isSuccess && focusOnSuccess) {
      try {
        box.focus({ preventScroll: true });
      } catch (_err) {
        box.focus();
      }
    }
  }

  function createDeletionRequestSection() {
    const labels = t();
    const section = createEl('section', 'section feedback-section');
    section.id = 'veri-silme-formu';
    section.setAttribute('aria-labelledby', 'deletion-form-title');

    const container = createEl('div', 'container');
    container.append(createSectionHeading('deletion-form-title', labels.deletionFormTitle));

    const form = createEl('form', 'feedback-form');
    form.setAttribute('name', DELETION_FORM_NAME);
    form.setAttribute('data-netlify', 'true');
    form.setAttribute('netlify-honeypot', 'bot-field');
    form.noValidate = true;

    const formNameInput = createEl('input');
    formNameInput.type = 'hidden';
    formNameInput.name = 'form-name';
    formNameInput.value = DELETION_FORM_NAME;

    const botInput = createEl('input');
    botInput.type = 'hidden';
    botInput.name = 'bot-field';
    botInput.value = '';
    form.append(formNameInput, botInput);

    const formGrid = createEl('div', 'form-grid');

    const gameField = createEl('div', 'form-field');
    const gameLabel = createEl('label', 'form-label', labels.deletionGameLabel);
    gameLabel.setAttribute('for', 'deletion-oyun');
    const gameSelect = createEl('select', 'form-control');
    gameSelect.id = 'deletion-oyun';
    gameSelect.name = 'oyun';
    gameSelect.required = true;
    appendOption(gameSelect, '', labels.deletionGamePlaceholder);
    DELETION_GAME_OPTIONS.forEach((gameName) => appendOption(gameSelect, gameName, gameName));
    appendOption(gameSelect, 'Tüm Oyunlar / Genel', labels.deletionGameAll);
    gameField.append(gameLabel, gameSelect);

    const userField = createEl('div', 'form-field');
    const userLabel = createEl('label', 'form-label', labels.deletionUserLabel);
    userLabel.setAttribute('for', 'deletion-kullanici');
    const userInput = createEl('input', 'form-control');
    userInput.id = 'deletion-kullanici';
    userInput.type = 'text';
    userInput.name = 'kullanici';
    userInput.required = true;
    userInput.setAttribute('placeholder', labels.deletionUserPlaceholder);
    userField.append(userLabel, userInput);

    const emailField = createEl('div', 'form-field form-field--full');
    const emailLabel = createEl('label', 'form-label', labels.deletionEmailLabel);
    emailLabel.setAttribute('for', 'deletion-email');
    const emailInput = createEl('input', 'form-control');
    emailInput.id = 'deletion-email';
    emailInput.type = 'email';
    emailInput.name = 'email';
    emailInput.required = true;
    emailInput.setAttribute('placeholder', labels.deletionEmailPlaceholder);
    emailField.append(emailLabel, emailInput);

    const confirmField = createEl('div', 'form-field form-field--full checkbox-field');
    const confirmInput = createEl('input', 'checkbox-control');
    confirmInput.id = 'deletion-onay';
    confirmInput.type = 'checkbox';
    confirmInput.name = 'onay';
    confirmInput.required = true;
    const confirmLabel = createEl('label', 'checkbox-label', labels.deletionConfirmLabel);
    confirmLabel.setAttribute('for', 'deletion-onay');
    confirmField.append(confirmInput, confirmLabel);

    formGrid.append(gameField, userField, emailField, confirmField);
    form.append(formGrid);

    const actions = createEl('div', 'form-actions');
    const submitButton = createEl('button', 'btn-primary', labels.deletionSubmit);
    submitButton.type = 'submit';
    actions.append(submitButton);
    form.append(actions);

    const statusSlot = createEl('div', 'form-status-slot');
    form.append(statusSlot);

    // Restore any in-progress input across language switches / re-renders.
    const draft = state.deletionFormDraft || createEmptyDeletionFormDraft();
    if (draft.oyun && (DELETION_GAME_OPTIONS.includes(draft.oyun) || draft.oyun === 'Tüm Oyunlar / Genel')) {
      gameSelect.value = draft.oyun;
    }
    userInput.value = toSafeText(draft.kullanici);
    emailInput.value = toSafeText(draft.email);
    confirmInput.checked = draft.onay === true;

    renderDeletionFormStatus(statusSlot, false);

    function handleDraftChange() {
      state.deletionFormDraft = readDeletionFormDraft(form);
      if (state.deletionFormStatus) {
        state.deletionFormStatus = null;
        renderDeletionFormStatus(statusSlot, false);
      }
    }

    form.addEventListener('input', handleDraftChange);
    form.addEventListener('change', handleDraftChange);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const botField = form.elements.namedItem('bot-field');
      if (botField && toSafeText(botField.value).trim() !== '') return;

      state.deletionFormDraft = readDeletionFormDraft(form);
      const draftValues = state.deletionFormDraft;
      const oyun = draftValues.oyun.trim();
      const kullanici = draftValues.kullanici.trim();
      const email = draftValues.email.trim();
      const onay = draftValues.onay === true;

      if (!oyun || !kullanici || !email || !onay) {
        state.deletionFormStatus = 'validation';
        renderDeletionFormStatus(statusSlot, false);
        return;
      }

      submitButton.disabled = true;
      submitButton.textContent = labels.deletionSubmitting;

      let isSuccess = false;
      const mock = window.__CNS_FORM_MOCK__;
      if (mock === 'success' || mock === 'error') {
        isSuccess = mock === 'success';
      } else {
        try {
          const response = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
              'form-name': DELETION_FORM_NAME,
              oyun,
              kullanici,
              email,
              onay: 'Evet / Yes',
              'bot-field': ''
            }).toString()
          });
          isSuccess = response.ok;
        } catch (_err) {
          isSuccess = false;
        }
      }

      if (isSuccess) {
        form.reset();
        state.deletionFormDraft = createEmptyDeletionFormDraft();
        state.deletionFormStatus = 'success';
      } else {
        state.deletionFormStatus = 'error';
      }

      if (submitButton.isConnected) {
        submitButton.disabled = false;
        submitButton.textContent = labels.deletionSubmit;
      }
      renderDeletionFormStatus(statusSlot, isSuccess);
    });

    container.append(form);
    section.append(container);
    return section;
  }

  function renderDeletionPage(main) {
    const labels = t();

    const hero = createEl('section', 'test-hero');
    hero.setAttribute('aria-labelledby', 'deletion-hero-title');
    const heroInner = createEl('div', 'container test-hero__inner');
    const heroTitle = createEl('h1', 'test-hero__title', labels.deletionHeroTitle);
    heroTitle.id = 'deletion-hero-title';
    heroInner.append(
      createEl('p', 'test-hero__kicker', labels.deletionHeroKicker),
      heroTitle,
      createEl('p', 'feedback-subtitle', labels.deletionHeroSubtitle),
      createEl('p', 'test-hero__desc', labels.deletionHeroDesc)
    );
    hero.append(heroInner);
    main.append(hero);

    const infoSection = createEl('section', 'section');
    infoSection.setAttribute('aria-labelledby', 'deletion-info-title');
    const infoContainer = createEl('div', 'container');
    const infoBox = createEl('div', 'info-box page-card');
    const infoTitle = createEl('h2', 'info-box__title', labels.deletionInfoTitle);
    infoTitle.id = 'deletion-info-title';
    infoBox.append(
      infoTitle,
      createEl('p', '', labels.deletionExplainP1),
      createEl('p', '', labels.deletionExplainP2),
      createEl('p', '', labels.deletionExplainP3)
    );
    const emailRow = createEl('p', 'deletion-email-row');
    emailRow.append(createEl('span', '', labels.deletionDirectEmailText + ' '));
    const email = toSafeEmail(CONTACT_EMAIL);
    if (email) {
      const emailLink = createEl('a', 'email-link', email);
      emailLink.setAttribute('href', 'mailto:' + email);
      emailRow.append(emailLink);
    } else {
      emailRow.append(document.createTextNode(CONTACT_EMAIL));
    }
    infoBox.append(emailRow);
    infoContainer.append(infoBox);
    infoSection.append(infoContainer);
    main.append(infoSection);

    main.append(createDeletionRequestSection());
  }

  function getPrivacyContent() {
    const store = window.CNS_PRIVACY_DATA;
    if (!store || typeof store !== 'object') return null;
    const page = store[pageType];
    if (!page || typeof page !== 'object') return null;
    const localized = page[state.lang] || page.tr || page.en;
    if (!localized || typeof localized !== 'object') return null;
    return localized;
  }

  function isPrivacyPage() {
    return pageType.indexOf('privacy-') === 0;
  }

  // Append plain text to a node, turning email addresses into mailto links safely.
  function appendLinkifiedText(container, text) {
    const source = toSafeText(text);
    const emailRegex = /[A-Za-z0-9._+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
    let lastIndex = 0;
    let match;
    while ((match = emailRegex.exec(source)) !== null) {
      const email = toSafeEmail(match[0]);
      if (!email) continue;
      if (match.index > lastIndex) {
        container.append(document.createTextNode(source.slice(lastIndex, match.index)));
      }
      const link = createEl('a', 'privacy-email-link', email);
      link.setAttribute('href', 'mailto:' + email);
      container.append(link);
      lastIndex = match.index + match[0].length;
    }
    if (lastIndex < source.length) {
      container.append(document.createTextNode(source.slice(lastIndex)));
    }
  }

  function appendPrivacyLinks(container) {
    const labels = t();
    const wrap = createEl('div', 'privacy-links');
    wrap.append(createEl('p', 'privacy-links__title', labels.privacyGameLinksHeading));
    const list = createEl('div', 'privacy-links__row');
    PRIVACY_PAGES.forEach((item) => {
      const href = toSafeImagePath(item.href);
      if (!href) return;
      const link = createEl('a', 'privacy-link-button', item.name[state.lang] || item.name.tr);
      link.setAttribute('href', href);
      const sub = createEl('span', 'privacy-link-button__sub', labels.privacyPolicyLink);
      link.append(sub);
      list.append(link);
    });
    wrap.append(list);
    container.append(wrap);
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

    if (pageType === 'test') {
      renderTestPage(mainEl);
    } else if (pageType === 'deletion') {
      renderDeletionPage(mainEl);
    } else if (isPrivacyPage()) {
      renderPrivacyPage(mainEl);
    } else if (pageType === 'page') {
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
      { href: prefix + '#iletisim', text: labels.contactMenu },
      { href: 'test.html', text: labels.testMenu },
      { href: 'veri-silme.html', text: labels.deletionMenu }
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

    if (pageType === 'test') {
      document.title = labels.testPageTitle;
      const testMetaDesc = document.querySelector('meta[name="description"]');
      if (testMetaDesc) testMetaDesc.setAttribute('content', labels.testPageDesc);
      return;
    }

    if (pageType === 'deletion') {
      document.title = labels.deletionPageTitle;
      const deletionMetaDesc = document.querySelector('meta[name="description"]');
      if (deletionMetaDesc) deletionMetaDesc.setAttribute('content', labels.deletionPageDesc);
      return;
    }

    if (isPrivacyPage()) {
      const content = getPrivacyContent();
      if (content) {
        document.title = content.pageTitle;
        const privacyMetaDesc = document.querySelector('meta[name="description"]');
        if (privacyMetaDesc) privacyMetaDesc.setAttribute('content', content.metaDesc);
      }
      return;
    }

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

  // Deep links such as test.html#geri-bildirim point at JS-rendered sections,
  // so scroll to the target after the test page has been rendered.
  function scrollToTestHash() {
    const id = (window.location.hash || '').replace(/^#/, '');
    if (!id) return;
    let target = null;
    try {
      target = document.getElementById(decodeURIComponent(id));
    } catch (_err) {
      target = document.getElementById(id);
    }
    if (!target) return;
    try {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (_err) {
      target.scrollIntoView();
    }
  }

  function init() {
    headerEl = document.getElementById('site-header');
    mainEl = document.getElementById('main');
    footerEl = document.getElementById('site-footer');

    if (!headerEl || !mainEl || !footerEl) return;

    const bodyPage = document.body.getAttribute('data-page');
    const isKnownPrivacy = typeof bodyPage === 'string' && bodyPage.indexOf('privacy-') === 0;
    pageType =
      bodyPage === 'test' ? 'test'
        : bodyPage === 'deletion' ? 'deletion'
          : isKnownPrivacy ? bodyPage
            : bodyPage === 'page' ? 'page'
              : 'home';
    mainEl.setAttribute('tabindex', '-1');

    skipLinkEl = createEl('a', 'skip-link', t().skipLink);
    skipLinkEl.setAttribute('href', '#main');
    document.body.insertBefore(skipLinkEl, document.body.firstChild);

    if (pageType === 'test' || pageType === 'deletion' || isPrivacyPage()) {
      // The test, data deletion, and privacy pages are independent of data.json.
      state.status = 'ready';
      state.data = { settings: {}, games: [], pages: [] };
      renderAll();
      scrollToTestHash();
      window.addEventListener('hashchange', scrollToTestHash);
      return;
    }

    renderAll();
    loadData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
