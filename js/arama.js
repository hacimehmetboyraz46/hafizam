/* Hafızam — arama motoru. Tarayıcıda window.Arama, Node'da module.exports. */
(function (kok_) {
  var KATEGORILER = [
    { id: 'arac', ad: 'Araç' },
    { id: 'ev', ad: 'Ev' },
    { id: 'saglik', ad: 'Sağlık' },
    { id: 'is', ad: 'İş' },
    { id: 'diger', ad: 'Diğer' }
  ];
  var KAT_AD = {};
  KATEGORILER.forEach(function (c) { KAT_AD[c.id] = c.ad; });

  var HARF = { 'ı': 'i', 'ş': 's', 'ğ': 'g', 'ü': 'u', 'ö': 'o', 'ç': 'c', 'â': 'a', 'î': 'i', 'û': 'u' };

  var GEREKSIZ = {};
  ('neydi ne nedir nerede neredeydi nereye benim bir ve veya mi mu ki da de hangi hangisi kac idi ydi var olan ' +
   'neler nasil icin ile bu o').split(' ').forEach(function (w) { GEREKSIZ[w] = 1; });

  // Uzundan kısaya; katlanmış (aksansız) yazımla.
  var EKLER = ['larindan', 'lerinden', 'larinin', 'lerinin', 'lardan', 'lerden', 'larini', 'lerini',
    'imizin', 'larin', 'lerin', 'larda', 'lerde', 'sinin', 'sunun', 'sinde', 'sunda', 'ndan', 'nden',
    'lari', 'leri', 'imiz', 'iniz', 'umuz', 'unuz', 'sini', 'sunu', 'yla', 'yle',
    'lar', 'ler', 'nin', 'nun', 'nda', 'nde', 'dan', 'den', 'tan', 'ten',
    'da', 'de', 'ta', 'te', 'in', 'un', 'im', 'um', 'si', 'su', 'yi', 'yu', 'ya', 'ye', 'la', 'le',
    'i', 'u', 'a', 'e'];
  var YUMUSAMA = { k: 'g', b: 'p', d: 't' }; // lastik/lastiği → lastig; yağ ile yakıt karışmaz

  function katla(s) {
    s = String(s == null ? '' : s).toLocaleLowerCase('tr');
    s = s.replace(/[ışğüöçâîû]/g, function (h) { return HARF[h]; });
    s = s.normalize('NFD').replace(/[̀-ͯ]/g, '');
    return s.replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function kok(kelime) {
    var w = katla(kelime).replace(/ /g, '');
    for (var tur = 0; tur < 2; tur++) {
      var kesildi = false;
      for (var i = 0; i < EKLER.length; i++) {
        var ek = EKLER[i];
        if (w.length - ek.length >= 2 && w.slice(-ek.length) === ek) {
          w = w.slice(0, -ek.length);
          kesildi = true;
          break;
        }
      }
      if (!kesildi) break;
    }
    var son = w.slice(-1);
    if (YUMUSAMA[son] && w.length > 2) w = w.slice(0, -1) + YUMUSAMA[son];
    return w;
  }

  function kelimeler(metin) {
    var out = [];
    katla(metin).split(' ').forEach(function (w) {
      if (!w || GEREKSIZ[w]) return;
      var k = /^[0-9]+$/.test(w) ? w : kok(w);
      if (k && out.indexOf(k) < 0) out.push(k);
    });
    return out;
  }

  // Belge için: kelimeler + rakamlı bitişik parçaların birleşimi (5W-30 → 5w30)
  function dizinKelimeleri(metin) {
    var out = kelimeler(metin), ham = katla(metin).split(' ');
    for (var i = 0; i + 1 < ham.length; i++) {
      if (/[0-9]/.test(ham[i] + ham[i + 1])) {
        var j = ham[i] + ham[i + 1];
        if (out.indexOf(j) < 0) out.push(j);
      }
    }
    return out;
  }

  function eslesir(q, d) {
    return q === d || (q.length >= 3 && d.indexOf(q) === 0);
  }

  function dizin(k) {
    return [
      { w: 3, k: dizinKelimeleri(k.baslik) },
      { w: 2, k: kelimeler(KAT_AD[k.kategori] || '') },
      { w: 1, k: dizinKelimeleri([k.not, k.sesYazi, k.km != null ? k.km : ''].join(' ')) }
    ];
  }

  function tarihSirasi(a, b) {
    var x = (b.tarih || '') + (b.olusturma || ''), y = (a.tarih || '') + (a.olusturma || '');
    return x < y ? -1 : x > y ? 1 : 0;
  }

  function ara(kayitlar, sorgu, kategori) {
    var liste = (kayitlar || []).filter(function (k) { return !kategori || k.kategori === kategori; });
    var q = kelimeler(sorgu);
    if (!q.length) return liste.slice().sort(tarihSirasi);
    var sonuc = [];
    liste.forEach(function (k) {
      var alanlar = dizin(k), adet = 0, puan = 0;
      q.forEach(function (qw) {
        var en = 0;
        alanlar.forEach(function (a) {
          if (a.w > en && a.k.some(function (d) { return eslesir(qw, d); })) en = a.w;
        });
        if (en) { adet++; puan += en; }
      });
      if (adet) sonuc.push({ k: k, adet: adet, puan: puan });
    });
    var enCok = sonuc.reduce(function (m, s) { return Math.max(m, s.adet); }, 0);
    if (enCok >= 2) sonuc = sonuc.filter(function (s) { return s.adet === enCok; });
    sonuc.sort(function (a, b) {
      return (b.adet - a.adet) || (b.puan - a.puan) || tarihSirasi(a.k, b.k);
    });
    return sonuc.map(function (s) { return s.k; });
  }

  // Kullanıcının kendi kategori adları aramada da kullanılsın
  function kategorileriAyarla(liste) {
    Object.keys(KAT_AD).forEach(function (k) { delete KAT_AD[k]; });
    (liste || KATEGORILER).forEach(function (c) { KAT_AD[c.id] = c.ad; });
  }

  var api = { KATEGORILER: KATEGORILER, kategorileriAyarla: kategorileriAyarla, katla: katla, kok: kok, kelimeler: kelimeler, ara: ara };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.Arama = api;
})();
