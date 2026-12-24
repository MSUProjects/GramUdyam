/* Offline sentence reader: finds amount, business and place in English, Hindi or Gujarati text. */
(function (root) {
  'use strict';
  var Data = typeof module !== 'undefined' && module.exports ? require('./data.js') : root.Data;

  var UNITS = [
    [/^(crores?|करोड़|કરોડ)/, 1e7], [/^(lakhs?|lacs?|लाख|લાખ)/, 1e5],
    [/^(thousand|hazaa?r|k\b|हज़ार|हजार|હજાર)/, 1e3]
  ];
  var NUMBER_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, ten: 10, twenty: 20, fifty: 50, ek: 1, do: 2, teen: 3, paanch: 5,
    'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पांच': 5, 'पाँच': 5, 'दस': 10, 'बीस': 20, 'पचास': 50, 'डेढ़': 1.5, 'ढाई': 2.5,
    'એક': 1, 'બે': 2, 'ત્રણ': 3, 'ચાર': 4, 'પાંચ': 5, 'દસ': 10, 'વીસ': 20, 'પચાસ': 50, 'દોઢ': 1.5, 'અઢી': 2.5 };

  function asciiDigits(s) {
    return s.replace(/[०-९]/g, function (c) { return c.charCodeAt(0) - 0x966; })
            .replace(/[૦-૯]/g, function (c) { return c.charCodeAt(0) - 0xAE6; });
  }
  function unitOf(s) {
    for (var i = 0; i < UNITS.length; i++) if (UNITS[i][0].test(s)) return UNITS[i][1];
    return 0;
  }
  function amount(text) {
    var t = asciiDigits(text.toLowerCase()), best = 0, m;
    var re = /(\d[\d,]*(?:\.\d+)?)\s*/g;
    while ((m = re.exec(t))) {
      var n = parseFloat(m[1].replace(/,/g, '')), u = unitOf(t.slice(re.lastIndex));
      // A bare small number ("5 buffaloes") is not money.
      if (u) best = Math.max(best, n * u); else if (n >= 1000) best = Math.max(best, n);
    }
    if (!best) {
      var w = t.split(/\s+/);
      for (var i = 0; i < w.length - 1; i++) {
        var u2 = unitOf(w[i + 1]);
        if (NUMBER_WORDS.hasOwnProperty(w[i]) && u2) best = Math.max(best, NUMBER_WORDS[w[i]] * u2);
      }
    }
    return best ? Math.round(best) : null;
  }
  function business(text) {
    var t = text.toLowerCase(), hit = null, len = 0;
    Data.BUSINESSES.forEach(function (b) {
      b.words.forEach(function (w) {
        var found = /^[a-z ]+$/.test(w) ? new RegExp('\\b' + w + '(s|es)?\\b').test(t) : t.indexOf(w) >= 0;
        if (found && w.length > len) { hit = b.id; len = w.length; }
      });
    });
    return hit;
  }
  function place(text) {
    var t = text.toLowerCase();
    for (var i = 0; i < Data.PLACES.length; i++) {
      var p = Data.PLACES[i];
      if (t.indexOf(p.en.toLowerCase()) >= 0 || t.indexOf(p.hi) >= 0 || t.indexOf(p.gu) >= 0) return p.en;
    }
    var m = text.match(/\b(?:in|at|near)\s+([A-Z][A-Za-z]+(?:\s+[A-Z][A-Za-z]+)?)/) ||
            text.match(/([\u0900-\u097F]+)\s+(?:में|मे)(?=\s|$|[।,.])/) ||
            text.match(/([\u0A80-\u0AFF]{2,}?)\s*માં(?=\s|$|[,.])/);
    return m ? m[1] : null;
  }
  function parse(text) { return { savings: amount(text), business: business(text), place: place(text) }; }

  var api = { parse: parse, amount: amount, digits: asciiDigits };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Parse = api;
})(typeof window !== 'undefined' ? window : globalThis);
