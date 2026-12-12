/* ===== القلاية FRYER — بيانات النظام (محفوظة على الجهاز) ===== */
const STORE_KEY = 'fryer_restaurant_v1';
const TABLES = 25; // عدد ترابيزات الفرع

/* ===== خيارات الأصناف (إضافات وموديفايرز) ===== */
function defaultOptsFor(catId) {
  const G = (id, name, type, required, choices) => ({ id, name, type, required, choices: choices.map(c => ({ id: c[0], name: c[1], price: c[2] })) });
  if (catId === 'rap') return [
    G('sauce', 'الصوص', 'single', true, [['ch', 'تشيز', 0], ['bbq', 'باربكيو', 0], ['fire', 'فاير', 0], ['ranch', 'رانش', 0]])
  ];
  if (catId === 'burger') return [
    G('sauce', 'الصوص', 'single', false, [['texas', 'تكساس', 0], ['ranch', 'رانش', 0], ['boston', 'بوسطن', 0], ['bbq', 'باربكيو', 0]]),
    G('add', 'إضافات', 'multi', false, [['cheese', 'جبنة شيدر', 15], ['bacon', 'بيف بيكون', 25], ['fries', 'بطاطس داخل', 15], ['mozz', 'موتزريلا ستيك', 20]])
  ];
  if (catId === 'chicken') return [
    G('sauce', 'الصوص', 'single', true, [['ranch', 'رانش', 0], ['bbq', 'باربكيو', 0], ['fire', 'فاير', 0], ['cheese', 'جبنة', 0]]),
    G('add', 'إضافات', 'multi', false, [['fries', 'بطاطس داخل', 15], ['cheese', 'جبنة زيادة', 10], ['bacon', 'بيف بيكون', 25]])
  ];
  if (catId === 'meals') return [
    G('bread', 'نوع العيش', 'single', false, [['baladi', 'عيش بلدي', 0], ['saj', 'عيش صاج', 5]])
  ];
  return [];
}

function seedMenu() {
  const cats = [
    { id: 'rap', name: 'راب', emoji: '🌯' },
    { id: 'burger', name: 'برجر', emoji: '🍔' },
    { id: 'chicken', name: 'تشيكن', emoji: '🍗' },
    { id: 'meals', name: 'وجبات', emoji: '🍱' },
    { id: 'sauce', name: 'صوصات', emoji: '🥣' },
    { id: 'additions', name: 'إضافات', emoji: '🍟' }
  ];
  const S = (s, d) => [{ label: 'S', price: s }, { label: 'D', price: d }];
  const raw = [
    // [name, cat, price, desc, sizes]
    ['راب تشكن بطاطس', 'rap', 90, 'عيش التورتيلا + صدور الفراخ المقلية + بطاطس، مع صوص من اختيارك (تشيز - باربكيو - فاير - رانش)'],
    ['راب تشكن', 'rap', 80, 'عيش التورتيلا + صدور الفراخ المقلية، مع صوص من اختيارك (تشيز - باربكيو - فاير - رانش)'],
    ['راب بطاطس', 'rap', 40, 'عيش التورتيلا + بطاطس + خضار، مع صوص من اختيارك (تشيز - باربكيو - فاير - رانش)'],
    ['ريزو', 'rap', 75, 'قطع الفراخ المقلية + الأرز، مع صوص من اختيارك (تشيز - باربكيو - فاير)'],
    ['تشكن تشيز فرايز', 'rap', 80, 'قطع الفراخ المقلية + البطاطس، مع صوص الجبنة'],

    ['سكار', 'burger', 125, 'برجر مشوى على اللهب، لحم بقرى مدخن + رانش + الف جزيرة'],
    ['سكواد', 'burger', 135, 'برجر مشوى على اللهب، لحم بقرى مدخن + تكساس + جبنة، باربكيو + حلقات بصل'],
    ['ذا هانتر', 'burger', 135, 'برجر مشوى على اللهب، بيف بيكون + تكساس + رانش، هوت صوص'],
    ['فراير برجر', 'burger', 145, 'برجر مشوى على اللهب، بيف بيكون + تكساس + جبنة، صوص بوسطن + موتزريلا ستيك'],
    ['ميكس فراير', 'burger', 185, 'برجر مشوى ع اللهب + لحم بقري مدخن، طبقة صدور مقلية، تركى مدخن + تكساس + جبنة + باربكيو'],

    ['تشيكن رانش', 'chicken', 115, 'صدور الدجاج المقلية، رانش + الف جزيره + تركي مدخن', S(115, 170)],
    ['سموكي تشيكن', 'chicken', 120, 'صدور الدجاج المقلية، لحم بقرى مدخن + جبنة، باربيكيو + حلقات بصل', S(120, 175)],
    ['مولوتوف', 'chicken', 120, 'صدور الدجاج المقلية + بيف بيكون، الف جزيره + هوت صوص، وفلفل هالبينو', S(120, 175)],
    ['تشيز بارتي', 'chicken', 125, 'صدور الدجاج المقلية، تركي مدخن + جبنة، صوص بوسطن + موتزريلا ستيك', S(125, 180)],

    ['وجبة كفته فحم', 'meals', 165, '٤ قطع كفتة (عيش - أرز - طحينه - مخلل)'],
    ['شيش فحم', 'meals', 130, '٣ قطع شيش (عيش - أرز - طحينه - مخلل)'],
    ['ربع فراخ فحم', 'meals', 125, '(عيش - أرز - طحينه - مخلل)', [{ label: 'ورك', price: 125 }, { label: 'صدر حسب المتاح', price: 140 }]],
    ['نصف فراخ فحم', 'meals', 195, '(عيش - أرز - طحينه - مخلل)'],

    ['صوص جبنة', 'sauce', 25, ''],
    ['صوص رانش', 'sauce', 25, ''],
    ['صوص باربكيو', 'sauce', 20, ''],
    ['صوص فاير', 'sauce', 25, ''],

    ['بطاطس سادة', 'additions', 30, ''],
    ['3 حلقات بصل', 'additions', 25, ''],
    ['2 موتزريلا ستيك', 'additions', 35, ''],
    ['تشيز فرايز', 'additions', 45, '']
  ];
  const items = raw.map((it, i) => ({
    id: 'it' + (i + 1),
    name: it[0],
    cat: it[1],
    price: it[2],
    desc: it[3],
    sizes: it[4] || null,
    opts: defaultOptsFor(it[1]),
    available: true
  }));
  // تشكن تشيز فرايز بييجي بصوص الجبنة جاهز — من غير اختيار صوص
  const noSauce = items.find(x => x.id === 'it5');
  if (noSauce) noSauce.opts = [];
  return { cats, items };
}

const STOCK_COST = { st1: 180, st2: 320, st3: 95, st4: 85, st5: 240, st6: 4, st7: 3, st8: 35, st9: 65, st10: 1.5 };
function seedStock() {
  return [
    { id: 'st1', name: 'صدور فراخ', unit: 'كجم', qty: 14, min: 6, cost: STOCK_COST.st1 },
    { id: 'st2', name: 'لحم مفروم', unit: 'كجم', qty: 9, min: 5, cost: STOCK_COST.st2 },
    { id: 'st3', name: 'بيف بيكون', unit: 'باكو', qty: 4, min: 6, cost: STOCK_COST.st3 },
    { id: 'st4', name: 'تركي مدخن', unit: 'باكو', qty: 7, min: 4, cost: STOCK_COST.st4 },
    { id: 'st5', name: 'جبنة شيدر', unit: 'كجم', qty: 5, min: 3, cost: STOCK_COST.st5 },
    { id: 'st6', name: 'خبز برجر', unit: 'قطعة', qty: 120, min: 60, cost: STOCK_COST.st6 },
    { id: 'st7', name: 'عيش تورتيلا', unit: 'قطعة', qty: 80, min: 50, cost: STOCK_COST.st7 },
    { id: 'st8', name: 'بطاطس', unit: 'كجم', qty: 22, min: 10, cost: STOCK_COST.st8 },
    { id: 'st9', name: 'زيت قلي', unit: 'لتر', qty: 12, min: 8, cost: STOCK_COST.st9 },
    { id: 'st10', name: 'أكياس توصيل', unit: 'كيس', qty: 90, min: 100, cost: STOCK_COST.st10 }
  ];
}
function seedWaste() {
  const d = (n) => new Date(Date.now() - n * 86400000).toISOString();
  return [
    { id: 'wseed1', itemId: 'st6', name: 'خبز برجر', qty: 6, unit: STOCK_COST.st6, cost: 6 * STOCK_COST.st6, reason: 'جفاف', date: d(1) },
    { id: 'wseed2', itemId: 'st8', name: 'بطاطس', qty: 1.5, unit: STOCK_COST.st8, cost: Math.round(1.5 * STOCK_COST.st8), reason: 'تقشير زيادة', date: d(2) },
    { id: 'wseed3', itemId: 'st9', name: 'زيت قلي', qty: 2, unit: STOCK_COST.st9, cost: 2 * STOCK_COST.st9, reason: 'استهلاك', date: d(4) }
  ];
}

function seedBranches() {
  return [
    { id: 'b1', name: 'فرع أسيوط — الجامعة', address: 'شارع الجامعة، أسيوط', phone: '01095744676', active: true },
    { id: 'b2', name: 'فرع أسيوط — الوليدية', address: 'ميدان الوليدية، أسيوط', phone: '01122334455', active: true }
  ];
}
function seedStaff() {
  return [
    { id: 'sf1', name: 'محمد دباح', role: 'مدير', phone: '01095744676', pin: '1234', active: true, rate: 60, branchId: 'b1' },
    { id: 'sf2', name: 'أحمد حسام', role: 'كاشير', phone: '01122334455', pin: '2468', active: true, rate: 35, branchId: 'b1' },
    { id: 'sf3', name: 'مصطفى كامل', role: 'شيف مطبخ', phone: '01233445566', pin: '1357', active: true, rate: 45, branchId: 'b1' },
    { id: 'sf4', name: 'كريم عبد الله', role: 'دليفري', phone: '01555667788', pin: '1122', active: true, rate: 30, branchId: 'b1' },
    { id: 'sf5', name: 'هدى فتحي', role: 'ويتر', phone: '01066778899', pin: '3344', active: false, rate: 30, branchId: 'b1' }
  ];
}

function seedOrders(items) {
  const byName = {};
  items.forEach(i => byName[i.name] = i);
  const pick = n => byName[n];
  const tpl = [
    [['تشيكن رانش', 1], ['تشيز فرايز', 1], ['صوص رانش', 1]],
    [['سكواد', 2], ['بطاطس سادة', 1], ['صوص جبنة', 1]],
    [['راب تشكن بطاطس', 2], ['تشكن تشيز فرايز', 1]],
    [['وجبة كفتة فحم', 1], ['صوص طحينة', 0]],
    [['ميكس فراير', 1], ['تشيز فرايز', 1], ['صوص باربكيو', 1]],
    [['شيش فحم', 2], ['صوص جبنة', 2]],
    [['ذا هانتر', 1], ['بطاطس سادة', 1]],
    [['فراير برجر', 1], ['2 موتزريل ستيك', 1]],
    [['ريزو', 1], ['راب بطاطس', 1], ['صوص فاير', 1]],
    [['نصف فراخ فحم', 1], ['3 حلقات بصل', 1], ['صوص رانش', 1]],
    [['سكار', 1], ['تشيكن رانش', 1], ['بطاطس سادة', 1]]
  ];
  const names = ['عميل تجربة ١', 'عميل تجربة ٢', 'عميل تجربة ٣', 'عميل تجربة ٤', 'عميل تجربة ٥', 'عميل تجربة ٦', 'عميل تجربة ٧', 'عميل تجربة ٨'];
  const streets = ['شارع تجريبي - عمارة ١', 'حي تجريبي - عمارة ٢', 'شارع تجريبي - برج ٣', 'شارع تجريبي - عمارة ٤', 'حي تجريبي - شقة ٥'];
  const orders = [];
  let code = 1001;
  const now = new Date();
  const plan = [
    [6, 13, 20, 'delivery', 'delivered', 'cash', 'bot'],
    [6, 20, 5, 'delivery', 'delivered', 'cash', 'bot'],
    [6, 21, 40, 'pickup', 'delivered', 'cash', 'cashier'],
    [5, 14, 10, 'delivery', 'delivered', 'instapay', 'bot'],
    [5, 19, 30, 'delivery', 'delivered', 'cash', 'bot'],
    [5, 22, 15, 'delivery', 'delivered', 'visa', 'cashier'],
    [4, 13, 5, 'pickup', 'delivered', 'cash', 'cashier'],
    [4, 18, 45, 'delivery', 'delivered', 'cash', 'bot'],
    [4, 21, 10, 'delivery', 'delivered', 'online', 'qr'],
    [3, 12, 50, 'delivery', 'delivered', 'cash', 'bot'],
    [3, 15, 25, 'dinein', 'delivered', 'cash', 'cashier'],
    [3, 20, 35, 'delivery', 'delivered', 'instapay', 'bot'],
    [2, 13, 15, 'delivery', 'delivered', 'cash', 'bot'],
    [2, 19, 55, 'delivery', 'delivered', 'cash', 'bot'],
    [2, 21, 20, 'pickup', 'delivered', 'cash', 'cashier'],
    [1, 14, 0, 'delivery', 'delivered', 'cash', 'bot'],
    [1, 18, 20, 'delivery', 'delivered', 'visa', 'cashier'],
    [1, 20, 40, 'delivery', 'delivered', 'cash', 'bot'],
    [1, 22, 5, 'delivery', 'delivered', 'online', 'qr'],
    [0, 13, 10, 'delivery', 'delivered', 'cash', 'bot'],
    [0, 14, 35, 'pickup', 'delivered', 'cash', 'cashier'],
    [0, 15, 5, 'delivery', 'delivered', 'instapay', 'bot'],
    [0, 0, 0, 'delivery', 'out', 'cash', 'bot'],
    [0, 0, 0, 'delivery', 'preparing', 'cash', 'bot'],
    [0, 0, 0, 'pickup', 'new', 'cash', 'cashier'],
    [0, 0, 0, 'dinein', 'preparing', 'cash', 'qr', 3],
    [0, 0, 0, 'dinein', 'new', 'cash', 'qr', 7]
  ];
  plan.forEach((p, idx) => {
    const [dAgo, hh, mm, type, status, payment, source, tbl] = p;
    const t = new Date(now);
    t.setDate(t.getDate() - dAgo);
    if (dAgo === 0 && hh === 0) {
      const mins = [55, 18, 3][idx % 3];
      t.setTime(now.getTime() - mins * 60000);
    } else {
      t.setHours(hh, mm, 0, 0);
      if (t.getTime() > now.getTime()) t.setTime(now.getTime() - (idx + 1) * 7 * 60000);
    }
    const lines = tpl[idx % tpl.length]
      .map(([n, q]) => ({ item: pick(n), qty: q }))
      .filter(x => x.item && x.qty > 0)
      .map(({ item, qty }) => ({ id: item.id, name: item.name, price: item.price, qty }));
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const fee = 0;
    orders.push({
      id: 'o' + code,
      code: code++,
      createdAt: t.toISOString(),
      type, status, payment, source,
      table: tbl || null,
      paid: payment === 'online',
      customer: {
        name: names[idx % names.length],
        phone: '010000000' + String(idx % 10),
        address: type === 'delivery' ? streets[idx % streets.length] : ''
      },
      lines, subtotal, fee, total: subtotal + fee
    });
  });
  return orders;
}


/* ===== الوصفات وخصم المخزون ===== */
function seedRecipes(items) {
  const by = {}; (items || []).forEach(i => by[i.name] = i);
  const R = {};
  const add = (name, arr) => { const it = by[name]; if (it) R[it.id] = arr; };
  add('تشيكن رانش', [{ stockId: 'st1', qty: 0.18 }, { stockId: 'st8', qty: 0.15 }, { stockId: 'st9', qty: 0.05 }]);
  add('سكار', [{ stockId: 'st1', qty: 0.2 }, { stockId: 'st6', qty: 1 }]);
  add('بطاطس سادة', [{ stockId: 'st8', qty: 0.2 }, { stockId: 'st9', qty: 0.05 }]);
  add('تشيز فرايز', [{ stockId: 'st8', qty: 0.2 }, { stockId: 'st5', qty: 0.03 }, { stockId: 'st9', qty: 0.05 }]);
  add('راب تشكن بطاطس', [{ stockId: 'st1', qty: 0.15 }, { stockId: 'st7', qty: 1 }, { stockId: 'st8', qty: 0.1 }]);
  add('فراير برجر', [{ stockId: 'st1', qty: 0.18 }, { stockId: 'st6', qty: 1 }]);
  const byCat = {
    rap: [{ stockId: 'st1', qty: 0.15 }, { stockId: 'st7', qty: 1 }, { stockId: 'st8', qty: 0.1 }],
    burger: [{ stockId: 'st1', qty: 0.18 }, { stockId: 'st6', qty: 1 }],
    chicken: [{ stockId: 'st1', qty: 0.2 }, { stockId: 'st8', qty: 0.15 }, { stockId: 'st9', qty: 0.05 }],
    meals: [{ stockId: 'st1', qty: 0.25 }, { stockId: 'st6', qty: 1 }, { stockId: 'st8', qty: 0.2 }],
    additions: [{ stockId: 'st8', qty: 0.15 }, { stockId: 'st9', qty: 0.05 }]
  };
  (items || []).forEach(it => {
    if (R[it.id]) return;
    const d = byCat[it.cat];
    if (d && d.length) R[it.id] = d.map(x => ({ stockId: x.stockId, qty: x.qty }));
  });
  return R;
}

function deductForOrder(s, order) {
  if (!s || !order || order.stockDone) return;
  const recipes = s.recipes || {};
  const moves = [];
  (order.lines || []).forEach(l => {
    const rec = recipes[l.id];
    if (!rec || !rec.length) return;
    rec.forEach(r => {
      const it = (s.stock || []).find(x => x && x.id === r.stockId);
      if (!it) return;
      const q = (Number(r.qty) || 0) * (Number(l.qty) || 0);
      if (!q) return;
      const before = Number(it.qty) || 0;
      it.qty = Math.max(0, Math.round((before - q) * 1000) / 1000);
      moves.push({ stockId: it.id, name: it.name, qty: -q, before, after: it.qty, orderCode: order.code, at: new Date().toISOString() });
    });
  });
  s.stockMoves = (s.stockMoves || []).concat(moves).slice(-400);
  order.stockDone = true;
}

function defaultState() {
  const menu = seedMenu();
  return {
    schemaVersion: 2,
    settings: {
      name: 'القلاية',
      nameEn: 'FRYER',
      tagline: 'Fried chicken & burger',
      phone: '01282498393',
      ordersPhone: '+201557095082',
      phone2: '01281819169',
      address: 'سوهاج الجديدة مول داون تاون',
      address2: 'شارع مستشفى الهلال بجوار الخلاط و فروت آند زلابيا',
      fee: 0,
      deliveryEta: 40,
      minOrder: 0,
      hours: 'OPEN DAILY 11 am - 2 am',
      botGreeting: 'أهلاً بيك في القلاية 🍔 تحب تشوف المنيو ولا تطلب على طول؟',
      brand: 'سند ديجيتال',
      taxRate: 14,
      serviceRate: 12,
      stations: [
        { id: 'kitchen', name: 'المطبخ' },
        { id: 'fryer', name: 'الفراير' },
        { id: 'bar', name: 'البار' }
      ]
    },
    cats: menu.cats.map(c => Object.assign({ station: c.id === 'chicken' ? 'fryer' : 'kitchen' }, c)),
    items: menu.items,
    stock: seedStock(),
    recipes: seedRecipes(menu.items),
    stockMoves: [],
    counts: [],
    branches: seedBranches(),
    branchId: 'b1',
    staff: seedStaff(),
    shifts: [],
    tables: TABLES,
    orders: seedOrders(menu.items),
    customers: {},
    coupons: seedCoupons(),
    offers: seedOffers(),
    expenses: [],
    outbox: [],
    suppliers: [],
    purchases: [],
    waste: seedWaste(),
    reservations: [],
    payroll: [],
    calls: [],
    nextCode: 1028
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    if (!s || !s.items || !s.orders) return defaultState();
    s.tables = TABLES;
    s.settings = s.settings || {};
    if (!Array.isArray(s.settings.stations) || !s.settings.stations.length) s.settings.stations = [{ id: 'kitchen', name: 'المطبخ' }, { id: 'fryer', name: 'الفراير' }, { id: 'bar', name: 'البار' }];
    (s.cats || []).forEach(c => { if (c && !c.station) c.station = c.id === 'chicken' ? 'fryer' : 'kitchen'; });
    (s.items || []).forEach(it => { if (it && !Array.isArray(it.opts)) it.opts = defaultOptsFor(it.cat); });
    (s.orders || []).forEach(o => {
      if (!o || !o.createdAt) return;
      const tt = new Date(o.createdAt).getTime();
      if (tt > Date.now()) o.createdAt = new Date(tt - 24 * 3600 * 1000).toISOString();
    });
    const DEMO_NAMES = ['أحمد سيد', 'محمود عبد الله', 'هدى فتحي', 'كريم مصطفى', 'سارة إبراهيم', 'عمر حسن', 'نهى سمير', 'ياسر علي'];
    const DEMO_STREETS = ['شارع الجمهورية - عمارة ٤', 'الحي الأول - بجوار المسجد', 'شارع النيل - برج الأمل', 'شارع المحطة - أمام الصيدلية', 'الحي الثاني - شقة ٧'];
    (s.orders || []).forEach(o => {
      if (!o || !o.customer) return;
      const idx = DEMO_NAMES.indexOf(o.customer.name);
      if (idx >= 0) { o.customer.name = 'عميل تجربة ' + (idx + 1); o.customer.phone = '010000000' + (idx % 10); }
      if (DEMO_STREETS.indexOf(o.customer.address) >= 0) o.customer.address = 'شارع تجريبي - عمارة ' + ((DEMO_STREETS.indexOf(o.customer.address) % 5) + 1);
    });
    s.suppliers = s.suppliers || [];
    s.recipes = s.recipes || {};
    if (!Object.keys(s.recipes).length) s.recipes = seedRecipes(s.items);
    else { const def = seedRecipes(s.items); Object.keys(def).forEach(k => { if (!(k in s.recipes)) s.recipes[k] = def[k]; }); }
    s.stockMoves = s.stockMoves || [];
    s.counts = s.counts || [];
    s.coupons = s.coupons || seedCoupons();
    s.offers = s.offers || seedOffers();
    s.expenses = s.expenses || [];
    s.outbox = s.outbox || [];
    s.customers = s.customers || {};
    (s.orders || []).forEach(o => { if (o && o.stockDone === undefined) o.stockDone = true; });
    s.purchases = s.purchases || [];
    s.waste = s.waste || [];
    (s.stock || []).forEach(it => { if (it && it.cost == null) it.cost = STOCK_COST[it.id] != null ? STOCK_COST[it.id] : 0; });
    s.waste.forEach(w => { if (w && (w.unit == null || w.unit === 0)) { const it = (s.stock || []).find(x => x && x.id === w.itemId); if (it) { w.unit = Number(it.cost) || 0; w.cost = Math.round(w.unit * Number(w.qty || 0)); } } });
    s.reservations = s.reservations || [];
    s.payroll = s.payroll || [];
    s.calls = s.calls || [];
    s.branches = s.branches || seedBranches();
    s.branchId = s.branchId || (s.branches[0] && s.branches[0].id) || 'b1';
    (s.orders || []).forEach(o => { if (o && !o.branchId) o.branchId = s.branchId; });
    (s.staff || []).forEach(x => { if (x && !x.branchId) x.branchId = s.branchId; });
    const RATES = { 'مدير': 60, 'كاشير': 35, 'شيف مطبخ': 45, 'ويتر': 30, 'دليفري': 30 };
    (s.staff || []).forEach(x => { if (x && x.rate == null) x.rate = RATES[x.role] != null ? RATES[x.role] : 30; });
    (s.waste || []).forEach(w => { if (w && !w.branchId) w.branchId = s.branchId; });
    if ((Number(s.schemaVersion) || 0) < 2) {
      const noSauce = (s.items || []).find(x => x && x.id === 'it5');
      if (noSauce && Array.isArray(noSauce.opts)) noSauce.opts = noSauce.opts.filter(g => g && g.id !== 'sauce');
      s.schemaVersion = 2;
    }
    s.settings = s.settings || {};
    if (s.settings.taxRate == null) s.settings.taxRate = 14;
    if (s.settings.serviceRate == null) s.settings.serviceRate = 12;
    if (s.settings.deliveryEta == null) s.settings.deliveryEta = 40;
    return s;
  } catch (e) { return defaultState(); }
}

let DB = loadState();
function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(DB)); } catch (e) {}
}
function resetState() { DB = defaultState(); saveState(); }

/* ===== helpers ===== */
const EGP = n => Math.round(n).toLocaleString('en-US') + ' ج.م';
const money = n => Math.round(n * 100) / 100;
const dayKey = d => {
  const x = new Date(d);
  return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
};
const itemById = id => DB.items.find(i => i.id === id);
const catName = id => (DB.cats.find(c => c.id === id) || {}).name || '';
const statusLabel = s => ({
  new: 'جديد', preparing: 'في التحضير', out: 'مع الدليفري', delivered: 'تم التسليم', cancelled: 'ملغي'
})[s] || s;
const typeLabel = t => ({ delivery: 'دليفري', pickup: 'استلام', dinein: 'صالة' })[t] || t;
const paymentLabel = p => ({ cash: 'كاش', visa: 'فيزا', instapay: 'انستاباي', online: 'أونلاين' })[p] || p;
const priceLabel = it => it.sizes ? it.sizes.map(s => s.label + ' ' + s.price).join(' / ') : EGP(it.price);

function nextOrderCode() {
  const maxCode = (DB.orders || []).reduce((m, x) => Math.max(m, Number(x && x.code) || 0), 0);
  const code = Math.max(Number(DB.nextCode) || 0, maxCode + 1);
  DB.nextCode = code + 1;
  return code;
}

function seedOffers() {
  return [
    { id: 'of1', name: 'عرض الغدا', type: 'pct', value: 10, min: 150, days: [0, 1, 2, 3, 4, 5, 6], from: '12:00', to: '16:00', active: true },
    { id: 'of2', name: 'عرض الليل', type: 'amount', value: 30, min: 250, days: [3, 4, 5, 6], from: '22:00', to: '02:00', active: false }
  ];
}
function minutesOf(hhmm) { const b = String(hhmm || '0:0').split(':'); return (Number(b[0]) || 0) * 60 + (Number(b[1]) || 0); }
function offerLive(o, now) {
  if (!o || !o.active) return false;
  const d = (now || new Date());
  if (Array.isArray(o.days) && o.days.length && o.days.indexOf(d.getDay()) < 0) return false;
  const cur = d.getHours() * 60 + d.getMinutes(), a = minutesOf(o.from), b = minutesOf(o.to);
  return a <= b ? (cur >= a && cur <= b) : (cur >= a || cur <= b);
}
function liveOffers(now) { return (DB.offers || []).filter(o => offerLive(o, now)); }
function bestOffer(subtotal, now) {
  const list = liveOffers(now).filter(o => subtotal >= (Number(o.min) || 0));
  if (!list.length) return null;
  let best = null;
  list.forEach(o => {
    const v = o.type === 'pct' ? Math.round(subtotal * (Number(o.value) || 0)) / 100 : (Number(o.value) || 0);
    if (!best || v > best.value) best = { offer: o, value: Math.min(subtotal, v) };
  });
  return best;
}

function seedCoupons() {
  return [
    { code: 'WELCOME10', type: 'pct', value: 10, min: 100, active: true, used: 0 },
    { code: 'FRYER50', type: 'amount', value: 50, min: 300, active: true, used: 0 }
  ];
}
function findCoupon(code) {
  const c = String(code || '').trim().toUpperCase();
  if (!c) return null;
  return (DB.coupons || []).find(x => String(x.code || '').toUpperCase() === c) || null;
}
function couponDiscount(code, subtotal) {
  const c = findCoupon(code);
  if (!c || !c.active) return { ok: false, msg: 'الكوبون مش موجود أو موقوف' };
  if (subtotal < (Number(c.min) || 0)) return { ok: false, msg: 'الكوبون بيتفعّل من ' + (c.min) + ' ج.م' };
  const v = c.type === 'pct' ? Math.round(subtotal * (Number(c.value) || 0)) / 100 : (Number(c.value) || 0);
  return { ok: true, value: Math.min(subtotal, v), coupon: c, msg: 'تم تطبيق كوبون ' + c.code };
}

function createOrder(o) {
  const code = nextOrderCode();
  const fee = o.type === 'delivery' ? Number(DB.settings.fee || 0) : 0;
  const subtotal = o.lines.reduce((s, l) => s + l.price * l.qty, 0);
  const discountType = o.discountType === 'pct' ? 'pct' : 'amount';
  let discount = discountType === 'pct' ? Math.round(subtotal * (Number(o.discount) || 0)) / 100 : (Number(o.discount) || 0);
  let couponUsed = null;
  let pointsUsed = 0;
  let offerUsed = null;
  const bo = bestOffer(subtotal);
  if (bo) { discount = discount + bo.value; offerUsed = { name: bo.offer.name, value: bo.value }; }
  if (o.coupon) {
    const cd = couponDiscount(o.coupon, subtotal);
    if (cd.ok) { discount = discount + cd.value; couponUsed = { code: cd.coupon.code, value: cd.value }; }
  }
  if (o.usePoints) {
    const c = DB.customers[(o.customer && o.customer.phone || '').trim()];
    const have = c ? (Number(c.points) || 0) : 0;
    pointsUsed = Math.min(Number(o.usePoints) || 0, have);
    const v = Math.round(pointsUsed * 10) / 100;
    if (v > 0) discount = discount + v;
  }
  const taxable = Math.max(0, subtotal - discount);
  const tax = Math.round(taxable * (Number(DB.settings.taxRate) || 0)) / 100;
  const service = Math.round(taxable * (Number(DB.settings.serviceRate) || 0)) / 100;
  const etaMinutes = o.type === 'delivery' ? Math.max(0, Number(o.etaMinutes != null ? o.etaMinutes : (DB.settings.deliveryEta || 0)) || 0) : 0;
  const etaAt = etaMinutes ? new Date(Date.now() + etaMinutes * 60000).toISOString() : null;
  const order = {
    id: 'o' + code, code, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    type: o.type, status: 'new', payment: o.payment || 'cash', source: o.source || 'cashier',
    etaMinutes, etaAt,
    table: o.table || null, staffId: o.staffId || null, shiftId: o.shiftId || null, branchId: o.branchId || DB.branchId || null, paid: !!o.paid,
    customer: o.customer || { name: 'عميل', phone: '', address: '' },
    lines: o.lines, subtotal, fee, discount, discountType, tax, service, total: taxable + fee + tax + service,
    coupon: couponUsed, pointsUsed, offer: offerUsed
  };
  DB.orders.push(order);
  if (couponUsed) {
    const c = findCoupon(couponUsed.code);
    if (c) c.used = (Number(c.used) || 0) + 1;
  }
  const key = (order.customer.phone || '').trim() || ('name:' + (order.customer.name || '').trim());
  if (key && key !== 'name:') {
    const prev = DB.customers[key] || { visits: 0, total: 0, points: 0 };
    DB.customers[key] = {
      name: order.customer.name || prev.name || 'عميل',
      phone: (order.customer.phone || '').trim(),
      address: order.customer.address || prev.address || '',
      visits: (Number(prev.visits) || 0) + 1,
      total: Math.round(((Number(prev.total) || 0) + Number(order.total || 0)) * 10) / 10,
      points: Math.max(0, (Number(prev.points) || 0) - pointsUsed + Math.floor(Number(order.total || 0) / 10)),
      lastAt: order.createdAt
    };
  }
  saveState();
  return order;
}

function setOrderStatus(id, status) {
  const o = DB.orders.find(x => x.id === id);
  if (!o) return;
  o.status = status;
  o.updatedAt = new Date().toISOString();
  saveState();
}

function ordersBetween(from, to) {
  return DB.orders.filter(o => {
    const t = new Date(o.createdAt).getTime();
    return t >= from && t <= to && o.status !== 'cancelled';
  });
}
