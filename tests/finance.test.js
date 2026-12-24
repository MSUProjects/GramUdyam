const test = require('node:test'), assert = require('node:assert');
const { plan } = require('../js/finance.js');

test('statement example: 1 lakh savings', () => {
  const p = plan(100000);
  assert.equal(p.project, 1000000); assert.equal(p.loan, 900000); assert.equal(p.own, 100000);
  assert.equal(p.scheme.id, 'term'); assert.equal(p.moratoriumPayment, 18000);
  assert.equal(p.instalment, 44729); assert.equal(p.rows.length, 28);
  assert.deepEqual(p.rows.slice(0, 3).map(r => r.moratorium), [true, true, false]);
});
test('micro finance', () => {
  const p = plan(10000);
  assert.equal(p.project, 100000); assert.equal(p.loan, 90000); assert.equal(p.scheme.id, 'micro');
  assert.equal(p.rows.length, 12); assert.equal(p.rows.filter(r => r.moratorium).length, 1);
});
test('exactly 1.40 lakh is micro, with the 1.25 lakh cap', () => {
  const p = plan(14000);
  assert.equal(p.scheme.id, 'micro'); assert.equal(p.loan, 125000); assert.ok(p.loanCapped);
  assert.equal(p.own, 15000); assert.equal(p.shortfall, 1000);
});
test('just above 1.40 lakh is a term loan', () => assert.equal(plan(14001).scheme.id, 'term'));
test('50 lakh project is the ceiling', () => {
  const p = plan(500000);
  assert.equal(p.loan, 4500000); assert.equal(p.overLimit, false);
  const q = plan(800000);
  assert.equal(q.project, 5000000); assert.equal(q.loan, 4500000); assert.ok(q.overLimit); assert.equal(q.leftover, 300000);
});
test('invalid savings are rejected', () => {
  for (const bad of [0, -5, NaN, 'abc', undefined]) assert.throws(() => plan(bad), RangeError);
});
test('every schedule repays the loan exactly', () => {
  for (let s = 500; s < 700000; s += 977) {
    const p = plan(s);
    assert.equal(p.rows.at(-1).balance, 0);
    assert.equal(p.rows.reduce((a, r) => a + r.principal, 0), p.loan);
    assert.ok(Math.abs(p.rows.at(-1).payment - p.instalment) <= 20);
    assert.equal(p.budget.equipment + p.budget.working + p.budget.reserve, p.project);
  }
});
