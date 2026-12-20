/* =============================================================================
   صفحات الزائر: الرئيسية، البازار، التذكرة، العروض، المتجر، المنتج.
   ============================================================================= */
(function () {
  const A = window.APP, C = A.C, D = A.D;
  const { icon, money, num, dateAr, shortDate, bazaar, exhibitor, product, shipFor, adBanner } = A;
  const V = A.VIEWS;

  /* ------------------------------ عناصر مشتركة ------------------------------ */
  function bazaarCard(b) {
    return '<article class="card bazaar-card">' +
      '<a class="bazaar-cover" href="bazaar.html?id=' + b.id + '" style="--tint:' + b.tint + '">' +
      '<img src="logo-light.svg" alt="">' +
      '<span class="pill type-pill">' + b.type + '</span>' +
      '<span class="pill ' + (b.status === 'مفتوح الآن' ? 'ok' : 'gold') + ' status-pill">' + b.status + '</span></a>' +
      '<div class="bazaar-body"><h3><a href="bazaar.html?id=' + b.id + '">' + b.name + '</a></h3>' +
      '<span class="meta">' + icon('pin') + b.city + ' · ' + b.venue + '</span>' +
      '<span class="meta">' + icon('calendar') + shortDate(b.start) + ' – ' + shortDate(b.end) + ' · ' + b.hours + '</span>' +
      '<div class="bazaar-foot"><span class="count">' + num(b.exhibitors) + ' عارضًا · ' + num(b.visitors) + ' زائر</span>' +
      '<a class="btn btn-soft btn-sm" href="bazaar.html?id=' + b.id + '">التفاصيل</a></div></div></article>';
  }

  function offerCard(o) {
    const ex = exhibitor(o.exhibitor);
    return '<article class="card offer-card"><div class="offer-value">' + o.value + '</div>' +
      '<div><div class="row" style="gap:.5rem"><span class="pill ' + (o.kind === 'خصم' ? 'gold' : 'teal') + '">' + o.kind + '</span>' +
      '<span class="tiny muted">حتى ' + o.until + '</span></div>' +
      '<h3 style="margin-block:.375rem .125rem">' + o.title + '</h3>' +
      '<p class="terms">' + o.terms + '</p>' +
      '<a class="link-more" style="margin-block-start:.5rem" href="bazaar.html?id=' + o.bazaar + '">' + ex.name + ' · ' + bazaar(o.bazaar).name + icon('arrow') + '</a></div></article>';
  }

  function productCard(p) {
    const cheapest = Math.min(...C.shipping.cities.map(c => c.fee));
    return '<article class="card product-card">' +
      '<a class="product-thumb" href="product.html?id=' + p.id + '" style="--tint:' + p.tint + '">' +
      (p.oldPrice ? '<span class="pill gold">خصم</span>' : '') + icon(p.icon) + '</a>' +
      '<div class="product-body"><span class="tiny muted">' + exhibitor(p.exhibitor).name + '</span>' +
      '<h3><a href="product.html?id=' + p.id + '">' + p.name + '</a></h3>' +
      '<div class="price">' + money(p.price) + (p.oldPrice ? ' <s>' + money(p.oldPrice) + '</s>' : '') + '</div>' +
      '<span class="ship-hint">' + icon('truck') + 'الشحن يبدأ من ' + money(cheapest) + '</span></div></article>';
  }

  /* --------------------------------- الرئيسية --------------------------------- */
  V.index = function (root) {
    const cities = ['كل المدن', ...new Set(D.bazaars.map(b => b.city))];
    const types = C.content.bazaarTypes;
    root.innerHTML =
      '<section class="hero"><h1>' + C.content.heroTitle + '</h1><p>' + C.content.heroText + '</p>' +
      '<div class="hero-actions"><a class="btn btn-gold" href="#bazaars">استعرض البازارات ' + icon('arrow') + '</a>' +
      '<a class="btn btn-ghost" style="border-color:rgba(253,249,234,.45);color:#fdf9ea" href="ticket.html">تذكرتي</a></div></section>' +
      '<div class="searchbar" role="search">' +
      '<label><span>المدينة</span><select id="f-city">' + cities.map(c => '<option>' + c + '</option>').join('') + '</select></label>' +
      '<label><span>النوع</span><select id="f-type">' + types.map(t => '<option>' + t + '</option>').join('') + '</select></label>' +
      '<label><span>التاريخ</span><input id="f-date" type="date" min="2026-12-20"></label>' +
      '<button class="btn btn-primary" id="f-go">' + icon('search') + 'ابحث</button></div>' +
      '<div class="stack" style="--gap:1.25rem;margin-block-start:1.5rem">' + adBanner('home-top') + '</div>' +
      '<div class="section-head" id="bazaars"><div><h2>بازارات قريبة منك</h2><p id="f-count"></p></div>' +
      '<a class="link-more" href="offers.html">كل العروض ' + icon('arrow') + '</a></div>' +
      '<div class="chips" id="type-chips">' + types.map((t, i) => '<button class="chip' + (i === 0 ? ' is-on' : '') + '" data-type="' + t + '">' + t + '</button>').join('') + '</div>' +
      '<div class="grid grid-3" id="bazaar-grid" style="margin-block-start:1rem"></div>' +
      '<div class="section-head"><div><h2>عروض اليوم</h2><p>خصومات وهدايا من العارضين، سارية داخل البازار وعلى المتجر.</p></div>' +
      '<a class="link-more" href="offers.html">كل العروض ' + icon('arrow') + '</a></div>' +
      '<div class="grid grid-2">' + D.offers.slice(0, 2).map(offerCard).join('') + '</div>' +
      '<div class="section-head"><div><h2>من المتجر</h2><p>منتجات العارضين تُشحن لكل المحافظات.</p></div>' +
      '<a class="link-more" href="store.html">كل المنتجات ' + icon('arrow') + '</a></div>' +
      '<div class="grid grid-4">' + D.products.slice(0, 4).map(productCard).join('') + '</div>' +
      '<div style="margin-block-start:2rem">' + adBanner('home-mid', 'إعلانك هنا — يظهر لزوار الرئيسية') + '</div>';

    const grid = A.el('#bazaar-grid'), count = A.el('#f-count');
    let city = 'كل المدن', type = 'كل الأنواع', date = '';
    function draw() {
      const list = D.bazaars.filter(b =>
        (city === 'كل المدن' || b.city === city) &&
        (type === 'كل الأنواع' || b.type === type) &&
        (!date || (b.start <= date && b.end >= date)));
      count.textContent = list.length ? num(list.length) + ' بازار في ' + (city === 'كل المدن' ? 'كل المحافظات' : city) : 'لا يوجد بازار مطابق — جرّب مدينة أو نوعًا آخر.';
      grid.innerHTML = list.map(bazaarCard).join('') || '<p class="muted">لا نتائج.</p>';
    }
    A.el('#f-city').onchange = e => { city = e.target.value; draw(); };
    A.el('#f-type').onchange = e => { type = e.target.value; draw(); };
    A.el('#f-date').onchange = e => { date = e.target.value; draw(); };
    A.el('#f-go').onclick = draw;
    A.all('#type-chips .chip').forEach(chip => chip.onclick = () => {
      A.all('#type-chips .chip').forEach(c => c.classList.remove('is-on'));
      chip.classList.add('is-on'); type = chip.dataset.type;
      A.el('#f-type').value = type; draw();
    });
    draw();
  };

  /* --------------------------------- البازار --------------------------------- */
  V.bazaar = function (root) {
    const b = bazaar(A.qs('id'));
    const exs = D.exhibitors.filter(x => x.bazaar === b.id);
    const offs = D.offers.filter(o => o.bazaar === b.id);
    const prods = D.products.filter(p => p.bazaar === b.id).slice(0, 4);
    root.innerHTML =
      '<a class="link-more" href="index.html" style="margin-block-end:1rem">' + icon('arrowLeft') + 'كل البازارات</a>' +
      '<div class="card" style="overflow:hidden"><div class="bazaar-cover" style="aspect-ratio:16/4.5;--tint:' + b.tint + '">' +
      '<img src="logo-light.svg" alt=""></div>' +
      '<div class="card-pad"><div class="row-between"><div><span class="pill teal">' + b.type + '</span> ' +
      '<span class="pill ' + (b.status === 'مفتوح الآن' ? 'ok' : 'gold') + '">' + b.status + '</span>' +
      '<h1 style="font-size:clamp(1.5rem,1.1rem+1.6vw,2.125rem);margin-block:.5rem .375rem">' + b.name + '</h1>' +
      '<span class="meta">' + icon('pin') + b.venue + ' — ' + b.city + ' · ' + b.distance + ' منك</span></div>' +
      '<div class="row"><button class="btn btn-ghost" id="fav">' + icon('heart') + 'المفضلة</button>' +
      '<a class="btn btn-gold" href="ticket.html?id=' + b.id + '">' + icon('ticket') + 'سجّل حضورك</a></div></div></div></div>' +
      '<div class="split" style="margin-block-start:1.25rem">' +
      '<div class="stack" style="--gap:1.25rem">' +
      '<section class="card card-pad"><h2 style="font-size:1.125rem">عن البازار</h2><p class="muted" style="margin-block-start:.5rem">' + b.about + '</p>' +
      '<div class="grid grid-2" style="margin-block-start:1rem">' +
      '<div class="meta">' + icon('calendar') + 'من ' + dateAr(b.start) + ' إلى ' + dateAr(b.end) + '</div>' +
      '<div class="meta">' + icon('clock') + b.hours + '</div>' +
      '<div class="meta">' + icon('users') + num(b.exhibitors) + ' عارضًا مشاركًا</div>' +
      '<div class="meta">' + icon('ticket') + 'الدخول مجاني بتأكيد الحضور</div></div></section>' +
      '<section class="card card-pad"><div class="card-head"><h2>العارضون</h2><span class="pill">' + num(exs.length) + ' عارض</span></div>' +
      '<div class="grid grid-2">' + (exs.length ? exs.map(x =>
        '<div class="row" style="gap:.75rem;padding:.75rem;border:1px solid var(--line);border-radius:14px">' +
        '<span class="offer-value" style="inline-size:2.75rem;block-size:2.75rem;font-size:.875rem;border-radius:12px;background:var(--teal-soft);color:var(--teal)">' + x.name.slice(0, 2) + '</span>' +
        '<div style="min-inline-size:0"><b style="font-size:.9375rem">' + x.name + '</b>' +
        '<div class="tiny muted">' + x.about + '</div>' +
        '<div class="tiny" style="color:var(--warn);font-weight:800">★ ' + x.rating + ' · ' + num(x.products) + ' منتجًا</div></div></div>').join('')
        : '<p class="muted">لم يُعلن العارضون بعد.</p>') + '</div></section>' +
      '<section class="card card-pad"><div class="card-head"><h2>عروض البازار</h2><a class="link-more" href="offers.html">كل العروض</a></div>' +
      '<div class="stack" style="--gap:.75rem">' + (offs.length ? offs.map(offerCard).join('') : '<p class="muted">لا عروض منشورة بعد.</p>') + '</div></section>' +
      (prods.length ? '<section><div class="card-head"><h2 style="font-size:1.125rem">من منتجات العارضين</h2><a class="link-more" href="store.html">المتجر</a></div>' +
        '<div class="grid grid-4">' + prods.map(productCard).join('') + '</div></section>' : '') +
      '</div>' +
      '<aside class="stack" style="--gap:1.25rem">' +
      '<div class="card card-pad"><h3 style="font-size:1rem">تأكيد الحضور</h3>' +
      '<p class="small muted" style="margin-block:.375rem .75rem">سجّل حضورك مسبقًا لتحصل على رمز QR، ويعرضه الموظف عند البوابة.</p>' +
      '<a class="btn btn-primary btn-block" href="ticket.html?id=' + b.id + '">' + icon('ticket') + 'احصل على تذكرتي</a>' +
      '<p class="hint" style="margin-block-start:.5rem">مجاني · يمكنك إلغاء الحضور في أي وقت</p></div>' +
      '<div class="card card-pad"><h3 style="font-size:1rem">الموقع</h3>' +
      '<div class="bazaar-cover" style="aspect-ratio:4/3;border-radius:14px;margin-block:.625rem;--tint:' + b.tint + '">' + icon('pin') + '</div>' +
      '<div class="small muted">' + b.venue + '<br>' + b.city + '</div></div>' +
      adBanner('bazaar-side', 'مساحة إعلانية في صفحة البازار') +
      '</aside></div>';
    const fav = A.el('#fav');
    if (fav) fav.onclick = () => { fav.classList.toggle('btn-ghost'); fav.classList.toggle('btn-soft'); fav.textContent = fav.classList.contains('btn-soft') ? 'في المفضلة ✓' : 'المفضلة'; };
  };

  /* --------------------------------- التذكرة --------------------------------- */
  V.ticket = function (root) {
    const b = bazaar(A.qs('id'));
    const code = 'QF-' + (88232 + Number(b.id));
    root.innerHTML =
      '<div class="row" style="justify-content:center;margin-block-end:1.25rem">' +
      '<span class="pill ok">' + icon('check') + 'تم تأكيد الحضور</span><span class="pill">تذكرة مجانية</span></div>' +
      '<div class="ticket"><div class="ticket-top">' +
      '<div class="brand-line"><img src="logo-light.svg" alt="">' + C.brand.name + '</div>' +
      '<b style="font-size:1.25rem;color:#fff">' + b.name + '</b>' +
      '<span class="small" style="color:#cfe0d8">' + dateAr(b.start) + ' · ' + b.hours + '</span>' +
      '<span class="small" style="color:#cfe0d8">' + b.venue + ' — ' + b.city + '</span></div>' +
      '<div class="ticket-perf"></div><div class="ticket-body">' +
      '<div class="qr" id="qr"></div><div class="ticket-code">' + code + '</div>' +
      '<p class="small muted">اعرض هذا الرمز عند بوابة البازار. صالح ليوم واحد ولا يُشارك.</p>' +
      '<div class="row" style="justify-content:center"><button class="btn btn-ghost btn-sm">' + icon('calendar') + 'أضف للتقويم</button>' +
      '<button class="btn btn-ghost btn-sm">' + icon('box') + 'احفظ التذكرة</button></div></div></div>' +
      '<div class="card card-pad" style="max-inline-size:27rem;margin:1.25rem auto 0"><h3 style="font-size:1rem">كيف يعمل الحضور؟</h3>' +
      '<ol class="stack" style="--gap:.75rem;margin-block-start:.75rem;padding-inline-start:1.25rem;color:var(--muted);font-size:.875rem">' +
      '<li>افتح هذه الصفحة من هاتفك عند الوصول.</li><li>يعرض الموظف الرمز بكاميرا الاستقبال فيُسجّل حضورك.</li>' +
      '<li>ستصلك رسالة تأكيد، ويظهر البازار في «تذاكري» داخل حسابك.</li></ol>' +
      '<a class="btn btn-primary btn-block" style="margin-block-start:1rem" href="bazaar.html?id=' + b.id + '">تفاصيل البازار</a></div>';
    const box = A.el('#qr');
    try {
      const qr = qrcode(0, 'M');
      qr.addData('https://example.com/t/' + code);
      qr.make();
      box.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
    } catch (e) { box.innerHTML = '<div class="small muted">QR</div>'; }
  };

  /* --------------------------------- العروض --------------------------------- */
  V.offers = function (root) {
    const kinds = ['الكل', 'خصم', 'هدية', 'باقة', 'توصيل'];
    root.innerHTML =
      '<div class="section-head" style="margin-block-start:0"><div><h2>العروض والخصومات</h2>' +
      '<p>كل ما ينشره العارضون، ساري داخل البازار وعلى المتجر حتى تاريخ الانتهاء.</p></div></div>' +
      adBanner('offers-top', 'اعرض عرضك لزوار صفحة العروض') +
      '<div class="chips" id="kinds" style="margin-block-start:1rem">' + kinds.map((k, i) =>
        '<button class="chip' + (i === 0 ? ' is-on' : '') + '" data-k="' + k + '">' + k + '</button>').join('') + '</div>' +
      '<div class="grid grid-2" id="offers" style="margin-block-start:1rem"></div>';
    function draw(kind) {
      const list = D.offers.filter(o => kind === 'الكل' || o.kind === kind);
      A.el('#offers').innerHTML = list.map(offerCard).join('') || '<p class="muted">لا عروض من هذا النوع الآن.</p>';
    }
    A.all('#kinds .chip').forEach(c => c.onclick = () => {
      A.all('#kinds .chip').forEach(x => x.classList.remove('is-on')); c.classList.add('is-on'); draw(c.dataset.k);
    });
    draw('الكل');
  };

  /* --------------------------------- المتجر --------------------------------- */
  V.store = function (root) {
    const cats = ['الكل', ...new Set(D.products.map(p => p.category))];
    root.innerHTML =
      '<div class="section-head" style="margin-block-start:0"><div><h2>متجر العارضين</h2>' +
      '<p>منتجات من عارضي البازارات، تُشحن لكل المحافظات. السعر لا يشمل الشحن ويُحسب حسب مدينتك في صفحة المنتج.</p></div>' +
      '<label class="field" style="min-inline-size:11rem"><span class="label">الترتيب</span>' +
      '<select class="select" id="sort"><option value="pop">الأكثر مبيعًا</option><option value="low">الأقل سعرًا</option><option value="high">الأعلى سعرًا</option></select></label></div>' +
      adBanner('store-top', 'إعلانك أعلى المتجر') +
      '<div class="chips" id="cats" style="margin-block-start:1rem">' + cats.map((c, i) =>
        '<button class="chip' + (i === 0 ? ' is-on' : '') + '" data-c="' + c + '">' + c + '</button>').join('') + '</div>' +
      '<div class="grid grid-4" id="grid" style="margin-block-start:1rem"></div>';
    let cat = 'الكل', sort = 'pop';
    function draw() {
      let list = D.products.filter(p => cat === 'الكل' || p.category === cat);
      list = list.sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : b.sold - a.sold);
      A.el('#grid').innerHTML = list.map(productCard).join('');
    }
    A.all('#cats .chip').forEach(c => c.onclick = () => {
      A.all('#cats .chip').forEach(x => x.classList.remove('is-on')); c.classList.add('is-on'); cat = c.dataset.c; draw();
    });
    A.el('#sort').onchange = e => { sort = e.target.value; draw(); };
    draw();
  };

  /* --------------------------------- المنتج --------------------------------- */
  V.product = function (root) {
    const p = product(A.qs('id'));
    const ex = exhibitor(p.exhibitor), b = bazaar(p.bazaar);
    const cities = C.shipping.cities;
    const related = D.products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
    root.innerHTML =
      '<a class="link-more" href="store.html" style="margin-block-end:1rem">' + icon('arrowLeft') + 'المتجر</a>' +
      '<div class="split">' +
      '<div class="stack" style="--gap:1.25rem">' +
      '<div class="card" style="padding:1rem"><div class="product-thumb" style="aspect-ratio:4/3;border-radius:14px;--tint:' + p.tint + '">' + icon(p.icon) + '</div>' +
      '<div class="row" style="margin-block-start:.75rem;gap:.5rem">' +
      [1, 2, 3, 4].map(i => '<div class="product-thumb" style="inline-size:4.5rem;aspect-ratio:1;border-radius:10px;--tint:' + p.tint + ';opacity:' + (i === 1 ? 1 : .65) + '">' + icon(p.icon) + '</div>').join('') + '</div></div>' +
      '<section class="card card-pad"><h2 style="font-size:1.125rem">تفاصيل المنتج</h2>' +
      '<p class="muted" style="margin-block-start:.5rem">' + p.name + ' من ' + ex.name + '، مصنوع يدويًا بكميات محدودة. يُعرض داخل ' + b.name + ' ويُشحن من القاهرة.</p>' +
      '<ul class="stack" style="--gap:.5rem;margin-block-start:.75rem;font-size:.875rem;color:var(--muted)">' +
      '<li>· الصناعة: يدوية — ' + p.category + '</li><li>· يُشحن خلال ' + C.shipping.days + '</li>' +
      '<li>· إمكانية الاستبدال خلال ١٤ يومًا</li><li>· العمولة والضرائب مشمولة في السعر المعروض</li></ul></section>' +
      '<section class="card card-pad"><div class="card-head"><h2 style="font-size:1.125rem">عن العارض</h2>' +
      '<a class="link-more" href="store.html">منتجات العارض</a></div>' +
      '<div class="row" style="gap:.75rem"><span class="offer-value" style="inline-size:3rem;block-size:3rem;border-radius:14px;font-size:.9375rem;background:var(--teal-soft);color:var(--teal)">' + ex.name.slice(0, 2) + '</span>' +
      '<div><b>' + ex.name + '</b><div class="small muted">' + ex.owner + ' · ★ ' + ex.rating + '</div></div></div>' +
      '<p class="small muted" style="margin-block-start:.625rem">' + ex.about + '</p></section></div>' +
      '<aside class="card card-pad" style="position:sticky;inset-block-start:5.5rem">' +
      '<h1 style="font-size:1.375rem">' + p.name + '</h1>' +
      '<div class="small muted" style="margin-block:.25rem 0">' + ex.name + ' · ' + p.category + '</div>' +
      '<div class="price" style="font-size:1.625rem;margin-block:.5rem">' + money(p.price) + (p.oldPrice ? ' <s>' + money(p.oldPrice) + '</s>' : '') + '</div>' +
      '<span class="pill ok">متوفر — ' + num(p.stock) + ' قطعة</span>' +
      '<div class="field" style="margin-block-start:1rem"><span class="label">الشحن إلى</span>' +
      '<select class="select" id="city">' + cities.map(c => '<option value="' + c.fee + '">' + c.name + ' — ' + money(c.fee) + '</option>').join('') + '</select></div>' +
      '<div class="summary" style="margin-block-start:.875rem">' +
      '<div><span>سعر المنتج</span><b>' + money(p.price) + '</b></div>' +
      '<div><span>الشحن إلى <span id="cname">' + cities[0].name + '</span></span><b id="ship">' + money(cities[0].fee) + '</b></div>' +
      '<div class="total"><span>الإجمالي</span><span id="total">' + money(p.price + cities[0].fee) + '</span></div></div>' +
      '<div class="row" style="margin-block-start:1rem;gap:.5rem"><a class="btn btn-primary" style="flex:1" href="checkout.html?id=' + p.id + '">' + icon('bag') + 'اشترِ الآن</a>' +
      '<button class="btn btn-ghost" id="favp" aria-label="المفضلة">' + icon('heart') + '</button></div>' +
      '<p class="hint" style="margin-block-start:.625rem">' + icon('truck') + ' التوصيل خلال ' + C.shipping.days + ' · شحن مجاني فوق ' + money(C.shipping.freeOver) + '</p>' +
      '</aside></div>' +
      (related.length ? '<div class="section-head"><h2 style="font-size:1.25rem">منتجات مشابهة</h2></div><div class="grid grid-4">' + related.map(productCard).join('') + '</div>' : '');
    const sel = A.el('#city');
    sel.onchange = () => {
      const fee = Number(sel.value);
      A.el('#cname').textContent = sel.options[sel.selectedIndex].text.split(' — ')[0];
      A.el('#ship').textContent = money(fee);
      A.el('#total').textContent = money(p.price + fee);
    };
  };
})();
