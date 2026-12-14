// Gerçek veri katmanı ile önizleme katmanı aynı fonksiyonları sunmalı
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const vm = require('vm');

function yukle(dosya) {
  const ortam = { window: {}, console: { error() {} }, Blob, setTimeout, Promise, JSON, Date, encodeURIComponent, ArrayBuffer, DataView };
  vm.runInNewContext(fs.readFileSync(__dirname + '/../js/' + dosya, 'utf8'), ortam);
  return ortam.window.Veri;
}

test('veri.js ve veri-demo.js aynı arayüzü sunar', () => {
  const gercek = yukle('veri.js'), demo = yukle('veri-demo.js');
  const ad = v => Object.keys(v).filter(k => typeof v[k] === 'function').sort();
  assert.deepEqual(ad(gercek), ad(demo));
  for (const f of ['baslat', 'girisYap', 'cikisYap', 'kayitlariDinle', 'kaydet', 'kayitSil', 'yeniDosyaId', 'dosyaGetir', 'dosyaSil', 'hataMetni'])
    assert.equal(typeof gercek[f], 'function', f);
});
