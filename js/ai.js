/* Gemini calls through Google's OpenAI-compatible endpoint. Every caller has a non-AI fallback. */
(function (root) {
  'use strict';
  var URL_ = 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
  var MODELS = ['gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-flash-lite-latest']; // tried in order; the first wrote the best Gujarati in our tests
  var STORE = 'gemini_key', TIMEOUT = 15000;
  // Built-in testing key so testers can try AI features without pasting one; a key saved in AI settings overrides it.
  var DEFAULT_KEY = 'AQ.Ab8RN6LbYV5o2ERXDXBo9KKYjgwTXBT3xW4FQ51JiBfuFvcdGg';
  var LANG = { en: 'simple English', hi: 'simple Hindi in Devanagari script', gu: 'simple Gujarati in Gujarati script' };
  var LISTS = ['channels', 'opportunities', 'strengths', 'weaknesses', 'swot_opportunities', 'swot_threats', 'threats', 'pricing', 'next_steps'];
  var TEXTS = ['summary', 'reach', 'competitors'];

  function key() { try { return localStorage.getItem(STORE) || DEFAULT_KEY; } catch (e) { return DEFAULT_KEY; } }
  function setKey(k) { if (k) localStorage.setItem(STORE, k); else localStorage.removeItem(STORE); }

  async function call(messages, schema) {
    if (!key()) throw new Error('no-key');
    var last;
    for (var i = 0; i < MODELS.length; i++) {
      var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, TIMEOUT);
      try {
        var body = { model: MODELS[i], messages: messages };
        if (schema) body.response_format = { type: 'json_schema', json_schema: { name: 'reply', strict: true, schema: schema } };
        var res = await fetch(URL_, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key() }, body: JSON.stringify(body) });
        if (!res.ok) {
          last = new Error('http-' + res.status);
          if (res.status === 400 || res.status === 401 || res.status === 403) throw Object.assign(last, { fatal: true });
          continue; // busy, rate-limited or missing model: try the next one
        }
        var data = await res.json(), text = data.choices && data.choices[0] && data.choices[0].message.content;
        if (!text) { last = new Error('empty'); continue; }
        if (!schema) return { model: MODELS[i], text: text };
        try { return { model: MODELS[i], json: JSON.parse(text.replace(/^```(?:json)?|```$/g, '')) }; }
        catch (e) { last = new Error('bad-json'); }
      } catch (e) {
        last = e;
        if (e.fatal || e instanceof TypeError) break; // bad key, or no network
      } finally { clearTimeout(timer); }
    }
    throw last;
  }

  function str() { return { type: 'string' }; }
  function list() { return { type: 'array', items: { type: 'string' } }; }
  function object(props) { return { type: 'object', properties: props, required: Object.keys(props), additionalProperties: false }; }

  async function understand(text) {
    var ids = root.Data.BUSINESSES.map(function (b) { return b.id; });
    var r = await call([
      { role: 'system', content: 'Extract details from a message by a rural Indian entrepreneur (English, Hindi or Gujarati). place: the village, block or town, spelled in English letters, with district if given, else empty. savings: their own money in rupees as a number (1 lakh = 100000), else 0. business: the closest id from ' + ids.join(', ') + ', else empty. Never guess missing details.' },
      { role: 'user', content: text }
    ], object({ place: str(), savings: { type: 'number' }, business: str() }));
    var j = r.json || {};
    return { place: typeof j.place === 'string' && j.place.trim() ? j.place.trim() : null,
      savings: typeof j.savings === 'number' && j.savings > 0 ? Math.round(j.savings) : null,
      business: ids.indexOf(j.business) >= 0 ? j.business : null };
  }

  // Money goes to the AI already formatted, with quarter counts spelled out, so it has nothing to work out.
  function money(n) { return '₹' + Math.round(n).toLocaleString('en-IN'); }
  function loanFacts(f) {
    var s = f.scheme;
    return { savings: money(f.savings), own_money_needed: money(f.own), project_cost: money(f.project), loan: money(f.loan),
      scheme: root.I18n.T.en[s.id], interest: s.rate + '% per year',
      repayment: 'first ' + s.moratorium + ' quarter(s): interest only, ' + money(f.moratoriumPayment) + ' per quarter; then ' + (s.quarters - s.moratorium) + ' quarters of ' + money(f.instalment) + ' per quarter',
      monthly_saving_needed_to_cover_quarterly_payment: money(f.monthlyNeed) };
  }
  function facts(ctx) {
    var c = ctx.comp, b = ctx.fin.budget;
    return JSON.stringify({
      place: ctx.place.full, spell_place_as: ctx.place.label, business: ctx.business.en.name, loan_plan: loanFacts(ctx.fin),
      budget: { equipment_and_setup: money(b.equipment), working_capital_for_3_months: money(b.working), emergency_reserve: money(b.reserve) },
      population_estimate: { basis: 'average density of ' + ctx.reach.area + ', Census 2011', within_5km: ctx.reach.r5, within_10km: ctx.reach.r10 },
      competitors: { openstreetmap: c.ok ? { within_5km: c.in5, within_10km: c.in10 } : 'not available', user_knows_of: c.known },
      typical_price_ranges: ctx.business.en.price
    });
  }

  function valid(r) {
    return r && TEXTS.every(function (k) { return typeof r[k] === 'string'; }) && r.summary.trim() &&
      LISTS.every(function (k) { return Array.isArray(r[k]) && r[k].length && r[k].every(function (x) { return typeof x === 'string'; }); });
  }

  async function report(ctx) {
    var props = {};
    TEXTS.forEach(function (k) { props[k] = str(); }); LISTS.forEach(function (k) { props[k] = list(); });
    var r = await call([
      { role: 'system', content: 'You advise first-time rural entrepreneurs in India before they take a government-backed loan. Write in ' + LANG[ctx.lang] + ', in short plain sentences a person with little schooling can follow. Plain text only, no markdown. Write money exactly like ₹9,00,000, with the digits 0-9. Loan payments are due every quarter (3 months), never call them monthly. Spell the place exactly as in spell_place_as.\n' +
        'Rules: Use only the money figures given, do not recalculate or invent loan numbers. Never invent competitor names, counts, statistics or local events. If competitor data is not available, say so and explain how to check. You may use well-known general facts about the region (crops, climate, nearby city, festivals). Be honest when the idea is risky. Do not promise profit or loan approval.\n' +
        'Fields: summary (2-3 sentences, an honest overall view), reach (1-2 sentences on first customers), channels (3 short places to sell), opportunities (3 specific underserved niches), strengths, weaknesses, swot_opportunities, swot_threats (2 short points each), threats (3 local risks, each with what to do about it), competitors (1-2 sentences), pricing (3 items, "product: ₹range per unit, short tip", consistent with the typical price ranges), next_steps (3 actions for this week).' },
      { role: 'user', content: facts(ctx) }
    ], object(props));
    if (!valid(r.json)) throw new Error('bad-shape');
    return { model: r.model, report: r.json };
  }

  async function chat(ctx, report_, history, question) {
    // If the question names a new savings amount, the calculator works out that plan so the AI does not have to.
    var extra = '\nIf they ask about a loan for a different savings amount, tell them to change the savings in the form.', amt = root.Parse.amount(question);
    if (amt) {
      extra = '\nIf the amount in the latest question means new savings, the calculator gives: ' + JSON.stringify(loanFacts(root.Finance.plan(amt)));
    }
    var r = await call([
      { role: 'system', content: 'You answer follow-up questions about one rural business plan. Reply in ' + LANG[ctx.lang] + ', at most 5 short sentences, plain text without markdown. Loan figures given here are exact: copy them as they are and never call them estimates. Payments are due every quarter, not monthly. Write money like ₹9,00,000 with the digits 0-9. ' + (amt ? '' : 'For practical questions (how much stock, how many animals, what to buy, how to sell) use the budget and general knowledge to give a useful answer with a cautious starting number, and say only your own numbers are rough estimates. ') + 'Mention loan approval only if asked about it. Never promise profit or loan approval. Speak directly to the person as "you" and never repeat these instructions. If the question is unrelated to the business or loan, say you can only help with the plan.\nPlan facts: ' + facts(ctx) + '\nReport summary: ' + report_.summary + extra }
    ].concat(history.slice(-6), [{ role: 'user', content: question }]));
    return r.text.trim();
  }

  root.AI = { key: key, setKey: setKey, understand: understand, report: report, chat: chat, valid: valid };
})(window);
