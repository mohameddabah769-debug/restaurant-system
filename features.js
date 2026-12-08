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
              <div class="bmeta">${o.type === 'dinein' ? 'صالة · ترابيزة ' + (o.table || '-') : o.type === 'delivery' ? 'توصيل' : 'استلام'} · ${esc((o.customer || {}).name || 'عميل')}</div>
              <div class="blines">${(o.lines || []).map(l => `<div><span>${l.qty}× ${esc(l.name)}</span></div>`).join('')}</div>
              <div class="bacts">
                ${o.status === 'new' ? `<button class="btn sm primary" data-fact="bstatus" data-id="${o.id}" data-v="preparing">ابدأ التحضير</button>` : ''}
                ${o.status === 'preparing' ? `<button class="btn sm primary" data-fact="bstatus" data-id="${o.id}" data-v="${o.type === 'delivery' ? 'out' : 'delivered'}">${o.type === 'delivery' ? 'خرج مع الدليفري' : 'جاهز'}</button>` : ''}
                ${o.status === 'out' ? `<button class="btn sm primary" data-fact="bstatus" data-id="${o.id}" data-v="delivered">تم التسليم</button>` : ''}
              </div>
            </div>`).join('') || '<div class="empty">مفيش طلبات</div>'}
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
function pagePayroll() {
  const rows = DB.payroll || [];
  const total = rows.reduce((s, p) => s + (Number(p.base || 0) + Number(p.bonus || 0) - Number(p.deduction || 0)), 0);
  return `
    <div class="page-head"><div><div class="page-title">الرواتب</div><div class="page-sub">مرتبات الفريق فوق الشيفتات المسجلة</div></div>
      <button class="btn primary" data-fact="payNew">+ راتب</button></div>
    <div class="kpis" style="margin-bottom:12px"><div class="kpi"><div class="kpi-label">إجمالي الشهر</div><div class="kpi-value">${EGP(total)}</div></div></div>
    <div class="card">
      ${rows.length ? rows.map(p => {
        const st = (DB.staff || []).find(x => x.id === p.staffId) || {};
        const net = Number(p.base || 0) + Number(p.bonus || 0) - Number(p.deduction || 0);
        return `<div class="row"><div class="row-main"><div class="row-name">${esc(st.name || 'موظف')}</div>
          <div class="row-sub">${esc(p.month || '')} · أساسي ${EGP(p.base)} · إضافي ${EGP(p.bonus)} · خصم ${EGP(p.deduction)}</div></div>
          <div class="row-price">${EGP(net)}</div></div>`;
      }).join('') : '<div class="empty">مفيش رواتب مسجلة</div>'}
    </div>`;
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
      if (c) { c.status = 'done'; saveState(); render(); toast('تم النداء'); }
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
      openModal(`<h3>راتب</h3>
        <div class="field"><label>الموظف</label><select id="yStaff">${opts}</select></div>
        <div class="field"><label>الشهر</label><input id="yMonth" placeholder="2026-12" value="${new Date().toISOString().slice(0, 7)}"></div>
        <div class="field"><label>الأساسي</label><input id="yBase" type="number" value="0"></div>
        <div class="field"><label>إضافي</label><input id="yBonus" type="number" value="0"></div>
        <div class="field"><label>خصم</label><input id="yDed" type="number" value="0"></div>
        <div class="modal-actions"><button class="btn primary" style="flex:1" data-fact="paySave">حفظ</button><button class="btn ghost" data-act="closeModal">إلغاء</button></div>`);
      break;
    }
    case 'paySave': {
      DB.payroll = DB.payroll || [];
      DB.payroll.push({ id: 'py' + Date.now(), staffId: ($('#yStaff') || {}).value, month: ($('#yMonth') || {}).value || '', base: Number(($('#yBase') || {}).value) || 0, bonus: Number(($('#yBonus') || {}).value) || 0, deduction: Number(($('#yDed') || {}).value) || 0 });
      saveState(); closeModal(); toast('تم تسجيل الراتب'); render(); break;
    }
  }
});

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
