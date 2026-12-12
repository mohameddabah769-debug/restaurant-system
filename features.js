/* ===== إضافات: البارستا، الهالك، الموردين، الحجوزات، الرواتب ===== */
/* يعتمد على الدوال العامة في app.js: esc, EGP, ic, toast, saveState, render, openModal, closeModal, DB, UI */

/* ---------- شاشة البارستا ---------- */
function baristaOrders() {
  return (DB.orders || []).filter(o => ['new', 'preparing', 'out'].includes(o.status));
}
function pageBarista() {
  const calls = (DB.calls || []).filter(c => c.status === 'open');
  const cols = [
    { st: 'new', label: 'طلبات جديدة' },
    { st: 'preparing', label: 'قيد التحضير' },
    { st: 'out', label: 'جاهز / خرج' }
  ];
  return `
    <div class="page-head"><div><div class="page-title">شاشة البارستا</div><div class="page-sub">الأوردرات بتنزل هنا لحظة وصولها مع صوت التنبيه</div></div>
      <button class="btn" data-fact="soundTest">${ic('bell', 16)} جرّب الصوت</button></div>
    ${calls.length ? `<div class="card card-pad" style="margin-bottom:12px;border:1.5px solid var(--brand)">
      <div class="card-title" style="margin-bottom:8px">نداء ويتر (${calls.length})</div>
      ${calls.map(c => `<div class="row"><div class="row-main"><div class="row-name">ترابيزة ${c.table}</div><div class="row-sub">${new Date(c.at).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</div></div>
        <button class="btn sm primary" data-fact="callDone" data-id="${c.id}">تم</button></div>`).join('')}
    </div>` : ''}
    <div class="barista-cols">
      ${cols.map(col => `
        <div class="barista-col">
          <div class="barista-col-head">${col.label} <span class="pill">${baristaOrders().filter(o => o.status === col.st).length}</span></div>
          ${baristaOrders().filter(o => o.status === col.st).map(o => `
            <div class="barista-card">
              <div class="barista-top"><span class="bcode">#${o.code}</span><span class="btime">${new Date(o.createdAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</span></div>
              <div class="bmeta">${o.type === 'dinein' ? 'صالة · ترابيزة ' + (o.table || '-') : o.type === 'delivery' ? 'توصيل · حوالي ' + (Number(o.etaMinutes || (DB.settings || {}).deliveryEta || 0) || 40) + ' دقيقة' : 'استلام'} · ${esc((o.customer || {}).name || 'عميل')}</div>
              <div class="blines">${(o.lines || []).map(l => `<div><span>${l.qty}× ${esc(l.name)}</span>${l.opts && l.opts.length ? `<div class="bopt">${l.opts.map(o => esc(o.cname)).join(' · ')}</div>` : ''}${l.note ? `<div class="bopt" style="color:#8f020a;font-weight:800">ملاحظة: ${esc(l.note)}</div>` : ''}</div>`).join('')}</div>
              <div class="bacts">
                ${o.status === 'new' ? `<button class="btn sm primary" data-fact="bstatus" data-id="${o.id}" data-v="preparing">ابدأ التحضير</button>` : ''}
                ${o.status === 'preparing' ? `<button class="btn sm primary" data-fact="bstatus" data-id="${o.id}" data-v="${o.type === 'delivery' ? 'out' : 'delivered'}">${o.type === 'delivery' ? 'خرج مع الدليفري' : 'جاهز'}</button>` : ''}
                ${o.status === 'out' ? `<button class="btn sm primary" data-fact="bstatus" data-id="${o.id}" data-v="delivered">تم التسليم</button>` : ''}
              </div>
            </div>`).join('') || '<div class="empty">مفيش طلبات</div>'}
        </div>`).join('')}
    </div>`;
}


/* ---------- شاشة المطبخ (محطات) ---------- */
function stationOf(item) {
  const c = (DB.cats || []).find(x => x.id === (item && item.cat));
  return (c && c.station) || 'kitchen';
}
function kitchenTickets(station) {
  return (DB.orders || []).filter(o => ['new', 'preparing', 'out'].indexOf(o.status) >= 0).map(o => {
    const lines = (o.lines || []).filter(l => stationOf(itemById(l.id) || {}) === station);
    if (!lines.length) return null;
    const copy = Object.assign({}, o);
    copy.klines = lines;
    return copy;
  }).filter(Boolean).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}
function pageKitchen() {
  const stations = (DB.settings && DB.settings.stations) || [{ id: 'kitchen', name: 'المطبخ' }];
  const st = UI.station && stations.some(x => x.id === UI.station) ? UI.station : stations[0].id;
  const tickets = kitchenTickets(st);
  const cols = [
    { st: 'new', label: 'طلبات جديدة' },
    { st: 'preparing', label: 'قيد التحضير' },
    { st: 'out', label: 'جاهز' }
  ];
  return `
    <div class="page-head"><div><div class="page-title">شاشة المطبخ</div><div class="page-sub">كل محطة بتشوف الأصناف بتاعتها بس</div></div></div>
    <div class="seg wrap" style="margin-bottom:12px">
      ${stations.map(s => `<button class="${st === s.id ? 'active' : ''}" data-fact="station" data-id="${s.id}">${esc(s.name)}</button>`).join('')}
    </div>
    <div class="barista-cols">
      ${cols.map(col => `
        <div class="barista-col">
          <div class="barista-col-head">${col.label} <span class="pill">${tickets.filter(o => o.status === col.st).length}</span></div>
          ${tickets.filter(o => o.status === col.st).map(o => `
            <div class="barista-card">
              <div class="barista-top"><span class="bcode">#${o.code}</span><span class="btime">${new Date(o.createdAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</span></div>
              <div class="bmeta">${o.type === 'dinein' ? 'صالة · ترابيزة ' + (o.table || '-') : o.type === 'delivery' ? 'توصيل · حوالي ' + (Number(o.etaMinutes || (DB.settings || {}).deliveryEta || 0) || 40) + ' دقيقة' : 'استلام'}</div>
              <div class="blines">${(o.klines || []).map(l => `<div><span>${l.qty}× ${esc(l.name)}</span>${l.opts && l.opts.length ? `<div class="bopt">${l.opts.map(x => esc(x.cname)).join(' · ')}</div>` : ''}${l.note ? `<div class="bopt" style="color:#8f020a;font-weight:800">ملاحظة: ${esc(l.note)}</div>` : ''}</div>`).join('')}</div>
              <div class="bacts">
                ${o.status === 'new' ? `<button class="btn sm primary" data-fact="bstatus" data-id="${o.id}" data-v="preparing">ابدأ التحضير</button>` : ''}
                ${o.status === 'preparing' ? `<button class="btn sm primary" data-fact="bstatus" data-id="${o.id}" data-v="out">جاهز</button>` : ''}
                ${o.status === 'out' ? `<button class="btn sm primary" data-fact="bstatus" data-id="${o.id}" data-v="delivered">تم التسليم</button>` : ''}
              </div>
            </div>`).join('') || '<div class="empty">مفيش طلبات للمحطة دي</div>'}
        </div>`).join('')}
    </div>`;
}

/* ---------- الهالك ---------- */
function pageWaste() {
  const rows = (DB.waste || []).slice().reverse();
  const monthCost = rows.filter(w => new Date(w.date).getMonth() === new Date().getMonth()).reduce((s, w) => s + Number(w.cost || 0), 0);
  return `
    <div class="page-head"><div><div class="page-title">الهالك</div><div class="page-sub">تسجيل التالف والمفقود وتكلفته على الشهر</div></div>
      <button class="btn primary" data-fact="wasteNew">+ تسجيل هالك</button></div>
    <div class="kpis" style="margin-bottom:12px">
      <div class="kpi"><div class="kpi-label">تكلفة الهالك الشهر ده</div><div class="kpi-value">${EGP(monthCost)}</div></div>
      <div class="kpi"><div class="kpi-label">عدد التسجيلات</div><div class="kpi-value">${rows.length}</div></div>
    </div>
    <div class="card">
      ${rows.length ? rows.map(w => `<div class="row"><div class="row-main"><div class="row-name">${esc(w.name)}</div><div class="row-sub">${w.qty} × ${EGP(w.unit || 0)} · ${esc(w.reason || '')} · ${new Date(w.date).toLocaleDateString('ar-EG')}</div></div><div class="row-price">${EGP(w.cost)}</div></div>`).join('') : '<div class="empty">مفيش هالك مسجل</div>'}
    </div>`;
}

/* ---------- الموردين ---------- */
function pageSuppliers() {
  const sup = DB.suppliers || [];
  const pur = (DB.purchases || []).slice().reverse().slice(0, 20);
  return `
    <div class="page-head"><div><div class="page-title">الموردين</div><div class="page-sub">الموردين المرتبطين بالمخزون وسجل التوريد</div></div>
      <button class="btn primary" data-fact="supNew">+ مورد جديد</button></div>
    <div class="card" style="margin-bottom:12px">
      ${sup.length ? sup.map(s => `<div class="row"><div class="row-main"><div class="row-name">${esc(s.name)}</div><div class="row-sub">${esc(s.phone || '')} · ${(s.items || []).length} صنف</div></div>
        <button class="btn sm" data-fact="purchase" data-id="${s.id}">توريد</button></div>`).join('') : '<div class="empty">مفيش موردين</div>'}
    </div>
    <div class="card card-pad"><div class="card-title" style="margin-bottom:8px">آخر عمليات التوريد</div>
      ${pur.length ? pur.map(p => {
        const it = (DB.stock || []).find(x => x.id === p.itemId) || {};
        const s = sup.find(x => x.id === p.supplierId) || {};
        return `<div class="row"><div class="row-main"><div class="row-name">${esc(it.name || 'صنف')} — ${p.qty} ${esc(it.unit || '')}</div><div class="row-sub">${esc(s.name || '')} · ${new Date(p.date).toLocaleDateString('ar-EG')}</div></div><div class="row-price">${EGP(p.cost)}</div></div>`;
      }).join('') : '<div class="empty">مفيش توريد مسجل</div>'}
    </div>`;
}

/* ---------- الحجوزات ---------- */
function pageReservations() {
  const list = (DB.reservations || []).slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const stLabel = { booked: 'محجوز', seated: 'قاعد', done: 'خلص', cancelled: 'ملغي' };
  return `
    <div class="page-head"><div><div class="page-title">الحجوزات</div><div class="page-sub">${list.filter(r => r.status === 'booked').length} حجز جاي</div></div>
      <button class="btn primary" data-fact="resNew">+ حجز جديد</button></div>
    <div class="card">
      ${list.length ? list.map(r => `<div class="row"><div class="row-main"><div class="row-name">${esc(r.name)} · ${r.party} أفراد</div>
        <div class="row-sub">${esc(r.date)} ${esc(r.time)} · ترابيزة ${esc(r.table || '-')} · ${esc(r.phone || '')}</div></div>
        <span class="badge ${r.status === 'cancelled' ? 'cancelled' : r.status === 'done' ? 'delivered' : 'new'}">${stLabel[r.status] || r.status}</span>
        <button class="btn sm" data-fact="resNext" data-id="${r.id}">تحديث</button></div>`).join('') : '<div class="empty">مفيش حجوزات</div>'}
    </div>`;
}

/* ---------- الرواتب ---------- */
function payrollRate(st) {
  const RATES = { 'مدير': 60, 'كاشير': 35, 'شيف مطبخ': 45, 'ويتر': 30, 'دليفري': 30 };
  return Number(st.rate) || RATES[st.role] || 30;
}
function shiftHoursOf(staffId, monthKey) {
  const now = Date.now();
  return (DB.shifts || []).filter(s => s && s.staffId === staffId && String(s.openedAt || '').slice(0, 7) === monthKey)
    .reduce((sum, s) => {
      const a = new Date(s.openedAt).getTime();
      const b = s.closedAt ? new Date(s.closedAt).getTime() : now;
      return sum + Math.max(0, (b - a) / 3600000);
    }, 0);
}
function pagePayroll() {
  const monthKey = new Date().toISOString().slice(0, 7);
  const staff = (DB.staff || []).filter(s => s.active);
  const rows = staff.map(st => {
    const hours = shiftHoursOf(st.id, monthKey);
    const rate = payrollRate(st);
    const base = Math.round(hours * rate);
    const adj = (DB.payroll || []).filter(p => p.staffId === st.id && (p.month || '') === monthKey);
    const bonus = adj.reduce((a, p) => a + Number(p.bonus || 0), 0);
    const deduction = adj.reduce((a, p) => a + Number(p.deduction || 0), 0);
    return { st, hours, rate, base, bonus, deduction, net: base + bonus - deduction };
  });
  const total = rows.reduce((a, r) => a + r.net, 0);
  const totalHours = rows.reduce((a, r) => a + r.hours, 0);
  return `
    <div class="page-head"><div><div class="page-title">الرواتب</div><div class="page-sub">محسوبة من الشيفتات المسجلة — شهر ${esc(monthKey)}</div></div>
      <button class="btn primary" data-fact="payNew">+ إضافة / خصم</button></div>
    <div class="kpis" style="margin-bottom:12px">
      <div class="kpi"><div class="kpi-label">إجمالي الشهر</div><div class="kpi-value">${EGP(total)}</div></div>
      <div class="kpi"><div class="kpi-label">ساعات الشيفتات</div><div class="kpi-value">${Math.round(totalHours * 10) / 10} ساعة</div></div>
    </div>
    <div class="card">
      ${rows.length ? rows.map(r => `<div class="row"><div class="row-main"><div class="row-name">${esc(r.st.name)} <span class="badge">${esc(r.st.role)}</span></div>
        <div class="row-sub">${Math.round(r.hours * 10) / 10} ساعة × ${EGP(r.rate)} · أساسي ${EGP(r.base)} · إضافي ${EGP(r.bonus)} · خصم ${EGP(r.deduction)}</div></div>
        <div class="row-price">${EGP(r.net)}</div></div>`).join('') : '<div class="empty">مفيش موظفين</div>'}
    </div>
    <div class="note" style="margin-top:12px">الأساسي بيتحسب لوحده من ساعات الشيفتات المسجلة على الموظف (شيفت مفتوح لسه بيتحسب لحد دلوقتي). الإضافي والخصم بس اللي بيتسجلوا بإيدك.</div>`;
}

/* ---------- الأفعال ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-fact]');
  if (!el) return;
  const act = el.dataset.fact, id = el.dataset.id, v = el.dataset.v;
  switch (act) {
    case 'soundTest': playOrderAlert(); toast('صوت التنبيه'); break;
    case 'bstatus': {
      const o = (DB.orders || []).find(x => x.id === id);
      if (o) { o.status = v; saveState(); render(); toast('تم تحديث الطلب'); }
      break;
    }
    case 'callDone': {
      const c = (DB.calls || []).find(x => x.id === id);
      if (c) { c.status = 'done'; if (typeof bridgePatchCall === 'function') bridgePatchCall(c); saveState(); render(); toast('تم النداء'); }
      break;
    }
    case 'wasteNew': {
      const opts = (DB.stock || []).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('');
      openModal(`<h3>تسجيل هالك</h3>
        <div class="field"><label>الصنف</label><select id="wItem">${opts}</select></div>
        <div class="field"><label>الكمية</label><input id="wQty" type="number" value="1"></div>
        <div class="field"><label>السبب</label><input id="wReason" placeholder="تلف / انتهاء صلاحية / كسر"></div>
        <div class="modal-actions"><button class="btn primary" style="flex:1" data-fact="wasteSave">حفظ</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
      break;
    }
    case 'wasteSave': {
      const sid = ($('#wItem') || {}).value;
      const s = (DB.stock || []).find(x => x.id === sid) || {};
      const qty = Number(($('#wQty') || {}).value) || 0;
      const unit = Number(s.cost || 0);
      DB.waste = DB.waste || [];
      DB.waste.push({ id: 'w' + Date.now(), itemId: sid, name: s.name || '', qty, unit, cost: unit * qty, reason: ($('#wReason') || {}).value || '', date: new Date().toISOString() });
      saveState(); closeModal(); toast('تم تسجيل الهالك'); render(); break;
    }
    case 'supNew': {
      openModal(`<h3>مورد جديد</h3>
        <div class="field"><label>الاسم</label><input id="sName"></div>
        <div class="field"><label>التليفون</label><input id="sPhone" inputmode="tel"></div>
        <div class="field"><label>الأصناف اللي بيوردها (مفصولة بفاصلة)</label><input id="sItems" placeholder="فراخ، بطاطس، عيش"></div>
        <div class="modal-actions"><button class="btn primary" style="flex:1" data-fact="supSave">حفظ</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
      break;
    }
    case 'supSave': {
      DB.suppliers = DB.suppliers || [];
      DB.suppliers.push({ id: 'sp' + Date.now(), name: ($('#sName') || {}).value || '', phone: ($('#sPhone') || {}).value || '', items: (($('#sItems') || {}).value || '').split(/[,،]/).map(x => x.trim()).filter(Boolean) });
      saveState(); closeModal(); toast('تم إضافة المورد'); render(); break;
    }
    case 'purchase': {
      const opts = (DB.stock || []).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('');
      openModal(`<h3>توريد من المورد</h3>
        <div class="field"><label>الصنف</label><select id="pItem">${opts}</select></div>
        <div class="field"><label>الكمية</label><input id="pQty" type="number" value="1"></div>
        <div class="field"><label>التكلفة الإجمالية (ج.م)</label><input id="pCost" type="number" value="0"></div>
        <div class="modal-actions"><button class="btn primary" style="flex:1" data-fact="purchaseSave" data-id="${id}">حفظ</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
      break;
    }
    case 'purchaseSave': {
      const itemId = ($('#pItem') || {}).value;
      const qty = Number(($('#pQty') || {}).value) || 0;
      DB.purchases = DB.purchases || [];
      DB.purchases.push({ id: 'pu' + Date.now(), supplierId: id, itemId, qty, cost: Number(($('#pCost') || {}).value) || 0, date: new Date().toISOString() });
      const st = (DB.stock || []).find(x => x.id === itemId);
      if (st) st.qty = Number(st.qty || 0) + qty;
      saveState(); closeModal(); toast('تم تسجيل التوريد'); render(); break;
    }
    case 'resNew': {
      openModal(`<h3>حجز جديد</h3>
        <div class="field"><label>الاسم</label><input id="rName"></div>
        <div class="field"><label>الموبايل</label><input id="rPhone" inputmode="tel"></div>
        <div class="field"><label>التاريخ</label><input id="rDate" type="date" value="${new Date().toISOString().slice(0, 10)}"></div>
        <div class="field"><label>الوقت</label><input id="rTime" type="time" value="20:00"></div>
        <div class="field"><label>عدد الأفراد</label><input id="rParty" type="number" value="2"></div>
        <div class="field"><label>رقم الترابيزة</label><input id="rTable" type="number" value="1"></div>
        <div class="modal-actions"><button class="btn primary" style="flex:1" data-fact="resSave">حفظ</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
      break;
    }
    case 'resSave': {
      DB.reservations = DB.reservations || [];
      DB.reservations.push({ id: 'r' + Date.now(), name: ($('#rName') || {}).value || '', phone: ($('#rPhone') || {}).value || '', date: ($('#rDate') || {}).value || '', time: ($('#rTime') || {}).value || '', party: Number(($('#rParty') || {}).value) || 2, table: ($('#rTable') || {}).value || '', status: 'booked' });
      saveState(); closeModal(); toast('تم تسجيل الحجز'); render(); break;
    }
    case 'resNext': {
      const r = (DB.reservations || []).find(x => x.id === id);
      if (r) { r.status = r.status === 'booked' ? 'seated' : r.status === 'seated' ? 'done' : 'booked'; saveState(); render(); }
      break;
    }
    case 'payNew': {
      const opts = (DB.staff || []).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('');
      openModal(`<h3>إضافة / خصم على الراتب</h3>
        <div class="field"><label>الموظف</label><select id="yStaff">${opts}</select></div>
        <div class="field"><label>الشهر</label><input id="yMonth" placeholder="2026-12" value="${new Date().toISOString().slice(0, 7)}"></div>
        <div class="note">الأساسي محسوب من الشيفتات، اكتب هنا الإضافي (بونص) أو الخصم بس.</div>
        <div class="field"><label>إضافي</label><input id="yBonus" type="number" value="0"></div>
        <div class="field"><label>خصم</label><input id="yDed" type="number" value="0"></div>
        <div class="modal-actions"><button class="btn primary" style="flex:1" data-fact="paySave">حفظ</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
      break;
    }
    case 'paySave': {
      DB.payroll = DB.payroll || [];
      DB.payroll.push({ id: 'py' + Date.now(), staffId: ($('#yStaff') || {}).value, month: ($('#yMonth') || {}).value || new Date().toISOString().slice(0, 7), bonus: Number(($('#yBonus') || {}).value) || 0, deduction: Number(($('#yDed') || {}).value) || 0 });
      saveState(); closeModal(); toast('تم تسجيل الراتب'); render(); break;
    }
    case 'station': { UI.station = id; render(); break; }
    case 'splitOpen': splitOpen(id); break;
    case 'splitMode': { UI.splitMode = id; splitOpen(v); break; }
    case 'splitItems': {
      const o = (DB.orders || []).find(x => x.id === id);
      if (!o) return;
      const take = [];
      (o.lines || []).forEach((l, i) => {
        const el = $('#spq' + i);
        const q = Math.max(0, Math.min(Number(l.qty) || 0, Number((el || {}).value) || 0));
        if (q > 0) take.push({ idx: i, qty: q });
      });
      if (!take.length) { toast('اختار كمية تتنقل للجزء الجديد'); return; }
      const left = (o.lines || []).reduce((sum, l, i) => { const t = take.find(x => x.idx === i); return sum + (Number(l.qty) - (t ? t.qty : 0)); }, 0);
      if (left <= 0) { toast('سيب صنف واحد على الأقل في الفاتورة الأصلية'); return; }
      const partLines = take.map(t => Object.assign({}, o.lines[t.idx], { qty: t.qty }));
      const before = { subtotal: Number(o.subtotal || 0), discount: Number(o.discount || 0), tax: Number(o.tax || 0), service: Number(o.service || 0), total: Number(o.total || 0) };
      take.forEach(t => { o.lines[t.idx].qty -= t.qty; });
      o.lines = o.lines.filter(l => Number(l.qty) > 0);
      recalcOrder(o, before);
      o.updatedAt = new Date().toISOString();
      const part = makePartOrder(o, partLines, before);
      saveState(); closeModal(); bridgePatch(o); bridgePush(part);
      toast('اتعمل جزء جديد #' + part.code); render(); break;
    }
    case 'splitAmount': {
      const o = (DB.orders || []).find(x => x.id === id);
      if (!o) return;
      const amt = Math.round(Number(($('#spAmount') || {}).value) || 0);
      if (!amt || amt <= 0) { toast('اكتب مبلغ صحيح'); return; }
      if (amt >= Number(o.total)) { toast('المبلغ لازم يكون أقل من إجمالي الفاتورة'); return; }
      const part = makeAmountPart(o, amt);
      o.billPart = true;
      o.subtotal = Math.max(0, Number(o.subtotal || 0) - amt);
      o.total = Math.max(0, Number(o.total || 0) - amt);
      o.updatedAt = new Date().toISOString();
      saveState(); closeModal(); bridgePush(part); bridgePatch(o);
      toast('اتعمل جزء بمبلغ ' + EGP(amt) + ' — #' + part.code); render(); break;
    }
    case 'moveOpen': moveOpen(id); break;
    case 'moveDo': {
      const o = (DB.orders || []).find(x => x.id === id);
      if (!o) return;
      const t = Number(($('#mvTable') || {}).value) || null;
      if (!t) return;
      o.table = t;
      if (o.type !== 'dinein') o.type = 'dinein';
      o.updatedAt = new Date().toISOString();
      saveState(); closeModal(); bridgePatch(o);
      toast('اتنقل على ترابيزة ' + t); render(); break;
    }
    case 'mergeOpen': mergeOpen(id); break;
    case 'mergeDo': {
      const from = Number(id);
      const to = Number(($('#mgTo') || {}).value) || null;
      if (!to) return;
      const srcOrders = openOrders().filter(o => Number(o.table) === from);
      const dst = openOrders().find(o => Number(o.table) === to);
      if (!srcOrders.length || !dst) { toast('مش قادر أدمج — راجع الترابيزات'); return; }
      srcOrders.forEach(o => {
        (o.lines || []).forEach(l => {
          const ex = dst.lines.find(x => x.name === l.name && Number(x.price) === Number(l.price));
          if (ex) ex.qty = Number(ex.qty) + Number(l.qty);
          else dst.lines.push(Object.assign({}, l));
        });
        dst.fee = Number(dst.fee || 0) + Number(o.fee || 0);
        dst.tax = Number(dst.tax || 0) + Number(o.tax || 0);
        dst.service = Number(dst.service || 0) + Number(o.service || 0);
        dst.discount = Number(dst.discount || 0) + Number(o.discount || 0);
        dst.subtotal = Number(dst.subtotal || 0) + Number(o.subtotal || 0);
        dst.total = Number(dst.total || 0) + Number(o.total || 0);
        o.status = 'cancelled';
        o.mergedInto = dst.id;
        o.updatedAt = new Date().toISOString();
        bridgePatch(o);
      });
      dst.mergedFrom = (dst.mergedFrom || []).concat(srcOrders.map(o => o.id));
      dst.updatedAt = new Date().toISOString();
      saveState(); closeModal(); bridgePatch(dst);
      toast('اتدمجت على ترابيزة ' + to); render(); break;
    }
  }
});

/* ---------- تقسيم الفاتورة / دمج ونقل الترابيزات ---------- */
function openOrders() { return (DB.orders || []).filter(o => ['new', 'preparing', 'out'].includes(o.status)); }

/* إعادة حساب الفاتورة بنفس نسب الخصم والضريبة والخدمة اللي كانت عليها */
function recalcOrder(o, before) {
  const r2 = n => Math.round(Number(n || 0) * 100) / 100;
  const subtotal = (o.lines || []).reduce((s, l) => s + Number(l.price) * Number(l.qty), 0);
  const k = Number(before.subtotal) > 0 ? subtotal / Number(before.subtotal) : 0;
  o.subtotal = r2(subtotal);
  o.discount = r2(Number(before.discount || 0) * k);
  o.tax = r2(Number(before.tax || 0) * k);
  o.service = r2(Number(before.service || 0) * k);
  o.total = r2(o.subtotal - o.discount + Number(o.fee || 0) + o.tax + o.service);
  return o;
}

function makePartOrder(orig, lines, before) {
  const code = nextOrderCode();
  const r2 = n => Math.round(Number(n || 0) * 100) / 100;
  const subtotal = lines.reduce((s, l) => s + Number(l.price) * Number(l.qty), 0);
  const part = {
    id: 'o' + code, code,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    type: orig.type, status: orig.status === 'new' ? 'new' : orig.status,
    payment: orig.payment, source: 'split', table: orig.table || null,
    staffId: orig.staffId || null, paid: false,
    customer: Object.assign({}, orig.customer || {}),
    lines, subtotal: r2(subtotal), fee: 0,
    discount: r2(Number(before.discount || 0) - Number(orig.discount || 0)),
    tax: r2(Number(before.tax || 0) - Number(orig.tax || 0)),
    service: r2(Number(before.service || 0) - Number(orig.service || 0)),
    total: r2(Number(before.total || 0) - Number(orig.total || 0)),
    splitOf: orig.id
  };
  DB.orders.push(part);
  return part;
}

function makeAmountPart(orig, amt) {
  const code = nextOrderCode();
  const part = {
    id: 'o' + code, code,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    type: orig.type, status: 'new', payment: orig.payment, source: 'split',
    table: orig.table || null, staffId: orig.staffId || null, paid: false,
    customer: Object.assign({}, orig.customer || {}),
    lines: [{ name: 'حصة من فاتورة #' + orig.code, price: amt, qty: 1, synthetic: true }],
    subtotal: amt, fee: 0, discount: 0, tax: 0, service: 0, total: amt,
    splitOf: orig.id, billPart: true
  };
  DB.orders.push(part);
  return part;
}

function splitOpen(id) {
  const o = (DB.orders || []).find(x => x.id === id);
  if (!o) return;
  UI.splitMode = o.billPart ? 'amount' : (UI.splitMode === 'amount' ? 'amount' : 'items');
  const seg = `<div class="seg">${[['items', 'بالأصناف'], ['amount', 'بالمبلغ']].map(([k, l]) =>
    `<button class="${UI.splitMode === k ? 'active' : ''}" data-fact="splitMode" data-id="${k}" data-v="${o.id}" ${o.billPart && k === 'items' ? 'disabled' : ''}>${l}</button>`).join('')}</div>`;
  let body = '';
  if (UI.splitMode === 'items') {
    body = (o.lines || []).map((l, i) => `<div class="row"><div class="row-main"><div class="row-name">${esc(l.name)}</div><div class="row-sub">${EGP(l.price)} × ${l.qty}</div></div>
      <input id="spq${i}" type="number" min="0" max="${l.qty}" value="0" inputmode="numeric" style="width:76px;text-align:center;border:1.5px solid #e2d3bd;border-radius:10px;padding:8px;font:inherit"></div>`).join('')
      + `<div class="note" style="margin-top:8px">اكتب كمية كل صنف تتنقل للجزء الجديد. الباقي بيفضل على الفاتورة الأصلية.</div>`;
  } else {
    const half = Math.round(Number(o.total) / 2);
    body = `<div class="field"><label>مبلغ الجزء الجديد (ج.م)</label><input id="spAmount" type="number" value="${half}" inputmode="numeric"></div>
      <div class="note">الجزء الجديد بيطلع فاتورة لوحده بالمبلغ ده، والأصلي بيفضل عليه الباقي.</div>`;
  }
  openModal(`<h3>تقسيم فاتورة #${o.code} — ${EGP(o.total)}</h3>
    <div class="field"><label>طريقة التقسيم</label>${seg}</div>
    ${body}
    <div class="modal-actions">
      <button class="btn primary" style="flex:1" data-fact="${UI.splitMode === 'items' ? 'splitItems' : 'splitAmount'}" data-id="${o.id}">إنشاء جزء</button>
      <button class="btn ghost" data-act="closeModal">إلغاء</button>
    </div>`);
}

function moveOpen(id) {
  const o = (DB.orders || []).find(x => x.id === id);
  if (!o) return;
  const busy = openOrders().filter(x => x.table && Number(x.table) !== Number(o.table)).map(x => Number(x.table));
  const opts = Array.from({ length: DB.tables || 25 }, (_, i) => i + 1).filter(n => n !== Number(o.table));
  openModal(`<h3>نقل أوردر #${o.code}</h3>
    <div class="field"><label>الترابيزة الجديدة</label><select id="mvTable">${opts.map(n => `<option value="${n}">ترابيزة ${n}${busy.includes(n) ? ' — مشغولة' : ''}</option>`).join('')}</select></div>
    <div class="modal-actions"><button class="btn primary" style="flex:1" data-fact="moveDo" data-id="${o.id}">نقل</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
}

function mergeOpen(table) {
  const src = openOrders().filter(o => Number(o.table) === Number(table));
  if (!src.length) { toast('مفيش أوردر على الترابيزة دي'); return; }
  const others = Array.from(new Set(openOrders().filter(o => o.table && Number(o.table) !== Number(table)).map(o => Number(o.table))));
  if (!others.length) { toast('مفيش ترابيزة تانية عليها أوردر'); return; }
  const sum = src.reduce((s, o) => s + Number(o.total || 0), 0);
  openModal(`<h3>دمج ترابيزة ${table}</h3>
    <div class="field"><label>مع ترابيزة</label><select id="mgTo">${others.map(n => `<option value="${n}">ترابيزة ${n}</option>`).join('')}</select></div>
    <div class="note">أوردرات ترابيزة ${table} (${EGP(sum)}) هتتضاف على فاتورة الترابيزة التانية، وترابيزة ${table} تفضى.</div>
    <div class="modal-actions"><button class="btn primary" style="flex:1" data-fact="mergeDo" data-id="${table}">دمج</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
}

/* ---------- متابعة نداءات الويتر ---------- */
setInterval(() => {
  try {
    const fresh = loadState();
    const openCalls = (fresh.calls || []).filter(c => c.status === 'open');
    const known = (DB.calls || []).filter(c => c.status === 'open').map(c => c.id);
    const added = openCalls.filter(c => !known.includes(c.id));
    if (added.length) {
      DB.calls = fresh.calls;
      playOrderAlert();
      toast('نداء ويتر — ترابيزة ' + added[added.length - 1].table);
      render();
    }
  } catch (e) {}
}, 6000);
