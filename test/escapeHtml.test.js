const test = require('node:test');
const assert = require('node:assert');
const { escapeHtml } = require('../utils/escapeHtml');

test('escapes characters Telegram HTML parse mode rejects', () => {
  assert.strictEqual(escapeHtml('A<B & C>D'), 'A&lt;B &amp; C&gt;D');
});

test('leaves normal names unchanged', () => {
  assert.strictEqual(escapeHtml('Shamil Nelli'), 'Shamil Nelli');
});
