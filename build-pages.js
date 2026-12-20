/* يولّد صفحات الموقع من قالب واحد. التشغيل: node build-pages.js */
const fs = require('fs');
const path = require('path');

const PAGES = [
  ['index.html', 'index', 'الرئيسية', 'بازارات ومعارض قريبة منك، عروض العارضين، وسجّل حضورك في ثانية.'],
  ['bazaar.html', 'bazaar', 'صفحة البازار', 'تفاصيل البازار والعارضين والعروض وتأكيد الحضور.'],
  ['ticket.html', 'ticket', 'تذكرة الحضور', 'تأكيد الحضور برمز QR للدخول إلى البازار.'],
  ['offers.html', 'offers', 'العروض والخصومات', 'كل عروض العارضين والخصومات السارية.'],
  ['store.html', 'store', 'المتجر', 'منتجات العارضين مع الشحن لكل المحافظات.'],
  ['product.html', 'product', 'المنتج', 'تفاصيل المنتج وسعر الشحن حسب مدينتك.'],
  ['checkout.html', 'checkout', 'إتمام الشراء', 'بيانات التوصيل وطريقة الدفع وملخص الطلب.'],
  ['account.html', 'account', 'حسابي', 'تسجيل الدخول، اهتماماتي، تذاكري وطلباتي.'],
  ['favourites.html', 'favourites', 'المفضلة', 'البازارات والمنتجات والعروض المحفوظة.'],
  ['exhibitor.html', 'exhibitor', 'لوحة العارض', 'منتجاتي، طلباتي، عروضي، وأرباحي.'],
  ['exhibitor-product.html', 'exhibitor-product', 'إضافة منتج', 'إضافة منتج جديد إلى متجر البازار.'],
  ['admin.html', 'admin', 'لوحة الإدارة', 'البازارات والعارضون والإعلانات والعمولات والإعدادات.'],
  ['reception.html', 'reception', 'الاستقبال', 'مسح رمز QR وتسجيل الحضور.'],
  ['advertise.html', 'advertise', 'أعلن معنا', 'مساحات إعلانية وأسعار واضحة داخل الموقع.']
];

const V = '3';
const SCRIPTS = [
  'config.js',
  'data.js',
  'qrcode.js',
  'app.js',
  'views-core.js',
  'views-shop.js',
  'views-admin.js'
];

const html = ([file, page, title, desc]) => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title} — سوق إفنتا</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#174950">
<meta property="og:title" content="${title} — سوق إفنتا">
<meta property="og:description" content="${desc}">
<link rel="icon" href="evanta-mark.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap">
<link rel="stylesheet" href="styles.css?v=${V}">
</head>
<body data-page="${page}" data-title="${title}">
<div id="site-header"></div>
<main><div class="wrap" id="page"></div></main>
<div id="site-footer"></div>
${SCRIPTS.map(s => `<script src="${s}?v=${V}"></script>`).join('\n')}
</body>
</html>
`;

const dir = __dirname;
for (const p of PAGES) fs.writeFileSync(path.join(dir, p[0]), html(p));
console.log('wrote', PAGES.length, 'pages');
