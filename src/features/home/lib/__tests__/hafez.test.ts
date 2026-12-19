import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HAFEZ_GHAZAL_COUNT,
  coupletsOf,
  parseHafezPoem,
  pickGhazalNumber,
} from '../hafez.ts';

test('the Divan used for fal has all 495 ghazals', () => {
  assert.equal(HAFEZ_GHAZAL_COUNT, 495);
});

test('a Ganjoor live poem becomes a fortune reading', () => {
  const reading = parseHafezPoem({
    id: 2361,
    title: 'غزل شمارهٔ ۲۳۲',
    fullUrl: '/hafez/ghazal/sh232',
    poemSummary: 'هوش مصنوعی: وقت کار و امید است.',
    verses: [
      { vOrder: 2, text: 'دست به کاری زنم که غصه سر آید' },
      { vOrder: 1, text: 'بر سر آنم که گر ز دست برآید' },
    ],
  });
  assert.deepEqual(reading, {
    id: 2361,
    number: 232,
    title: 'بر سر آنم که گر ز دست برآید',
    poem: ['بر سر آنم که گر ز دست برآید', 'دست به کاری زنم که غصه سر آید'],
    meaning: 'وقت کار و امید است.',
  });
});

test('a ganjoor-data poem with PascalCase fields is also accepted', () => {
  const reading = parseHafezPoem({
    Id: 2130,
    Title: 'غزل شمارهٔ ۱',
    FullUrl: '/hafez/ghazal/sh1',
    PoemSummary: 'عشق در آغاز آسان به نظر آمد.',
    Verses: [
      { VOrder: 1, Text: 'الا یا ایها الساقی ادر کاسا و ناولها' },
      { VOrder: 2, Text: 'که عشق آسان نمود اول ولی افتاد مشکل‌ها' },
    ],
  });
  assert.equal(reading?.number, 1);
  assert.equal(reading?.poem.length, 2);
  assert.equal(reading?.meaning, 'عشق در آغاز آسان به نظر آمد.');
});

test('an empty or unknown payload is rejected', () => {
  assert.equal(parseHafezPoem(null), null);
  assert.equal(parseHafezPoem({ title: 'غزل شمارهٔ ۱' }), null);
});

test('the ghazal number can be read from a Persian title', () => {
  const reading = parseHafezPoem({
    title: 'غزل شمارهٔ ۴۹۵',
    verses: [{ vOrder: 1, text: 'می خواه و گل افشان کن از دهر چه می جویی' }],
  });
  assert.equal(reading?.number, 495);
});

test('ghazal lines are shown as couplets', () => {
  assert.deepEqual(coupletsOf(['یک', 'دو', 'سه']), [
    ['یک', 'دو'],
    ['سه', null],
  ]);
});

test('a new fal never repeats the previous ghazal', () => {
  assert.equal(pickGhazalNumber(undefined, () => 0), 1);
  assert.equal(pickGhazalNumber(undefined, () => 0.999), 495);
  assert.notEqual(pickGhazalNumber(232, () => 0), 232);
  assert.equal(pickGhazalNumber(232, () => 0), 233);
  assert.equal(pickGhazalNumber(495, () => 0), 1);
});
