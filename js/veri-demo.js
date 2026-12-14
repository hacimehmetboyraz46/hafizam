/* Hafızam — önizleme için deneme verisi. veri.js ile aynı arayüz, hiçbir şey kaydedilmez. */
(function () {
  function svg(renk, govde) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><rect width="240" height="240" fill="' + renk + '"/>' + govde + '</svg>';
  }
  var RESIM = {
    yag: svg('#1f4a75', '<rect x="85" y="60" width="70" height="130" rx="14" fill="#8fd3ff"/><rect x="100" y="34" width="40" height="30" rx="6" fill="#ff5c8a"/><rect x="98" y="104" width="44" height="30" rx="5" fill="#0a2540"/>'),
    lastik: svg('#24364a', '<circle cx="120" cy="120" r="80" fill="#0b1520"/><circle cx="120" cy="120" r="44" fill="#8fd3ff"/><circle cx="120" cy="120" r="14" fill="#24364a"/>'),
    kombi: svg('#2a4a6a', '<rect x="70" y="40" width="100" height="150" rx="12" fill="#e8f1f8"/><circle cx="120" cy="150" r="14" fill="#ff5c8a"/><rect x="88" y="62" width="64" height="30" rx="4" fill="#0a2540"/>')
  };
  function url(ad) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(RESIM[ad]); }
  var DOSYA = {
    f1: { tur: 'foto', blob: new Blob([RESIM.yag], { type: 'image/svg+xml' }) },
    f2: { tur: 'foto', blob: new Blob([RESIM.lastik], { type: 'image/svg+xml' }) },
    f3: { tur: 'foto', blob: new Blob([RESIM.kombi], { type: 'image/svg+xml' }) },
    s1: { tur: 'ses', blob: sessizWav(2) }
  };
  function sessizWav(sn) {
    var hz = 8000, n = hz * sn, b = new DataView(new ArrayBuffer(44 + n));
    function y(o, s) { for (var i = 0; i < s.length; i++) b.setUint8(o + i, s.charCodeAt(i)); }
    y(0, 'RIFF'); b.setUint32(4, 36 + n, true); y(8, 'WAVEfmt '); b.setUint32(16, 16, true);
    b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, hz, true); b.setUint32(28, hz, true);
    b.setUint16(32, 1, true); b.setUint16(34, 8, true); y(36, 'data'); b.setUint32(40, n, true);
    for (var i = 0; i < n; i++) b.setUint8(44 + i, 128);
    return new Blob([b.buffer], { type: 'audio/wav' });
  }
  var t = Date.now();
  function ileri(gun) { var d = new Date(); d.setDate(d.getDate() + gun); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  var KAYIT = [
    { id: 'k1', baslik: 'Aracın motor yağı', not: 'Castrol Edge 5W-30, 4,5 litre. Yağ filtresi de değişti.', kategori: 'arac', tarih: '2026-03-12', km: 98400, sesYazi: 'sanayide Kemal ustada değiştirdik bir sonraki on bin kilometre sonra', fotolar: [{ id: 'f1', kucuk: url('yag') }], sesler: [{ id: 's1', sure: 42 }], hatirlat: { tarih: ileri(18), saat: '09:00' }, olusturma: t - 9e9, guncelleme: t - 9e9 },
    { id: 'k2', baslik: 'Şanzıman yağı', not: 'Mobil ATF 3309, sanayide Ahmet usta.', kategori: 'arac', tarih: '2025-01-03', km: 71200, sesYazi: '', fotolar: [], sesler: [], olusturma: t - 6e10, guncelleme: t - 6e10 },
    { id: 'k3', baslik: 'Lastik ölçüsü', not: '205/55 R16 91V. Kışlık lastikler depoda, sağ rafta.', kategori: 'arac', tarih: '2024-10-20', km: null, sesYazi: '', fotolar: [{ id: 'f2', kucuk: url('lastik') }], sesler: [], olusturma: t - 7e10, guncelleme: t - 7e10 },
    { id: 'k4', baslik: 'Kombi bakımı', not: 'Demirdöküm Nitromix. Servis: yıllık bakım yapıldı, filtre temizlendi.', kategori: 'ev', tarih: ileri(-3), km: null, sesYazi: '', fotolar: [{ id: 'f3', kucuk: url('kombi') }], sesler: [], olusturma: t - 6e9, guncelleme: t - 6e9 },
    { id: 'k5', baslik: 'Su sayacı abone no', not: 'Abone numarası 4471 2093. Sayaç merdiven altında.', kategori: 'ev', tarih: '2025-08-14', km: null, sesYazi: '', fotolar: [], sesler: [], olusturma: t - 3e10, guncelleme: t - 3e10 },
    { id: 'k6', baslik: 'Gözlük numarası', not: 'Sağ -1,25  Sol -1,50. Astigmat sol 0,50.', kategori: 'saglik', tarih: '2026-05-22', km: null, sesYazi: '', fotolar: [], sesler: [], olusturma: t - 2e10, guncelleme: t - 2e10 }
  ];
  var dinleyici = null, sayac = 100, KATLAR = null, katDinleyici = null;
  function yay() { if (dinleyici) dinleyici(KAYIT.map(function (k) { return JSON.parse(JSON.stringify(k)); })); }
  function bekle(x) { return new Promise(function (r) { setTimeout(function () { r(x); }, 120); }); }

  window.Veri = {
    demo: true,
    hataMetni: function (e) { return (e && e.message) || 'Hata'; },
    baslat: function (cb) { setTimeout(function () { cb({ ad: 'Deneme Kullanıcı', eposta: 'deneme@ornek.com', foto: '' }); }, 50); },
    girisYap: function () { return bekle(); },
    cikisYap: function () { return bekle(); },
    kayitlariDinle: function (cb) { dinleyici = cb; setTimeout(yay, 80); return function () { dinleyici = null; }; },
    kategorileriDinle: function (cb) { katDinleyici = cb; setTimeout(function () { cb(KATLAR); }, 60); return function () { katDinleyici = null; }; },
    kategorileriKaydet: function (liste) { KATLAR = JSON.parse(JSON.stringify(liste)); if (katDinleyici) katDinleyici(KATLAR); return bekle(); },
    yeniDosyaId: function () { return 'd' + (sayac++); },
    kaydet: function (k, yeniDosyalar) {
      (yeniDosyalar || []).forEach(function (d) { DOSYA[d.id] = { tur: d.tur, blob: d.blob }; });
      var x = JSON.parse(JSON.stringify(k));
      x.guncelleme = Date.now();
      if (!x.olusturma) x.olusturma = x.guncelleme;
      if (!x.id) { x.id = 'y' + (sayac++); KAYIT.push(x); }
      else KAYIT = KAYIT.map(function (o) { return o.id === x.id ? x : o; });
      yay();
      return bekle({ id: x.id, sunucu: bekle() });
    },
    kayitSil: function (id) { KAYIT = KAYIT.filter(function (o) { return o.id !== id; }); yay(); return bekle(); },
    dosyaGetir: function (id) { return DOSYA[id] ? bekle(DOSYA[id].blob) : Promise.reject(new Error('Dosya bulunamadı')); },
    dosyaSil: function (id) { delete DOSYA[id]; return bekle(); }
  };
})();
