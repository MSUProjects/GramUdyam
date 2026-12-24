/* Screen logic. All outside text (AI, map data, user input) is added as text nodes, never as HTML. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var lang = localStorage.getItem('lang') || (/^(hi|gu)/.exec(navigator.language) || ['en'])[0];
  var ctx = null, report = null, history = [], run = 0;
  var t = function (k, v) { return I18n.t(lang, k, v); };
  var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
  var num = function (n) { return n.toLocaleString('en-IN'); };

  function h(tag, attrs) {
    var svg = /^(svg|g|rect|path|text|line)$/.test(tag);
    var e = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    [].slice.call(arguments, 2).flat(Infinity).forEach(function (c) { if (c != null && c !== '') e.append(c); });
    return e;
  }
  var ul = function (items, tag) { return h(tag || 'ul', {}, items.map(function (x) { return h('li', {}, x); })); };
  var block = function (title) { return h('div', { class: 'block' }, h('h3', {}, title), [].slice.call(arguments, 1)); };

  /* ---------- language ---------- */
  function setLang(l) {
    lang = l; localStorage.setItem('lang', l); document.documentElement.lang = l;
    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = t(e.dataset.t); });
    document.querySelectorAll('[data-p]').forEach(function (e) { e.placeholder = t(e.dataset.p); });
    document.querySelectorAll('[data-a]').forEach(function (e) { e.setAttribute('aria-label', t(e.dataset.a)); });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l); });
    var chosen = pickedBusiness();
    $('biz').replaceChildren.apply($('biz'), Data.BUSINESSES.map(function (b) {
      var i = h('input', { type: 'radio', name: 'biz', value: b.id }); i.checked = b.id === chosen;
      return h('label', {}, i, h('span', {}, h('i', { 'aria-hidden': 'true' }, b.icon), b[l].name));
    }));
    $('places').replaceChildren.apply($('places'), Data.PLACES.map(function (p) { return h('option', { value: p[l] }, p.district + ', ' + p.state); }));
    $('sayMsg').textContent = $('formMsg').textContent = '';
    stopSpeaking();
  }
  function pickedBusiness() { var r = document.querySelector('[name=biz]:checked'); return r ? r.value : 'dairy'; }

  /* ---------- sentence and voice ---------- */
  async function readSentence() {
    var text = $('say').value.trim(); if (!text) { $('say').focus(); return; }
    $('fill').disabled = true; $('sayMsg').textContent = t('reading');
    var local = Parse.parse(text), got = local;
    try {
      var ai = await AI.understand(text);
      // The AI can misspell a village ("Dubhoi"), so a place we already know wins.
      var known = Data.PLACES.some(function (p) { return p.en === local.place; });
      got = { place: known ? local.place : ai.place || local.place, savings: ai.savings || local.savings, business: ai.business || local.business };
    } catch (e) { /* offline parser result is used */ }
    $('place').value = got.place || '';
    $('savings').value = got.savings ? num(got.savings) : '';
    if (got.business) document.querySelector('[name=biz][value=' + got.business + ']').checked = true;
    $('sayMsg').textContent = t(got.place && got.savings && got.business ? 'checkForm' : 'partial');
    $('fill').disabled = false;
  }
  function listenMic() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { $('sayMsg').textContent = t('errMic'); return; }
    var r = new SR(), failed = false; r.lang = lang + '-IN'; r.interimResults = true;
    $('mic').disabled = true; $('micText').textContent = t('listening');
    r.onresult = function (e) { $('say').value = [].map.call(e.results, function (x) { return x[0].transcript; }).join(' '); };
    r.onerror = function () { failed = true; $('sayMsg').textContent = t('errMic'); };
    r.onend = function () { $('mic').disabled = false; $('micText').textContent = t('speak'); if (!failed && $('say').value.trim()) readSentence(); };
    r.start();
  }

  /* ---------- plan ---------- */
  async function make() {
    var id = ++run, msg = $('formMsg'); msg.textContent = '';
    var placeText = $('place').value.trim();
    var savings = Parse.amount($('savings').value) || Number(Parse.digits($('savings').value).replace(/[₹,\s]/g, ''));
    if (!placeText) { msg.textContent = t('errPlace'); $('place').focus(); return; }
    var fin; try { fin = Finance.plan(savings); } catch (e) { msg.textContent = t('errSavings'); $('savings').focus(); return; }
    $('make').disabled = true; $('make').textContent = t('making');
    try {
      var place = await Geo.find(placeText, lang);
      var business = Data.business(pickedBusiness()), knownText = $('known').value;
      var comp = await Geo.competitors(place, business);
      comp.known = knownText === '' ? null : Math.max(0, parseInt(knownText, 10) || 0);
      var c = { lang: lang, place: place, business: business, fin: fin, comp: comp, reach: Data.reach(place.state), inr: inr };
      var out;
      try { out = await AI.report(c); } catch (e) { console.info('AI report unavailable:', e.message); out = { model: null, report: Advisor.report(c) }; }
      if (id !== run) return;
      ctx = c; report = out; history = [];
      render();
      $('results').scrollIntoView({ behavior: 'smooth' });
    } catch (e) {
      if (e.message !== 'not-found' && e.message !== 'net') throw e; // a real bug, do not hide it
      msg.textContent = t(e.message === 'not-found' ? 'errPlaceNotFound' : 'errPlaceNet');
    } finally { $('make').disabled = false; $('make').textContent = t('make'); }
  }

  /* ---------- results ---------- */
  function render() {
    $('results').hidden = false; $('log').replaceChildren();
    renderLoan(); renderReport();
    try { Geo.draw($('map'), ctx.place, ctx.comp.items); } catch (e) { console.error('Map failed', e); }
  }
  function pair(k, v) { return h('div', {}, h('dt', {}, k), h('dd', {}, v)); }

  function renderLoan() {
    var f = ctx.fin, s = f.scheme, m = s.moratorium * 3, flags = [];
    if (f.loanCapped) flags.push(t('noteCap', { x: inr(s.maxLoan) }));
    if (f.shortfall) flags.push(t('noteShort', { x: inr(f.shortfall) }));
    if (f.overLimit) flags.push(t('noteOver', { x: inr(f.project), y: inr(f.leftover) }));
    var b = f.budget;
    $('loan').replaceChildren(
      h('div', { class: 'split' }, h('div', { class: 'own' }, t('youPut'), h('b', {}, inr(f.own))), h('div', { class: 'bank' }, t('loanGives'), h('b', {}, inr(f.loan)))),
      h('p', { class: 'total' }, t('project') + ': ', h('b', {}, inr(f.project))),
      h('div', { class: 'loangrid' },
        h('div', {}, h('p', { class: 'scheme' }, t(s.id)),
          h('ul', { class: 'plain' }, h('li', {}, t('rate', { x: s.rate })), h('li', {}, t('tenure', { y: s.quarters / 4, q: s.quarters })), h('li', {}, t('morRule', { m: m }))),
          h('dl', {}, pair(t('firstPay', { m: m }), inr(f.moratoriumPayment)), pair(t('thenPay'), inr(f.instalment)), pair(t('perMonth'), inr(f.monthlyNeed)), pair(t('totalInt'), inr(f.totalInterest))),
          flags.map(function (x) { return h('p', { class: 'flag' }, x); }),
          h('p', { class: 'note' }, t('noteMor'))),
        h('div', {}, h('h3', {}, t('chartTitle')), chart(f), table(f),
          h('div', { class: 'block' }, h('h3', {}, t('budget')), h('dl', {}, pair(t('equipment'), inr(b.equipment)), pair(t('working'), inr(b.working)), pair(t('reserve'), inr(b.reserve)), pair(t('operating'), inr(f.monthlyOperating))), h('p', { class: 'note' }, t('budgetNote'))))));
  }

  function chart(f) {
    var phone = innerWidth < 560, W = phone ? 340 : 720, H = phone ? 220 : 250, L = 64, B = 30, T = 14, n = f.rows.length, slot = (W - L) / n, bw = Math.min(24, slot - (phone ? 2 : 4));
    var max = Math.max.apply(null, f.rows.map(function (r) { return r.payment; }));
    var mag = Math.pow(10, Math.floor(Math.log10(max / 3))), step = [1, 2, 2.5, 5, 10].map(function (x) { return x * mag; }).filter(function (x) { return x * 4 >= max; })[0];
    var top = Math.ceil(max / step) * step, y = function (v) { return T + (H - T - B) * (1 - v / top); };
    var svg = h('svg', { class: 'chart', viewBox: '0 0 ' + W + ' ' + H, role: 'group', 'aria-label': t('chartTitle') });
    var mw = slot * f.scheme.moratorium;
    svg.append(h('rect', { x: L, y: T, width: mw, height: H - T - B, fill: '#fdf0df' }));
    for (var v = 0; v <= top + 1; v += step) svg.append(h('line', { x1: L, x2: W, y1: y(v), y2: y(v), stroke: '#d5dfd9' }), h('text', { x: L - 8, y: y(v) + 4, 'text-anchor': 'end' }, inr(v)));
    f.rows.forEach(function (r, i) {
      var x = L + i * slot + (slot - bw) / 2, g = h('g', { tabindex: 0, role: 'img', 'aria-label': t('quarter') + ' ' + r.quarter + ': ' + inr(r.payment) });
      g.append(h('rect', { class: 'hit', x: L + i * slot, y: T, width: slot, height: H - T - B }));
      var yi = y(r.interest), base = y(0), yp = y(r.payment);
      if (r.principal) {
        g.append(h('rect', { x: x, y: yi, width: bw, height: Math.max(0, base - yi), fill: '#d9822b' }));
        g.append(h('path', { d: cap(x, yp, bw, Math.max(1, yi - 2 - yp)), fill: '#0f7a5a' }));
      } else g.append(h('path', { d: cap(x, yi, bw, base - yi), fill: '#d9822b' }));
      if (r.quarter === 1 || r.quarter % 4 === 0) svg.append(h('text', { x: x + bw / 2, y: H - 10, 'text-anchor': 'middle' }, String(r.quarter)));
      var show = function () { tip(g, r); };
      g.addEventListener('pointerenter', show); g.addEventListener('focus', show);
      g.addEventListener('pointerleave', hideTip); g.addEventListener('blur', hideTip);
      svg.append(g);
    });
    var key = function (c, x) { return h('span', {}, h('i', { style: 'background:' + c }), x); };
    return h('div', {}, h('div', { class: 'legend' }, key('#0f7a5a', t('principal')), key('#d9822b', t('interest')), key('#f6dcb9', t('starting'))), svg);
  }
  function cap(x, y, w, hh) { // column with a rounded top and a square base
    var r = Math.min(4, w / 2, hh);
    return 'M' + x + ',' + (y + hh) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + hh) + 'Z';
  }
  function tip(g, r) {
    var e = $('tip'), b = g.getBoundingClientRect();
    var line = function (c, v, k) { return h('div', {}, h('i', { style: 'background:' + c }), h('b', {}, inr(v)), ' ' + k); };
    e.replaceChildren(h('div', {}, t('quarter') + ' ' + r.quarter), line('#fff', r.payment, t('payment')), line('#5fc7a3', r.principal, t('principal')), line('#d9822b', r.interest, t('interest')));
    e.hidden = false;
    e.style.left = Math.max(8, Math.min(innerWidth - e.offsetWidth - 8, b.left + b.width / 2 - e.offsetWidth / 2)) + 'px';
    e.style.top = Math.max(8, b.top - e.offsetHeight - 6) + 'px';
  }
  function hideTip() { $('tip').hidden = true; }

  function table(f) {
    var head = h('tr', {}, ['quarter', 'payment', 'principal', 'interest', 'balance'].map(function (k) { return h('th', { scope: 'col' }, t(k)); }));
    return h('details', {}, h('summary', {}, t('table')), h('div', { class: 'scroll', tabindex: 0 }, h('table', {}, h('thead', {}, head), h('tbody', {}, f.rows.map(function (r) {
      return h('tr', r.moratorium ? { class: 'mor' } : {}, [r.quarter, inr(r.payment), inr(r.principal), inr(r.interest), inr(r.balance)].map(function (x) { return h('td', {}, String(x)); }));
    })))));
  }

  function renderReport() {
    var r = report.report, a = ctx.reach, c = ctx.comp;
    $('reportTitle').textContent = t('reportTitle', { x: ctx.place.label });
    $('source').textContent = report.model ? t('byAI', { x: report.model }) : t('byOffline');
    $('source').classList.toggle('ai', !!report.model);
    $('summary').textContent = r.summary;
    var area = function (k, d) { return h('div', {}, t('within', { x: k }), h('b', {}, '~' + num(d.people) + ' ' + t('people')), '~' + num(d.homes) + ' ' + t('homes')); };
    var sw = function (k, items) { return h('div', {}, h('b', {}, t(k)), ul(items)); };
    $('reportMain').replaceChildren(
      block(t('reach'), h('div', { class: 'reach' }, area(5, a.r5), area(10, a.r10)), h('p', { class: 'note' }, t('reachNote', { x: a.area })), h('p', {}, r.reach), h('p', {}, h('b', {}, t('channels') + ': '), r.channels.join(', '))),
      block(t('opp'), ul(r.opportunities)),
      block(t('swot'), h('div', { class: 'sw' }, sw('s', r.strengths), sw('w', r.weaknesses), sw('o', r.swot_opportunities), sw('t', r.swot_threats))),
      block(t('threats'), ul(r.threats)));
    var facts = [];
    if (c.ok) facts.push(h('p', {}, h('b', {}, t('compFound', { a: c.in5, b: c.in10 }))));
    if (c.known != null) facts.push(h('p', {}, h('b', {}, t('compUser', { x: c.known }))));
    if (!facts.length) facts.push(h('p', {}, t('compNone')));
    $('reportSide').replaceChildren(
      block(t('comp'), facts, h('p', {}, r.competitors), c.ok ? h('p', { class: 'note' }, t('compNote')) : null),
      block(t('price'), ul(r.pricing), h('p', { class: 'note' }, t('priceNote'))),
      block(t('next'), ul(r.next_steps, 'ol')));
  }

  /* ---------- read aloud, chat, settings ---------- */
  function stopSpeaking() { if (window.speechSynthesis) speechSynthesis.cancel(); $('listen').textContent = t('listen'); }
  function speak() {
    if (!window.speechSynthesis || speechSynthesis.speaking) { stopSpeaking(); return; }
    var u = new SpeechSynthesisUtterance(report.report.summary); u.lang = ctx.lang + '-IN';
    u.onend = u.onerror = function () { $('listen').textContent = t('listen'); };
    $('listen').textContent = t('stop'); speechSynthesis.speak(u);
  }
  async function ask() {
    var q = $('question').value.trim(); if (!q || !ctx) return;
    var id = run, a = h('p', { class: 'a' }, t('thinking'));
    $('question').value = ''; $('log').append(h('p', { class: 'q' }, q), a); $('send').disabled = true;
    try {
      var text = await AI.chat(ctx, report.report, history, q);
      a.textContent = text;
      if (id === run) history.push({ role: 'user', content: q }, { role: 'assistant', content: text });
    } catch (e) { a.textContent = t('chatOff'); }
    $('send').disabled = false;
  }

  function on(id, ev, fn) { $(id).addEventListener(ev, function (e) { if (ev === 'submit') e.preventDefault(); fn(e); }); }
  on('sayForm', 'submit', readSentence); on('mic', 'click', listenMic); on('form', 'submit', make);
  on('edit', 'click', function () { $('ask').scrollIntoView({ behavior: 'smooth' }); $('place').focus({ preventScroll: true }); });
  on('print', 'click', function () { print(); });
  on('listen', 'click', speak); on('chatForm', 'submit', ask);
  on('openKey', 'click', function () { $('key').value = ''; $('keyMsg').textContent = ''; $('keyDialog').showModal(); });
  on('saveKey', 'click', function () { var k = $('key').value.trim(); if (k) { AI.setKey(k); $('key').value = ''; $('keyMsg').textContent = t('saved'); } });
  on('removeKey', 'click', function () { AI.setKey(''); $('keyMsg').textContent = t('removed'); });
  addEventListener('beforeprint', function () { document.querySelectorAll('details').forEach(function (d) { d.open = true; }); });
  addEventListener('scroll', hideTip, { passive: true });
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); if (ctx) make(); }); });
  setLang(I18n.T[lang] ? lang : 'en');
})();
