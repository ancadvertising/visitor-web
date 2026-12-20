/* =============================================================================
   صفحات الشراء والحساب: إتمام الشراء، الحساب، المفضلة.
   ============================================================================= */
(function () {
  const A = window.APP, C = A.C, D = A.D;
  const { icon, money, num, dateAr, bazaar, exhibitor, product } = A;
  const V = A.VIEWS;

  /* ------------------------------ إتمام الشراء ------------------------------ */
  V.checkout = function (root) {
    const p = product(A.qs('id'));
    const cities = C.shipping.cities;
    const methods = C.payment.methods;
    root.innerHTML =
      '<a class="link-more" href="product.html?id=' + p.id + '" style="margin-block-end:1rem">' + icon('arrowLeft') + 'رجوع للمنتج</a>' +
      '<div class="row" style="gap:.5rem;margin-block-end:1rem">' +
      ['السلة', 'البيانات', 'الدفع'].map((s, i) => '<span class="pill ' + (i === 0 ? 'teal' : '') + '">' + num(i + 1) + '. ' + s + '</span>').join('') + '</div>' +
      '<div class="split"><div class="stack" style="--gap:1.25rem">' +
      '<section class="card card-pad"><h2 style="font-size:1.125rem">بيانات التوصيل</h2>' +
      '<div class="form-grid" style="margin-block-start:1rem">' +
      '<label class="field"><span class="label">الاسم بالكامل</span><input class="input" value="سارة إبراهيم"></label>' +
      '<label class="field"><span class="label">رقم الهاتف</span><input class="input" inputmode="tel" value="0100 000 0000"></label>' +
      '<label class="field wide"><span class="label">العنوان</span><input class="input" value="٦ شارع مصطفى النحاس، مدينة نصر"></label>' +
      '<label class="field"><span class="label">المدينة</span><select class="select" id="co-city">' + cities.map(c => '<option value="' + c.fee + '">' + c.name + '</option>').join('') + '</select></label>' +
      '<label class="field"><span class="label">ملاحظات (اختياري)</span><input class="input" placeholder="رقم الدور أو علامة مميزة"></label>' +
      '</div></section>' +
      '<section class="card card-pad"><h2 style="font-size:1.125rem">طريقة الدفع</h2>' +
      '<div class="stack" style="--gap:.5rem;margin-block-start:.75rem">' +
      methods.map((m, i) => '<label class="row" style="gap:.625rem;padding:.75rem;border:1px solid ' + (i === 0 ? 'var(--teal)' : 'var(--line)') + ';border-radius:12px;cursor:pointer">' +
        '<input type="radio" name="pay" value="' + m + '"' + (i === 0 ? ' checked' : '') + '>' +
        '<span style="font-weight:800;font-size:.9375rem">' + m + '</span>' +
        (i === methods.length - 1 ? '<span class="pill warn" style="margin-inline-start:auto">+' + money(C.shipping.codFee) + '</span>' : '') + '</label>').join('') +
      '</div>' +
      '<p class="hint" style="margin-block-start:.75rem">الدفع مؤمّن عبر ' + C.payment.provider + '. لا نحتفظ ببيانات البطاقة.</p></section>' +
      '</div>' +
      '<aside class="card card-pad" style="position:sticky;inset-block-start:5.5rem"><h2 style="font-size:1.0625rem">ملخص الطلب</h2>' +
      '<div class="row" style="gap:.75rem;margin-block:.875rem">' +
      '<div class="product-thumb" style="inline-size:4rem;aspect-ratio:1;border-radius:10px;--tint:' + p.tint + '">' + icon(p.icon) + '</div>' +
      '<div style="min-inline-size:0"><b style="font-size:.9375rem">' + p.name + '</b>' +
      '<div class="tiny muted">' + exhibitor(p.exhibitor).name + ' · قطعة واحدة</div></div></div>' +
      '<div class="summary"><div><span>المنتج</span><b>' + money(p.price) + '</b></div>' +
      '<div><span>الشحن إلى <span id="co-cname">' + cities[0].name + '</span></span><b id="co-ship">' + money(cities[0].fee) + '</b></div>' +
      '<div id="cod-row" hidden><span>الدفع عند الاستلام</span><b>' + money(C.shipping.codFee) + '</b></div>' +
      '<div class="total"><span>الإجمالي</span><span id="co-total">' + money(p.price + cities[0].fee) + '</span></div></div>' +
      '<button class="btn btn-primary btn-block" style="margin-block-start:1rem" id="pay">' + icon('card') + 'تأكيد الدفع</button>' +
      '<p class="hint" style="margin-block-start:.625rem">بالمتابعة أنت توافق على شروط الاستخدام وسياسة الاستبدال.</p></aside></div>';

    const sel = A.el('#co-city');
    let cod = false;
    function refresh() {
      const fee = Number(sel.value);
      const extra = cod ? C.shipping.codFee : 0;
      A.el('#co-cname').textContent = sel.options[sel.selectedIndex].text;
      A.el('#co-ship').textContent = money(fee);
      A.el('#cod-row').hidden = !cod;
      A.el('#co-total').textContent = money(p.price + fee + extra);
    }
    sel.onchange = refresh;
    A.all('input[name="pay"]').forEach(r => r.onchange = () => {
      cod = r.value === C.payment.methods[C.payment.methods.length - 1] && r.checked;
      A.all('input[name="pay"]').forEach(x => x.closest('label').style.borderColor = x.checked ? 'var(--teal)' : 'var(--line)');
      refresh();
    });
    A.el('#pay').onclick = () => {
      const order = 'QF-' + (1050 + p.id);
      root.innerHTML = '<div class="card card-pad" style="max-inline-size:34rem;margin-inline:auto;text-align:center">' +
        '<div class="offer-value" style="margin-inline:auto;background:var(--ok-bg);color:var(--ok)">' + icon('check') + '</div>' +
        '<h1 style="font-size:1.375rem;margin-block:1rem .25rem">تم استلام طلبك</h1>' +
        '<p class="muted small">رقم الطلب <b>' + order + '</b> — سيصلك تأكيد على الهاتف، ويتابع العارض التجهيز.</p>' +
        '<div class="summary" style="margin-block-start:1.25rem;text-align:start">' +
        '<div><span>المنتج</span><b>' + p.name + '</b></div>' +
        '<div><span>التوصيل</span><b>' + C.shipping.days + '</b></div>' +
        '<div><span>الإجمالي المدفوع</span><b>' + A.el('#co-total') ? A.el('#co-total').textContent : money(p.price) + '</b></div></div>' +
        '<div class="row" style="justify-content:center;margin-block-start:1.25rem">' +
        '<a class="btn btn-primary" href="account.html">تتبع الطلب</a><a class="btn btn-ghost" href="store.html">متابعة التسوق</a></div></div>';
    };
    refresh();
  };

  /* --------------------------------- الحساب --------------------------------- */
  V.account = function (root) {
    const interests = C.content.interestOptions;
    const orders = D.orders.slice(0, 3);
    root.innerHTML =
      '<div class="grid grid-2">' +
      '<section class="card card-pad" id="exhibitor-login"><div class="row" style="gap:.5rem"><span class="pill teal">' + icon('store') + 'حساب إيفنتا</span></div>' +
      '<h2 style="font-size:1.25rem;margin-block:.75rem .25rem">دخول العارضين</h2>' +
      '<p class="small muted">سجّل الدخول ببيانات حسابك على إيفنتا. لا حاجة لإنشاء حساب جديد هنا.</p>' +
      '<div class="stack" style="--gap:.875rem;margin-block-start:1rem">' +
      '<label class="field"><span class="label">بريد إيفنتا أو رقم الهاتف</span><input class="input" placeholder="name@mail.com"></label>' +
      '<label class="field"><span class="label">كلمة مرور إيفنتا</span><input class="input" type="password" placeholder="••••••••"></label>' +
      '<button class="btn btn-primary btn-block">الدخول بحساب إيفنتا</button>' +
      '<p class="hint" style="text-align:center">منتجاتك وطلباتك وعروضك تظهر هنا بعد الدخول. حسابك وإدارة بازارك تبقى في إيفنتا.</p></div></section>' +
      '<section class="card card-pad" id="visitor-login"><div class="row" style="gap:.5rem"><span class="pill">' + icon('user') + 'حساب سوق إفنتا</span></div>' +
      '<h2 style="font-size:1.25rem;margin-block:.75rem .25rem">دخول الزوار</h2>' +
      '<p class="small muted">حسابك على سوق إفنتا لمتابعة تذاكرك وطلباتك ومفضلتك.</p>' +
      '<div class="stack" style="--gap:.875rem;margin-block-start:1rem">' +
      '<label class="field"><span class="label">رقم الهاتف أو البريد</span><input class="input" placeholder="01xxxxxxxxx"></label>' +
      '<label class="field"><span class="label">كلمة المرور</span><input class="input" type="password" placeholder="••••••••"></label>' +
      '<button class="btn btn-primary btn-block">دخول</button>' +
      '<p class="hint" style="text-align:center">ليس لديك حساب؟ <a href="#signup" style="color:var(--teal);font-weight:800">أنشئ حسابًا</a></p></div></section></div>' +
      '<section class="card card-pad" id="signup" style="margin-block-start:1.25rem"><div class="card-head"><h2 style="font-size:1.25rem">حساب زائر جديد</h2><span class="pill">على سوق إفنتا</span></div>' +
      '<p class="small muted" style="margin-block:.25rem 1rem">حساب الزائر يُنشأ هنا على سوق إفنتا. اختر اهتماماتك لنقترح بازارات وعروضًا تناسبك.</p>' +
      '<div class="form-grid">' +
      '<label class="field"><span class="label">الاسم</span><input class="input" placeholder="الاسم بالكامل"></label>' +
      '<label class="field"><span class="label">الهاتف</span><input class="input" placeholder="01xxxxxxxxx"></label>' +
      '<label class="field wide"><span class="label">البريد الإلكتروني</span><input class="input" type="email" placeholder="name@mail.com"></label>' +
      '<label class="field wide"><span class="label">كلمة المرور</span><input class="input" type="password" placeholder="٨ أحرف على الأقل"></label></div>' +
      '<div class="field" style="margin-block-start:.875rem"><span class="label">اهتماماتي</span>' +
      '<div class="chips">' + interests.map(i => '<button class="chip" type="button">' + i + '</button>').join('') + '</div></div>' +
      '<button class="btn btn-gold btn-block" style="margin-block-start:1rem">إنشاء الحساب</button></section>' +
      '<section class="card card-pad" style="margin-block-start:1.25rem">' +
      '<div class="card-head"><h2 style="font-size:1.125rem">حسابي بعد الدخول</h2><span class="pill teal">معاينة</span></div>' +
      '<div class="tabs" role="tablist" id="acc-tabs">' +
      ['تذاكري', 'طلباتي', 'اهتماماتي'].map((t, i) => '<button role="tab" aria-selected="' + (i === 0) + '" data-t="' + i + '">' + t + '</button>').join('') + '</div>' +
      '<div class="tab-panel" data-p="0" style="margin-block-start:1rem">' +
      '<div class="grid grid-2">' + D.bazaars.slice(0, 2).map(b =>
        '<div class="row" style="gap:.75rem;padding:.875rem;border:1px solid var(--line);border-radius:14px">' +
        '<span class="offer-value" style="inline-size:3rem;block-size:3rem;border-radius:12px;background:var(--teal);color:#f5d976">' + icon('ticket') + '</span>' +
        '<div style="min-inline-size:0"><b style="font-size:.9375rem">' + b.name + '</b>' +
        '<div class="tiny muted">' + dateAr(b.start) + ' · ' + b.city + '</div>' +
        '<a class="tiny" style="color:var(--teal);font-weight:800" href="ticket.html?id=' + b.id + '">عرض التذكرة</a></div></div>').join('') + '</div></div>' +
      '<div class="tab-panel" data-p="1" hidden><div class="table-wrap"><table><thead><tr><th>الطلب</th><th>المنتج</th><th>الإجمالي</th><th>الحالة</th></tr></thead><tbody>' +
      orders.map(o => '<tr><td>' + o.id + '</td><td>' + o.items + ' قطعة</td><td>' + money(o.total) + '</td><td><span class="pill ' + (o.status === 'تم التسليم' ? 'ok' : o.status === 'ملغي' ? 'bad' : 'warn') + '">' + o.status + '</span></td></tr>').join('') +
      '</tbody></table></div></div>' +
      '<div class="tab-panel" data-p="2" hidden><div class="chips">' +
      interests.map((i, k) => '<button class="chip' + (k % 3 === 0 ? ' is-on' : '') + '">' + i + '</button>').join('') + '</div></div>' +
      '</section>';
    const tabs = A.all('#acc-tabs button');
    tabs.forEach(b => b.onclick = () => {
      tabs.forEach(x => x.setAttribute('aria-selected', String(x === b)));
      A.all('.tab-panel', root).forEach(p => p.hidden = p.dataset.p !== b.dataset.t);
    });
    A.all('#signup .chip').forEach(c => c.onclick = () => c.classList.toggle('is-on'));
  };

  /* --------------------------------- المفضلة --------------------------------- */
  V.favourites = function (root) {
    const saved = D.bazaars.slice(0, 2);
    const prods = D.products.slice(0, 3);
    const offs = D.offers.slice(0, 2);
    const card = b => '<div class="row" style="gap:.75rem;padding:.875rem;border:1px solid var(--line);border-radius:14px;background:var(--surface)">' +
      '<span class="offer-value" style="inline-size:3rem;block-size:3rem;border-radius:12px;background:var(--teal);color:#f5d976">' + icon('home') + '</span>' +
      '<div style="min-inline-size:0;flex:1"><b style="font-size:.9375rem">' + b.name + '</b>' +
      '<div class="tiny muted">' + b.city + ' · ' + dateAr(b.start) + '</div></div>' +
      '<a class="btn btn-soft btn-sm" href="bazaar.html?id=' + b.id + '">فتح</a></div>';
    const prow = p => '<div class="row" style="gap:.75rem;padding:.875rem;border:1px solid var(--line);border-radius:14px;background:var(--surface)">' +
      '<div class="product-thumb" style="inline-size:3rem;aspect-ratio:1;border-radius:10px;--tint:' + p.tint + '">' + icon(p.icon) + '</div>' +
      '<div style="min-inline-size:0;flex:1"><b style="font-size:.9375rem">' + p.name + '</b>' +
      '<div class="tiny muted">' + money(p.price) + ' · ' + exhibitor(p.exhibitor).name + '</div></div>' +
      '<a class="btn btn-soft btn-sm" href="product.html?id=' + p.id + '">فتح</a></div>';
    root.innerHTML =
      '<div class="section-head" style="margin-block-start:0"><div><h2>المفضلة</h2>' +
      '<p>كل ما حفظته من بازارات ومنتجات وعروض في مكان واحد.</p></div>' +
      '<span class="pill">' + num(saved.length + prods.length + offs.length) + ' عنصرًا</span></div>' +
      '<div class="split-even">' +
      '<section class="card card-pad"><div class="card-head"><h2 style="font-size:1.0625rem">بازارات محفوظة</h2>' +
      '<span class="pill teal">' + num(saved.length) + '</span></div><div class="stack" style="--gap:.625rem">' + saved.map(card).join('') + '</div></section>' +
      '<section class="card card-pad"><div class="card-head"><h2 style="font-size:1.0625rem">منتجات محفوظة</h2>' +
      '<span class="pill teal">' + num(prods.length) + '</span></div><div class="stack" style="--gap:.625rem">' + prods.map(prow).join('') + '</div></section></div>' +
      '<section class="card card-pad" style="margin-block-start:1.25rem"><div class="card-head"><h2 style="font-size:1.0625rem">عروض تتابعها</h2>' +
      '<a class="link-more" href="offers.html">كل العروض</a></div><div class="grid grid-2">' + offs.map(o =>
        '<div class="row" style="gap:.75rem;padding:.875rem;border:1px solid var(--line);border-radius:14px">' +
        '<span class="offer-value" style="inline-size:3.25rem;block-size:3.25rem;font-size:.875rem">' + o.value + '</span>' +
        '<div><b style="font-size:.9375rem">' + o.title + '</b><div class="tiny muted">حتى ' + o.until + '</div></div></div>').join('') +
      '</div></section>';
  };
})();
