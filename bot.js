/* ===== Sanad Restaurant - WhatsApp ordering bot (demo engine) ===== */
const Bot = (() => {
  const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  const NUM_WORDS = { 'واحد': 1, 'اتنين': 2, 'اثنين': 2, 'تلاته': 3, 'ثلاثه': 3, 'اربعه': 4, 'خمسه': 5, 'سته': 6, 'سبعه': 7, 'تمانيه': 8, 'تسعه': 9, 'عشره': 10 };

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[٠-٩]/g, d => String(AR_DIGITS.indexOf(d)))
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  function money(n) { return Math.round(n).toLocaleString('en-US') + ' ج.م'; }

  function cartTotal(cart) { return cart.reduce((s, l) => s + l.price * l.qty, 0); }

  function cartText(cart) {
    if (!cart.length) return 'السلة فاضية.';
    const lines = cart.map(l => `• ${l.qty} × ${l.name} — ${money(l.price * l.qty)}`);
    return lines.join('\n') + `\n\nالإجمالي: ${money(cartTotal(cart))}`;
  }

  function catsText() {
    const list = DB.cats.map((c, i) => `${i + 1}) ${c.emoji} ${c.name}`).join('\n');
    return `دلوقتي بنقدم:\n${list}\n\nاكتب رقم القسم، أو اسم الأكل اللي عايزه على طول.`;
  }

  function itemsText(catId) {
    const items = DB.items.filter(i => i.cat === catId && i.available);
    return items.map((it, i) => `${i + 1}) ${it.name} — ${it.sizes ? it.sizes.map(x => x.label + ' ' + money(x.price)).join(' / ') : money(it.price)}`).join('\n');
  }

  function findCategory(text) {
    if (/\d/.test(text) || text.length > 14) return null;
    return DB.cats.find(c => text === norm(c.name)) ||
      DB.cats.find(c => norm(c.name).includes(text) && text.length > 3);
  }

  function qtyFrom(text, nameNorm) {
    const idx = text.indexOf(nameNorm);
    const before = text.slice(Math.max(0, idx - 12), idx).trim().split(' ').filter(Boolean);
    const after = text.slice(idx + nameNorm.length).trim().split(' ').filter(Boolean);
    const check = (arr) => {
      for (let i = arr.length - 1; i >= 0; i--) {
        const w = arr[i];
        if (/^\d+$/.test(w)) return parseInt(w, 10);
        if (NUM_WORDS[w]) return NUM_WORDS[w];
      }
      return 0;
    };
    return check(before) || check(after) || 1;
  }

  function matchItems(text) {
    const found = [];
    const sorted = DB.items.slice().sort((a, b) => b.name.length - a.name.length);
    let rest = text;
    sorted.forEach(it => {
      const n = norm(it.name);
      if (!n || !rest.includes(n)) return;
      if (!it.available) { found.push({ item: it, qty: 0, unavailable: true }); rest = rest.replace(n, ' '); return; }
      const q = qtyFrom(rest, n);
      found.push({ item: it, qty: q });
      rest = rest.replace(n, ' ');
    });
    if (found.length) return found;
    // partial keyword match (e.g. "كباب" alone)
    const words = text.split(' ').filter(w => w.length > 2);
    const cands = [];
    DB.items.forEach(it => {
      const parts = norm(it.name).split(' ').filter(w => w.length > 2);
      if (parts.some(p => words.includes(p))) cands.push(it);
    });
    if (cands.length === 1) return [{ item: cands[0], qty: qtyFrom(text, norm(cands[0].name)) }];
    if (cands.length > 1) return [{ ambiguous: cands }];
    return [];
  }

  function addToCart(state, item, qty, size) {
    const lineId = item.id + (size ? ':' + size.label : '');
    const line = state.cart.find(l => l.id === lineId);
    const nm = item.name + (size ? ' (' + sizeWord(size.label) + ')' : '');
    const pr = size ? size.price : item.price;
    if (line) line.qty += qty;
    else state.cart.push({ id: lineId, name: nm, price: pr, qty });
  }

  function sizeWord(label) {
    if (label === 'S') return 'سنجل';
    if (label === 'D') return 'دبل';
    return label;
  }

  function sizeQ(item) {
    return item.sizes.map(x => sizeWord(x.label)).join(' ولا ') + '؟';
  }

  function sizeOf(text, item) {
    if (!item.sizes) return null;
    for (const s of item.sizes) { if (text.includes(norm(s.label)) || text.includes(norm(sizeWord(s.label)))) return s; }
    if (/سنجل|سينجل|single|صغير/.test(text)) return item.sizes[0];
    if (/دبل|دوبل|double|كبير/.test(text)) return item.sizes[1];
    return null;
  }

  function summary(state) {
    const sub = cartTotal(state.cart);
    const fee = state.type === 'delivery' ? Number(DB.settings.fee || 0) : 0;
    const rows = state.cart.map(l => `${l.qty} × ${l.name} = ${money(l.price * l.qty)}`).join('\n');
    let t = `ملخص الأوردر:\n${rows}\n\n`;
    if (fee) t += `التوصيل: ${money(fee)}\n`;
    t += `الإجمالي: ${money(sub + fee)}\n`;
    t += state.type === 'delivery' ? `العنوان: ${state.address}\n` : `الاستلام من المطعم\n`;
    t += `\nأأكد الأوردر؟ (اكتب: تمام)`;
    return t;
  }

  function reset(state) {
    state.step = 'idle';
    state.cart = [];
    state.list = [];
    state.type = '';
    state.address = '';
    state.ambiguous = null;
    state.pending = null;
  }

  function handle(phone, text) {
    const state = Object.assign({ step: 'idle', cart: [], list: [], type: '', address: '', name: '', ambiguous: null }, Bot.sessions[phone] || {});
    Bot.sessions[phone] = state;
    const t = norm(text);
    const replies = [];
    const saved = DB.customers[phone] || {};
    const s = DB.settings;

    const push = (m) => replies.push(m);

    if (!t) { push('معلش مفهمتش، اكتب طلبك أو «المنيو».'); return replies; }

    if (/^(الغاء|الغي|ابدأ من جديد|من الاول|ريست)$/.test(t)) {
      reset(state);
      push('تمام، مسحت اللي في السلة. تحب تبدأ من جديد؟');
      push(catsText());
      state.step = 'cats';
      return replies;
    }

    if (t.includes('فين الاوردر') || t.includes('فين الطلب') || t.includes('حاله الطلب') || t.includes('وصل ولا')) {
      const last = DB.orders.filter(o => o.customer.phone === phone).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
      if (!last) push('مفيش أوردر مسجل على الرقم ده. تحب تطلب؟');
      else push(`أوردر رقم #${last.code} حالته: ${statusLabel(last.status)}.\n${last.status === 'new' ? 'المطبخ لسه مستلمه دلوقتي.' : last.status === 'preparing' ? 'بيتحضر حالاً.' : last.status === 'out' ? 'مع الدليفري وفي السكة ليك.' : 'تم تسليمه. بالهنا والشفا ❤️'}`);
      return replies;
    }

    if (/^(شكرا|متشكر|تسلم|جزاك الله)/.test(t)) { push('العفو ❤️ نورت مطعم ' + s.name.replace('مطعم ', '') + '!'); return replies; }

    if (/^(هاي|هلا|اهلا|السلام عليكم|صباح الخير|مساء الخير|hello|hi)$/.test(t) || t === 'سلام عليكم') {
      if (!state.cart.length) {
        push(s.botGreeting);
        push(catsText());
        state.step = 'cats';
        return replies;
      }
    }

    if (/عايز اطلب|عايز اوردر|هطلب|ممكن اطلب|عايز اكل|اطلب اكل|عندك ايه/.test(t) && !state.cart.length) {
      push(catsText());
      state.step = 'cats';
      return replies;
    }

    if (t === 'المنيو' || t.includes('عايز اشوف المنيو') || t === 'منيو') {
      push(catsText());
      state.step = 'cats';
      return replies;
    }

    if (t.includes('السله') || t.includes('الفاتوره') || t.includes('طلبي ايه')) {
      if (!state.cart.length) { push('السلة فاضية. تحب تشوف المنيو؟'); push(catsText()); state.step = 'cats'; }
      else { push(cartText(state.cart)); push('تحب تضيف حاجة تانية؟'); state.step = 'more'; }
      return replies;
    }

    // awaiting address
    if (state.step === 'address') {
      if (t.length < 5) { push('اكتب العنوان بالتفصيل شوية (الشارع وعلامة مميزة).'); return replies; }
      state.address = text.trim();
      state.step = 'confirm';
      push(summary(state));
      return replies;
    }

    // confirming
    if (state.step === 'confirm') {
      if (/^(تمام|ايوه|ايوا|اكد|موافق|صح|اه|ماشي|يلا)$/.test(t)) {
        if (state.cart.length < 1) { push('السلة فاضية.'); reset(state); return replies; }
        const sub = cartTotal(state.cart);
        if (sub < Number(s.minOrder || 0)) {
          push(`الحد الأدنى للأوردر ${money(s.minOrder)}. تحب تضيف حاجة تانية؟`);
          state.step = 'more';
          return replies;
        }
        const order = createOrder({
          type: state.type, source: 'bot', payment: 'cash',
          customer: { name: state.name || saved.name || 'عميل واتساب', phone, address: state.type === 'delivery' ? state.address : '' },
          lines: state.cart.map(l => ({ id: l.id, name: l.name, price: l.price, qty: l.qty }))
        });
        push(`تم تسجيل أوردرك ✅\nرقم الأوردر: #${order.code}\nالإجمالي: ${money(order.total)} (الدفع كاش عند الاستلام)\n\n${state.type === 'delivery' ? 'المطبخ استلمه وبنجهزه، المتوقع يوصلك في حوالي ' + (Number(s.deliveryEta || 0) || 40) + ' دقيقة.' : 'المطبخ استلمه، وجاهز للاستلام في ٢٠–٣٠ دقيقة.'}\nلو حبيت تعرف حالته اكتب: فين الأوردر.`);
        reset(state);
        return replies;
      }
      if (/^(لا|لأ|مش|الغاء)$/.test(t)) { reset(state); push('تمام، لغيت الأوردر. لو حبيت تطلب تاني اكتب «المنيو».'); return replies; }
    }

    // choosing size (S/D or ورد/صدر)
    if (state.step === 'size' && state.pending) {
      const size = sizeOf(t, state.pending.item);
      if (size) {
        const it = state.pending.item, q = state.pending.qty;
        addToCart(state, it, q, size);
        state.pending = null;
        push(`ضفت ${q} × ${it.name} (${sizeWord(size.label)}) ✅\n\n${cartText(state.cart)}`);
        push('تحب تضيف حاجة تانية؟ (اكتب «خلصت» لو كده كفاية)');
        state.step = 'more';
        return replies;
      }
      push(`تحب ${state.pending.item.name} ${sizeQ(state.pending.item)}`);
      return replies;
    }

    // choosing delivery / pickup
    if (state.step === 'type' || /دليفري|توصيل|استلام|تيك اواي|هاجي اخد/.test(t)) {
      const wantsDelivery = /دليفري|توصيل/.test(t);
      const wantsPickup = /استلام|تيك اواي|هاجي اخد/.test(t);
      if (wantsDelivery || wantsPickup) {
        state.type = wantsDelivery ? 'delivery' : 'pickup';
        if (wantsDelivery) {
          if (saved.address) {
            state.address = saved.address;
            state.step = 'confirm';
            push(`هوصل على نفس العنوان اللي قبل كده: ${saved.address}\nلو عايز تغيّره اكتب العنوان الجديد.`);
            push(summary(state));
          } else {
            state.step = 'address';
            push('تمام، ابعتلي العنوان بالتفصيل (الشارع وعلامة مميزة).');
          }
        } else {
          state.step = 'confirm';
          push(summary(state));
        }
        return replies;
      }
    }

    // ambiguous item choice
    if (state.ambiguous && /^\d+$/.test(t)) {
      const idx = parseInt(t, 10) - 1;
      const it = state.ambiguous[idx];
      if (it && it.sizes) {
        state.pending = { item: it, qty: 1 };
        state.ambiguous = null;
        state.step = 'size';
        push(`تحب ${it.name} ${sizeQ(it)}`);
        return replies;
      }
      if (it) {
        addToCart(state, it, 1);
        state.ambiguous = null;
        push(`ضفت ${it.name} — ${money(it.price)}\n\n${cartText(state.cart)}`);
        push('تحب تضيف حاجة تانية؟ (اكتب «خلصت» لو كده كفاية)');
        state.step = 'more';
        return replies;
      }
    }

    // numeric choice for categories
    if (state.step === 'cats' && /^\d+$/.test(t)) {
      const cat = DB.cats[parseInt(t, 10) - 1];
      if (cat) {
        const items = DB.items.filter(i => i.cat === cat.id && i.available);
        state.list = items.map(i => i.id);
        push(`${cat.emoji} ${cat.name}:\n${itemsText(cat.id)}\n\nاكتب اسم الصنف أو رقمه.`);
        state.step = 'items';
        return replies;
      }
    }

    // numeric choice inside an items list
    if ((state.step === 'items' || state.step === 'more') && /^\d+$/.test(t) && state.list.length) {
      const it = itemById(state.list[parseInt(t, 10) - 1]);
      if (it && it.available && it.sizes) {
        state.pending = { item: it, qty: 1 };
        state.step = 'size';
        push(`تحب ${it.name} ${sizeQ(it)}`);
        return replies;
      }
      if (it && it.available) {
        addToCart(state, it, 1);
        push(`ضفت ${it.name} — ${money(it.price)}\n\n${cartText(state.cart)}`);
        push('تحب تضيف حاجة تانية؟ (اكتب «خلصت» لو كده كفاية)');
        state.step = 'more';
        return replies;
      }
    }

    // done adding
    if (/^(خلصت|بس كده|كفايه|كده تمام|دي كل حاجه)$/.test(t)) {
      if (!state.cart.length) { push('لسه مفيش حاجة في السلة. تحب تشوف المنيو؟'); push(catsText()); state.step = 'cats'; return replies; }
      push(cartText(state.cart));
      push('الأوردر دليفري ولا استلام من المطعم؟');
      state.step = 'type';
      return replies;
    }

    // items by name
    const matches = matchItems(t);
    if (matches.length && matches[0].ambiguous) {
      state.ambiguous = matches[0].ambiguous;
      push('تقصد أنهي واحد؟\n' + matches[0].ambiguous.map((it, i) => `${i + 1}) ${it.name} — ${money(it.price)}`).join('\n'));
      return replies;
    }
    if (matches.length) {
      const unavailable = matches.filter(m => m.unavailable);
      const ok = matches.filter(m => !m.unavailable);
      const sized = ok.filter(m => m.item.sizes && !sizeOf(t, m.item));
      const plain = ok.filter(m => !(m.item.sizes && !sizeOf(t, m.item)));
      plain.forEach(m => addToCart(state, m.item, m.qty, sizeOf(t, m.item)));
      if (unavailable.length) push(`${unavailable.map(m => m.item.name).join(' و ')} خلصان النهارده، معلش.`);
      if (plain.length) push(`ضفت ${plain.map(m => `${m.qty} × ${m.item.name}`).join(' و ')} ✅\n\n${cartText(state.cart)}`);
      if (sized.length) {
        state.pending = { item: sized[0].item, qty: sized[0].qty };
        state.step = 'size';
        push(`تحب ${sized[0].item.name} ${sizeQ(sized[0].item)}`);
        return replies;
      }
      if (plain.length) {
        push('تحب تضيف حاجة تانية؟ (اكتب «خلصت» لو كده كفاية)');
        state.step = 'more';
        return replies;
      }
    }

    // category name
    const cat = findCategory(t);
    if (cat && !state.cart.length) {
      const items = DB.items.filter(i => i.cat === cat.id && i.available);
      state.list = items.map(i => i.id);
      push(`${cat.emoji} ${cat.name}:\n${itemsText(cat.id)}\n\nاكتب اسم الصنف أو رقمه.`);
      state.step = 'items';
      return replies;
    }

    push('معلش مفهمتش قصدك. تقدر تكتب «المنيو» وتختار منه، أو اسم الصنف زي «٢ كباب».');
    if (!state.cart.length) { push(catsText()); state.step = 'cats'; }
    return replies;
  }

  return { handle, sessions: {}, norm };
})();
