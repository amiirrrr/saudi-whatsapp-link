import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSaudiMobile, whatsappLink } from '../src/whatsapp-link.js';

test('normalizes common Saudi formats', () => {
  for (const n of ['0551234567', '551234567', '+966 55 123 4567', '00966551234567', '(055) 123-4567', '٠٥٥١٢٣٤٥٦٧']) {
    assert.equal(normalizeSaudiMobile(n), '966551234567', n);
  }
});

test('rejects non-mobile and foreign numbers', () => {
  for (const n of ['0112345678', '+201108932566', '055123', '', null]) {
    assert.equal(normalizeSaudiMobile(n), null, String(n));
  }
});

test('builds links with encoded Arabic message', () => {
  assert.equal(whatsappLink('0551234567'), 'https://wa.me/966551234567');
  assert.equal(
    whatsappLink('0551234567', 'مرحبًا، أبغى أطلب'),
    'https://wa.me/966551234567?text=' + encodeURIComponent('مرحبًا، أبغى أطلب'),
  );
  assert.equal(whatsappLink('123'), null);
});
