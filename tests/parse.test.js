const test = require('node:test'), assert = require('node:assert');
const { parse } = require('../js/parse.js');
const cases = [
  ['I have 1 lakh and want to start a dairy in Padra', 100000, 'dairy', 'Padra'],
  ['मेरे पास 1.5 लाख रुपये हैं, डभोई में किराना दुकान खोलनी है', 150000, 'grocery', 'Dabhoi'],
  ['મારી પાસે એક લાખ રૂપિયા છે, પાદરામાં ડેરી શરૂ કરવી છે', 100000, 'dairy', 'Padra'],
  ['મારી પાસે ૫૦ હજાર છે અને સાવલીમાં સિલાઈ કામ કરવું છે', 50000, 'tailoring', 'Savli'],
  ['I have Rs 1,00,000 for a beauty parlour near Nadiad', 100000, 'beauty', 'Nadiad'],
  ['I want 5 buffaloes', null, 'dairy', null],
  ['hello', null, null, null]
];
for (const [text, savings, business, place] of cases)
  test(text, () => assert.deepEqual(parse(text), { savings, business, place }));
