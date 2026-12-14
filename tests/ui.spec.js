// Kullanım: node tests/ui.spec.js <onizleme.html> [ekran-goruntusu-klasoru]
const { chromium } = require('playwright');
const path = require('path');
const assert = require('assert/strict');

(async () => {
  const dosya = 'file://' + path.resolve(process.argv[2]);
  const klasor = process.argv[3];
  const b = await chromium.launch();
  let hata = 0;
  for (const [w, h] of [[390, 844], [360, 740]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const konsol = [];
    p.on('pageerror', e => konsol.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) konsol.push(m.text()); });
    await p.goto(dosya);
    await p.waitForSelector('.kart');

    // 1. Konuşma dili arama
    await p.fill('#araGirdi', 'aracımın yağı neydi');
    await p.waitForTimeout(300);
    assert.equal(await p.textContent('.kart h3'), 'Aracın motor yağı');
    assert.match(await p.textContent('.bilgi'), /sonuç bulundu/);
    if (klasor) await p.screenshot({ path: `${klasor}/ara-${w}.png` });

    // 2. Ses yazısı ile arama
    await p.fill('#araGirdi', 'kemal usta');
    await p.waitForTimeout(300);
    assert.equal(await p.textContent('.kart h3'), 'Aracın motor yağı');

    // 3. Detay aç / kapat
    await p.click('.kart');
    await p.waitForSelector('.detay h1');
    assert.equal(await p.textContent('.detay h1'), 'Aracın motor yağı');
    await p.waitForTimeout(300);
    if (klasor) await p.screenshot({ path: `${klasor}/detay-${w}.png` });
    await p.click('.detay [data-geri]');
    await p.waitForSelector('.detay', { state: 'detached' });
    // Telefonun geri tuşu detayı kapatır, sayfadan çıkmaz
    await p.click('.kart');
    await p.waitForSelector('.detay h1');
    await p.goBack();
    await p.waitForSelector('.detay', { state: 'detached' });
    assert.ok(await p.$('#araGirdi'));

    // 4. Alt menü
    for (const [ekran, baslik] of [['kategoriler', 'Kategoriler'], ['takvim', 'Takvim'], ['ayarlar', 'Ayarlar']]) {
      await p.click(`.sekme[data-ekran=${ekran}]`);
      assert.equal(await p.textContent('h2.baslik'), baslik);
      if (klasor) await p.screenshot({ path: `${klasor}/${ekran}-${w}.png` });
    }
    // Kategoriden aramaya
    await p.click('.sekme[data-ekran=kategoriler]');
    await p.click('.kat[data-kat=ev]');
    assert.match(await p.textContent('.bilgi'), /^Ev · 2 kayıt/);

    // 5. Yeni kayıt
    await p.click('#ekleBtn');
    await p.waitForSelector('#kayitForm');
    await p.fill('#fBaslik', 'Lastik basıncı');
    await p.click('[data-fkat=arac]');
    await p.fill('#fNot', 'Ön 2,3 bar, arka 2,5 bar');
    await p.fill('#fKm', '99.100');
    if (klasor) await p.screenshot({ path: `${klasor}/form-${w}.png` });
    await p.click('#kaydetBtn');
    await p.waitForSelector('#kayitForm', { state: 'detached' });
    // Takvimde bugün seçili, yeni kayıt orada
    await p.click('.sekme[data-ekran=takvim]');
    assert.match(await p.textContent('#uyg .bilgi'), /Bugün/);
    assert.ok((await p.$$eval('.kart h3', k => k.map(x => x.textContent))).includes('Lastik basıncı'));
    if (klasor) await p.screenshot({ path: `${klasor}/takvim-${w}.png` });
    await p.click('.sekme[data-ekran=ara]');
    await p.click('.cip[data-kat=""]');
    await p.fill('#araGirdi', 'lastiğin basıncı');
    await p.waitForTimeout(300);
    assert.equal(await p.textContent('.kart h3'), 'Lastik basıncı');

    // 5a. Hatırlatma: 1 ay sonra → Google Takvim teklifi, kartta zil, takvimde pembe nokta
    await p.click('#ekleBtn');
    await p.fill('#fBaslik', 'Sigorta yenileme');
    await p.click('[data-fkat=arac]');
    await p.click('[data-hat="1"]');
    const hatTarih = await p.inputValue('#fHTarih');
    assert.match(hatTarih, /^\d{4}-\d{2}-\d{2}$/);
    await p.click('#kaydetBtn');
    await p.waitForSelector('#onayTakvim');
    const link = await p.getAttribute('#onayTakvim', 'href');
    assert.ok(link.startsWith('https://calendar.google.com/calendar/render?action=TEMPLATE'));
    assert.ok(link.includes(hatTarih.replace(/-/g, '') + 'T090000'));
    if (klasor) await p.screenshot({ path: `${klasor}/hatirlat-${w}.png` });
    await p.click('#onayHayir');
    await p.click('.sekme[data-ekran=ara]');
    await p.fill('#araGirdi', '');
    await p.waitForTimeout(300);
    assert.match(await p.textContent('.bilgi'), /Yaklaşan hatırlatmalar/);
    assert.ok((await p.$$eval('.kart h3', k => k.map(x => x.textContent))).includes('Sigorta yenileme'));
    if (klasor) await p.screenshot({ path: `${klasor}/yaklasan-${w}.png` });
    await p.click('.sekme[data-ekran=takvim]');
    await p.click('#tkSonra');
    await p.click(`.tk-gun[data-gun="${hatTarih}"]`);
    assert.ok(await p.$(`.tk-gun[data-gun="${hatTarih}"] .zilnokta`));
    assert.ok((await p.$$eval('.kart h3', k => k.map(x => x.textContent))).includes('Sigorta yenileme'));
    await p.click('#tkBugun');
    assert.equal(await p.$('#tkBugun'), null);
    await p.click('.sekme[data-ekran=ara]');

    // 5b. Kaydedilmemiş iş uyarısı (Vazgeç ve telefonun geri tuşu)
    await p.click('#ekleBtn');
    await p.fill('#fBaslik', 'Yarım kayıt');
    await p.click('#kayitForm [data-kapat]');
    await p.waitForSelector('#onay');
    await p.click('#onayHayir');
    assert.ok(await p.$('#kayitForm'));
    await p.goBack();
    await p.waitForSelector('#onay');
    await p.click('#onayEvet');
    await p.waitForSelector('#kayitForm', { state: 'detached' });
    assert.ok(await p.$('#araGirdi'));
    // Değişiklik yoksa sormadan kapanır
    await p.click('#ekleBtn');
    await p.click('#kayitForm [data-kapat]');
    await p.waitForSelector('#kayitForm', { state: 'detached' });
    assert.equal(await p.$('#onay'), null);

    // 5c. Sadece "neydi" demek boş arama sayılır
    await p.fill('#araGirdi', 'neydi');
    await p.waitForTimeout(300);
    assert.ok((await p.$$eval('.bilgi', b => b.map(x => x.textContent))).includes('Son kayıtlar'));

    // 6. Silme
    await p.fill('#araGirdi', 'lastik basıncı');
    await p.waitForTimeout(300);
    assert.equal(await p.textContent('.kart h3'), 'Lastik basıncı');
    await p.click('.kart');
    await p.click('.detay [data-sil]');
    await p.click('#onayEvet');
    await p.waitForTimeout(400);
    await p.fill('#araGirdi', 'basınç');
    await p.waitForTimeout(300);
    const kalan = await p.$$eval('.kart h3', k => k.map(x => x.textContent)); assert.deepEqual(kalan, [], w + ' ' + kalan);

    // 7. Taşma yok, alt menü son kartı örtmüyor
    await p.fill('#araGirdi', '');
    await p.waitForTimeout(300);
    for (const ekran of ['ara', 'kategoriler', 'takvim', 'ayarlar']) {
      await p.click(`.sekme[data-ekran=${ekran}]`);
      const tasma = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(tasma <= 0, `${ekran} ${w}px yatay taşma: ${tasma}`);
      await p.evaluate(() => scrollTo(0, document.body.scrollHeight));
      const ortu = await p.evaluate(() => {
        const son = [...document.querySelectorAll('#uyg > *, #uyg .kart, #uyg .kat, #uyg .ayar, #cikisBtn, #uyg .bos')].pop();
        const m = document.querySelector('#altMenu .ic').getBoundingClientRect();
        return son.getBoundingClientRect().bottom - m.top;
      });
      assert.ok(ortu <= 0, `${ekran} ${w}px alt menü son öğeyi örtüyor: ${ortu}`);
    }
    // 8. Konuşma tanıma yoksa mikrofon düğmesi takılı kalmaz
    const p2 = await b.newPage({ viewport: { width: w, height: h } });
    await p2.addInitScript(() => { delete window.webkitSpeechRecognition; delete window.SpeechRecognition; });
    await p2.goto(dosya);
    await p2.waitForSelector('.kart');
    await p2.click('#sesAraBtn');
    assert.equal(await p2.$eval('#sesAraBtn', e => e.classList.contains('dinliyor')), false);
    assert.match(await p2.textContent('#toast'), /Chrome/);
    await p2.close();

    assert.deepEqual(konsol, []);
    console.log(`geçti ${w}x${h}`);
    await p.close();
  }
  await b.close();
})().catch(e => { console.error('BAŞARISIZ:', e.message, (e.stack||'').split('\n').find(l=>l.includes('ui.spec'))); process.exit(1); });
