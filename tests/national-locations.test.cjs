const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function app() {
  const context = vm.createContext({ window: {} });
  for (const file of ['data.js', 'store.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../prototype/js', file), 'utf8'), context);
  }
  return context.window;
}

test('default includes nationwide jobs, keeping Sultra first even when input order changes', () => {
  const w = app();
  assert.equal(w.SamudraStore.state.searchRegion, 'Seluruh Indonesia');
  const jobs = w.SamudraData.JOBS;
  jobs.unshift(jobs.pop());
  const found = w.SamudraStore.getFilteredJobs();
  assert.equal(found.length, jobs.length);
  assert.equal(found[0].province, 'Sulawesi Tenggara');
  const firstNational = found.findIndex(j => j.province !== 'Sulawesi Tenggara');
  assert.ok(found.slice(firstNational).every(j => j.province !== 'Sulawesi Tenggara'));
});

test('city/province search handles casing, whitespace, and legacy Sultra labels', () => {
  const w = app();
  const { state, getFilteredJobs } = w.SamudraStore;
  for (const [query, expected] of [['  jAkArTa  ', 'job-national-jakarta'], ['  provinsi   jawa   timur ', 'job-national-surabaya'], ['Surabaya', 'job-national-surabaya']]) {
    state.searchRegion = query;
    const found = getFilteredJobs();
    assert.equal(found.length, 1);
    assert.equal(found[0].id, expected);
  }
  state.searchRegion = 'Sulawesi Tenggara (17 Kab/Kota)';
  assert.equal(getFilteredJobs().length, 11);
  state.searchRegion = 'Kota Kendari (74.71)';
  assert.ok(getFilteredJobs().length > 0);
  assert.ok(getFilteredJobs().every(j => j.location.includes('Kendari')));
  state.searchRegion = '';
  assert.equal(getFilteredJobs().length, 13);
});

test('location and source filters combine without dropping nationwide scope', () => {
  const w = app();
  const { state, getFilteredJobs } = w.SamudraStore;
  state.sourceFilter = 'LinkedIn';
  assert.ok(getFilteredJobs().length > 0);
  assert.ok(getFilteredJobs().every(j => j.externalPlatform === 'LinkedIn'));
  state.searchRegion = 'Jakarta';
  assert.equal(getFilteredJobs().length, 0);
  state.sourceFilter = 'Internal SAMUDRA';
  assert.equal(getFilteredJobs()[0].id, 'job-national-jakarta');
});

test('freeform search values are escaped for HTML text and attributes', () => {
  const { escapeHtml } = app().SamudraStore;
  assert.equal(escapeHtml('<img src=x onerror="alert(1)"> & \'test\''), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; &#39;test&#39;');
});
