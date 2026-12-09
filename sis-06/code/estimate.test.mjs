import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimate } from './estimate.mjs';

const readyCases = [
  ['T1 partial MIST pack', 'MIST', '61', 3, 14],
  ['T2 exact OCHRE packs', 'OCHRE', '80', 2, 0],
  ['T3 minimum', 'MIST', '1', 1, 24],
  ['T4 maximum', 'OCHRE', '500', 13, 20],
];

for (const [title, stock, sheets, packs, leftover] of readyCases) {
  test(title, () => {
    const result = estimate(stock, sheets);
    assert.equal(result.status, 'ready');
    assert.equal(result.packs, packs);
    assert.equal(result.leftover, leftover);
    assert.ok(result.message.includes(stock));
  });
}

const errorCases = [
  ['T5 above maximum', 'MIST', '501', 'invalid_quantity', /1 to 500/],
  ['T6 fraction', 'MIST', '2.5', 'invalid_quantity', /1 to 500/],
  ['T8 held stock', 'SLATE', '25', 'stock_held', /MIST/],
  ['T9 unknown stock', 'GLASS', '25', 'unknown_stock', /stock code/i],
  ['T10 missing quantity precedes unknown stock', 'GLASS', '', 'invalid_quantity', /1 to 500/],
];

for (const [title, stock, sheets, status, reason] of errorCases) {
  test(title, () => {
    const result = estimate(stock, sheets);
    assert.equal(result.status, status);
    assert.match(result.message, reason);
    assert.equal('packs' in result, false);
    assert.equal('leftover' in result, false);
  });
}

test('T7 repeating a normalized request produces the same estimate', () => {
  const first = estimate(' mist ', '0025');
  assert.deepEqual(first, estimate(' mist ', '0025'));
  assert.deepEqual(first, estimate('MIST', '25'));
  assert.equal(first.status, 'ready');
  assert.equal(first.packs, 1);
  assert.equal(first.leftover, 0);
});

test('T11 held stock requires a new request with the suggested code', () => {
  assert.equal(estimate('SLATE', '25').status, 'stock_held');
  assert.equal(estimate('SLATE', '25').status, 'stock_held');
  const confirmed = estimate('MIST', '25');
  assert.equal(confirmed.status, 'ready');
  assert.equal(confirmed.packs, 1);
  assert.equal(confirmed.leftover, 0);
});

test('quantity accepts surrounding whitespace and leading zeroes', () => {
  assert.deepEqual(estimate(' ochre ', ' 00080 '), estimate('OCHRE', '80'));
});

test('quantity rejects zero, signed, exponent, hexadecimal and non-ASCII digits', () => {
  for (const value of ['0', '+1', '-1', '1e2', '0x10', '２５', '٢٥', '1 0']) {
    assert.equal(estimate('SLATE', value).status, 'invalid_quantity', value);
  }
});

test('every supported quantity gets the minimum covering pack count', () => {
  for (const [stock, size] of [['MIST', 25], ['OCHRE', 40]]) {
    for (let sheets = 1; sheets <= 500; sheets += 1) {
      const result = estimate(stock, String(sheets));
      assert.equal(result.status, 'ready');
      assert.ok(Number.isInteger(result.packs));
      assert.equal(result.packs * size, sheets + result.leftover);
      assert.ok(result.leftover >= 0 && result.leftover < size);
    }
  }
});
