/* ===== Sanad Restaurant System - UI ===== */

const ICONS = {
  home: '<path d="M3 10.6 12 3l9 7.6V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  receipt: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  chat: '<path d="M4 4h16v12H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
  tables: '<rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 20h1M17 20h1M20 14v2"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-6M22 20H2"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5"/><path d="M17 5.2a3 3 0 0 1 0 5.6M18.5 14.8c2 .7 3.2 2.2 3.2 4.2"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.6M12 18.9v2.6M4.3 4.3l1.9 1.9M17.8 17.8l1.9 1.9M2.5 12h2.6M18.9 12h2.6M4.3 19.7l1.9-1.9M17.8 6.2l1.9-1.9"/>',
  pencil: '<path d="M4 20h4L20.5 7.5a2.1 2.1 0 0 0-3-3L4 18z"/>',
  send: '<path d="M4 12h13M11 6l6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bell: '<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
  truck: '<path d="M3 7h11v10H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18.5" r="1.6"/><circle cx="17" cy="18.5" r="1.6"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>'
};
function num(v) { return '<bdi dir="ltr">' + v + '</bdi>'; }

function ic(id, size) {
  size = size || 18;
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[id] || ''}</svg>`;
}

const PAGES = [
  { id: 'home', label: 'الرئيسية', icon: 'home' },
  { id: 'orders', label: 'الطلبات', icon: 'receipt' },
  { id: 'bot', label: 'بوت الواتساب', icon: 'chat' },
  { id: 'menu', label: 'المنيو', icon: 'list' },
  { id: 'pos', label: 'الكاشير', icon: 'calc' },
  { id: 'tables', label: 'الترابيزات', icon: 'tables' },
  { id: 'qr', label: 'كروت QR', icon: 'qr' },
  { id: 'reports', label: 'التقارير', icon: 'chart' },
  { id: 'stock', label: 'المخزون', icon: 'box' },
  { id: 'staff', label: 'فريق العمل', icon: 'users' },
  { id: 'customers', label: 'العملاء والولاء', icon: 'users' },
  { id: 'kitchen', label: 'شاشة المطبخ', icon: 'bell' },
  { id: 'barista', label: 'شاشة البارستا', icon: 'bell' },
  { id: 'reservations', label: 'الحجوزات', icon: 'calendar' },
  { id: 'waste', label: 'الهالك', icon: 'trash' },
  { id: 'suppliers', label: 'الموردين', icon: 'truck' },
  { id: 'payroll', label: 'الرواتب', icon: 'cash' },
  { id: 'settings', label: 'الإعدادات', icon: 'gear' }
];
const TABS = ['home', 'orders', 'bot', 'pos'];

const UI = {
  page: 'home',
  orderFilter: 'all',
  menuCat: 'all',
  range: 7,
  pos: { cart: [], type: 'delivery', payment: 'cash', name: '', phone: '', address: '', discount: 0, discountType: 'amount', coupon: '', usePoints: 0 },
  chat: [], chatPhone: '01098765432', typing: false, modal: null
};

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const timeOf = iso => new Date(iso).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
const dateOf = iso => new Date(iso).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });

function toast(msg) {
  const el = $('#toast');
  el.querySelector('span').textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ===== shell ===== */
const ROLE_PAGES = {
  'مدير': null,
  'كاشير': ['home', 'orders', 'pos', 'tables', 'qr', 'reservations'],
  'شيف مطبخ': ['kitchen', 'barista', 'orders'],
  'ويتر': ['orders', 'tables', 'reservations', 'barista'],
  'دليفري': ['orders']
};
function session() {
  try { return JSON.parse(localStorage.getItem('qalaya_session') || 'null'); } catch (e) { return null; }
}
function setSession(v) {
  if (v) localStorage.setItem('qalaya_session', JSON.stringify(v));
  else localStorage.removeItem('qalaya_session');
  UI.session = v;
}
function allowedPages() {
  const s = UI.session;
  if (!s) return [];
  const allow = ROLE_PAGES[s.role];
  return allow ? PAGES.filter(p => allow.includes(p.id)) : PAGES;
}

function renderShell() {
  const s = DB.settings;
  $('#brandName').textContent = s.name;
  $('#brandSub').textContent = (s.nameEn || '') + ' — ' + (s.tagline || '');
  $('#brandMark').innerHTML = '<img src="logo.webp" alt="">';
  $('#sidebar').innerHTML = `
    <div class="side-brand">
      <div class="brand-mark"><img src="logo.webp" alt=""></div>
      <div><div class="brand-name">${esc(s.name)}</div><div class="brand-sub">${esc(s.brand)}</div></div>
    </div>
    ${allowedPages().map(p => `<button class="side-link ${UI.page === p.id ? 'active' : ''}" data-act="go" data-id="${p.id}">${ic(p.icon, 18)}<span>${p.label}</span></button>`).join('')}
    <div class="side-foot">${UI.session ? esc(UI.session.name) + ' · ' + esc(UI.session.role) + ' — ' : ''}عرض تجريبي</div>
    ${(DB.branches && DB.branches.length) ? `<div style="padding:6px 10px 2px"><select data-branch style="width:100%;padding:8px;border-radius:10px;border:1px solid #e7ddcf;background:#fff;font-family:inherit;font-size:13px">${DB.branches.map(b => `<option value="${b.id}" ${DB.branchId === b.id ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}</select></div>` : ''}
    ${UI.session ? '<button class="side-link" data-act="logout">' + ic('gear', 18) + '<span>تسجيل الخروج</span></button>' : ''}`;
  const allowed = allowedPages().map(p => p.id);
  $('#tabbar').innerHTML = TABS.filter(id => allowed.includes(id)).map(id => {
    const p = PAGES.find(x => x.id === id);
    return `<button class="tab ${UI.page === id ? 'active' : ''}" data-act="go" data-id="${id}">${ic(p.icon, 20)}<span>${p.label.replace('بوت الواتساب', 'البوت')}</span></button>`;
  }).join('') + `<button class="tab ${['menu', 'reports', 'stock', 'settings'].includes(UI.page) ? 'active' : ''}" data-act="more"><span class="ic">⋯</span><span>المزيد</span></button>`;
}

function pageLogin() {
  const demo = DB.staff.filter(s => s.active).slice(0, 5)
    .map(s => `<div class="login-cred"><span>${esc(s.name)} — ${esc(s.role)}</span><bdi dir="ltr">${esc(s.pin)}</bdi></div>`).join('');
  return `<div class="login-wrap">
    <div class="login-card">
      <div class="login-brand"><div class="brand-mark"><img src="logo.webp" alt=""></div>
        <div><div class="login-name">${esc(DB.settings.name)}</div><div class="login-sub">${esc(DB.settings.nameEn || '')} — ${esc(DB.settings.tagline || '')}</div></div>
      </div>
      <div class="field"><label>اسم المستخدم</label><input id="loginUser" autocomplete="username" placeholder="اسم الموظف"></div>
      <div class="field"><label>كلمة السر (PIN)</label><input id="loginPass" type="password" inputmode="numeric" autocomplete="current-password" placeholder="••••"></div>
      <button class="btn primary block" data-act="login">دخول</button>
      <div class="login-demo">
        <div class="login-demo-title">بيانات الدخول للتجربة</div>
        ${demo}
      </div>
    </div>
  </div>`;
}

function render() {
  if (!UI.session) {
    $('#brandName').textContent = DB.settings.name;
    $('#brandSub').textContent = (DB.settings.nameEn || '') + ' — ' + (DB.settings.tagline || '');
    $('#brandMark').innerHTML = '<img src="logo.webp" alt="">';
    $('#sidebar').innerHTML = '';
    $('#tabbar').innerHTML = '';
    $('#view').innerHTML = pageLogin() + '<div class="site-foot"><div>© 2026 — محفوظ حق الطبع والنشر لدى سند ديجيتال لتطوير البرمجيات</div><div><bdi dir="ltr">Eng. Mohamed M. Dabah</bdi></div><div>رقم تليفون: <bdi dir="ltr">+201501084747</bdi></div></div>';
    $('#modal-root').innerHTML = '';
    return;
  }
  renderShell();
  const offEl = document.getElementById('offlineBadge');
  if (offEl) offEl.style.display = navigator.onLine ? 'none' : 'inline-block';
  const map = { home: pageHome, orders: pageOrders, bot: pageBot, menu: pageMenu, pos: pagePos, tables: pageTables, qr: pageQr, barista: pageBarista, kitchen: pageKitchen, customers: pageCustomers, reservations: pageReservations, waste: pageWaste, suppliers: pageSuppliers, payroll: pagePayroll, reports: pageReports, stock: pageStock, staff: pageStaff, settings: pageSettings };
  $('#view').innerHTML = (map[UI.page] || pageHome)() + '<div class="site-foot"><div>© 2026 — محفوظ حق الطبع والنشر لدى سند ديجيتال لتطوير البرمجيات</div><div><bdi dir="ltr">Eng. Mohamed M. Dabah</bdi></div><div>رقم تليفون: <bdi dir="ltr">+201501084747</bdi></div></div>';
  if (UI.page === 'bot') {
    const body = $('#chatBody');
    if (body) body.scrollTop = body.scrollHeight;
  }
  if (UI.modal) $('#modal-root').innerHTML = UI.modal;
  else $('#modal-root').innerHTML = '';
}

function go(page) {
  UI.modal = null;
  UI.page = page;
  history.replaceState(null, '', '#/' + page);
  render();
  window.scrollTo({ top: 0 });
}

/* ===== pages ===== */
function branchName(id) {
  const b = (DB.branches || []).find(x => x.id === (id || DB.branchId));
  return b ? b.name : 'الفرع الرئيسي';
}
function scopedOrders() {
  return (DB.orders || []).filter(o => !o.branchId || !DB.branchId || o.branchId === DB.branchId);
}
function todayStats() {
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const list = scopedOrders().filter(o => new Date(o.createdAt) >= start && o.status !== 'cancelled');
  const sales = list.reduce((s, o) => s + o.total, 0);
  return {
    count: list.length,
    sales,
    avg: list.length ? sales / list.length : 0,
    bot: list.filter(o => o.source === 'bot').length
  };
}

function pageHome() {
  const t = todayStats();
  const active = DB.orders.filter(o => ['new', 'preparing', 'out'].includes(o.status)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const low = DB.stock.filter(s => s.qty <= s.min);
  const out = DB.items.filter(i => !i.available);
  const top = topItems(DB.orders.filter(o => new Date(o.createdAt) >= new Date(new Date().setHours(0, 0, 0, 0)) && o.status !== 'cancelled')).slice(0, 3);
  return `
    <div class="page-head">
      <div>
        <div class="page-title">أهلاً</div>
        <div class="page-sub">ملخص شغل المطعم النهارده — ${new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
      </div>
      <button class="btn primary" data-act="go" data-id="pos">فتح الكاشير</button>
    </div>

    <div class="kpis">
      <div class="kpi brand"><div class="lbl">مبيعات اليوم</div><div class="val">${EGP(t.sales)}</div><div class="hint">${t.count} أوردر</div></div>
      <div class="kpi"><div class="lbl">أوردرات شغالة</div><div class="val">${active.length}</div><div class="hint">${active.filter(o => o.status === 'new').length} لسه جديد</div></div>
      <div class="kpi"><div class="lbl">متوسط الفاتورة</div><div class="val">${EGP(t.avg)}</div><div class="hint">اليوم</div></div>
      <div class="kpi"><div class="lbl">أوردرات من البوت</div><div class="val">${t.bot}</div><div class="hint">من غير ما حد يرد</div></div>
    </div>

    <div class="grid-2">
      <div class="stack">
        <div class="card">
          <div class="card-head"><div class="card-title">أوردرات شغالة (${active.length})</div><button class="link-btn" data-act="go" data-id="orders">كل الطلبات</button></div>
          ${active.length ? active.map(o => orderCard(o, true)).join('') : '<div class="empty">مفيش أوردرات شغالة دلوقتي</div>'}
        </div>
      </div>
      <div class="stack">
        <div class="card card-pad" style="background:linear-gradient(140deg,#8f020a,#5e0106);color:#fff;border:0">
          <div style="font-size:12px;opacity:.8;font-weight:800">بوت الواتساب</div>
          <div style="font-size:17px;font-weight:800;margin:4px 0 6px">بياخد الأوردر لوحده ٢٤ ساعة</div>
          <div style="font-size:12.5px;opacity:.9;line-height:1.6">العميل يكتب على واتساب، البوت يرد بالمنيو وياخد الطلب والعنوان، والأوردر ينزل هنا على طول.</div>
          <button class="btn" style="margin-top:10px;background:#fff;border:0" data-act="go" data-id="bot">جرّب البوت دلوقتي</button>
        </div>
        <div class="card">
          <div class="card-head"><div class="card-title">أعلى الأصناف النهارده</div></div>
          ${top.length ? top.map(x => `<div class="row"><div class="row-main"><div class="row-name">${esc(x.name)}</div><div class="row-sub">${x.qty} طلب</div></div><div class="row-price">${EGP(x.total)}</div></div>`).join('') : '<div class="empty">لسه مفيش مبيعات النهارده</div>'}
        </div>
        ${(low.length || out.length) ? `<div class="card">
          <div class="card-head"><div class="card-title">تنبيهات</div></div>
          ${low.map(s => `<div class="row"><div class="row-main"><div class="row-name">${esc(s.name)}</div><div class="row-sub">المخزون قرب يخلص</div></div><div class="row-price" style="color:#b8791a">${s.qty} ${esc(s.unit)}</div></div>`).join('')}
          ${out.map(i => `<div class="row"><div class="row-main"><div class="row-name">${esc(i.name)}</div><div class="row-sub">مقفول في المنيو (خلص)</div></div><div class="row-price" style="color:#c0392b">خلص</div></div>`).join('')}
        </div>` : ''}
      </div>
    </div>`;
}

function orderCard(o, compact) {
  const etaM = Number(o.etaMinutes || (DB.settings && DB.settings.deliveryEta) || 0);
  return `<div class="order" style="border:0;border-radius:0;box-shadow:none;border-bottom:1px solid #f4eee5">
    <div class="order-top">
      <div>
        <div class="order-code">#${o.code} ${o.paid ? `<span class="badge delivered" title="${esc(o.paidAt ? new Date(o.paidAt).toLocaleString('ar-EG') : '')}">مدفوع${o.paidBy ? ' · ' + esc(o.paidBy) : ''}</span>` : ''} <span class="badge ${o.status}">${statusLabel(o.status)}</span> <span class="badge ${o.source}">${o.source === 'bot' ? 'من البوت' : o.source === 'qr' ? 'من الترابيزة' : o.source === 'whatsapp' ? 'من واتساب' : o.source === 'split' ? 'جزء مقسوم' : 'كاشير'}</span>${o.splitOf ? `<span class="badge">جزء من #${(DB.orders.find(x => x.id === o.splitOf) || {}).code || ''}</span>` : ''}${o.mergedInto ? `<span class="badge cancelled">مدموجة</span>` : ''}</div>
        <div class="order-meta">${timeOf(o.createdAt)} · ${typeLabel(o.type)} · ${esc(o.customer.name || 'عميل')}${o.customer.phone ? ' · ' + num(esc(o.customer.phone)) : ''}</div>
      </div>
      <div class="row-price">${EGP(o.total)}</div>
    </div>
    ${compact ? '' : `<div class="order-lines">${o.lines.map(l => `<div><span>${l.qty} × ${esc(l.name)}${l.opts && l.opts.length ? `<div class="row-sub opts">${l.opts.map(x => esc(x.cname)).join(' · ')}</div>` : ''}${l.note ? `<div class="row-sub opts" style="color:#8f020a">ملاحظة: ${esc(l.note)}</div>` : ''}</span><span>${EGP(l.price * l.qty)}</span></div>`).join('')}</div>`}
    ${!compact && o.type === 'delivery' && o.customer.address ? `<div class="order-meta">${esc(o.customer.address)}</div>` : ''}
    ${o.type === 'delivery' && etaM ? `<div class="order-meta">توصيل تقريبي <b>${etaM} دقيقة</b>${o.etaAt ? ' — الوعد ' + new Date(o.etaAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) : ''}</div>` : ''}
    <div class="order-actions">
      ${o.status === 'new' ? `<button class="btn sm primary" data-act="status" data-id="${o.id}" data-v="preparing">بدء التحضير</button>` : ''}
      ${o.status === 'preparing' ? `<button class="btn sm primary" data-act="status" data-id="${o.id}" data-v="${o.type === 'delivery' ? 'out' : 'delivered'}">${o.type === 'delivery' ? 'خرج مع الدليفري' : 'جاهز للاستلام'}</button>` : ''}
      ${o.status === 'out' ? `<button class="btn sm primary" data-act="status" data-id="${o.id}" data-v="delivered">تم التسليم</button>` : ''}
      ${['new', 'preparing'].includes(o.status) ? `<button class="btn sm" data-act="status" data-id="${o.id}" data-v="cancelled">إلغاء</button>` : ''}
      ${['new', 'preparing', 'out'].includes(o.status) ? `<button class="btn sm" data-fact="splitOpen" data-id="${o.id}">تقسيم</button>` : ''}
      ${['new', 'preparing', 'out'].includes(o.status) && o.table ? `<button class="btn sm" data-fact="moveOpen" data-id="${o.id}">نقل</button>` : ''}
      ${!o.paid && o.status !== 'cancelled' ? `<button class="btn sm" data-act="markPaid" data-id="${o.id}">تم الدفع</button>` : ''}
      <button class="btn sm ghost" data-act="print" data-id="${o.id}">طباعة</button>
    </div>
  </div>`;
}

function pageOrders() {
  const filters = [['all', 'الكل'], ['new', 'جديد'], ['preparing', 'في التحضير'], ['out', 'مع الدليفري'], ['delivered', 'تم التسليم'], ['cancelled', 'ملغي']];
  const list = scopedOrders().filter(o => UI.orderFilter === 'all' || o.status === UI.orderFilter).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return `
    <div class="page-head">
      <div><div class="page-title">الطلبات</div><div class="page-sub">${list.length} أوردر</div></div>
      <button class="btn primary" data-act="go" data-id="pos">أوردر جديد</button>
    </div>
    <div class="chips">${filters.map(f => `<button class="chip ${UI.orderFilter === f[0] ? 'active' : ''}" data-act="filter" data-id="${f[0]}">${f[1]}</button>`).join('')}</div>
    <div class="card">
      ${list.length ? list.map(o => `<div style="padding:12px 14px;border-bottom:1px solid #f4eee5">${orderCard(o)}</div>`).join('') : '<div class="empty">مفيش أوردرات في القسم ده</div>'}
    </div>`;
}

function pageBot() {
  const chat = UI.chat.length ? UI.chat : [{ who: 'bot', text: DB.settings.botGreeting, at: new Date().toISOString() }];
  const quick = ['عايز أطلب', 'المنيو', '٢ كباب و رز', 'فين الأوردر'];
  return `
    <div class="page-head">
      <div><div class="page-title">بوت الواتساب</div><div class="page-sub">جرّبه هنا زي ما العميل بيكتب على واتساب المطعم</div></div>
    </div>
    <div class="note" style="margin-bottom:12px">ده نفس البوت اللي هيشتغل على رقم المطعم. الأوردر اللي هيتأكد هنا بينزل في «الطلبات» على طول ومكتوب عليه إنه من البوت.</div>
    <div class="grid-2">
      <div class="card card-pad" style="padding:8px">
        <div class="chat-wrap">
          <div class="chat-head">
            <div class="chat-avatar">ب</div>
            <div style="flex:1">
              <div class="chat-head-name">${esc(DB.settings.name)}</div>
              <div class="chat-head-sub">${UI.typing ? 'بيكتب...' : 'متصل دلوقتي · بوت'}</div>
            </div>
            <button class="btn sm" style="background:rgba(255,255,255,.15);border:0;color:#fff" data-act="chatNew">محادثة جديدة</button>
          </div>
          <div class="chat-body" id="chatBody">
            ${chat.map(m => `<div class="msg ${m.who}">${esc(m.text)}<span class="t">${timeOf(m.at)}</span></div>`).join('')}
            ${UI.typing ? '<div class="typing"><i></i><i></i><i></i></div>' : ''}
          </div>
          <div class="quick">${quick.map(q => `<button data-act="chip" data-id="${esc(q)}">${esc(q)}</button>`).join('')}</div>
          <div class="chat-input">
            <input id="chatText" placeholder="اكتب رسالتك..." autocomplete="off">
            <button class="chat-send" data-act="send" title="إرسال">${ic('send', 18)}</button>
          </div>
        </div>
      </div>
      <div class="stack">
        <div class="card card-pad">
          <div class="field"><label>رقم العميل (اللي بيكلم منه)</label><input id="chatPhone" value="${esc(UI.chatPhone)}"></div>
          <div class="note">البوت بيحفظ عنوان العميل بعد أول أوردر، فلو رجع تاني بيقوله «هوصل على نفس العنوان اللي قبل كده».</div>
        </div>
        <div class="card">
          <div class="card-head"><div class="card-title">إزاي بيرد</div></div>
          <div class="row"><div class="row-main"><div class="row-name">يعرض المنيو بالأقسام والأسعار</div></div></div>
          <div class="row"><div class="row-main"><div class="row-name">يفهم الطلب بالعربي («٢ كباب ورز»)</div></div></div>
          <div class="row"><div class="row-main"><div class="row-name">يسأل دليفري ولا استلام وياخد العنوان</div></div></div>
          <div class="row"><div class="row-main"><div class="row-name">يأكد الأوردر ويبعته للمطبخ</div></div></div>
          <div class="row"><div class="row-main"><div class="row-name">يرد على «فين الأوردر» بحالة الطلب</div></div></div>
          <div class="row"><div class="row-main"><div class="row-name">يعتذر عن الأصناف اللي خلصت</div></div></div>
        </div>
      </div>
    </div>`;
}


/* ===== تكلفة وربحية الصنف ===== */
function custPoints(phone) {
  const c = (DB.customers || {})[String(phone || '').trim()];
  return c ? (Number(c.points) || 0) : 0;
}
function pointsValue(pts) { return Math.round(Number(pts || 0) * 10) / 100; }

function itemCost(it) {
  const rec = ((DB.recipes || {})[it && it.id] || []);
  return rec.reduce((s, r) => {
    const st = (DB.stock || []).find(x => x && x.id === r.stockId);
    return s + (Number(r.qty) || 0) * (Number(st && st.cost) || 0);
  }, 0);
}
function itemProfitRows() {
  return (DB.items || []).filter(i => !i.sizes).map(i => {
    const cost = itemCost(i), price = Number(i.price) || 0;
    const margin = price ? Math.round(((price - cost) / price) * 100) : 0;
    return { id: i.id, name: i.name, price, cost: Math.round(cost * 10) / 10, profit: Math.round((price - cost) * 10) / 10, margin };
  }).filter(r => r.cost > 0).sort((a, b) => b.profit - a.profit);
}

function pageMenu() {
  const cats = [{ id: 'all', name: 'كل الأقسام' }].concat(DB.cats);
  const items = DB.items.filter(i => UI.menuCat === 'all' || i.cat === UI.menuCat);
  return `
    <div class="page-head">
      <div><div class="page-title">المنيو</div><div class="page-sub">${DB.items.length} صنف · ${DB.items.filter(i => !i.available).length} خلص</div></div>
      <button class="btn primary" data-act="itemNew">+ صنف جديد</button>
    </div>
    <div class="chips">${cats.map(c => `<button class="chip ${UI.menuCat === c.id ? 'active' : ''}" data-act="cat" data-id="${c.id}">${c.name}</button>`).join('')}</div>
    <div class="card">
      ${items.length ? items.map(i => `
        <div class="row">
          <div class="row-main">
            <div class="row-name">${esc(i.name)} ${i.available ? '' : '<span class="badge cancelled">خلص</span>'}</div>
            <div class="row-sub">${esc(catName(i.cat))}${i.desc ? ' · ' + esc(i.desc) : ''}</div>
            ${itemCost(i) ? `<div class="row-sub">التكلفة ~${EGP(Math.round(itemCost(i) * 10) / 10)} ج.م · الربح ${EGP(Math.round((Number(i.price) - itemCost(i)) * 10) / 10)} ج.م${Number(i.price) ? ' (' + Math.round(((Number(i.price) - itemCost(i)) / Number(i.price)) * 100) + '%)' : ''}</div>` : ''}
          </div>
          <div class="row-price">${i.sizes ? i.sizes.map(x => x.label + ' ' + x.price).join(' · ') : EGP(i.price)}</div>
          <button class="switch ${i.available ? 'on' : ''}" data-act="toggle" data-id="${i.id}" title="متاح / خلص"></button>
          <button class="btn sm" data-act="recipeOpen" data-id="${i.id}">الوصفة</button>
          <button class="icon-btn" data-act="itemEdit" data-id="${i.id}" title="تعديل">${ic('pencil', 15)}</button>
        </div>`).join('') : '<div class="empty">مفيش أصناف في القسم ده</div>'}
    </div>`;
}

function pagePos() {
  const p = UI.pos;
  const sub = p.cart.reduce((s, l) => s + l.price * l.qty, 0);
  const fee = p.type === 'delivery' ? Number(DB.settings.fee || 0) : 0;
  let disc = p.discountType === 'pct' ? Math.round(sub * (Number(p.discount || 0))) / 100 : Number(p.discount || 0);
  const cp = p.coupon ? couponDiscount(p.coupon, sub) : null;
  if (cp && cp.ok) disc = disc + cp.value;
  const liveOffer = bestOffer(sub);
  if (liveOffer) disc = disc + liveOffer.value;
  const ptsUsed = Math.min(Number(p.usePoints) || 0, custPoints(p.phone));
  const ptsDisc = pointsValue(ptsUsed);
  if (ptsDisc) disc = disc + ptsDisc;
  const taxable = Math.max(0, sub - disc);
  const taxRate = Number(DB.settings.taxRate || 0);
  const svcRate = Number(DB.settings.serviceRate || 0);
  const tax = Math.round(taxable * taxRate) / 100;
  const service = Math.round(taxable * svcRate) / 100;
  const total = taxable + fee + tax + service;
  const grouped = DB.cats.map(c => ({ c, items: DB.items.filter(i => i.cat === c.id) })).filter(g => g.items.length);
  return `
    <div class="page-head">
      <div><div class="page-title">الكاشير</div><div class="page-sub">أوردر جديد من التليفون أو من الفرع</div></div>
      ${p.cart.length ? `<button class="btn" data-act="posClear">مسح السلة</button>` : ''}
    </div>
    <div class="pos-wrap">
      <div class="stack">
        ${grouped.map(g => `
          <div class="card">
            <div class="card-head"><div class="card-title">${g.c.name}</div></div>
            <div class="card-pad"><div class="pos-grid">
              ${g.items.map(i => `<button class="pos-item ${i.available ? '' : 'off'}" data-act="posAdd" data-id="${i.id}" ${i.available ? '' : 'disabled'}>
                <span class="nm">${esc(i.name)}</span><span class="pr">${i.sizes ? i.sizes.map(x => x.label + ' ' + x.price).join(' · ') : EGP(i.price)}</span></button>`).join('')}
            </div></div>
          </div>`).join('')}
      </div>
      <div class="stack">
        <div class="card pos-cart">
          <div class="card-head"><div class="card-title">السلة (${p.cart.reduce((s, l) => s + l.qty, 0)})</div></div>
          <div class="card-pad">
            ${p.cart.length ? p.cart.map(l => `<div class="cart-line">
              <div class="nm">${esc(l.name)}${l.opts && l.opts.length ? `<div class="row-sub opts">${l.opts.map(o => esc(o.cname)).join(' · ')}</div>` : ''}<div class="row-sub">${EGP(l.price)}</div></div>
              <div class="qty"><button data-act="posDec" data-key="${esc(l.key || l.id)}">−</button><span>${l.qty}</span><button data-act="posInc" data-key="${esc(l.key || l.id)}">+</button></div>
              <div class="row-price">${EGP(l.price * l.qty)}</div>
            </div>`).join('') : '<div class="empty">اختار أصناف من الشمال</div>'}
            <div style="margin-top:12px">
              <div class="field"><label>نوع الأوردر</label>
                <div class="seg">
                  ${[['delivery', 'دليفري'], ['pickup', 'استلام'], ['dinein', 'صالة']].map(t => `<button class="${p.type === t[0] ? 'active' : ''}" data-act="posType" data-id="${t[0]}">${t[1]}</button>`).join('')}
                </div>
              </div>
              <div class="field"><label>اسم العميل</label><input id="posName" value="${esc(p.name)}" placeholder="اسم العميل"></div>
              <div class="field"><label>رقم الموبايل</label><input id="posPhone" value="${esc(p.phone)}" placeholder="01xxxxxxxxx" oninput="var h=document.getElementById('ptsHint'); if(h) h.textContent=custPoints(this.value);"></div>
              ${p.type === 'dinein' ? `<div class="field"><label>رقم الترابيزة</label><select id="posTable">${Array.from({ length: DB.tables || 25 }, (_, i) => i + 1).map(n => `<option value="${n}" ${p.table === n ? 'selected' : ''}>ترابيزة ${n}</option>`).join('')}</select></div>` : ''}
              ${p.type === 'delivery' ? `<div class="field"><label>العنوان</label><input id="posAddress" value="${esc(p.address)}" placeholder="الشارع وعلامة مميزة"></div>
              <div class="row-sub" style="margin:-4px 0 10px">وقت التوصيل اللي بيظهر للعميل: <b>${Number(DB.settings.deliveryEta || 0)} دقيقة</b> — من الإعدادات</div>` : ''}
              <div class="field"><label>خصم على الفاتورة</label>
                <div class="seg">${[['amount', 'مبلغ'], ['pct', 'نسبة %']].map(t => `<button class="${p.discountType === t[0] ? 'active' : ''}" data-act="posDiscType" data-id="${t[0]}">${t[1]}</button>`).join('')}</div>
                <input id="posDisc" type="number" value="${Number(p.discount || 0)}" placeholder="0">
              </div>
              ${liveOffer ? `<div class="note" style="border:1.5px solid var(--brand);padding:8px;border-radius:10px">عرض ساري دلوقتي: <b>${esc(liveOffer.offer.name)}</b> — خصم ${EGP(liveOffer.value)} ج.م</div>` : ''}
              <div class="field"><label>كوبون خصم (اختياري)</label>
                <div style="display:flex;gap:6px">
                  <input id="posCoupon" value="${esc(p.coupon || '')}" placeholder="كود الكوبون" style="flex:1" dir="ltr">
                  <button class="btn sm" data-act="posCoupon">تطبيق</button>
                </div>
                ${p.coupon ? `<div class="row-sub">كوبون مطبّق: <b dir="ltr">${esc(p.coupon)}</b> <button class="btn sm ghost" data-act="posCouponClear">شيل</button></div>` : ''}
              </div>
              <div class="field"><label>نقاط الولاء</label>
                <div class="row-sub">العميل عنده <b id="ptsHint">${custPoints(p.phone)}</b> نقطة (100 نقطة = 10 ج.م خصم)</div>
                <div style="display:flex;gap:6px;margin-top:6px">
                  <input id="posPoints" type="number" min="0" value="${Number(p.usePoints) || 0}" placeholder="نقاط تستخدمها" style="flex:1">
                  <button class="btn sm" data-act="posUsePoints">تطبيق</button>
                </div>
              </div>
              <div class="field"><label>طريقة الدفع</label>
                <div class="seg">${[['cash', 'كاش'], ['visa', 'فيزا'], ['instapay', 'انستاباي']].map(t => `<button class="${p.payment === t[0] ? 'active' : ''}" data-act="posPay" data-id="${t[0]}">${t[1]}</button>`).join('')}</div>
              </div>
            </div>
            <div style="font-size:13px;color:var(--muted)">
              <div style="display:flex;justify-content:space-between;padding:3px 0"><span>الإجمالي الفرعي</span><span>${EGP(sub)}</span></div>
              ${(disc - (liveOffer ? liveOffer.value : 0)) ? `<div style="display:flex;justify-content:space-between;padding:3px 0"><span>خصم</span><span>− ${EGP(disc - (liveOffer ? liveOffer.value : 0))}</span></div>` : ''}
              ${ptsDisc ? `<div style="display:flex;justify-content:space-between;padding:3px 0"><span>نقاط ولاء (${ptsUsed} نقطة)</span><span>− ${EGP(ptsDisc)}</span></div>` : ''}
              ${liveOffer ? `<div style="display:flex;justify-content:space-between;padding:3px 0"><span>عرض: ${esc(liveOffer.offer.name)}</span><span>− ${EGP(liveOffer.value)}</span></div>` : ''}
              <div style="display:flex;justify-content:space-between;padding:3px 0"><span>التوصيل</span><span>${EGP(fee)}</span></div>
              ${tax ? `<div style="display:flex;justify-content:space-between;padding:3px 0"><span>ضريبة ${taxRate}%</span><span>${EGP(tax)}</span></div>` : ''}
              ${service ? `<div style="display:flex;justify-content:space-between;padding:3px 0"><span>خدمة ${svcRate}%</span><span>${EGP(service)}</span></div>` : ''}
            </div>
            <div class="total-bar"><span>الإجمالي</span><span class="amt">${EGP(total)}</span></div>
            ${openShiftNow() ? `<div class="row-sub" style="margin-top:8px">شيفت مفتوح · ${esc(((DB.staff || []).find(x => x.id === openShiftNow().staffId) || {}).name || 'كاشير')} · من ${new Date(openShiftNow().openedAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</div>` : `<div class="note" style="margin-top:10px;border:1.5px solid var(--brand);padding:10px;border-radius:10px">مفيش شيفت مفتوح — لازم تفتح شيفت قبل ما تحفظ أي أوردر.<div style="margin-top:8px"><button class="btn sm primary" data-act="shiftOpen">بدء شيفت</button></div></div>`}
            <button class="btn primary block" style="margin-top:10px" data-act="posSave" ${p.cart.length && openShiftNow() ? '' : 'disabled'}>حفظ الأوردر</button>
            <button class="btn block ghost" style="margin-top:8px" data-act="posSavePrint" ${p.cart.length && openShiftNow() ? '' : 'disabled'}>حفظ وطباعة الفاتورة</button>
          </div>
        </div>
      </div>
    </div>
    ${p.cart.length ? `<div class="pos-mini">
      <div><div class="n">${p.cart.reduce((s, l) => s + l.qty, 0)} صنف في السلة</div><div class="amt">${EGP(total)}</div></div>
      <button data-act="posScroll">اعرض السلة</button>
    </div>` : ''}`;
}

function topItems(orders) {
  const map = {};
  orders.forEach(o => (o.lines || []).filter(l => !l.synthetic).forEach(l => {
    map[l.name] = map[l.name] || { name: l.name, qty: 0, total: 0 };
    map[l.name].qty += l.qty;
    map[l.name].total += l.price * l.qty;
  }));
  return Object.values(map).sort((a, b) => b.total - a.total);
}

function pageReports() {
  const days = UI.range;
  const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - (days - 1));
  const list = scopedOrders().filter(o => new Date(o.createdAt) >= start && o.status !== 'cancelled');
  const sales = list.reduce((s, o) => s + o.total, 0);
  const avg = list.length ? sales / list.length : 0;
  const byType = ['delivery', 'pickup', 'dinein'].map(t => ({ t, n: list.filter(o => o.type === t).length, v: list.filter(o => o.type === t).reduce((s, o) => s + o.total, 0) }));
  const byPay = ['cash', 'visa', 'instapay', 'online'].map(t => ({ t, n: list.filter(o => o.payment === t).length, v: list.filter(o => o.payment === t).reduce((s, o) => s + o.total, 0) }));
  const tops = topItems(list).slice(0, 6);
  const maxTop = tops.length ? tops[0].total : 1;
  const daysArr = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i);
    const next = new Date(d); next.setDate(next.getDate() + 1);
    const v = DB.orders.filter(o => { const x = new Date(o.createdAt); return x >= d && x < next && o.status !== 'cancelled'; }).reduce((s, o) => s + o.total, 0);
    daysArr.push({ label: d.toLocaleDateString('ar-EG', { weekday: 'short' }), v });
  }
  const maxDay = Math.max.apply(null, daysArr.map(d => d.v).concat([1]));
  return `
    <div class="page-head">
      <div><div class="page-title">التقارير</div><div class="page-sub">آخر ${days} يوم · ${esc(branchName())}</div></div>
      <div class="seg">${[[1, 'اليوم'], [7, '٧ أيام'], [30, '٣٠ يوم']].map(r => `<button class="${UI.range === r[0] ? 'active' : ''}" data-act="range" data-id="${r[0]}">${r[1]}</button>`).join('')}</div>
    </div>
    <div class="kpis">
      <div class="kpi brand"><div class="lbl">إجمالي المبيعات</div><div class="val">${EGP(sales)}</div><div class="hint">${list.length} أوردر</div></div>
      <div class="kpi"><div class="lbl">متوسط الفاتورة</div><div class="val">${EGP(avg)}</div><div class="hint">للفاتورة</div></div>
      <div class="kpi"><div class="lbl">دليفري</div><div class="val">${byType[0].n}</div><div class="hint">${EGP(byType[0].v)}</div></div>
      <div class="kpi"><div class="lbl">استلام وصالة</div><div class="val">${byType[1].n + byType[2].n}</div><div class="hint">${EGP(byType[1].v + byType[2].v)}</div></div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-head"><div class="card-title">مبيعات آخر ٧ أيام</div></div>
        <div class="card-pad">
          <div class="bars">${daysArr.map(d => `<div class="bar-col"><div class="v">${Math.round(d.v)}</div><div class="bar" style="height:${Math.max(3, Math.round(d.v / maxDay * 100))}%"></div><div class="d">${d.label}</div></div>`).join('')}</div>
        </div>
      </div>
      <div class="card">
        <div class="card-head"><div class="card-title">أعلى الأصناف</div></div>
        <div class="card-pad">
          ${tops.length ? tops.map(t => `<div class="mini-row"><div class="nm">${esc(t.name)}</div><div class="track"><div class="fill" style="width:${Math.round(t.total / maxTop * 100)}%"></div></div><div class="v">${EGP(t.total)}</div></div>`).join('') : '<div class="empty">مفيش مبيعات في الفترة دي</div>'}
        </div>
      </div>
    </div>
    <div class="card" style="margin-top:12px">
      <div class="card-head"><div class="card-title">ربحية الأصناف (سعر − تكلفة المكونات)</div></div>
      ${(() => { const rows = itemProfitRows().slice(0, 8); return rows.length ? rows.map(r => `<div class="row"><div class="row-main"><div class="row-name">${esc(r.name)}</div><div class="row-sub">سعر ${EGP(r.price)} · تكلفة ${EGP(r.cost)} · هامش ${r.margin}%</div></div><div class="row-price" style="color:${r.profit > 0 ? '#1c7a4d' : '#c0392b'}">${EGP(r.profit)}</div></div>`).join('') : '<div class="empty">حدد وصفة للصنف الأول عشان نحسب تكلفته</div>'; })()}
    </div>
    <div class="grid-2" style="margin-top:12px">
      <div class="card">
        <div class="card-head"><div class="card-title">حسب نوع الأوردر</div></div>
        ${byType.map(x => `<div class="row"><div class="row-main"><div class="row-name">${typeLabel(x.t)}</div><div class="row-sub">${x.n} أوردر</div></div><div class="row-price">${EGP(x.v)}</div></div>`).join('')}
      </div>
      <div class="card">
        <div class="card-head"><div class="card-title">حسب طريقة الدفع</div></div>
        ${byPay.map(x => `<div class="row"><div class="row-main"><div class="row-name">${paymentLabel(x.t)}</div><div class="row-sub">${x.n} أوردر</div></div><div class="row-price">${EGP(x.v)}</div></div>`).join('')}
      </div>
    </div>`;
}


/* ===== وصفة الصنف / الجرد / أوامر الشراء ===== */
function recipeModal(id) {
  const it = DB.items.find(x => x.id === id);
  if (!it) return;
  const rows = ((DB.recipes || {})[id] || []);
  openModal(`<h3>وصفة: ${esc(it.name)}</h3>
    <div class="note">كل مكوّن بيتخصم من المخزون أوتوماتيك مع كل وحدة تتبيع.</div>
    <div id="recRows" class="stack" style="margin-top:10px">
      ${rows.map((r, ix) => `<div class="row" data-rec="${ix}">
        <select class="recStock">${DB.stock.map(s => `<option value="${s.id}" ${s.id === r.stockId ? 'selected' : ''}>${esc(s.name)} (${esc(s.unit)})</option>`).join('')}</select>
        <input class="recQty" type="number" step="0.001" value="${r.qty}" style="width:90px">
        <button class="btn sm ghost" data-act="recDel" data-v="${ix}">حذف</button>
      </div>`).join('') || '<div class="empty">مفيش مكوّنات</div>'}
    </div>
    <button class="btn sm" style="margin-top:8px" data-act="recAdd">+ مكوّن</button>
    <div class="modal-actions"><button class="btn primary" style="flex:1" data-act="recSave" data-id="${id}">حفظ الوصفة</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
}
function recRead() {
  const out = [];
  document.querySelectorAll('#recRows .row').forEach(r => {
    const s = r.querySelector('.recStock'), q = r.querySelector('.recQty');
    if (s && q && Number(q.value) > 0) out.push({ stockId: s.value, qty: Number(q.value) });
  });
  return out;
}
function countModal() {
  openModal(`<h3>جرد المخزون</h3>
    <div class="note">اكتب الكمية الفعلية اللي عدّيتها، والنظام هيحسب الفرق ويظبط المخزون.</div>
    <div class="stack" style="margin-top:10px">
      ${DB.stock.map(s => `<div class="row">
        <div class="row-main"><div class="row-name">${esc(s.name)}</div><div class="row-sub">النظام: ${s.qty} ${esc(s.unit)}</div></div>
        <input class="cntQty" data-id="${s.id}" type="number" step="0.001" placeholder="${s.qty}" style="width:100px">
      </div>`).join('')}
    </div>
    <div class="modal-actions"><button class="btn primary" style="flex:1" data-act="countSave">حفظ الجرد</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
}
function poModal() {
  const low = DB.stock.filter(s => Number(s.qty) <= Number(s.min));
  const list = low.concat(DB.stock.filter(s => Number(s.qty) > Number(s.min)));
  openModal(`<h3>أمر شراء</h3>
    <div class="note">${low.length ? 'الأصناف دي وصلت للحد الأدنى — عدّل الكميات واطلب.' : 'مفيش أصناف تحت الحد الأدنى، بس تقدر تطلب أي صنف.'}</div>
    <div class="stack" style="margin-top:10px">
      ${list.map(s => `<div class="row">
        <div class="row-main"><div class="row-name">${esc(s.name)}</div><div class="row-sub">المتاح ${s.qty} ${esc(s.unit)} · الحد الأدنى ${s.min} · تكلفة ${EGP(s.cost || 0)}</div></div>
        <input class="poQty" data-id="${s.id}" type="number" step="0.001" placeholder="${Math.max(1, Math.ceil((Number(s.min) * 2) - Number(s.qty)))}" style="width:100px">
      </div>`).join('')}
    </div>
    <div class="field" style="margin-top:10px"><label>المورد (اختياري)</label><input id="poSupplier" placeholder="اسم المورد"></div>
    <div class="modal-actions"><button class="btn primary" style="flex:1" data-act="poSave">إنشاء الأمر</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
}

/* ===== العملاء والولاء والكوبونات ===== */
function pageCustomers() {
  const list = Object.keys(DB.customers || {}).map(k => Object.assign({ key: k }, DB.customers[k]))
    .sort((a, b) => (Number(b.total) || 0) - (Number(a.total) || 0));
  const totalPoints = list.reduce((s, c) => s + (Number(c.points) || 0), 0);
  return `
    <div class="page-head"><div><div class="page-title">العملاء والولاء</div><div class="page-sub">${list.length} عميل · ${totalPoints} نقطة متاحة</div></div></div>
    <div class="card">
      <div class="card-head"><div class="card-title">العملاء</div></div>
      ${list.length ? list.map(c => `<div class="row">
        <div class="row-main">
          <div class="row-name">${esc(c.name || 'عميل')}</div>
          <div class="row-sub">${c.phone ? num(esc(c.phone)) + ' · ' : ''}${c.visits || 0} زيارة · ${EGP(c.total || 0)} إجمالي${c.lastAt ? ' · آخر زيارة ' + new Date(c.lastAt).toLocaleDateString('ar-EG') : ''}</div>
        </div>
        <div class="row-price">${c.points || 0} نقطة</div>
      </div>`).join('') : '<div class="empty">لسه مفيش عملاء — أول أوردر باسم ورقم عميل هيظهر هنا</div>'}
    </div>
    <div class="card" style="margin-top:12px">
      <div class="card-head"><div class="card-title">العروض المجدولة</div></div>
      ${(DB.offers || []).map(o => `<div class="row">
        <div class="row-main">
          <div class="row-name">${esc(o.name)} ${offerLive(o) ? '<span class="badge">شغال دلوقتي</span>' : (o.active ? '<span class="badge new">مستني وقته</span>' : '<span class="badge cancelled">موقوف</span>')}</div>
          <div class="row-sub">${o.type === 'pct' ? o.value + '% خصم' : EGP(o.value) + ' خصم'} · من ${EGP(o.min || 0)} · ${(o.days || []).map(d => ['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'][d]).join('، ') || 'كل الأيام'} · من ${o.from} لـ ${o.to}</div>
        </div>
        <button class="btn sm ${o.active ? 'ghost' : ''}" data-act="offerToggle" data-id="${o.id}">${o.active ? 'إيقاف' : 'تشغيل'}</button>
      </div>`).join('') || '<div class="empty">مفيش عروض</div>'}
      <div class="card-pad" style="display:flex;gap:6px;flex-wrap:wrap">
        <input id="ofName" placeholder="اسم العرض" style="flex:1;min-width:120px">
        <input id="ofValue" type="number" placeholder="القيمة" style="width:90px">
        <select id="ofType"><option value="pct">%</option><option value="amount">ج.م</option></select>
        <input id="ofMin" type="number" placeholder="أقل أوردر" style="width:110px">
        <input id="ofFrom" type="time" value="12:00" style="width:110px">
        <input id="ofTo" type="time" value="16:00" style="width:110px">
        <button class="btn primary" data-act="offerNew">إضافة عرض</button>
      </div>
      <div class="row-sub" style="padding:0 14px 12px">العرض بيتطبق تلقائي في الكاشير في وقته، وبيتجمع مع الكوبون والنقاط.</div>
    </div>
    <div class="card" style="margin-top:12px">
      <div class="card-head"><div class="card-title">كوبونات الخصم</div></div>
      ${(DB.coupons || []).map(c => `<div class="row">
        <div class="row-main"><div class="row-name" dir="ltr">${esc(c.code)} ${c.active ? '<span class="badge">شغال</span>' : '<span class="badge cancelled">موقوف</span>'}</div><div class="row-sub">${c.type === 'pct' ? c.value + '% خصم' : EGP(c.value) + ' خصم'} · من ${EGP(c.min || 0)} · استُخدم ${c.used || 0} مرة</div></div>
        <button class="btn sm ${c.active ? 'ghost' : ''}" data-act="couponToggle" data-id="${esc(c.code)}">${c.active ? 'إيقاف' : 'تشغيل'}</button>
      </div>`).join('') || '<div class="empty">مفيش كوبونات</div>'}
      <div class="card-pad" style="display:flex;gap:6px;flex-wrap:wrap">
        <input id="cpCode" placeholder="كود جديد" dir="ltr" style="flex:1;min-width:120px">
        <input id="cpValue" type="number" placeholder="القيمة" style="width:90px">
        <select id="cpType"><option value="pct">%</option><option value="amount">ج.م</option></select>
        <input id="cpMin" type="number" placeholder="أقل أوردر" style="width:110px">
        <button class="btn primary" data-act="couponNew">إضافة كوبون</button>
      </div>
    </div>`;
}

function pageStock() {
  return `
    <div class="page-head">
      <div><div class="page-title">المخزون</div><div class="page-sub">${DB.stock.filter(s => s.qty <= s.min).length} صنف محتاج طلب</div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="countOpen">جرد المخزون</button><button class="btn" data-act="poOpen">أمر شراء</button><button class="btn primary" data-act="stockNew">+ صنف للمخزن</button></div>
    </div>
    <div class="card">
      ${DB.stock.map(s => `<div class="row">
        <div class="row-main">
          <div class="row-name">${esc(s.name)} ${s.qty <= s.min ? '<span class="badge new">قرب يخلص</span>' : ''}</div>
          <div class="row-sub">الحد الأدنى ${s.min} ${esc(s.unit)} · تكلفة الوحدة ${EGP(s.cost || 0)} · قيمة المخزون ${EGP(Math.round((Number(s.cost) || 0) * (Number(s.qty) || 0)))}</div>
        </div>
        <button class="btn sm" data-act="stockCost" data-id="${s.id}">تكلفة</button>
        <button class="btn sm" data-act="stockMoves" data-id="${s.id}">حركة</button>
        <div class="qty"><button data-act="stockAdj" data-id="${s.id}" data-v="-1">−</button><span>${s.qty} ${esc(s.unit)}</span><button data-act="stockAdj" data-id="${s.id}" data-v="1">+</button></div>
      </div>`).join('')}
    </div>
    <div class="card" style="margin-top:12px">
      <div class="card-head"><div class="card-title">أوامر الشراء</div></div>
      ${(DB.purchases || []).slice(-6).reverse().map(p => `<div class="row">
        <div class="row-main"><div class="row-name">${esc(p.supplier || 'مورد')} · ${EGP(p.total || 0)}</div><div class="row-sub">${new Date(p.at).toLocaleString('ar-EG')} · ${(p.lines || []).length} صنف · ${p.received ? 'اتستلم' : 'مستني'}</div></div>
        ${p.received ? '<span class="badge">اتستلم</span>' : `<button class="btn sm primary" data-act="poReceive" data-id="${p.id}">استلام</button>`}
      </div>`).join('') || '<div class="empty">مفيش أوامر شراء لسه</div>'}
    </div>
    <div class="card" style="margin-top:12px">
      <div class="card-head"><div class="card-title">آخر جرد</div></div>
      ${(DB.counts || []).slice(-1).map(c => `<div class="row"><div class="row-main"><div class="row-name">${new Date(c.at).toLocaleString('ar-EG')}</div><div class="row-sub">${(c.lines || []).filter(l => l.diff !== 0).length} صنف فيه فرق من ${(c.lines || []).length}</div></div></div>`).join('') || '<div class="empty">معملتش جرد لسه</div>'}
    </div>`;
}

function pageTables() {
  const open = DB.orders.filter(o => o.type === 'dinein' && ['new', 'preparing', 'out'].includes(o.status));
  const tables = Array.from({ length: DB.tables || 25 }, (_, i) => i + 1);
  return `
    <div class="page-head">
      <div><div class="page-title">الترابيزات</div><div class="page-sub">${open.length} ترابيزة مشغولة من ${DB.tables}</div></div>
      <div style="display:flex;gap:8px"><button class="btn" data-act="go" data-id="qr">كروت QR</button><button class="btn primary" data-act="go" data-id="pos">أوردر صالة</button></div>
    </div>
    <div class="tables-grid">
      ${tables.map(n => {
        const ords = open.filter(o => o.table === n);
        const total = ords.reduce((s, o) => s + o.total, 0);
        return `<div class="table-card ${ords.length ? 'busy' : ''}">
          <div class="tn">ترابيزة ${n}</div>
          ${ords.length ? `<div class="ts">${EGP(total)}</div>
            <div class="row-sub">${ords.map(o => '#' + o.code + ' ' + statusLabel(o.status)).join(' · ')}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center"><button class="btn sm" data-fact="mergeOpen" data-id="${n}">دمج</button><button class="btn sm" data-act="tableClose" data-id="${n}">إغلاق الترابيزة</button></div>` : `<div class="ts free">فاضية</div>`}
        </div>`;
      }).join('')}
    </div>`;
}

function pageQr() {
  const base = location.origin + location.pathname.replace(/[^/]*$/, '');
  const tables = Array.from({ length: DB.tables || 25 }, (_, i) => i + 1);
  return `
    <div class="page-head">
      <div><div class="page-title">كروت QR للترابيزات</div><div class="page-sub">اطبع الكارت وحطه على الترابيزة — العميل يصوره ويطلب من موبايله</div></div>
      <button class="btn primary" data-act="printQr">طباعة الكروت</button>
    </div>
    <div class="note" style="margin-bottom:12px">كل كارت مفتوح على منيو الترابيزة دي، والعميل يطلب من موبايله من غير ما يستنى حد. الأوردر بينزل في «الطلبات» ومكتوب عليه رقم الترابيزة.</div>
    <div class="qr-grid">
      ${tables.map(n => `<div class="qr-card">
        <div class="qr-name">${esc(DB.settings.name)}</div>
        <img alt="QR ترابيزة ${n}" src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=${encodeURIComponent(base + 'menu.html?table=' + n)}">
        <div class="qr-table">ترابيزة ${n}</div>
        <div class="qr-hint">صور الكود واطلب من موبايلك</div>
        <div class="qr-foot">© سند ديجيتال لتطوير البرمجيات — 2026</div>
      </div>`).join('')}
    </div>`;
}

function pageStaff() {
  const openShifts = DB.shifts.filter(s => !s.closedAt);
  const rolePerms = {
    'مدير': 'كل حاجة: المنيو، التقارير، المخزون، الموظفين، الكاشير',
    'كاشير': 'الكاشير والطلبات والترابيزات',
    'شيف مطبخ': 'شاشة الطلبات بس (يشوف ويغيّر حالة الأوردر)',
    'ويتر': 'الطلبات والترابيزات بس',
    'دليفري': 'الأوردرات اللي معاه بس'
  };
  return `
    <div class="page-head">
      <div><div class="page-title">فريق العمل</div><div class="page-sub">${DB.staff.length} موظف · ${openShifts.length} شيفت مفتوح · ${esc(branchName())}</div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="expenseOpen">مصروف نثري</button><button class="btn" data-act="shiftOpen">بدء شيفت</button><button class="btn primary" data-act="staffNew">+ موظف</button></div>
    </div>
    <div class="card" style="margin-bottom:12px">
      <div class="card-head"><div class="card-title">شيفتات مفتوحة</div></div>
      ${openShifts.length ? openShifts.map(s => {
        const st = DB.staff.find(x => x.id === s.staffId) || { name: 'موظف' };
        const cash = shiftOrders(s).filter(o => o.payment === 'cash').reduce((a, o) => a + Number(o.total || 0), 0);
        const n = shiftOrders(s).length;
        return `<div class="row"><div class="row-main"><div class="row-name">${esc(st.name)}</div><div class="row-sub">فتح ${timeOf(s.openedAt)} · نقدية افتتاحية ${EGP(s.cashStart)} · ${n} أوردر</div></div><div class="row-price">${EGP(s.cashStart + cash)}</div><button class="btn sm" data-act="printShift" data-id="${s.id}">طباعة</button><button class="btn sm" data-act="shiftClose" data-id="${s.id}">إغلاق</button></div>`;
      }).join('') : '<div class="empty">مفيش شيفت مفتوح — اضغط «بدء شيفت»</div>'}
    </div>
    <div class="card">
      <div class="card-head"><div class="card-title">الموظفين والصلاحيات</div></div>
      ${DB.staff.map(s => `<div class="row">
        <div class="row-main">
          <div class="row-name">${esc(s.name)} <span class="badge">${esc(s.role)}</span> ${s.active ? '' : '<span class="badge cancelled">موقوف</span>'}</div>
          <div class="row-sub">${num(esc(s.phone))} · PIN ${esc(s.pin)} · ${esc(branchName(s.branchId))} · ${esc(rolePerms[s.role] || '')}</div>
        </div>
        <button class="switch ${s.active ? 'on' : ''}" data-act="staffToggle" data-id="${s.id}"></button>
        <button class="icon-btn" data-act="staffEdit" data-id="${s.id}" title="تعديل">${ic('pencil', 15)}</button>
      </div>`).join('')}
    </div>
    <div class="card" style="margin-top:12px">
      ${(DB.outbox || []).length ? `<div class="row"><div class="row-main"><div class="row-name">أوردرات مستنية تبعت للجسر</div><div class="row-sub">اتسجلت أوفلاين وهتتبعت أول ما النت يرجع</div></div><div class="row-price">${DB.outbox.length}</div></div>` : ''}
      <div class="card-head"><div class="card-title">المصروفات النثرية</div></div>
      ${(DB.expenses || []).slice(-6).reverse().map(e => `<div class="row"><div class="row-main"><div class="row-name">${esc(e.note || 'مصروف')}</div><div class="row-sub">${new Date(e.at).toLocaleString('ar-EG')}${e.shiftId ? ' · شيفت' : ''}</div></div><div class="row-price">${EGP(e.amount)}</div></div>`).join('') || '<div class="empty">مفيش مصروفات مسجلة</div>'}
    </div>
    <div class="card" style="margin-top:12px">
      <div class="card-head"><div class="card-title">آخر الشيفتات المقفولة</div></div>
      ${DB.shifts.filter(s => s.closedAt).slice(-4).reverse().map(s => {
        const st = DB.staff.find(x => x.id === s.staffId) || { name: 'موظف' };
        const diff = s.diff != null ? s.diff : ((s.cashEnd || 0) - (s.cashStart + (s.cashSales || 0)));
        return `<div class="row"><div class="row-main"><div class="row-name">${esc(st.name)}</div><div class="row-sub">${dateOf(s.openedAt)} · ${timeOf(s.openedAt)} → ${timeOf(s.closedAt)}</div></div><div class="row-price" style="color:${diff < 0 ? '#c0392b' : '#1c7a4d'}">${diff === 0 ? 'مطابق' : (diff > 0 ? '+' : '') + EGP(diff)}</div><button class="btn sm" data-act="printShift" data-id="${s.id}">طباعة</button></div>`;
      }).join('') || '<div class="empty">لسه مفيش شيفتات مقفولة</div>'}
    </div>`;
}

function pageSettings() {
  const s = DB.settings;
  return `
    <div class="page-head"><div><div class="page-title">الإعدادات</div><div class="page-sub">بيانات المطعم اللي بتظهر في النظام وفي محادثة البوت</div></div></div>
    <div class="card card-pad">
      <div class="field"><label>اسم المطعم</label><input id="setName" value="${esc(s.name)}"></div>
      <div class="field"><label>الاسم بالإنجليزي</label><input id="setNameEn" value="${esc(s.nameEn || '')}"></div>
      <div class="field"><label>الوصف تحت الاسم</label><input id="setTagline" value="${esc(s.tagline || '')}"></div>
      <div class="field"><label>رقم استقبال الأوردرات</label><input id="setOrdersPhone" value="${esc(s.ordersPhone || '')}"></div>
      <div class="field"><label>الفرع الأول — العنوان</label><input id="setAddress2" value="${esc(s.address2 || '')}"></div>
      <div class="field"><label>الفرع الأول — التليفون</label><input id="setPhone2" value="${esc(s.phone2 || '')}"></div>
      <div class="field"><label>الفرع التاني — العنوان</label><input id="setAddress" value="${esc(s.address)}"></div>
      <div class="field"><label>الفرع التاني — التليفون</label><input id="setPhone" value="${esc(s.phone)}"></div>
      <div class="field"><label>رسوم التوصيل (ج.م)</label><input id="setFee" type="number" value="${s.fee}"></div>
      <div class="field"><label>وقت التوصيل التقريبي (دقايق)</label><input id="setEta" type="number" min="0" value="${Number(s.deliveryEta || 0)}"><div class="row-sub">الرقم ده هو اللي بيظهر للعميل في منيو الأونلاين وفي تأكيد الأوردر، وبيتطبع على الفاتورة.</div></div>
      <div class="field"><label>المحطة المسؤولة عن كل قسم</label>
      <div class="stack">
        ${(DB.cats || []).map(c => `<div class="row"><div class="row-main"><div class="row-name">${esc(c.name)}</div></div>
          <select class="stCat" data-id="${c.id}">${((DB.settings.stations) || []).map(s => `<option value="${s.id}" ${((c.station || 'kitchen') === s.id) ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></div>`).join('')}
      </div>
    </div>
    <div class="field"><label>الضريبة (%)</label><input id="setTax" type="number" value="${s.taxRate || 0}"></div>
      <div class="field"><label>الخدمة (%)</label><input id="setService" type="number" value="${s.serviceRate || 0}"></div>
      <div class="field"><label>الحد الأدنى للأوردر (ج.م)</label><input id="setMin" type="number" value="${s.minOrder}"></div>
      <div class="field"><label>مواعيد العمل</label><input id="setHours" value="${esc(s.hours)}"></div>
      <div class="field"><label>أول رسالة من البوت</label><textarea id="setGreeting" rows="2">${esc(s.botGreeting)}</textarea></div>
      <div class="field"><label>رابط جسر واتساب (API)</label><input id="setApiBase" value="${esc(s.apiBase || '')}" placeholder="https://restaurant-bot-production-ce16aef3.up.railway.app" dir="ltr" style="text-align:left"></div>
      <div class="field"><label>مفتاح الجسر</label><input id="setBridgeKey" type="password" value="${esc(s.bridgeKey || '')}" placeholder="اكتب المفتاح اللي وصلك" dir="ltr" style="text-align:left" autocomplete="off"></div>
      <div class="field"><label>رابط ربط الواتساب</label><input id="setPairUrl" value="${esc(s.pairUrl || '')}" placeholder="الصق لينك الربط هنا" dir="ltr" style="text-align:left" autocomplete="off"></div>
      <button class="btn primary block" data-act="saveSettings">حفظ الإعدادات</button>
    </div>
    <div class="card card-pad" style="margin-top:12px">
      <div class="card-title" style="margin-bottom:6px">بوت الواتساب</div>
      <div class="note">الربط بيحصل مرة واحدة بلينك الربط اللي هيوصلك: الصقه في «رابط ربط الواتساب» فوق واحفظ، وبعد كده اضغط «ربط واتساب» وامسح الكود من واتساب الموبايل (الإعدادات - الأجهزة المرتبطة - ربط جهاز). مفتاح الجسر لازم يتكتب هنا مرة واحدة على كل جهاز.</div>
      <button class="btn primary block" style="margin-top:10px" data-act="openPairing">ربط واتساب</button>
    </div>
    <div class="card card-pad" style="margin-top:12px">
      <div class="card-title" style="margin-bottom:6px">عرض تجريبي</div>
      <div class="note">ده عرض للنظام ببيانات مطعم كاملة (منيو، أوردرات، مخزون، تقارير). البيانات محفوظة على الجهاز اللي بتفتح منه بس. لو عايز ترجّع كل حاجة من الأول اضغط «تصفير بيانات العرض».</div>
      <button class="btn block" style="margin-top:10px" data-act="testSound">جرّب صوت تنبيه الأوردر</button>
      <button class="btn block" style="margin-top:10px" data-act="reset">تصفير بيانات العرض</button>
    </div>`;
}

/* ===== modals ===== */
function openModal(html, cls) { UI.modal = `<div class="modal-bg" data-act="closeModal"><div class="modal ${cls || ''}">${html}</div></div>`; render(); }
function closeModal() { UI.modal = null; render(); }

function itemForm(id) {
  const it = id ? DB.items.find(i => i.id === id) : { name: '', cat: DB.cats[0].id, price: '', desc: '', available: true };
  openModal(`
    <h3>${id ? 'تعديل صنف' : 'صنف جديد'}</h3>
    <div class="field"><label>اسم الصنف</label><input id="itName" value="${esc(it.name)}"></div>
    <div class="field"><label>القسم</label><select id="itCat">${DB.cats.map(c => `<option value="${c.id}" ${it.cat === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</select></div>
    <div class="field"><label>السعر (ج.م)</label><input id="itPrice" type="number" value="${it.price}"></div>
    <div class="field"><label>وصف (اختياري)</label><input id="itDesc" value="${esc(it.desc || '')}"></div>
    <div class="field"><label>خيارات الصنف (اختياري)</label>
      <textarea id="itOpts" rows="4" placeholder="الصوص|single|1|تشيز:0,باربكيو:0,رانش:0">${esc((it.opts || []).map(g => `${g.name}|${g.type}|${g.required ? 1 : 0}|${(g.choices || []).map(c => c.name + ':' + c.price).join(',')}`).join('\n'))}</textarea>
      <div class="row-sub">كل سطر مجموعة: الاسم | single أو multi | 1 لو إجباري | الاختيارات بالأسعار (اسم:سعر,اسم:سعر)</div>
    </div>
    <div class="modal-actions">
      <button class="btn primary" style="flex:1" data-act="itemSave" data-id="${id || ''}">حفظ</button>
      ${id ? `<button class="btn" style="color:#c0392b" data-act="itemDel" data-id="${id}">حذف</button>` : ''}
      <button class="btn ghost" data-act="closeModal">إلغاء</button>
    </div>`);
}

function staffForm(id) {
  const s = id ? DB.staff.find(x => x.id === id) : { name: '', role: 'كاشير', phone: '', pin: '' };
  const roles = ['مدير', 'كاشير', 'شيف مطبخ', 'ويتر', 'دليفري'];
  openModal(`
    <h3>${id ? 'تعديل موظف' : 'موظف جديد'}</h3>
    <div class="field"><label>الاسم</label><input id="sfName" value="${esc(s.name)}"></div>
    <div class="field"><label>الوظيفة</label><select id="sfRole">${roles.map(r => `<option ${s.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
    <div class="field"><label>الموبايل</label><input id="sfPhone" value="${esc(s.phone)}"></div>
    <div class="field"><label>PIN الدخول</label><input id="sfPin" value="${esc(s.pin)}"></div>
    <div class="modal-actions"><button class="btn primary" style="flex:1" data-act="staffSave" data-id="${id || ''}">حفظ</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
}

/* ===== chat ===== */
function chatPush(who, text) {
  UI.chat.push({ who, text, at: new Date().toISOString() });
}
function sendChat(text) {
  const msg = (text || '').trim();
  if (!msg) return;
  const phoneInput = $('#chatPhone');
  if (phoneInput) UI.chatPhone = phoneInput.value.trim() || UI.chatPhone;
  chatPush('user', msg);
  UI.typing = true;
  render();
  const replies = Bot.handle(UI.chatPhone, msg);
  let i = 0;
  const step = () => {
    if (i < replies.length) {
      chatPush('bot', replies[i++]);
      render();
      setTimeout(step, 550);
    } else {
      UI.typing = false;
      render();
    }
  };
  setTimeout(step, 650);
}

/* ===== actions ===== */
document.addEventListener('change', e => {
  const sel = e.target && e.target.closest ? e.target.closest('[data-branch]') : null;
  if (!sel) return;
  DB.branchId = sel.value; saveState(); toast('الفرع: ' + branchName(sel.value)); render();
});

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act, id = el.dataset.id, v = el.dataset.v;
  switch (act) {
    case 'login': {
      const u = ($('#loginUser') || {}).value || '';
      const p = ($('#loginPass') || {}).value || '';
      const st = DB.staff.find(x => x.active && (x.name.trim() === u.trim() || x.phone === u.trim()) && String(x.pin) === String(p).trim());
      if (!st) { toast('اسم المستخدم أو كلمة السر غلط'); return; }
      setSession({ id: st.id, name: st.name, role: st.role });
      UI.page = 'home';
      history.replaceState(null, '', '#/home');
      render();
      toast('أهلاً ' + st.name);
      break;
    }
    case 'logout': setSession(null); render(); break;
    case 'testSound': playOrderAlert(); toast('صوت تنبيه الأوردر'); break;
    case 'openPairing': {
      const u = ((DB.settings.pairUrl || '') + '').trim();
      if (!u) { toast('الصق «رابط ربط الواتساب» في الإعدادات الأول'); break; }
      window.open(u, '_blank', 'noopener');
      break;
    }
    case 'go': go(id); break;
    case 'more': openModal(`<div class="sheet-head"><h3>المزيد</h3><button class="icon-btn" data-act="closeModal" title="إغلاق">✕</button></div><div class="sheet-list">${allowedPages().filter(p => !TABS.includes(p.id)).map(p => `<button class="sheet-row" data-act="go" data-id="${p.id}">${ic(p.icon, 20)}<span>${p.label}</span><span class="chev">‹</span></button>`).join('')}<button class="sheet-row" data-act="logout">${ic('gear', 20)}<span>تسجيل الخروج (${esc(UI.session ? UI.session.name : '')})</span><span class="chev">‹</span></button></div><div class="modal-actions"><button class="btn block ghost" data-act="closeModal">إغلاق</button></div>`, 'sheet'); break;
    case 'closeModal': { if (el.classList.contains('modal-bg') && e.target !== el) return; closeModal(); break; }
    case 'filter': UI.orderFilter = id; render(); break;
    case 'branchPick': DB.branchId = id; saveState(); toast('الفرع: ' + branchName(id)); render(); break;
    case 'cat': UI.menuCat = id; render(); break;
    case 'range': UI.range = Number(id); render(); break;
    case 'status': { setOrderStatus(id, v); bridgePatch(DB.orders.find(x => x.id === id)); toast('تم تحديث الأوردر'); render(); break; }
    case 'markPaid': {
      const o = DB.orders.find(x => x.id === id);
      if (o) {
        o.paid = true;
        o.paidBy = (UI.session && UI.session.name) || 'كاشير';
        o.paidAt = new Date().toISOString();
        o.updatedAt = o.paidAt;
        saveState();
        if (typeof bridgePatch === 'function') bridgePatch(o);
        toast('تم تسجيل الدفع — ' + o.paidBy);
        render();
      }
      break;
    }
    case 'toggle': { const it = DB.items.find(x => x.id === id); it.available = !it.available; saveState(); toast(it.available ? 'الصنف رجع متاح' : 'الصنف اتقفل (خلص)'); render(); break; }
    case 'itemNew': itemForm(); break;
    case 'itemEdit': itemForm(id); break;
    case 'recipeOpen': recipeModal(id); break;
    case 'couponToggle': {
      const c = findCoupon(id); if (!c) break;
      c.active = !c.active; saveState(); toast(c.active ? 'الكوبون اشتغل' : 'الكوبون اتوقف'); render(); break;
    }
    case 'offerToggle': {
      const o = (DB.offers || []).find(x => x.id === id); if (!o) break;
      o.active = !o.active; saveState(); toast(o.active ? 'العرض اشتغل' : 'العرض اتوقف'); render(); break;
    }
    case 'offerNew': {
      const name = (($('#ofName') || {}).value || '').trim();
      const value = Number(($('#ofValue') || {}).value) || 0;
      if (!name || !value) { toast('اكتب اسم العرض وقيمته'); return; }
      DB.offers = DB.offers || [];
      DB.offers.push({ id: 'of' + Date.now(), name, type: ($('#ofType') || {}).value || 'pct', value, min: Number(($('#ofMin') || {}).value) || 0, days: [0,1,2,3,4,5,6], from: ($('#ofFrom') || {}).value || '00:00', to: ($('#ofTo') || {}).value || '23:59', active: true });
      saveState(); toast('تم إضافة العرض'); render(); break;
    }
    case 'couponNew': {
      const code = (($('#cpCode') || {}).value || '').trim().toUpperCase();
      const value = Number(($('#cpValue') || {}).value) || 0;
      const type = ($('#cpType') || {}).value || 'pct';
      const min = Number(($('#cpMin') || {}).value) || 0;
      if (!code || !value) { toast('اكتب الكود والقيمة'); return; }
      if (findCoupon(code)) { toast('الكود موجود بالفعل'); return; }
      DB.coupons = DB.coupons || [];
      DB.coupons.push({ code, type, value, min, active: true, used: 0 });
      saveState(); toast('تم إضافة الكوبون'); render(); break;
    }
    case 'recAdd': {
      const it = DB.items.find(x => x.id === (document.querySelector('.modal button[data-act="recSave"]') || {}).dataset.id);
      if (!it) break;
      DB.recipes = DB.recipes || {};
      DB.recipes[it.id] = recRead();
      recipeModal(it.id);
      document.querySelectorAll('#recRows').length;
      break;
    }
    case 'recDel': {
      const it = DB.items.find(x => x.id === (document.querySelector('.modal button[data-act="recSave"]') || {}).dataset.id);
      if (!it) break;
      DB.recipes = DB.recipes || {};
      const list = recRead();
      list.splice(Number(v), 1);
      DB.recipes[it.id] = list;
      recipeModal(it.id);
      break;
    }
    case 'recSave': {
      DB.recipes = DB.recipes || {};
      DB.recipes[id] = recRead();
      saveState(); closeModal(); toast('تم حفظ الوصفة'); break;
    }
    case 'countOpen': countModal(); break;
    case 'countSave': {
      const lines = [];
      document.querySelectorAll('.cntQty').forEach(inp => {
        if (inp.value === '') return;
        const it = DB.stock.find(x => x.id === inp.dataset.id);
        if (!it) return;
        const actual = Number(inp.value) || 0, sys = Number(it.qty) || 0;
        lines.push({ stockId: it.id, name: it.name, sys, actual, diff: Math.round((actual - sys) * 1000) / 1000 });
        it.qty = actual;
      });
      if (!lines.length) { toast('مفيش أرقام في الجرد'); return; }
      DB.counts = DB.counts || [];
      DB.counts.push({ id: 'cn' + Date.now(), at: new Date().toISOString(), lines });
      saveState(); closeModal(); toast('تم حفظ الجرد'); render(); break;
    }
    case 'poOpen': poModal(); break;
    case 'poSave': {
      const lines = [];
      document.querySelectorAll('.poQty').forEach(inp => {
        const q = Number(inp.value) || 0;
        if (!q) return;
        const it = DB.stock.find(x => x.id === inp.dataset.id);
        if (!it) return;
        lines.push({ stockId: it.id, name: it.name, qty: q, cost: Number(it.cost) || 0 });
      });
      if (!lines.length) { toast('اكتب كمية صنف واحد على الأقل'); return; }
      const total = lines.reduce((a, l) => a + l.qty * l.cost, 0);
      DB.purchases = DB.purchases || [];
      DB.purchases.push({ id: 'po' + Date.now(), at: new Date().toISOString(), supplier: ($('#poSupplier') || {}).value || '', lines, total, received: false });
      saveState(); closeModal(); toast('تم إنشاء أمر الشراء'); render(); break;
    }
    case 'poReceive': {
      const p = (DB.purchases || []).find(x => x.id === id);
      if (!p || p.received) break;
      (p.lines || []).forEach(l => { const it = DB.stock.find(x => x.id === l.stockId); if (it) it.qty = Math.round((Number(it.qty) + Number(l.qty)) * 1000) / 1000; });
      p.received = true; p.receivedAt = new Date().toISOString();
      saveState(); toast('تم استلام أمر الشراء وتحديث المخزون'); render(); break;
    }
    case 'stockMoves': {
      const it = DB.stock.find(x => x.id === id);
      const mv = (DB.stockMoves || []).filter(m => m.stockId === id).slice(-20).reverse();
      openModal(`<h3>حركة المخزون — ${esc(it ? it.name : '')}</h3>
        ${mv.length ? mv.map(m => `<div class="row"><div class="row-main"><div class="row-name">${m.qty > 0 ? '+' : ''}${m.qty} ${esc(it ? it.unit : '')}</div><div class="row-sub">${m.orderCode ? 'أوردر #' + m.orderCode : ''} · ${new Date(m.at).toLocaleString('ar-EG')}</div></div><div class="row-price">${m.after}</div></div>`).join('') : '<div class="empty">مفيش حركة</div>'}
        <div class="modal-actions"><button class="btn ghost" data-act="closeModal">تمام</button></div>`);
      break;
    }
    case 'itemSave': {
      const name = $('#itName').value.trim(), cat = $('#itCat').value, price = Number($('#itPrice').value), desc = $('#itDesc').value.trim();
      if (!name || !price) { toast('اكتب الاسم والسعر'); return; }
      const opts = parseOpts(($('#itOpts') || {}).value || '');
      if (id) { const it = DB.items.find(x => x.id === id); Object.assign(it, { name, cat, price, desc, opts }); }
      else DB.items.push({ id: 'it' + Date.now(), name, cat, price, desc, opts, available: true });
      saveState(); closeModal(); toast('تم الحفظ'); break;
    }
    case 'itemDel': DB.items = DB.items.filter(x => x.id !== id); saveState(); closeModal(); toast('تم الحذف'); break;
    case 'posAdd': {
      const it = itemById(id);
      if (!it) break;
      if (optsOf(it).length) { UI.pick = { itemId: it.id, size: it.sizes ? 0 : null, sel: {} }; optsModal(it); break; }
      if (it.sizes) { sizeModal(it); break; }
      addPosLine(it, null);
      break;
    }
    case 'pickSize': if (UI.pick) { UI.pick.size = Number(id); optsModal(itemById(UI.pick.itemId)); } break;
    case 'pickOpt': {
      if (!UI.pick) break;
      const it = itemById(UI.pick.itemId);
      const grp = optsOf(it).find(x => x.id === el.dataset.g);
      if (!grp) break;
      const cid = el.dataset.c;
      if (grp.type === 'multi') {
        const cur = Array.isArray(UI.pick.sel[grp.id]) ? UI.pick.sel[grp.id].slice() : [];
        const i = cur.indexOf(cid);
        if (i >= 0) cur.splice(i, 1); else cur.push(cid);
        UI.pick.sel[grp.id] = cur;
      } else UI.pick.sel[grp.id] = cid;
      optsModal(it);
      break;
    }
    case 'pickConfirm': {
      if (!UI.pick) break;
      const it = itemById(UI.pick.itemId);
      const missing = optsOf(it).filter(g => g.required && (UI.pick.sel[g.id] == null || (Array.isArray(UI.pick.sel[g.id]) && !UI.pick.sel[g.id].length)));
      if (missing.length) { toast('لازم تختار ' + missing[0].name); break; }
      const chosen = pickChosen(it, UI.pick);
      const size = it.sizes ? it.sizes[UI.pick.size || 0] : null;
      UI.pick = null;
      closeModal();
      addPosLine(it, size, chosen);
      break;
    }
    case 'posSize': {
      const it = itemById(el.dataset.item);
      const size = it.sizes[Number(id)];
      closeModal();
      addPosLine(it, size);
      break;
    }
    case 'posInc': { const k = el.dataset.key || id; const l = UI.pos.cart.find(x => (x.key || x.id) === k); if (l) l.qty++; render(); break; }
    case 'posDec': { const k = el.dataset.key || id; const l = UI.pos.cart.find(x => (x.key || x.id) === k); if (l) { l.qty--; if (l.qty <= 0) UI.pos.cart = UI.pos.cart.filter(x => (x.key || x.id) !== k); } render(); break; }
    case 'posClear': UI.pos.cart = []; render(); break;
    case 'posType': UI.pos.type = id; render(); break;
    case 'posScroll': { const c = document.querySelector('.pos-cart'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); break; }
    case 'tableClose': {
      DB.orders.filter(o => o.table === Number(id) && ['new', 'preparing', 'out'].includes(o.status)).forEach(o => {
        o.status = 'delivered'; o.updatedAt = new Date().toISOString(); bridgePatch(o);
      });
      saveState(); toast('تم إغلاق ترابيزة ' + id); render(); break;
    }
    case 'staffNew': staffForm(); break;
    case 'staffEdit': staffForm(id); break;
    case 'staffSave': {
      const name = $('#sfName').value.trim(), role = $('#sfRole').value, phone = $('#sfPhone').value.trim(), pin = $('#sfPin').value.trim();
      if (!name) { toast('اكتب الاسم'); return; }
      if (id) { const s = DB.staff.find(x => x.id === id); Object.assign(s, { name, role, phone, pin: pin || s.pin }); }
      else DB.staff.push({ id: 'sf' + Date.now(), name, role, phone, pin: pin || '0000', active: true });
      saveState(); closeModal(); toast('تم الحفظ'); break;
    }
    case 'staffToggle': { const s = DB.staff.find(x => x.id === id); s.active = !s.active; saveState(); render(); break; }
    case 'expenseOpen': {
      const sh = openShiftNow();
      openModal(`<h3>مصروف نثري</h3>
        <div class="note">المصروف بيتخصم من المتوقع في الدرج في تقرير الشيفت.</div>
        <div class="field"><label>المبلغ (ج.م)</label><input id="expAmt" type="number" placeholder="0"></div>
        <div class="field"><label>البيان</label><input id="expNote" placeholder="مثال: لمبة، توصيل، صيانة"></div>
        <div class="modal-actions"><button class="btn primary" style="flex:1" data-act="expenseSave">حفظ</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
      break;
    }
    case 'expenseSave': {
      const amount = Number((($('#expAmt') || {}).value) || 0);
      const note = (($('#expNote') || {}).value || '').trim();
      if (!amount) { toast('اكتب المبلغ'); return; }
      const sh = openShiftNow();
      DB.expenses = DB.expenses || [];
      DB.expenses.push({ id: 'ex' + Date.now(), at: new Date().toISOString(), amount, note: note || 'مصروف', shiftId: sh ? sh.id : null });
      saveState(); closeModal(); toast('تم تسجيل المصروف'); render(); break;
    }
    case 'shiftOpen': {
      openModal(`<h3>بدء شيفت</h3>
        <div class="field"><label>الموظف</label><select id="shStaff">${DB.staff.filter(s => s.active).map(s => `<option value="${s.id}">${esc(s.name)} — ${esc(s.role)}</option>`).join('')}</select></div>
        <div class="field"><label>النقدية الافتتاحية (ج.م)</label><input id="shCash" type="number" value="0"></div>
        <div class="modal-actions"><button class="btn primary" style="flex:1" data-act="shiftStart">بدء</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
      break;
    }
    case 'shiftStart': {
      const staffId = $('#shStaff').value, cashStart = Number($('#shCash').value) || 0;
      DB.shifts.push({ id: 'sh' + Date.now(), staffId, openedAt: new Date().toISOString(), cashStart, closedAt: null });
      saveState(); closeModal(); toast('تم بدء الشيفت'); break;
    }
    case 'shiftClose': {
      const sh = DB.shifts.find(x => x.id === id);
      const cash = shiftOrders(sh).filter(o => o.payment === 'cash').reduce((a, o) => a + Number(o.total || 0), 0);
      const exps = shiftExpenses(sh);
      const expTotal = exps.reduce((a, e) => a + Number(e.amount || 0), 0);
      const expected = sh.cashStart + cash - expTotal;
      openModal(`<h3>إغلاق الشيفت — تسوية الدرج</h3>
        <div class="note">المتوقع في الدرج: ${EGP(expected)} (افتتاحية ${EGP(sh.cashStart)} + كاش ${EGP(cash)}${expTotal ? ' − مصروفات ' + EGP(expTotal) : ''})</div>
        ${expTotal ? `<div class="row-sub">المصروفات: ${exps.map(e => esc(e.note || 'مصروف') + ' ' + EGP(e.amount)).join(' · ')}</div>` : ''}
        <div class="field" style="margin-top:10px"><label>النقدية الفعلية في الدرج</label><input id="shEnd" type="number" value="${expected}"></div>
        <div class="modal-actions"><button class="btn primary" style="flex:1" data-act="shiftEnd" data-id="${id}" data-v="${cash}">إغلاق الشيفت</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
      break;
    }
    case 'shiftEnd': {
      const sh = DB.shifts.find(x => x.id === id);
      sh.closedAt = new Date().toISOString();
      sh.cashEnd = Number($('#shEnd').value) || 0;
      sh.cashSales = Number(v) || 0;
      sh.expected = Math.round((Number(sh.cashStart || 0) + Number(v || 0) - shiftExpenses(sh).reduce((a, e) => a + Number(e.amount || 0), 0)) * 10) / 10;
      sh.diff = Math.round((Number(sh.cashEnd || 0) - sh.expected) * 10) / 10;
      saveState(); closeModal(); toast('تم إغلاق الشيفت');
      printShift(sh.id);
      break;
    }
    case 'posPay': UI.pos.payment = id; render(); break;
    case 'posCoupon': {
      const nmEl = $('#posName'), phEl = $('#posPhone'), adEl = $('#posAddress');
      if (nmEl) UI.pos.name = nmEl.value;
      if (phEl) UI.pos.phone = phEl.value;
      if (adEl) UI.pos.address = adEl.value;
      const code = (($('#posCoupon') || {}).value || '').trim();
      if (!code) { toast('اكتب كود الكوبون'); return; }
      const sub = UI.pos.cart.reduce((s, l) => s + l.price * l.qty, 0);
      const r = couponDiscount(code, sub);
      if (!r.ok) { toast(r.msg); return; }
      UI.pos.coupon = r.coupon.code; toast(r.msg); render(); break;
    }
    case 'posCouponClear': UI.pos.coupon = ''; render(); break;
    case 'posUsePoints': {
      const nmEl = $('#posName'), phEl = $('#posPhone');
      if (nmEl) UI.pos.name = nmEl.value;
      if (phEl) UI.pos.phone = phEl.value;
      const want = Number((($('#posPoints') || {}).value) || 0);
      const have = custPoints(UI.pos.phone);
      if (!have) { toast('مفيش نقاط على رقم العميل ده'); return; }
      UI.pos.usePoints = Math.max(0, Math.min(want, have));
      toast('هنخصم ' + UI.pos.usePoints + ' نقطة = ' + pointsValue(UI.pos.usePoints) + ' ج.م');
      render(); break;
    }
    case 'posDiscType': {
      const d = $('#posDisc'); if (d) UI.pos.discount = Number(d.value) || 0;
      const nm = $('#posName'); if (nm) UI.pos.name = nm.value;
      const ph = $('#posPhone'); if (ph) UI.pos.phone = ph.value;
      const ad = $('#posAddress'); if (ad) UI.pos.address = ad.value;
      UI.pos.discountType = id; render(); break;
    }
    case 'posSave': savePos(false); break;
    case 'posSavePrint': savePos(true); break;
    case 'print': printOrder(DB.orders.find(o => o.id === id)); break;
    case 'printShift': printShift(id); break;
    case 'stockAdj': { const s = DB.stock.find(x => x.id === id); s.qty = Math.max(0, s.qty + Number(v)); saveState(); render(); break; }
    case 'stockCost': {
      const st = DB.stock.find(x => x.id === id);
      if (!st) break;
      openModal(`<h3>تكلفة الوحدة — ${esc(st.name)}</h3>
        <div class="field"><label>سعر الوحدة (${esc(st.unit)}) بالجنيه</label><input id="stCostEdit" type="number" value="${Number(st.cost) || 0}"></div>
        <div class="note">التكلفة دي هي اللي بتتحسب عليها قيمة الهالك والتالف.</div>
        <div class="modal-actions"><button class="btn primary" style="flex:1" data-act="stockCostSave" data-id="${st.id}">حفظ</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
      break;
    }
    case 'stockCostSave': {
      const st = DB.stock.find(x => x.id === id);
      if (st) { st.cost = Math.max(0, Number(($('#stCostEdit') || {}).value) || 0); saveState(); toast('تم تحديث التكلفة'); }
      closeModal(); render(); break;
    }
    case 'stockNew': openModal(`<h3>صنف جديد للمخزن</h3>
      <div class="field"><label>الاسم</label><input id="stName"></div>
      <div class="field"><label>الوحدة</label><input id="stUnit" placeholder="كجم / لتر / علبة"></div>
      <div class="field"><label>الكمية</label><input id="stQty" type="number" value="0"></div>
      <div class="field"><label>الحد الأدنى</label><input id="stMin" type="number" value="0"></div>
      <div class="field"><label>تكلفة الوحدة (ج.م)</label><input id="stCost" type="number" value="0"></div>
      <div class="modal-actions"><button class="btn primary" style="flex:1" data-act="stockSave">حفظ</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`); break;
    case 'stockSave': {
      const name = $('#stName').value.trim();
      if (!name) { toast('اكتب الاسم'); return; }
      DB.stock.push({ id: 'st' + Date.now(), name, unit: $('#stUnit').value.trim() || 'قطعة', qty: Number($('#stQty').value) || 0, min: Number($('#stMin').value) || 0, cost: Number(($('#stCost') || {}).value) || 0 });
      saveState(); closeModal(); toast('تم الحفظ'); break;
    }
    case 'saveSettings': {
      const s = DB.settings;
      s.name = $('#setName').value.trim() || s.name;
      s.nameEn = $('#setNameEn').value.trim();
      s.tagline = $('#setTagline').value.trim();
      s.ordersPhone = $('#setOrdersPhone').value.trim();
      s.address2 = $('#setAddress2').value.trim();
      s.phone2 = $('#setPhone2').value.trim();
      s.phone = $('#setPhone').value.trim();
      s.address = $('#setAddress').value.trim();
      s.fee = Number($('#setFee').value) || 0;
      const etaEl = $('#setEta'); if (etaEl) s.deliveryEta = Math.max(0, Number(etaEl.value) || 0);
      const tx = $('#setTax'); if (tx) s.taxRate = Number(tx.value) || 0;
      const sv = $('#setService'); if (sv) s.serviceRate = Number(sv.value) || 0;
      s.minOrder = Number($('#setMin').value) || 0;
      s.hours = $('#setHours').value.trim();
      s.botGreeting = $('#setGreeting').value.trim();
      const apiEl = $('#setApiBase'); if (apiEl) s.apiBase = apiEl.value.trim().replace(/\/+$/, '');
      const keyEl = $('#setBridgeKey'); if (keyEl) s.bridgeKey = keyEl.value.trim();
      const pairEl = $('#setPairUrl'); if (pairEl) s.pairUrl = pairEl.value.trim();
      document.querySelectorAll('.stCat').forEach(sel => {
        const c = (DB.cats || []).find(x => x.id === sel.dataset.id);
        if (c) c.station = sel.value || 'kitchen';
      });
      saveState(); toast('تم حفظ الإعدادات'); render(); break;
    }
    case 'reset': resetState(); toast('تم تصفير البيانات'); go('home'); break;
    case 'send': sendChat($('#chatText') ? $('#chatText').value : ''); break;
    case 'chip': sendChat(id); break;
    case 'chatNew': UI.chat = []; UI.typing = false; Bot.sessions = {}; render(); break;
  }
});

window.addEventListener('online', () => { flushOutbox(); toast('رجع النت — بيتبعت اللي متأخر'); });
setTimeout(() => { try { flushOutbox(); } catch (e) {} }, 2500);

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target && e.target.id === 'chatText') {
    e.preventDefault();
    sendChat(e.target.value);
  }
});

function sizeWord(l) { return l === 'S' ? 'سنجل' : l === 'D' ? 'دبل' : l; }

function parseOpts(txt) {
  return String(txt || '').split('\n').map(l => l.trim()).filter(Boolean).map((line, gi) => {
    const parts = line.split('|');
    const name = (parts[0] || '').trim();
    const type = (parts[1] || 'single').trim() === 'multi' ? 'multi' : 'single';
    const required = String(parts[2] || '').trim() === '1';
    const choices = (parts[3] || '').split(',').map(c => c.trim()).filter(Boolean).map((c, ci) => {
      const bits = c.split(':');
      return { id: 'c' + gi + ci, name: (bits[0] || '').trim(), price: Number(bits[1]) || 0 };
    });
    return { id: 'g' + gi, name, type, required, choices };
  }).filter(g => g.name && g.choices.length);
}

function optsOf(it) {
  return Array.isArray(it && it.opts) ? it.opts.filter(g => g && g.choices && g.choices.length) : [];
}

function addPosLine(it, size, chosen) {
  const key = it.id + (size ? ':' + size.label : '') + (chosen && chosen.length ? '|' + chosen.map(c => c.g + '.' + c.c).join(',') : '');
  const extra = (chosen || []).reduce((s, c) => s + (Number(c.price) || 0), 0);
  const line = UI.pos.cart.find(l => (l.key || l.id) === key);
  if (line) line.qty++;
  else UI.pos.cart.push({
    key: key,
    id: it.id,
    name: it.name + (size ? ' (' + sizeWord(size.label) + ')' : ''),
    price: (size ? size.price : it.price) + extra,
    qty: 1,
    opts: (chosen || []).map(c => ({ g: c.g, gname: c.gname, c: c.c, cname: c.cname, price: Number(c.price) || 0 }))
  });
  render();
}

function pickChosen(it, pick) {
  const out = [];
  optsOf(it).forEach(g => {
    const v = pick.sel[g.id];
    if (v == null) return;
    const ids = Array.isArray(v) ? v : [v];
    ids.forEach(cid => {
      const ch = g.choices.find(c => c.id === cid);
      if (ch) out.push({ g: g.id, gname: g.name, c: ch.id, cname: ch.name, price: Number(ch.price) || 0 });
    });
  });
  return out;
}

function optsModal(it) {
  const groups = optsOf(it);
  const pick = UI.pick && UI.pick.itemId === it.id ? UI.pick : (UI.pick = { itemId: it.id, size: it.sizes ? 0 : null, sel: {} });
  groups.forEach(g => { if (g.type === 'single' && g.required && pick.sel[g.id] == null) pick.sel[g.id] = g.choices[0].id; });
  const chosen = pickChosen(it, pick);
  const base = it.sizes ? it.sizes[pick.size || 0].price : it.price;
  const total = base + chosen.reduce((s, c) => s + c.price, 0);
  openModal(`<h3>${esc(it.name)}</h3>
    ${it.sizes ? `<div class="field"><label>الحجم</label><div class="seg">${it.sizes.map((s, i) => `<button class="${(pick.size || 0) === i ? 'active' : ''}" data-act="pickSize" data-id="${i}">${esc(sizeWord(s.label))} · ${EGP(s.price)}</button>`).join('')}</div></div>` : ''}
    ${groups.map(g => `<div class="field"><label>${esc(g.name)}${g.required ? ' *' : ''}${g.type === 'multi' ? ' — تقدر تختار أكتر من واحدة' : ''}</label>
      <div class="seg wrap">${g.choices.map(c => {
        const cur = pick.sel[g.id];
        const on = g.type === 'multi' ? (Array.isArray(cur) && cur.indexOf(c.id) >= 0) : cur === c.id;
        return `<button class="${on ? 'active' : ''}" data-act="pickOpt" data-g="${g.id}" data-c="${c.id}">${esc(c.name)}${Number(c.price) ? ' +' + c.price : ''}</button>`;
      }).join('')}</div></div>`).join('')}
    <div class="modal-actions">
      <button class="btn primary" style="flex:1" data-act="pickConfirm">أضف للسلة — ${EGP(total)}</button>
      <button class="btn ghost" data-act="closeModal">إلغاء</button>
    </div>`, 'wide');
}

function sizeModal(it) {
  openModal(`<h3>${esc(it.name)}</h3><div class="row-sub" style="margin-bottom:10px">اختار الحجم</div>
    ${it.sizes.map((s, i) => `<button class="btn block" style="margin-bottom:8px" data-act="posSize" data-id="${i}" data-item="${it.id}">${esc(sizeWord(s.label))} — ${EGP(s.price)}</button>`).join('')}
    <button class="btn ghost block" data-act="closeModal">إلغاء</button>`);
}

function openShiftNow() {
  return ((DB.shifts || []).filter(s => !s.closedAt)).slice(-1)[0] || null;
}
function shiftBlockModal() {
  openModal(`<h3>مفيش شيفت مفتوح</h3>
    <div class="note">الكاشير مش بيسجل أوردر قبل ما يكون فيه شيفت مفتوح، عشان كل أوردر يتسجل على الموظف والدرج الصح.</div>
    <div class="modal-actions"><button class="btn primary" style="flex:1" data-act="shiftOpen">بدء شيفت</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
}

function savePos(withPrint) {
  const p = UI.pos;
  p.name = ($('#posName') || {}).value || p.name;
  p.phone = ($('#posPhone') || {}).value || p.phone;
  p.address = ($('#posAddress') || {}).value || p.address;
  const discEl = $('#posDisc');
  if (discEl) p.discount = Number(discEl.value) || 0;
  const tableEl = $('#posTable');
  if (tableEl) p.table = Number(tableEl.value) || null;
  if (!p.cart.length) return;
  if (p.type === 'delivery' && !p.address.trim()) { toast('اكتب عنوان التوصيل'); return; }
  if (p.type === 'dinein' && !p.table) { toast('اختار رقم الترابيزة'); return; }
  const shift = openShiftNow();
  if (!shift) { shiftBlockModal(); return; }
  const order = createOrder({
    type: p.type, payment: p.payment, source: 'cashier', table: p.type === 'dinein' ? p.table : null,
    staffId: shift.staffId || null, shiftId: shift.id, branchId: DB.branchId,
    customer: { name: p.name || 'عميل', phone: p.phone, address: p.type === 'delivery' ? p.address : '' },
    discount: p.discount, discountType: p.discountType, coupon: p.coupon || '', usePoints: p.usePoints || 0,
    lines: p.cart.map(l => ({ id: l.id, name: l.name, price: l.price, qty: l.qty, opts: l.opts || [] }))
  });
  deductForOrder(DB, order);
  saveState();
  bridgePush(order);
  UI.pos = { cart: [], type: p.type, payment: p.payment, name: '', phone: '', address: '', table: null, discount: 0, discountType: 'amount', coupon: '', usePoints: 0 };
  toast('تم حفظ الأوردر #' + order.code);
  render();
  if (withPrint) printOrder(order);
}


/* ===== تقرير الشيفت المطبوع ===== */
function shiftOrders(sh) {
  const from = new Date(sh.openedAt).getTime();
  const to = sh.closedAt ? new Date(sh.closedAt).getTime() : Date.now();
  return (DB.orders || []).filter(o => {
    const x = new Date(o.createdAt).getTime();
    return x >= from && x <= to && o.status !== 'cancelled';
  });
}
function shiftExpenses(sh) {
  const from = new Date(sh.openedAt).getTime();
  const to = sh.closedAt ? new Date(sh.closedAt).getTime() : Date.now();
  return (DB.expenses || []).filter(e => { const x = new Date(e.at).getTime(); return x >= from && x <= to; });
}

function printShift(id) {
  const sh = (DB.shifts || []).find(x => x.id === id);
  if (!sh) return;
  const st = (DB.staff || []).find(x => x.id === sh.staffId) || { name: 'موظف' };
  const list = shiftOrders(sh);
  const pay = t => list.filter(o => o.payment === t);
  const sum = t => pay(t).reduce((a, o) => a + Number(o.total || 0), 0);
  const total = list.reduce((a, o) => a + Number(o.total || 0), 0);
  const disc = list.reduce((a, o) => a + Number(o.discount || 0), 0);
  const cash = sum('cash');
  const exps = shiftExpenses(sh);
  const expTotal = exps.reduce((a, e) => a + Number(e.amount || 0), 0);
  const expected = Number(sh.cashStart || 0) + cash - expTotal;
  const closed = !!sh.closedAt;
  const actual = closed ? Number(sh.cashEnd || 0) : null;
  const diff = closed ? actual - expected : null;
  $('#receipt').innerHTML = `
    <div class="r-center" style="font-size:15px;font-weight:bold">${esc(DB.settings.name)}</div>
    <div class="r-center" style="font-size:11px">تقرير شيفت${closed ? '' : ' (مبدئي)'}</div>
    <hr>
    <div style="font-size:12px">الكاشير: ${esc(st.name)}</div>
    <div style="font-size:11px">${esc(branchName(sh.branchId))}</div>
    <div style="font-size:11px">من ${new Date(sh.openedAt).toLocaleString('ar-EG')}${closed ? ' إلى ' + new Date(sh.closedAt).toLocaleString('ar-EG') : ''}</div>
    <hr>
    <table>
      <tr><td>عدد الأوردرات</td><td style="text-align:left">${list.length}</td></tr>
      <tr><td>كاش</td><td style="text-align:left">${EGP(cash)} · ${pay('cash').length}</td></tr>
      <tr><td>فيزا</td><td style="text-align:left">${EGP(sum('visa'))} · ${pay('visa').length}</td></tr>
      <tr><td>انستاباي</td><td style="text-align:left">${EGP(sum('instapay'))} · ${pay('instapay').length}</td></tr>
      <tr><td>أونلاين</td><td style="text-align:left">${EGP(sum('online'))} · ${pay('online').length}</td></tr>
      <tr><td style="font-weight:bold">إجمالي المبيعات</td><td style="text-align:left;font-weight:bold">${EGP(total)}</td></tr>
      ${disc ? `<tr><td>خصومات</td><td style="text-align:left">${EGP(disc)}</td></tr>` : ''}
    </table>
    <hr>
    <table>
      <tr><td>نقدية افتتاحية</td><td style="text-align:left">${EGP(sh.cashStart || 0)}</td></tr>
      ${expTotal ? `<tr><td>مصروفات نثرية (${exps.length})</td><td style="text-align:left">− ${EGP(expTotal)}</td></tr>` : ''}
      <tr><td>المتوقع في الدرج</td><td style="text-align:left">${EGP(expected)}</td></tr>
      ${closed ? `<tr><td>النقدية الفعلية</td><td style="text-align:left">${EGP(actual)}</td></tr>
      <tr><td style="font-weight:bold">الفرق</td><td style="text-align:left;font-weight:bold">${diff === 0 ? 'مطابق' : (diff > 0 ? '+' : '') + EGP(diff)}</td></tr>` : ''}
    </table>
    <hr>
    <div class="r-center" style="font-size:10px">توقيع الكاشير: ______________</div>` + sanadBlock();
  window.print();
}

function printQr() {
  const base = location.origin + location.pathname.replace(/[^/]*$/, '');
  const tables = Array.from({ length: DB.tables || 25 }, (_, i) => i + 1);
  const el = $('#receipt');
  el.classList.add('qr-print');
  el.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${tables.map(n => `<div style="border:1px dashed #000;padding:8px;text-align:center">
    <div style="font-size:13px;font-weight:bold">${esc(DB.settings.name)}</div>
    <img style="width:120px;height:120px" src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=${encodeURIComponent(base + 'menu.html?table=' + n)}">
    <div style="font-size:12px;font-weight:bold">ترابيزة ${n}</div>
    <div style="font-size:9px">صور الكود واطلب من موبايلك</div></div>`).join('')}</div>`;
  window.print();
  setTimeout(() => { el.classList.remove('qr-print'); el.innerHTML = ''; }, 800);
}


/* ===== بصمة سند على المستندات المطبوعة ===== */
function sanadBlock() {
  return '<hr><div class="r-center sanad-doc" style="font-size:9px;line-height:1.6;margin-top:6px">'
    + '<div>© 2026 — محفوظ حق الطبع والنشر لدى سند ديجيتال لتطوير البرمجيات</div>'
    + '<div><bdi dir="ltr">Eng. Mohamed M. Dabah</bdi></div>'
    + '<div>رقم تليفون: <bdi dir="ltr">+201501084747</bdi></div>'
    + '</div>';
}

function printOrder(order) {
  if (!order) return;
  const s = DB.settings;
  if (order.billPart) {
    const orig = DB.orders.find(x => x.id === order.splitOf) || {};
    $('#receipt').innerHTML = `
      <div class="r-center" style="font-size:16px;font-weight:bold">${esc(s.name)}</div>
      <div class="r-center" style="font-size:11px">فاتورة مقسمة</div>
      <hr>
      <div style="font-size:12px">أوردر #${order.code} — ${typeLabel(order.type)}${order.table ? ' · ترابيزة ' + order.table : ''}</div>
      <div style="font-size:11px">${new Date(order.createdAt).toLocaleString('ar-EG')}</div>
      ${order.paid ? `<div style="font-size:11px">مدفوع${order.paidBy ? ' — ' + esc(order.paidBy) : ''}${order.paidAt ? ' — ' + new Date(order.paidAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) : ''}</div>` : ''}
      ${order.splitOf ? `<div style="font-size:11px">جزء من فاتورة #${orig.code || ''}</div>` : ''}
      <hr>
      <table>${(order.lines || []).map(l => `<tr><td>${esc(l.name)}${l.opts && l.opts.length ? '<div style="font-size:9px">' + l.opts.map(o => esc(o.cname)).join(' · ') + '</div>' : ''}${l.note ? '<div style="font-size:9px;font-weight:bold">ملاحظة: ' + esc(l.note) + '</div>' : ''}</td><td style="text-align:left">${l.price * l.qty}</td></tr>`).join('')}</table>
      <hr>
      <table>
        <tr><td style="font-weight:bold">الإجمالي</td><td style="text-align:left;font-weight:bold">${order.total} ج.م</td></tr>
        <tr><td>الدفع</td><td style="text-align:left">${paymentLabel(order.payment)}</td></tr>
      </table>
      <hr>
      <div class="r-center" style="font-size:11px">شكراً لطلبك</div>
      <div class="r-center" style="font-size:9px">${esc(s.brand)}</div>` + sanadBlock();
    window.print();
    return;
  }
  const when = new Date(order.createdAt).toLocaleString('ar-EG');
  $('#receipt').innerHTML = `
    <div class="r-center" style="font-size:16px;font-weight:bold">${esc(s.name)}</div>
    <div class="r-center" style="font-size:11px">${esc(s.address)} · ${num(esc(s.phone))}</div>
    <hr>
    <div style="font-size:12px">أوردر #${order.code} — ${typeLabel(order.type)}</div>
    ${order.splitOf ? `<div style="font-size:11px">جزء من فاتورة #${(DB.orders.find(x => x.id === order.splitOf) || {}).code || ''}</div>` : ''}
    <div style="font-size:11px">${when}</div>
    <div style="font-size:11px">العميل: ${esc(order.customer.name || '')} ${esc(order.customer.phone || '')}</div>
    ${order.customer.address ? `<div style="font-size:11px">${esc(order.customer.address)}</div>` : ''}
    ${order.type === 'delivery' && Number(order.etaMinutes || s.deliveryEta || 0) ? `<div style="font-size:11px">التوصيل التقريبي: ${Number(order.etaMinutes || s.deliveryEta || 0)} دقيقة${order.etaAt ? ' — الوعد ' + new Date(order.etaAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) : ''}</div>` : ''}
    <hr>
    <table>${order.lines.map(l => `<tr><td>${l.qty} × ${esc(l.name)}${l.opts && l.opts.length ? '<div style="font-size:9px">' + l.opts.map(o => esc(o.cname)).join(' · ') + '</div>' : ''}${l.note ? '<div style="font-size:9px;font-weight:bold">ملاحظة: ' + esc(l.note) + '</div>' : ''}</td><td style="text-align:left">${l.price * l.qty}</td></tr>`).join('')}</table>
    <hr>
    <table>
      <tr><td>الإجمالي الفرعي</td><td style="text-align:left">${order.subtotal}</td></tr>
      ${order.discount ? `<tr><td>خصم</td><td style="text-align:left">- ${order.discount}</td></tr>` : ''}
      ${order.fee ? `<tr><td>التوصيل</td><td style="text-align:left">${order.fee}</td></tr>` : ''}
      ${order.tax ? `<tr><td>ضريبة</td><td style="text-align:left">${order.tax}</td></tr>` : ''}
      ${order.service ? `<tr><td>خدمة</td><td style="text-align:left">${order.service}</td></tr>` : ''}
      <tr><td style="font-weight:bold">الإجمالي</td><td style="text-align:left;font-weight:bold">${order.total} ج.م</td></tr>
      <tr><td>الدفع</td><td style="text-align:left">${paymentLabel(order.payment)}</td></tr>
    </table>
    <hr>
    <div class="r-center" style="font-size:11px">شكراً لطلبك</div>
    <div class="r-center" style="font-size:9px">${esc(s.brand)}</div>` + sanadBlock();
  window.print();
}


/* ===== تنبيه صوتي للأوردر الجديد ===== */
let orderAudioEl = null;
let seenOrderIds = new Set((DB.orders || []).map(o => o.id));
function ensureOrderAudio() {
  if (!orderAudioEl) { orderAudioEl = new Audio('alert.wav'); orderAudioEl.preload = 'auto'; }
  return orderAudioEl;
}
function playOrderAlert() {
  try { const a = ensureOrderAudio(); a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
}
function unlockOrderAudio() {
  try {
    const a = ensureOrderAudio();
    a.muted = true;
    const p = a.play();
    const done = () => { try { a.pause(); a.currentTime = 0; } catch (e) {} a.muted = false; };
    if (p && p.then) p.then(done).catch(() => { a.muted = false; }); else done();
  } catch (e) {}
}
document.addEventListener('pointerdown', unlockOrderAudio, { once: true });
function checkNewOrders() {
  try {
    const fresh = loadState();
    const ids = new Set((fresh.orders || []).map(o => o.id));
    let added = false;
    ids.forEach(id => { if (!seenOrderIds.has(id)) added = true; });
    seenOrderIds = ids;
    if (added) { DB.orders = fresh.orders; playOrderAlert(); toast('أوردر جديد وصل'); render(); }
  } catch (e) {}
}
setInterval(checkNewOrders, 6000);
window.addEventListener('storage', e => { if (e.key === STORE_KEY) checkNewOrders(); });

/* ===== جسر واتساب: سحب أوردرات واتساب (اختياري، بيقف لوحده لو الجسر مش متاح) ===== */
const BRIDGE_DEFAULT = 'https://restaurant-bot-production-ce16aef3.up.railway.app';
let bridgeSeen = new Set();
let bridgePrimed = false;
let bridgeBusy = false;
function bridgeBase() {
  const v = ((DB.settings && DB.settings.apiBase) || BRIDGE_DEFAULT).trim().replace(/\/+$/, '');
  return v;
}
function bridgeToken() { return ((DB.settings && DB.settings.bridgeKey) || '').trim(); }

/* دمج أوردرات الجسر: الجديد يتضاف، واللي اتعدل على جهاز تاني بياخد الأحدث */
function bridgeMerge(list) {
  let added = 0, changed = 0;
  (list || []).forEach(o => {
    if (!o || !o.id) return;
    bridgeSeen.add(o.id);
    const i = DB.orders.findIndex(x => x.id === o.id);
    if (i < 0) { if (!o.branchId) o.branchId = DB.branchId; DB.orders.unshift(o); added++; return; }
    const local = DB.orders[i];
    const lu = new Date(local.updatedAt || local.createdAt).getTime();
    const ru = new Date(o.updatedAt || o.createdAt).getTime();
    if (ru > lu) { DB.orders[i] = Object.assign({}, local, o); changed++; }
  });
  return { added, changed };
}

/* دفع أوردر جديد للجسر — لو الجسر مش متاح النظام بيكمل محلي زي ما هو */
/* ===== طابور محلي للجسر (شغل أوفلاين) ===== */
function queueBridge(order) {
  if (!order) return;
  DB.outbox = DB.outbox || [];
  if (DB.outbox.some(x => x.order && x.order.id === order.id)) return;
  DB.outbox.push({ at: new Date().toISOString(), order: JSON.parse(JSON.stringify(order)) });
  if (DB.outbox.length > 200) DB.outbox = DB.outbox.slice(-200);
  try { saveState(); } catch (e) {}
}
function flushOutbox() {
  const key = bridgeToken();
  if (!key || !navigator.onLine) return;
  const list = (DB.outbox || []).slice();
  if (!list.length) return;
  let left = [];
  list.forEach(item => {
    fetch(bridgeBase() + '/api/orders', {
      method: 'POST', cache: 'no-store',
      headers: { 'content-type': 'application/json', 'x-bridge-token': key },
      body: JSON.stringify(item.order)
    }).then(r => { if (!r.ok) left.push(item); }).catch(() => { left.push(item); });
  });
  setTimeout(() => {
    DB.outbox = (DB.outbox || []).filter(x => left.some(l => l.order && x.order && l.order.id === x.order.id));
    try { saveState(); } catch (e) {}
  }, 3000);
}

function bridgePush(order) {
  const key = bridgeToken();
  if (!key || !order) return;
  if (!navigator.onLine) { queueBridge(order); return; }
  try {
    fetch(bridgeBase() + '/api/orders', {
      method: 'POST', cache: 'no-store',
      headers: { 'content-type': 'application/json', 'x-bridge-token': key },
      body: JSON.stringify(order)
    }).then(r => { if (!r.ok) queueBridge(order); }).catch(function () { queueBridge(order); });
  } catch (e) { queueBridge(order); }
}

/* تعديل أوردر موجود (حالة، ترابيزة، تقسيم، دمج) على الجسر */
function bridgePatch(order) {
  const key = bridgeToken();
  if (!key || !order || !order.id) return;
  try {
    const body = {
      status: order.status, paid: order.paid, paidBy: order.paidBy, paidAt: order.paidAt, table: order.table, type: order.type,
      lines: order.lines, subtotal: order.subtotal, total: order.total,
      discount: order.discount, tax: order.tax, service: order.service,
      customer: order.customer, splitOf: order.splitOf, billPart: order.billPart,
      mergedInto: order.mergedInto, mergedFrom: order.mergedFrom,
      updatedAt: order.updatedAt || new Date().toISOString()
    };
    fetch(bridgeBase() + '/api/orders/' + encodeURIComponent(order.id), {
      method: 'PATCH', cache: 'no-store',
      headers: { 'content-type': 'application/json', 'x-bridge-token': key },
      body: JSON.stringify(body)
    }).catch(function () {});
  } catch (e) {}
}
async function pollBridgeOrders() {
  const base = bridgeBase();
  if (!base || bridgeBusy) return;
  bridgeBusy = true;
  let ctl = null, timer = null;
  try {
    if (typeof AbortController === 'function') { ctl = new AbortController(); timer = setTimeout(() => { try { ctl.abort(); } catch (e) {} }, 6000); }
    const key = ((DB.settings && DB.settings.bridgeKey) || '').trim();
    const res = await fetch(base + '/api/orders', { cache: 'no-store', headers: key ? { 'x-bridge-token': key } : {}, signal: ctl ? ctl.signal : undefined });
    if (timer) { clearTimeout(timer); timer = null; }
    if (!res || !res.ok) return;
    const data = await res.json();
    const list = Array.isArray(data) ? data : (Array.isArray(data.orders) ? data.orders : []);
    const merged = bridgeMerge(list);
    const first = !bridgePrimed;
    bridgePrimed = true;
    if (merged.added || merged.changed) {
      try { saveState(); } catch (e) {}
      if (!first && merged.added) { playOrderAlert(); toast('أوردر جديد وصل'); }
      render();
    }
  } catch (e) {
    /* الجسر مش متاح — النظام يشتغل زي ما هو */
  } finally {
    if (timer) clearTimeout(timer);
    bridgeBusy = false;
  }
}
setInterval(pollBridgeOrders, 12000);
setTimeout(pollBridgeOrders, 3000);

/* ===== نداءات الويتر من صفحة العميل — بين الأجهزة ===== */
let callsBusy = false, callsPrimed = false;
function bridgeCallsMerge(list) {
  let added = 0, changed = 0;
  DB.calls = DB.calls || [];
  (list || []).forEach(c => {
    if (!c || !c.id) return;
    const i = DB.calls.findIndex(x => x.id === c.id);
    if (i < 0) {
      DB.calls.unshift({ id: c.id, table: c.table, at: c.at, note: c.note || '', status: c.status || 'open', updatedAt: c.updatedAt || c.at });
      added++;
      return;
    }
    const local = DB.calls[i];
    const lu = new Date(local.updatedAt || local.at).getTime();
    const ru = new Date(c.updatedAt || c.at).getTime();
    if (ru > lu) { DB.calls[i] = Object.assign({}, local, { status: c.status || local.status, updatedAt: c.updatedAt || c.at }); changed++; }
  });
  return { added, changed };
}
async function pollBridgeCalls() {
  const base = bridgeBase(), key = bridgeToken();
  if (!base || !key || callsBusy) return;
  callsBusy = true;
  let ctl = null, timer = null;
  try {
    if (typeof AbortController === 'function') { ctl = new AbortController(); timer = setTimeout(() => { try { ctl.abort(); } catch (e) {} }, 6000); }
    const res = await fetch(base + '/api/calls', { cache: 'no-store', headers: { 'x-bridge-token': key }, signal: ctl ? ctl.signal : undefined });
    if (timer) { clearTimeout(timer); timer = null; }
    if (!res || !res.ok) return;
    const data = await res.json();
    const list = Array.isArray(data) ? data : (Array.isArray(data.calls) ? data.calls : []);
    const m = bridgeCallsMerge(list);
    const first = !callsPrimed;
    callsPrimed = true;
    if (m.added || m.changed) {
      try { saveState(); } catch (e) {}
      if (!first && m.added) { playOrderAlert(); toast('نداء ويتر — ترابيزة ' + DB.calls[0].table); }
      render();
    }
  } catch (e) {
    /* الجسر مش متاح */
  } finally {
    if (timer) clearTimeout(timer);
    callsBusy = false;
  }
}
function bridgePatchCall(call) {
  const key = bridgeToken();
  if (!key || !call || !call.id) return;
  try {
    fetch(bridgeBase() + '/api/calls/' + encodeURIComponent(call.id), {
      method: 'PATCH', cache: 'no-store',
      headers: { 'content-type': 'application/json', 'x-bridge-token': key },
      body: JSON.stringify({ status: call.status || 'done', updatedAt: new Date().toISOString() })
    }).catch(function () {});
  } catch (e) {}
}
setInterval(pollBridgeCalls, 8000);
setTimeout(pollBridgeCalls, 3500);

/* ===== boot ===== */
(function boot() {
  UI.session = session();
  const hash = (location.hash || '').replace('#/', '');
  if (PAGES.some(p => p.id === hash)) UI.page = hash;
  render();
})();
