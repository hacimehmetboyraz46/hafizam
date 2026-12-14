const { chromium } = require('playwright'); const assert = require('assert');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const hatalar = []; p.on('pageerror', e => hatalar.push(e.message));
  await p.goto('file://' + require('path').resolve(process.argv[2])); await p.waitForSelector('.kart');
  const ek = (process.argv[3] || require('os').tmpdir()) + '/';
  await p.click('.sekme[data-ekran=kategoriler]'); await p.screenshot({ path: ek + 'kat1.png' });
  // yeni kategori
  await p.click('#katYeniBtn'); await p.fill('#adGirdi', 'ev'); await p.click('#adEvet');
  assert.match(await p.textContent('#adHata'), /zaten/);
  await p.fill('#adGirdi', 'Bahçe'); await p.screenshot({ path: ek + 'kat2.png' }); await p.click('#adEvet');
  assert.ok((await p.$$eval('.kat b', x => x.map(y => y.textContent))).includes('Bahçe'));
  // düzenle: Ev → Evim, Sağlık sil
  await p.click('#katDuzBtn'); await p.click('[data-adla=ev]'); await p.fill('#adGirdi', 'Evim'); await p.click('#adEvet');
  await p.click('[data-katsil=saglik]'); assert.match(await p.textContent('#onay p'), /1 kayıt/); await p.click('#onayEvet');
  await p.waitForTimeout(300); await p.screenshot({ path: ek + 'kat3.png' });
  await p.click('.katman [data-kapat]'); await p.waitForTimeout(200);
  const adlar = await p.$$eval('.kat b', x => x.map(y => y.textContent));
  assert.deepEqual(adlar, ['Araç', 'Evim', 'İş', 'Bahçe', 'Diğer', 'Yeni kategori']);
  // Diğer'de gözlük var mı, arama yeni adla
  await p.click('.kat[data-kat=diger]'); await p.waitForTimeout(200);
  assert.ok((await p.$$eval('.kart h3', x => x.map(y => y.textContent))).includes('Gözlük numarası'));
  await p.click('.cip[data-kat=""]'); await p.fill('#araGirdi', 'evim'); await p.waitForTimeout(300);
  assert.ok((await p.$$eval('.kart h3', x => x.map(y => y.textContent))).includes('Kombi bakımı'));
  // formda + Yeni
  await p.fill('#araGirdi', ''); await p.click('#ekleBtn'); await p.waitForTimeout(150); await p.fill('#fBaslik', 'Gül budama');
  await p.click('#fKatYeni'); await p.fill('#adGirdi', 'Fidan'); await p.click('#adEvet');
  assert.equal(await p.getAttribute('[data-fkat]:has-text("Fidan")', 'aria-pressed'), 'true');
  await p.screenshot({ path: ek + 'kat4.png' });
  await p.click('#kaydetBtn'); await p.waitForTimeout(400);
  if (await p.$('#onayHayir')) await p.click('#onayHayir');
  await p.click('.sekme[data-ekran=kategoriler]');
  assert.ok((await p.textContent('.kat[data-kat^=k]:has-text("Fidan") small')).startsWith('1'));
  // Formda sesli notu kaydetmeden dinleme
  await p.click('.sekme[data-ekran=ara]'); await p.fill('#araGirdi', 'motor yağı'); await p.waitForTimeout(300);
  await p.click('.kart >> nth=0'); await p.click('[data-duzenle]');
  await p.click('[data-dinle=e0]');
  await p.waitForSelector('[data-dinle=e0][aria-pressed=true]');
  if (process.argv[3]) await p.screenshot({ path: ek + 'dinle.png' });
  await p.waitForSelector('[data-dinle=e0][aria-pressed=false]', { timeout: 6000 });
  assert.deepEqual(hatalar, []); console.log('kategori ve dinleme testi geçti'); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
