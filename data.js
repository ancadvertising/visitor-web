/* بيانات تجريبية للعرض — تُستبدل ببيانات حقيقية من قاعدة البيانات لاحقًا. */

window.SITE_DATA = {

  bazaars: [
    { id: 1, name: 'بازار القاهرة الدولي', city: 'القاهرة', venue: 'قاعة النيل — التجمع الخامس',
      type: 'ديكور', start: '2026-12-26', end: '2027-01-04', hours: '١٢ ظهرًا – ١٠ مساءً',
      exhibitors: 84, visitors: 12400, distance: '٦ كم', status: 'مفتوح الآن',
      about: 'أكبر تجمع لعارضي الديكور والمشغولات اليدوية في القاهرة، على مساحة ٤ آلاف متر داخل قاعة النيل، بمشاركة أكثر من ٨٠ عارضًا وورش عمل يومية للأطفال.',
      tint: '#174950' },
    { id: 2, name: 'بازار الإسكندرية للسيدات', city: 'الإسكندرية', venue: 'مكتبة الإسكندرية — القاعة الغربية',
      type: 'أزياء', start: '2026-12-28', end: '2027-01-02', hours: '٢ عصرًا – ١١ مساءً',
      exhibitors: 46, visitors: 7300, distance: '١٢ كم', status: 'يفتح بعد يومين',
      about: 'أزياء ومشغولات بأيدي سيدات من الإسكندرية، مع ركن للمشروبات وركن للأطفال وعروض أزياء مسائية كل يوم.',
      tint: '#8a4b3a' },
    { id: 3, name: 'بازار الجيزة للهدايا', city: 'الجيزة', venue: 'نادي الصيد — الدقي',
      type: 'هدايا', start: '2026-12-24', end: '2026-12-30', hours: '١١ صباحًا – ٩ مساءً',
      exhibitors: 38, visitors: 5100, distance: '٩ كم', status: 'مفتوح الآن',
      about: 'هدايا ومشغولات وورقيات لكل المناسبات، وأسعار خاصة لهدايا نهاية العام.',
      tint: '#7a5c1f' },
    { id: 4, name: 'بازار المنصورة للأطفال', city: 'المنصورة', venue: 'قصر ثقافة المنصورة',
      type: 'أطفال', start: '2027-01-08', end: '2027-01-12', hours: '١ ظهرًا – ٨ مساءً',
      exhibitors: 29, visitors: 3400, distance: '٤٠ كم', status: 'يفتح قريبًا',
      about: 'مستلزمات أطفال وألعاب تعليمية وورش رسم، مع مساحة لعب آمنة داخل البازار.',
      tint: '#2f5f4a' },
    { id: 5, name: 'بازار طنطا للأكل البيتي', city: 'طنطا', venue: 'حديقة البستان',
      type: 'أكل وشرب', start: '2026-12-25', end: '2027-01-01', hours: '٣ عصرًا – ١٢ مساءً',
      exhibitors: 52, visitors: 8800, distance: '٥٥ كم', status: 'مفتوح الآن',
      about: 'أكل بيتي من كل قرى الغربية، وحلويات ومنتجات طبيعية، وأمسيات موسيقية.',
      tint: '#6b3a52' },
    { id: 6, name: 'بازار الأقصر للفنون', city: 'الأقصر', venue: 'ساحة الكرنك',
      type: 'فنون', start: '2027-01-15', end: '2027-01-22', hours: '١٠ صباحًا – ٨ مساءً',
      exhibitors: 61, visitors: 4200, distance: '٢٢٠ كم', status: 'يفتح قريبًا',
      about: 'فنون ومشغولات صعيدية وخيامية، مع معرض خارجي مفتوح في ساحة الكرنك.',
      tint: '#4a3f6b' }
  ],

  exhibitors: [
    { id: 1, name: 'بيت الطين', owner: 'منى عبد الرحيم', bazaar: 1, products: 14, rating: 4.8, about: 'فخار ومشغولات طينية مصنوعة يدويًا في الفيوم.' },
    { id: 2, name: 'نقش وحبر', owner: 'كريم السيد', bazaar: 1, products: 9, rating: 4.6, about: 'لوحات خط عربي وطباعة على القماش.' },
    { id: 3, name: 'دار القهوة', owner: 'هدى فتحي', bazaar: 1, products: 21, rating: 4.9, about: 'بن محمص ومشروبات وأدوات تحضير القهوة.' },
    { id: 4, name: 'شغل بيت', owner: 'سلمى منير', bazaar: 2, products: 17, rating: 4.7, about: 'ملابس كتان وأزياء نسائية من إنتاج صغير.' },
    { id: 5, name: 'ريحة البلد', owner: 'أحمد عادل', bazaar: 5, products: 12, rating: 4.5, about: 'مخبوزات وحلويات بيتي ومربى طبيعي.' },
    { id: 6, name: 'ضوء ونجمة', owner: 'نور حسام', bazaar: 3, products: 8, rating: 4.4, about: 'أباجورات ومستلزمات إضاءة من الخشب.' }
  ],

  products: [
    { id: 1, name: 'طقم فناجين فخار يدوي', exhibitor: 1, bazaar: 1, category: 'ديكور المنزل', price: 420, oldPrice: 520, stock: 24, icon: 'mug', tint: '#c9d6cf', sold: 130 },
    { id: 2, name: 'لوحة خط عربي — نور', exhibitor: 2, bazaar: 1, category: 'كتب وفنون', price: 1150, oldPrice: 0, stock: 6, icon: 'frame', tint: '#e3dcc6', sold: 41 },
    { id: 3, name: 'بن مختص ٢٥٠ جرام', exhibitor: 3, bazaar: 1, category: 'أكل ومشروبات', price: 260, oldPrice: 0, stock: 60, icon: 'cup', tint: '#d9c7b0', sold: 310 },
    { id: 4, name: 'فستان كتان صيفي', exhibitor: 4, bazaar: 2, category: 'ملابس وأزياء', price: 1450, oldPrice: 1800, stock: 11, icon: 'shirt', tint: '#dcd2c4', sold: 88 },
    { id: 5, name: 'شمعة معطرة — ياسمين', exhibitor: 1, bazaar: 1, category: 'ديكور المنزل', price: 190, oldPrice: 0, stock: 40, icon: 'flame', tint: '#e7dbc2', sold: 205 },
    { id: 6, name: 'أباجورة خشب مموج', exhibitor: 6, bazaar: 3, category: 'ديكور المنزل', price: 980, oldPrice: 1200, stock: 9, icon: 'lamp', tint: '#dfd6bd', sold: 34 },
    { id: 7, name: 'مربى تين بلدي', exhibitor: 5, bazaar: 5, category: 'أكل ومشروبات', price: 150, oldPrice: 0, stock: 75, icon: 'jar', tint: '#d8c3b4', sold: 260 },
    { id: 8, name: 'طقم مناديل مطرز', exhibitor: 4, bazaar: 2, category: 'ديكور المنزل', price: 320, oldPrice: 380, stock: 30, icon: 'cloth', tint: '#d9dcd0', sold: 96 },
    { id: 9, name: 'نبات زينة في أصيص خزفي', exhibitor: 1, bazaar: 1, category: 'نباتات', price: 230, oldPrice: 0, stock: 18, icon: 'plant', tint: '#cfdccb', sold: 72 },
    { id: 10, name: 'شنطة قماش مبطنة', exhibitor: 4, bazaar: 2, category: 'ملابس وأزياء', price: 390, oldPrice: 450, stock: 22, icon: 'bag', tint: '#ddd2c0', sold: 118 },
    { id: 11, name: 'كوب زجاج مزدوج', exhibitor: 3, bazaar: 1, category: 'ديكور المنزل', price: 280, oldPrice: 0, stock: 35, icon: 'cup', tint: '#d7dedb', sold: 143 },
    { id: 12, name: 'بوكس هدايا نهاية العام', exhibitor: 6, bazaar: 3, category: 'هدايا ومشغولات', price: 1650, oldPrice: 1900, stock: 7, icon: 'gift', tint: '#e6d9bd', sold: 29 }
  ],

  offers: [
    { id: 1, title: 'خصم ٢٠٪ على الفخار', exhibitor: 1, bazaar: 1, kind: 'خصم', value: '٢٠٪', until: '٢٠٢٧-٠١-٠٤', terms: 'على كل منتجات الفخار داخل البازار، غير شامل التوصيل.' },
    { id: 2, title: 'هدية شمعة مع كل طلب فوق ٥٠٠', exhibitor: 1, bazaar: 1, kind: 'هدية', value: 'هدية', until: '٢٠٢٦-١٢-٣١', terms: 'شمعة صغيرة معطرة، تُضاف تلقائيًا إلى الطلب.' },
    { id: 3, title: 'اشترِ ٢ واحصل على الثالث مجانًا', exhibitor: 3, bazaar: 1, kind: 'باقة', value: '٣ مقابل ٢', until: '٢٠٢٧-٠١-١٠', terms: 'على أكياس البن ٢٥٠ جرام، نفس النوع.' },
    { id: 4, title: '١٠٪ على أول طلب', exhibitor: 4, bazaar: 2, kind: 'خصم', value: '١٠٪', until: '٢٠٢٧-٠١-٠٢', terms: 'للعملاء الجدد فقط، بحد أقصى ٢٠٠ جنيه.' },
    { id: 5, title: 'توصيل مجاني داخل القاهرة', exhibitor: 3, bazaar: 1, kind: 'توصيل', value: 'شحن ٠', until: '٢٠٢٦-١٢-٣٠', terms: 'على طلبات القاهرة والجيزة فوق ٧٥٠ جنيهًا.' },
    { id: 6, title: 'خصم ١٥٪ على أباجورات الخشب', exhibitor: 6, bazaar: 3, kind: 'خصم', value: '١٥٪', until: '٢٠٢٦-١٢-٢٩', terms: 'كميات محدودة، لا يُجمع مع عروض أخرى.' }
  ],

  orders: [
    { id: 'QF-1042', buyer: 'سارة إبراهيم', city: 'القاهرة', items: 2, total: 730, date: '٢٠٢٦-١٢-١٩', status: 'تم التسليم' },
    { id: 'QF-1043', buyer: 'محمد سمير', city: 'الجيزة', items: 1, total: 420, date: '٢٠٢٦-١٢-١٩', status: 'قيد التجهيز' },
    { id: 'QF-1044', buyer: 'هبة الله أحمد', city: 'الإسكندرية', items: 3, total: 1180, date: '٢٠٢٦-١٢-١٨', status: 'قيد الشحن' },
    { id: 'QF-1045', buyer: 'عمر خالد', city: 'المنصورة', items: 1, total: 190, date: '٢٠٢٦-١٢-١٨', status: 'تم التسليم' },
    { id: 'QF-1046', buyer: 'دينا مصطفى', city: 'طنطا', items: 2, total: 620, date: '٢٠٢٦-١٢-١٧', status: 'ملغي' }
  ],

  attendance: [
    { code: 'QF-88231', name: 'سارة إبراهيم', bazaar: 1, at: '٦:١٢ م', status: 'صالح' },
    { code: 'QF-88230', name: 'أحمد فؤاد', bazaar: 1, at: '٦:٠٥ م', status: 'صالح' },
    { code: 'QF-88229', name: 'مي عبد الله', bazaar: 1, at: '٥:٥٨ م', status: 'صالح' },
    { code: 'QF-88228', name: 'حسن علي', bazaar: 1, at: '٥:٤١ م', status: 'مستخدم سابقًا' },
    { code: 'QF-88227', name: 'ندى رمضان', bazaar: 1, at: '٥:٣٦ م', status: 'صالح' }
  ],

  ads: [
    { slot: 'home-top', advertiser: 'بيت الطين', until: '٢٠٢٧-٠١-٣١', status: 'نشط' },
    { slot: 'store-top', advertiser: 'دار القهوة', until: '٢٠٢٦-١٢-٣١', status: 'ينتهي قريبًا' }
  ]
};
