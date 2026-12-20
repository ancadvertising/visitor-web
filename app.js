/* =============================================================================
   قفة — الهيكل العام: الهيدر، القائمة السفلية، الفوتر، المساعدات، والتوجيه.
   كل صفحة تضع data-page على <body> وتُسجّل دالة العرض في window.VIEWS.
   ============================================================================= */

(function () {
  const C = window.SITE_CONFIG;
  const D = window.SITE_DATA;
  const VIEWS = window.VIEWS = window.VIEWS || {};

  /* ------------------------------- مساعدات ------------------------------- */
  const el = (sel, root = document) => root.querySelector(sel);
  const all = (sel, root = document) => [...root.querySelectorAll(sel)];

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    heart: '<path d="M12 20s-7-4.4-7-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7 3.1C19 15.6 12 20 12 20Z"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.9-3.6 3.9-5.4 7.5-5.4s6.6 1.8 7.5 5.4"/>',
    ticket: '<path d="M3 9.5V7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2.5a2.5 2.5 0 0 0 0 5V17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2.5a2.5 2.5 0 0 0 0-5Z"/><path d="M12 8v8" stroke-dasharray="2 2.5"/>',
    store: '<path d="M4 9h16v11H4z"/><path d="M3 9l2-5h14l2 5"/><path d="M9 20v-6h6v6"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    pin: '<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21Z"/><circle cx="12" cy="10" r="2.4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',
    users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19c.7-3 3.2-4.5 6-4.5s5.3 1.5 6 4.5"/><path d="M16.5 6.2a3 3 0 0 1 0 5.6M18 19c-.2-1.3-.6-2.4-1.3-3.2"/>',
    arrow: '<path d="M20 12H4"/><path d="m10 6-6 6 6 6"/>',
    arrowLeft: '<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 13 4.5 4.5L19 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5A1.5 1.5 0 0 1 18.5 20H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M4 12h16"/>',
    box: '<path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z"/><path d="M4 8.5 12 13l8-4.5M12 13v7"/>',
    chart: '<path d="M4 20V6M4 20h16"/><path d="M8 20v-6M12.5 20V9M17 20v-9"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3 10h18"/>',
    truck: '<path d="M3 7h10v9H3z"/><path d="M13 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
    gift: '<path d="M4 10h16v10H4z"/><path d="M2.5 6.5h19V10h-19z"/><path d="M12 6.5V20"/><path d="M12 6.5C10.5 3 7 3.2 7 5.2c0 1.3 2 1.3 5 1.3Zm0 0c1.5-3.5 5-3.3 5-1.3 0 1.3-2 1.3-5 1.3Z"/>',
    bag: '<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    mug: '<path d="M5 6h11v9a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V6Z"/><path d="M16 8h2.5a2.5 2.5 0 0 1 0 5H16"/>',
    cup: '<path d="M6 8h10v8a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V8Z"/><path d="M8 4.5c0 1 1 1.2 1 2.2M12 4c0 1 1 1.2 1 2.2"/>',
    frame: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M7.5 15.5 11 11l3 3.5 2-2 2.5 3"/><circle cx="9" cy="8.5" r="1.2"/>',
    shirt: '<path d="M9 4 5 6.5 6.5 10 9 9v11h6V9l2.5 1L19 6.5 15 4a3 3 0 0 1-6 0Z"/>',
    flame: '<path d="M12 21c3.3 0 5.5-2.2 5.5-5 0-4-4-5.5-3.2-9.5C11 8 9 9.5 9 12c0 1 .4 1.8 1 2.4-1.6.2-2.5-1-2.5-2.4C6.4 13.4 6.5 15 6.5 16c0 2.8 2.2 5 5.5 5Z"/>',
    lamp: '<path d="M8 4h8l3 8H5l3-8Z"/><path d="M12 12v6M8.5 20h7"/>',
    jar: '<path d="M8 4h8v2H8z"/><path d="M7 6h10v11a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3V6Z"/><path d="M7 11h10"/>',
    cloth: '<path d="M4 6h16v4H4z"/><path d="M6 10v9M10 10v9M14 10v9M18 10v9"/>',
    plant: '<path d="M12 20v-7"/><path d="M12 13c0-3-2-5-5-5 0 3 2 5 5 5Zm0 0c0-3 2-5 5-5 0 3-2 5-5 5Z"/>',
    sparkle: '<path d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8L12 4Z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18"/>',
    megaphone: '<path d="M4 10v4l10 5V5L4 10Z"/><path d="M14 8.5h3a3 3 0 0 1 0 6h-3"/><path d="M6 15v4"/>',
    wallet: '<rect x="3.5" y="6" width="17" height="13" rx="3"/><path d="M15 12.5h4"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    sync: '<path d="M7 17.5a3.6 3.6 0 0 1 .5-7.1 5 5 0 0 1 9.4 1.2 3.2 3.2 0 0 1 .3 5.9"/><path d="M12 12.8v6"/><path d="m9.6 16.2 2.4 2.4 2.4-2.4"/>'
  };

  function icon(name, cls) {
    const body = ICONS[name] || ICONS.sparkle;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '>' + body + '</svg>';
  }

  const money = n => Number(n || 0).toLocaleString('ar-EG', { maximumFractionDigits: C.currency.decimals }) + ' ' + C.currency.symbol;
  const num = n => Number(n || 0).toLocaleString('ar-EG');
  const dateAr = iso => {
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return iso;
    return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
  };
  const shortDate = iso => {
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return iso;
    return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
  };
  const qs = key => new URLSearchParams(location.search).get(key);
  const bazaar = id => D.bazaars.find(b => String(b.id) === String(id)) || D.bazaars[0];
  const exhibitor = id => D.exhibitors.find(x => String(x.id) === String(id)) || D.exhibitors[0];
  const product = id => D.products.find(p => String(p.id) === String(id)) || D.products[0];

  function shipFor(cityName) {
    const city = C.shipping.cities.find(c => c.name === cityName);
    return city ? city.fee : null;
  }

  function money0(n) { return money(n); }

  /* ------------------------------- الهيدر ------------------------------- */
  const NAV = [
    ['index.html', 'الرئيسية', 'home'],
    ['store.html', 'المتجر', 'store'],
    ['offers.html', 'العروض', 'store'],
    ['account.html', 'حسابي', 'user']
  ];

  function header(page) {
    const brand = C.brand;
    const links = [
      ['index.html', 'الرئيسية', 'index'],
      ['store.html', 'المتجر', 'store'],
      ['offers.html', 'العروض', 'offers'],
      ['advertise.html', 'أعلن معنا', 'advertise']
    ];
    return '<header class="site-header"><div class="wrap bar">' +
      '<a class="brand" href="index.html"><img src="' + brand.logo + '" alt=""><span><b>' + brand.name +
      '</b><small>' + (brand.tagline === brand.name ? brand.latin : brand.tagline) + '</small></span></a>' +
      '<nav class="main-nav" aria-label="القائمة الرئيسية">' +
      links.map(([href, label, key]) => '<a href="' + href + '"' + (page === key ? ' aria-current="page"' : '') + '>' + label + '</a>').join('') +
      '</nav>' +
      '<div class="header-tools">' +
      '<a class="icon-btn hide-sm" href="store.html" aria-label="البحث">' + icon('search') + '</a>' +
      '<a class="icon-btn" href="favourites.html" aria-label="المفضلة">' + icon('heart') + '</a>' +
      '<a class="icon-btn" href="account.html" aria-label="حسابي">' + icon('user') + '</a>' +
      '</div></div></header>';
  }

  function tabbar(page) {
    const items = [
      ['index.html', 'الرئيسية', 'home', 'index'],
      ['store.html', 'المتجر', 'store', 'store'],
      ['offers.html', 'العروض', 'ticket', 'offers'],
      ['favourites.html', 'المفضلة', 'heart', 'favourites'],
      ['account.html', 'حسابي', 'user', 'account']
    ];
    return '<nav class="tabbar" aria-label="التنقل السريع">' + items.map(([href, label, ic, key]) =>
      '<a href="' + href + '"' + (page === key ? ' aria-current="page"' : '') + '>' + icon(ic) + '<span>' + label + '</span></a>').join('') + '</nav>';
  }

  function footer() {
    const b = C.brand;
    return '<footer class="site-footer"><div class="wrap">' +
      '<div class="cols"><div><div class="brand"><img src="' + b.logo + '" alt=""><span><b>' + b.name +
      '</b><small>' + (b.tagline === b.name ? b.latin : b.tagline) + '</small></span></div>' +
      '<p class="small" style="margin-block-start:.75rem;max-width:28ch">بازارات ومعارض في كل المحافظات، وعروض من العارضين، وتوصيل لكل مدن مصر.</p>' +
      '<div class="parent"><img src="' + b.parentLogo + '" alt="">من ' + b.parentName + '</div></div>' +
      '<div><h4>تصفح</h4><a href="index.html">البازارات</a><a href="store.html">المتجر</a><a href="offers.html">العروض</a><a href="favourites.html">المفضلة</a></div>' +
      '<div><h4>للعارضين</h4><a href="account.html#exhibitor-login">دخول العارضين بحساب إيفنتا</a><a href="exhibitor.html">لوحة العارض</a><a href="exhibitor-product.html">أضف منتجًا</a><a href="advertise.html">أعلن معنا</a><a href="admin.html">لوحة الإدارة</a></div>' +
      '<div><h4>تواصل</h4><a href="tel:' + b.supportPhone.replace(/\s/g, '') + '">' + b.supportPhone + '</a><a href="mailto:' + b.supportEmail + '">' + b.supportEmail + '</a><a href="reception.html">الاستقبال</a></div>' +
      '</div>' +
      '<div class="legal">© ٢٠٢٦ ' + b.name + ' — ' + b.tagline + '. الأسعار بالجنيه المصري وتشمل ضريبة القيمة المضافة حيث تُطبّق.</div>' +
      '</div></footer>';
  }

  /* ------------------------------- الإعلان ------------------------------- */
  function adBanner(slotId, page) {
    const slot = C.ads.slots.find(s => s.id === slotId) || C.ads.slots[0];
    return '<div class="ad-slot"><div><span class="ad-label">مساحة إعلانية · <bdi dir="ltr">' + slot.size + '</bdi></span>' +
      '<h3>' + (page || 'بيت الطين — فخار يدوي من الفيوم') + '</h3>' +
      '<p>هذه المساحة متاحة للإيجار. ' + money(slot.price) + ' شهريًا — <a href="advertise.html" style="color:var(--teal);font-weight:800">احجز مساحتك</a></p></div>' +
      '<a class="btn btn-ghost btn-sm hide-sm" href="advertise.html">تفاصيل الإعلانات</a></div>';
  }

  /* ------------------------------- التوجيه ------------------------------- */
  function mount() {
    const page = document.body.dataset.page || 'index';
    const head = el('#site-header');
    if (head) head.outerHTML = header(page);
    const foot = el('#site-footer');
    if (foot) foot.outerHTML = footer() + tabbar(page);
    document.title = (document.body.dataset.title || '') + ' — ' + C.brand.name;
    const view = VIEWS[page];
    const root = el('#page');
    if (view && root) view(root);
  }

  window.APP = { icon, money, money0, num, dateAr, shortDate, qs, bazaar, exhibitor, product, shipFor, adBanner, VIEWS, el, all, C, D };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
