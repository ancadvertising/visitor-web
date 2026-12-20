/* =============================================================================
   صفحات التشغيل: لوحة العارض، إضافة منتج، لوحة الإدارة، الاستقبال، الإعلانات.
   ============================================================================= */
(function () {
  const A = window.APP, C = A.C, D = A.D;
  const { icon, money, num, dateAr, bazaar, exhibitor, product } = A;
  const V = A.VIEWS;

  const pct = n => Number(n).toLocaleString('ar-EG', { maximumFractionDigits: 2 }) + '٪';

  function tabs(root, id, panels) {
    const bar = A.el('#' + id, root);
    const btns = A.all('button', bar);
    btns.forEach(b => b.onclick = () => {
      btns.forEach(x => x.setAttribute('aria-selected', String(x === b)));
      A.all('[data-panel]', root).forEach(p => p.hidden = p.dataset.panel !== b.dataset.t);
    });
  }

  /* ------------------------------- لوحة العارض ------------------------------- */
  V.exhibitor = function (root) {
    const ex = D.exhibitors[0];
    const gross = D.orders.filter(o => o.status !== 'ملغي').reduce((s, o) => s + o.total, 0);
    const commission = Math.max(C.commission.minFee, Math.round(gross * C.commission.percent / 100));
    const payFee = Math.round(gross * C.payment.percent / 100) + C.payment.fixed;
    const net = gross - commission - payFee;
    root.innerHTML =
      '<div class="row-between" style="margin-block-end:1rem"><div><h1 style="font-size:clamp(1.375rem,1.1rem + 1vw,1.75rem)">لوحة العارض</h1>' +
      '<p class="small muted">' + ex.name + ' · ' + ex.owner + ' · بازار القاهرة الدولي</p>' +
      '<span class="pill teal" style="margin-block-start:.4rem">' + icon('user') + 'داخل بحساب إيفنتا</span></div>' +
      '<div class="row"><a class="btn btn-ghost" href="store.html">' + icon('store') + 'متجري</a>' +
      '<a class="btn btn-primary" href="exhibitor-product.html">' + icon('plus') + 'أضف منتجًا</a></div></div>' +
      '<div class="kpis">' +
      '<div class="card kpi"><small>مبيعات الشهر</small><strong>' + money(gross) + '</strong><span class="trend">+١٢٪ عن الشهر الماضي</span></div>' +
      '<div class="card kpi"><small>الطلبات</small><strong>' + num(D.orders.length) + '</strong><span class="tiny muted">٢ قيد التجهيز</span></div>' +
      '<div class="card kpi"><small>عمولة الموقع (' + pct(C.commission.percent) + ')</small><strong>' + money(commission) + '</strong><span class="tiny muted">تُخصم تلقائيًا</span></div>' +
      '<div class="card kpi"><small>صافي مستحقاتك</small><strong>' + money(net) + '</strong><span class="tiny muted">تحويل يوم ' + C.commission.payoutDay + '</span></div></div>' +
      '<section class="card card-pad" style="margin-block-start:1.25rem">' +
      '<div class="tabs" role="tablist" id="ex-tabs">' +
      [['products', 'منتجاتي'], ['orders', 'طلباتي'], ['offers', 'عروضي'], ['earnings', 'أرباحي']].map(([k, l], i) =>
        '<button role="tab" aria-selected="' + (i === 0) + '" data-t="' + k + '">' + l + '</button>').join('') + '</div>' +
      '<div data-panel="products" style="margin-block-start:1rem"><div class="table-wrap"><table><thead><tr><th>المنتج</th><th>السعر</th><th>المخزون</th><th>مبيعات</th><th>الحالة</th></tr></thead><tbody>' +
      D.products.filter(p => p.exhibitor === ex.id).map(p => '<tr><td>' + p.name + '</td><td>' + money(p.price) + '</td><td>' + num(p.stock) + '</td><td>' + num(p.sold) + '</td><td><span class="pill ' + (p.stock > 5 ? 'ok' : 'warn') + '">' + (p.stock > 5 ? 'معروض' : 'كمية قليلة') + '</span></td></tr>').join('') +
      '</tbody></table></div></div>' +
      '<div data-panel="orders" hidden style="margin-block-start:1rem"><div class="table-wrap"><table><thead><tr><th>الطلب</th><th>العميل</th><th>المدينة</th><th>الإجمالي</th><th>الحالة</th></tr></thead><tbody>' +
      D.orders.map(o => '<tr><td>' + o.id + '</td><td>' + o.buyer + '</td><td>' + o.city + '</td><td>' + money(o.total) + '</td><td><span class="pill ' + (o.status === 'تم التسليم' ? 'ok' : o.status === 'ملغي' ? 'bad' : 'warn') + '">' + o.status + '</span></td></tr>').join('') +
      '</tbody></table></div></div>' +
      '<div data-panel="offers" hidden style="margin-block-start:1rem"><div class="grid grid-2">' +
      D.offers.filter(o => o.exhibitor === ex.id).map(o => '<div class="card card-pad"><div class="row-between"><span class="pill gold">' + o.kind + ' ' + o.value + '</span>' +
        '<span class="tiny muted">حتى ' + o.until + '</span></div><b style="display:block;margin-block:.5rem .125rem">' + o.title + '</b>' +
        '<p class="tiny muted">' + o.terms + '</p></div>').join('') +
      '<a class="card card-pad" href="offers.html" style="display:grid;place-items:center;border-style:dashed;color:var(--teal);font-weight:800">+ أنشئ عرضًا جديدًا</a></div></div>' +
      '<div data-panel="earnings" hidden style="margin-block-start:1rem">' +
      '<div class="summary card card-pad"><div><span>إجمالي المبيعات</span><b>' + money(gross) + '</b></div>' +
      '<div><span>عمولة الموقع ' + pct(C.commission.percent) + '</span><b>− ' + money(commission) + '</b></div>' +
      '<div><span>رسوم بوابة الدفع ' + pct(C.payment.percent) + ' + ' + money(C.payment.fixed) + '</span><b>− ' + money(payFee) + '</b></div>' +
      '<div class="total"><span>الصافي المستحق</span><span>' + money(net) + '</span></div></div>' +
      '<div class="table-wrap" style="margin-block-start:1rem"><table><thead><tr><th>التحويل</th><th>الفترة</th><th>المبلغ</th><th>الحالة</th></tr></thead><tbody>' +
      '<tr><td>TR-2210</td><td>٧–١٣ ديسمبر</td><td>' + money(Math.round(net * .6)) + '</td><td><span class="pill ok">تم</span></td></tr>' +
      '<tr><td>TR-2204</td><td>٣٠ نوفمبر – ٦ ديسمبر</td><td>' + money(Math.round(net * .4)) + '</td><td><span class="pill ok">تم</span></td></tr>' +
      '<tr><td>TR-2216</td><td>١٤–٢٠ ديسمبر</td><td>' + money(Math.round(net * .3)) + '</td><td><span class="pill warn">قيد التنفيذ</span></td></tr>' +
      '</tbody></table></div></div></section>';
    tabs(root, 'ex-tabs');
  };

  /* ------------------------------ إضافة منتج ------------------------------ */
  V['exhibitor-product'] = function (root) {
    root.innerHTML =
      '<a class="link-more" href="exhibitor.html" style="margin-block-end:1rem">' + icon('arrowLeft') + 'لوحة العارض</a>' +
      '<div class="split"><section class="card card-pad"><h1 style="font-size:1.375rem">إضافة منتج جديد</h1>' +
      '<p class="small muted" style="margin-block:.25rem 1rem">المنتج يظهر في متجر سوق إفنتا التابع للبازار مباشرة بعد الحفظ، ولا يظهر في إيفنتا.</p>' +
      '<div class="form-grid">' +
      '<label class="field wide"><span class="label">اسم المنتج</span><input class="input" placeholder="مثال: طقم فناجين فخار يدوي"></label>' +
      '<label class="field"><span class="label">الفئة</span><select class="select">' + C.content.interestOptions.map(i => '<option>' + i + '</option>').join('') + '</select></label>' +
      '<label class="field"><span class="label">السعر (' + C.currency.symbol + ')</span><input class="input" inputmode="numeric" placeholder="420"></label>' +
      '<label class="field"><span class="label">الكمية المتاحة</span><input class="input" inputmode="numeric" placeholder="24"></label>' +
      '<label class="field"><span class="label">حالة المنتج</span><select class="select"><option>جديد</option><option>مستعمل بحالة ممتازة</option><option>صناعة يدوية</option></select></label>' +
      '<label class="field wide"><span class="label">الوصف</span><textarea class="textarea" placeholder="اكتب وصفًا قصيرًا للمنتج وخامته ومقاساته."></textarea></label>' +
      '<div class="field wide"><span class="label">الصور</span>' +
      '<div class="card card-pad" style="border-style:dashed;text-align:center;color:var(--muted);box-shadow:none">' +
      '<div style="font-size:1.5rem">' + icon('box') + '</div><b class="small">اسحب الصور هنا أو اضغط للاختيار</b>' +
      '<p class="tiny">حتى ٥ صور، JPG أو PNG، بحد أقصى ٥ ميجابايت للصورة</p></div></div>' +
      '<div class="field wide"><label class="switch"><input type="checkbox" checked> إضافة عرض ترويجي على المنتج</label></div></div>' +
      '<div class="row" style="margin-block-start:1.25rem"><button class="btn btn-primary" id="save-p">حفظ ونشر</button>' +
      '<a class="btn btn-ghost" href="exhibitor.html">إلغاء</a></div></section>' +
      '<aside class="stack" style="--gap:1rem"><div class="card card-pad"><h3 style="font-size:1rem">ما سيحصل عليه العميل</h3>' +
      '<div class="summary" style="margin-block-start:.75rem"><div><span>سعر المنتج</span><b>٤٢٠ ' + C.currency.symbol + '</b></div>' +
      '<div><span>الشحن للقاهرة</span><b>' + money(C.shipping.cities[0].fee) + '</b></div>' +
      '<div class="total"><span>الإجمالي</span><span>' + money(420 + C.shipping.cities[0].fee) + '</span></div></div>' +
      '<p class="hint" style="margin-block-start:.5rem">الشحن يُحسب حسب مدينة العميل من جدول الشحن في الإعدادات.</p></div>' +
      '<div class="card card-pad"><h3 style="font-size:1rem">عمولتك</h3>' +
      '<div class="summary" style="margin-block-start:.75rem"><div><span>عمولة الموقع</span><b>' + pct(C.commission.percent) + '</b></div>' +
      '<div><span>رسوم الدفع</span><b>' + pct(C.payment.percent) + ' + ' + money(C.payment.fixed) + '</b></div>' +
      '<div class="total"><span>صافي كل قطعة</span><span>' + money(Math.round(420 - 42 - (420 * C.payment.percent / 100) - C.payment.fixed)) + '</span></div></div></div>' +
      '</aside></div>';
    const save = A.el('#save-p');
    if (save) save.onclick = () => { save.textContent = 'تم الحفظ ✓'; save.classList.add('btn-gold'); save.classList.remove('btn-primary'); };
  };

  /* ------------------------------- لوحة الإدارة ------------------------------- */
  V.admin = function (root) {
    const gross = D.orders.filter(o => o.status !== 'ملغي').reduce((s, o) => s + o.total, 0);
    const commission = Math.round(gross * C.commission.percent / 100);
    root.innerHTML =
      '<div class="row-between" style="margin-block-end:1rem"><div><h1 style="font-size:clamp(1.375rem,1.1rem + 1vw,1.75rem)">لوحة الإدارة</h1>' +
      '<p class="small muted">' + C.brand.name + ' · إدارة الإعلانات والعمولة والإعدادات، ومتابعة البازارات المستوردة من إيفنتا</p></div>' +
      '<span class="pill teal">الإصدار التجريبي</span></div>' +
      '<div class="kpis">' +
      '<div class="card kpi"><small>بازارات نشطة</small><strong>' + num(D.bazaars.length) + '</strong><span class="tiny muted">٢ تفتح هذا الأسبوع</span></div>' +
      '<div class="card kpi"><small>العارضون</small><strong>' + num(D.exhibitors.length) + '</strong><span class="tiny muted">+٣ جدد</span></div>' +
      '<div class="card kpi"><small>مبيعات المتجر</small><strong>' + money(gross) + '</strong><span class="trend">+١٨٪</span></div>' +
      '<div class="card kpi"><small>عمولة الموقع</small><strong>' + money(commission) + '</strong><span class="tiny muted">' + pct(C.commission.percent) + ' من كل بيع</span></div></div>' +
      '<div class="grid grid-2" style="margin-block-start:1.25rem">' +
      '<section class="card card-pad"><div class="row-between"><b>يُدار من هنا</b><span class="pill ok">تحكم كامل</span></div>' +
      '<ul class="stack" style="--gap:.4rem;margin-block-start:.75rem;font-size:.875rem;color:var(--muted)">' +
      '<li>· الإعلانات والمساحات وبيعها.</li><li>· العمولة ورسوم بوابة الدفع.</li><li>· الشحن وإعدادات سوق إفنتا.</li></ul></section>' +
      '<section class="card card-pad"><div class="row-between"><b>يُدار في إيفنتا</b><span class="pill gold">' + icon('lock') + 'قراءة فقط</span></div>' +
      '<p class="small muted" style="margin-block:.75rem 0 0">البازارات والعارضون وحساباتهم تُدار في إيفنتا. سوق إفنتا يستورد البازارات النشطة ويعرضها فقط، ولا يضيف بازارًا ولا يعدّله ولا يحذفه.</p></section></div>' +
      '<section class="card card-pad" style="margin-block-start:1.25rem">' +
      '<div class="tabs" role="tablist" id="ad-tabs">' +
      [['bazaars', 'البازارات'], ['exhibitors', 'العارضون'], ['ads', 'الإعلانات والمساحات'], ['payouts', 'العمولات والتحويلات'], ['settings', 'الإعدادات']].map(([k, l], i) =>
        '<button role="tab" aria-selected="' + (i === 0) + '" data-t="' + k + '">' + l + '</button>').join('') + '</div>' +
      '<div data-panel="bazaars" style="margin-block-start:1rem">' +
      '<div class="row-between" style="margin-block-end:.75rem"><p class="small muted">' + icon('lock', 'inline-ico') + 'مستوردة من إيفنتا — عرض فقط، بدون إضافة أو تعديل. آخر استيراد: اليوم ٦:٤٠ م.</p>' +
      '<span class="pill">' + num(D.bazaars.length) + ' بازار نشط</span></div>' +
      '<div class="table-wrap"><table><thead><tr><th>البازار</th><th>المدينة</th><th>التواريخ</th><th>العارضون</th><th>الحالة</th><th>المصدر</th></tr></thead><tbody>' +
      D.bazaars.map(b => '<tr><td>' + b.name + '</td><td>' + b.city + '</td><td>' + dateAr(b.start) + '</td><td>' + num(b.exhibitors) + '</td><td><span class="pill ' + (b.status === 'مفتوح الآن' ? 'ok' : 'gold') + '">' + b.status + '</span></td><td><span class="pill">إيفنتا</span></td></tr>').join('') +
      '</tbody></table></div></div>' +
      '<div data-panel="exhibitors" hidden style="margin-block-start:1rem">' +
      '<div class="row-between" style="margin-block-end:.75rem"><p class="small muted">' + icon('lock', 'inline-ico') + 'بيانات العارضين من إيفنتا — عرض فقط. العارض يدخل بنفس بيانات صفحته على إيفنتا.</p>' +
      '<span class="pill">' + num(D.exhibitors.length) + ' عارضًا</span></div>' +
      '<div class="table-wrap"><table><thead><tr><th>العارض</th><th>المالك</th><th>البازار</th><th>المنتجات</th><th>التقييم</th><th>الدخول</th></tr></thead><tbody>' +
      D.exhibitors.map(x => '<tr><td>' + x.name + '</td><td>' + x.owner + '</td><td>' + bazaar(x.bazaar).name + '</td><td>' + num(x.products) + '</td><td>★ ' + x.rating + '</td><td><span class="pill teal">حساب إيفنتا</span></td></tr>').join('') +
      '</tbody></table></div></div>' +
      '<div data-panel="ads" hidden style="margin-block-start:1rem">' +
      '<p class="small muted" style="margin-block-end:.75rem">مساحات سوق إفنتا — تُدار من هنا: تبيعها وتحدد أسعارها وتتابع الحجوزات.</p>' +
      '<div class="grid grid-2">' +
      C.ads.slots.map(s => '<div class="card card-pad"><div class="row-between"><b>' + s.name + '</b><span class="pill teal">' + money(s.price) + '</span></div>' +
        '<div class="tiny muted" style="margin-block:.25rem 0">' + s.size + ' · ' + s.note + '</div>' +
        '<div class="row" style="gap:.375rem;margin-block-start:.5rem">' +
        (D.ads.find(a => a.slot === s.id) ? '<span class="pill warn">محجوز</span>' : '<span class="pill ok">متاح</span>') +
        '<a class="link-more" href="advertise.html">صفحة البيع</a></div></div>').join('') + '</div>' +
      '<div class="table-wrap" style="margin-block-start:1rem"><table><thead><tr><th>المساحة</th><th>المعلن</th><th>حتى</th><th>الحالة</th></tr></thead><tbody>' +
      D.ads.map(a => '<tr><td>' + (C.ads.slots.find(s => s.id === a.slot) || {}).name + '</td><td>' + a.advertiser + '</td><td>' + a.until + '</td><td><span class="pill ' + (a.status === 'نشط' ? 'ok' : 'warn') + '">' + a.status + '</span></td></tr>').join('') +
      '</tbody></table></div></div>' +
      '<div data-panel="payouts" hidden style="margin-block-start:1rem"><div class="table-wrap"><table><thead><tr><th>العارض</th><th>إجمالي المبيعات</th><th>العمولة</th><th>الصافي</th><th>التحويل</th></tr></thead><tbody>' +
      D.exhibitors.map((x, i) => { const g = 4200 + i * 1350, c = Math.round(g * C.commission.percent / 100);
        return '<tr><td>' + x.name + '</td><td>' + money(g) + '</td><td>' + money(c) + '</td><td>' + money(g - c) + '</td><td><span class="pill ' + (i % 2 ? 'warn' : 'ok') + '">' + (i % 2 ? 'قيد التنفيذ' : 'تم') + '</span></td></tr>'; }).join('') +
      '</tbody></table></div>' +
      '<p class="hint" style="margin-block-start:.75rem">التحويلات تُنفَّذ يوم ' + C.commission.payoutDay + ' من كل أسبوع بعد خصم العمولة ورسوم بوابة الدفع.</p></div>' +
      '<div data-panel="settings" hidden style="margin-block-start:1rem"><div class="grid grid-2">' +
      '<div class="card card-pad"><b>العمولة ورسوم الدفع</b>' +
      '<div class="summary" style="margin-block-start:.75rem"><div><span>عمولة الموقع</span><b>' + pct(C.commission.percent) + '</b></div>' +
      '<div><span>الحد الأدنى للعمولة</span><b>' + money(C.commission.minFee) + '</b></div>' +
      '<div><span>رسوم بوابة الدفع</span><b>' + pct(C.payment.percent) + ' + ' + money(C.payment.fixed) + '</b></div>' +
      '<div><span>بوابة الدفع</span><b>' + C.payment.provider + '</b></div></div></div>' +
      '<div class="card card-pad"><b>الشحن</b>' +
      '<div class="summary" style="margin-block-start:.75rem"><div><span>عدد المدن</span><b>' + num(C.shipping.cities.length) + '</b></div>' +
      '<div><span>أقل سعر</span><b>' + money(Math.min(...C.shipping.cities.map(c => c.fee))) + '</b></div>' +
      '<div><span>أعلى سعر</span><b>' + money(Math.max(...C.shipping.cities.map(c => c.fee))) + '</b></div>' +
      '<div><span>شحن مجاني فوق</span><b>' + money(C.shipping.freeOver) + '</b></div></div></div></div>' +
      '<div class="card card-pad" style="margin-block-start:1rem"><b>كل هذه القيم تُعدَّل من ملف واحد</b>' +
      '<p class="small muted" style="margin-block:.375rem 0">الاسم والشعار والعمولة ورسوم الدفع وجدول الشحن وأسعار الإعلانات والعملة — كلها في <code>config.js</code>، ولا تحتاج لمس أي كود آخر.</p>' +
      '<p class="small muted" style="margin-block:.5rem 0 0">بيانات البازارات والعارضين لا تُعدّل هنا؛ مصدرها إيفنتا وتصل مستوردة للعرض فقط.</p></div></div>' +
      '</section>';
    tabs(root, 'ad-tabs');
  };

  /* -------------------------------- الاستقبال -------------------------------- */
  V.reception = function (root) {
    root.innerHTML =
      '<div class="row-between" style="margin-block-end:1rem"><div><h1 style="font-size:clamp(1.375rem,1.1rem + 1vw,1.75rem)">الاستقبال وتسجيل الحضور</h1>' +
      '<p class="small muted">بازار القاهرة الدولي · قاعة النيل · اليوم</p></div>' +
      '<span class="pill ok">' + icon('scan') + 'الكاميرا جاهزة</span></div>' +
      '<div class="split"><div class="stack" style="--gap:1.25rem">' +
      '<section class="card card-pad"><div class="scanner"><div class="frame"><span></span><span></span><span></span><span></span></div>' +
      '<div class="beam"></div><span class="scan-note">وجّه رمز QR داخل الإطار</span></div>' +
      '<div class="row" style="margin-block-start:1rem;gap:.5rem"><input class="input" id="code" placeholder="أو أدخل كود التذكرة: QF-88231" style="flex:1">' +
      '<button class="btn btn-primary" id="check">تحقق</button></div>' +
      '<div id="result" style="margin-block-start:.875rem"></div></section>' +
      '<section class="card card-pad"><div class="card-head"><h2 style="font-size:1.0625rem">آخر عمليات التسجيل</h2>' +
      '<span class="pill">' + num(D.attendance.length) + ' اليوم</span></div>' +
      '<div class="table-wrap"><table><thead><tr><th>الكود</th><th>الاسم</th><th>الوقت</th><th>الحالة</th></tr></thead><tbody>' +
      D.attendance.map(a => '<tr><td>' + a.code + '</td><td>' + a.name + '</td><td>' + a.at + '</td><td><span class="pill ' + (a.status === 'صالح' ? 'ok' : 'warn') + '">' + a.status + '</span></td></tr>').join('') +
      '</tbody></table></div></section></div>' +
      '<aside class="stack" style="--gap:1rem">' +
      '<div class="card kpi"><small>حضور اليوم</small><strong>٣٤٨</strong><span class="tiny muted">من ٥١٠ مسجلين</span></div>' +
      '<div class="card kpi"><small>آخر ساعة</small><strong>٦٢</strong><span class="trend">+٩ عن الساعة السابقة</span></div>' +
      '<div class="card card-pad"><h3 style="font-size:1rem">تعليمات سريعة</h3>' +
      '<ul class="stack" style="--gap:.5rem;margin-block-start:.625rem;font-size:.875rem;color:var(--muted)">' +
      '<li>· الرمز صالح ليوم البازار فقط.</li><li>· إذا ظهر «مستخدم سابقًا» وجّه الزائر لمكتب الاستعلامات.</li>' +
      '<li>· التسجيل اليدوي متاح عند تعذّر قراءة الرمز.</li></ul></div></aside></div>';
    const out = A.el('#result');
    A.el('#check').onclick = () => {
      const code = (A.el('#code').value || '').trim();
      const ok = /^QF-\d{5}$/.test(code);
      out.innerHTML = ok
        ? '<div class="scan-result ok"><b style="color:var(--ok)">' + icon('check') + ' تذكرة صالحة</b>' +
          '<div class="small">سارة إبراهيم · بازار القاهرة الدولي · تذكرة مجانية</div>' +
          '<div class="tiny muted">تم تسجيل الحضور الساعة ٦:٢٤ م</div></div>'
        : '<div class="scan-result bad"><b style="color:var(--bad)">' + icon('x') + ' كود غير صالح</b>' +
          '<div class="small">تأكد من الكود أو امسح الرمز مرة أخرى.</div></div>';
    };
  };

  /* -------------------------------- الإعلانات -------------------------------- */
  V.advertise = function (root) {
    const slots = C.ads.slots;
    root.innerHTML =
      '<section class="hero"><h1>أعلن على ' + C.brand.name + '</h1>' +
      '<p>زوار يبحثون عن منتجات يشترونها فعلًا. مساحات محدودة داخل الصفحات الأكثر زيارة، وأسعار واضحة بدون مزايدة.</p>' +
      '<div class="hero-actions"><a class="btn btn-gold" href="#slots">الأسعار والمساحات</a>' +
      '<a class="btn btn-ghost" href="#book">احجز الآن</a></div></section>' +
      '<div class="kpis" style="margin-block-start:1.25rem">' +
      '<div class="card kpi"><small>زيارات شهرية</small><strong>٤٢٬٠٠٠</strong><span class="tiny muted">متصفحات فريدة</span></div>' +
      '<div class="card kpi"><small>نسبة النقر</small><strong>٣٫٨٪</strong><span class="trend">أعلى من متوسط السوق</span></div>' +
      '<div class="card kpi"><small>مدة الزيارة</small><strong>٤:١٠</strong><span class="tiny muted">دقيقة</span></div>' +
      '<div class="card kpi"><small>معدل الشراء</small><strong>٦٫٢٪</strong><span class="tiny muted">من الزوار</span></div></div>' +
      '<div class="section-head" id="slots"><div><h2>المساحات والأسعار</h2><p>' + C.ads.currencyNote + ' · تُحجز لمدة شهر وتُدار من لوحة الإدارة.</p></div></div>' +
      '<div class="grid grid-3">' + slots.map(s => '<div class="card card-pad"><div class="row-between"><span class="pill gold">' + s.size + '</span>' +
        '<b style="color:var(--teal)">' + money(s.price) + '</b></div><h3 style="font-size:1rem;margin-block:.5rem .25rem">' + s.name + '</h3>' +
        '<p class="small muted">' + s.note + '</p>' +
        '<a class="btn btn-soft btn-sm" style="margin-block-start:.75rem" href="#book">احجز هذه المساحة</a></div>').join('') + '</div>' +
      '<div class="split" style="margin-block-start:2rem"><section class="card card-pad" id="book"><h2 style="font-size:1.25rem">طلب حجز مساحة</h2>' +
      '<p class="small muted" style="margin-block:.25rem 1rem">نراجع الطلب ونجهز التصميم خلال يوم عمل.</p>' +
      '<div class="form-grid"><label class="field"><span class="label">اسم العلامة</span><input class="input" placeholder="بيت الطين"></label>' +
      '<label class="field"><span class="label">الهاتف</span><input class="input" placeholder="01xxxxxxxxx"></label>' +
      '<label class="field"><span class="label">المساحة</span><select class="select">' + slots.map(s => '<option>' + s.name + ' — ' + money(s.price) + '</option>').join('') + '</select></label>' +
      '<label class="field"><span class="label">مدة الحجز</span><select class="select"><option>شهر</option><option>٣ أشهر (−١٠٪)</option><option>٦ أشهر (−١٥٪)</option></select></label>' +
      '<label class="field wide"><span class="label">رابط التصميم أو ملاحظات</span><textarea class="textarea" placeholder="ارفع صورة البانر أو أرسل مقاسه."></textarea></label></div>' +
      '<button class="btn btn-primary" style="margin-block-start:1rem" id="book-go">إرسال الطلب</button></section>' +
      '<aside class="card card-pad"><h3 style="font-size:1rem">لماذا ' + C.brand.name + '؟</h3>' +
      '<ul class="stack" style="--gap:.625rem;margin-block-start:.75rem;font-size:.875rem;color:var(--muted)">' +
      '<li>· زائر يبحث عن شراء منتج محدد، لا تصفح عابر.</li>' +
      '<li>· إعلانك يظهر داخل بازار مرتبط باهتمام الزائر.</li>' +
      '<li>· تقرير أداء أسبوعي: مشاهدات ونقرات.</li>' +
      '<li>· تصميم البانر متاح من فريقنا داخل نفس السعر.</li></ul>' +
      '<div class="card card-pad" style="margin-block-start:1rem;background:var(--gold-soft);border-color:#ecd48a"><b>عرض الإطلاق</b>' +
      '<p class="small" style="margin-block:.25rem 0">احجز ٣ مساحات واحصل على الرابعة مجانًا.</p></div></aside></div>';
    const go = A.el('#book-go');
    if (go) go.onclick = () => { go.textContent = 'تم إرسال الطلب ✓'; go.classList.add('btn-gold'); go.classList.remove('btn-primary'); };
  };
})();
