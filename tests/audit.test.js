const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const Forecast = require('../forecast.js');
const data = require('../pyramid-data.json');
const html = fs.readFileSync('index.html', 'utf8');
const code = html.match(/<script>\s*([\s\S]*?)<\/script>/)[1].split("document.getElementById('birthOk').onclick")[0];
const context = vm.createContext({ Forecast, console, window: { addEventListener() {} }, document: { addEventListener() {}, getElementById() { return {}; } } });
vm.runInContext(code, context);
function run(s) { return vm.runInContext(s, context); }
context.data = data;
run("DATA = data");
test('special group labels match the complete bands they sum', () => {
  assert.deepEqual(JSON.parse(run('JSON.stringify(GROUPS.map(g => g.range))')), ['0–14','10–19','15–24','20–39']);
  for (const range of ['0–14', '10–19', '15–24', '20–39']) assert.ok(html.includes(range + '歲'));
});
test('band and missing count reconciliation reports the actual gap', () => {
  assert.equal(run("reconcileCounts(getEntry('2026', '總數')).gap"), 455);
  assert.equal(run("reconcileCounts(getEntry('2023', '總數')).gap"), 526);
});
test('enhanced ruler inverts the bar transformation', () => {
  assert.ok(Math.abs(run("rulerValue(100, 0.25, 'enhanced')") - 100 * Math.pow(0.25, 2/3)) < 1e-9);
  assert.equal(run("rulerValue(100, 0.25, 'linear')"), 25);
});
test('keyboard accessible age rows expose their counts', () => {
  assert.match(html, /createElement\('button'\)/);
  assert.match(html, /row\.setAttribute\('aria-label'/);
  assert.match(html, /row\.addEventListener\('focus', show\)/);
});
test('simulated entries conserve rounded total and 100 additions', () => {
  run("curYear='2027'; curScope='總數'; simOn.child=true");
  assert.equal(run('simulate().simEntry.total - simulate().baseEntry.total'), 100);
  const bands = Array.from({length:19}, () => [0.49, 0.49]);
  const e = Forecast.entryFromBands(bands);
  assert.equal(e.total, Math.round(19 * 0.98));
  assert.equal(e.total, e.bands.flat().reduce((a,b) => a+b,0));
});
