const { test } = require('node:test');
const assert = require('node:assert/strict');
const { selectLanguage } = require('../language.js');

test('language selection respects a saved choice and detects any Chinese preference', () => {
  assert.equal(selectLanguage('en', ['zh-TW'], 'zh-TW'), 'en');
  assert.equal(selectLanguage('zh', ['en-US'], 'en-US'), 'zh');
  for (const locale of ['zh-TW', 'zh-HK', 'zh-CN', 'zh', 'zh-Hant', 'zh-Hans']) {
    assert.equal(selectLanguage(null, [locale], locale), 'zh');
  }
  assert.equal(selectLanguage(null, ['en-US', 'zh-TW'], 'en-US'), 'zh');
  for (const locale of ['en-US', 'ja-JP', 'ko', 'fr']) {
    assert.equal(selectLanguage(null, [locale], locale), 'en');
  }
  assert.equal(selectLanguage(null, [], 'zh-Hant'), 'zh');
  assert.equal(selectLanguage('invalid', [], 'ja-JP'), 'en');
});
