/* Offline report, used when Gemini is not available. Same shape as the AI report. */
(function (root) {
  'use strict';
  root.Advisor = {
    report: function (ctx) {
      var t = root.I18n.t, L = ctx.lang, b = ctx.business[L], f = ctx.fin, inr = ctx.inr;
      var n = ctx.comp.known != null ? ctx.comp.known : ctx.comp.ok ? ctx.comp.in10 : null;
      return {
        summary: t(L, 'sumOff', { s: inr(f.savings), b: b.name, p: ctx.place.label, c: inr(f.project), n: t(L, f.scheme.id), l: inr(f.loan), m: inr(f.monthlyNeed) }),
        reach: t(L, 'reachOff', { h: ctx.reach.r5.homes.toLocaleString('en-IN') }),
        channels: b.channel.split(', '),
        opportunities: b.niche.slice(),
        strengths: t(L, 'sOff').slice(), weaknesses: t(L, 'wOff').slice(),
        swot_opportunities: [b.niche[0]], swot_threats: [b.risk[0]],
        threats: b.risk.slice(),
        competitors: n == null ? '' : t(L, n < 5 ? 'compLow' : 'compHigh'),
        pricing: b.price.split('; '),
        next_steps: t(L, 'steps').slice()
      };
    }
  };
})(window);
