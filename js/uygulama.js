/* Hafızam — arayüz */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var KAT = [], KAT_AD = {};
  // Kategori listesini uygular; "Diğer" her zaman vardır (silinen kategorinin kayıtları oraya geçer)
  function katlarAyarla(liste) {
    KAT = (liste && liste.length ? liste : Arama.KATEGORILER).map(function (c) { return { id: c.id, ad: c.ad }; });
    if (!KAT.some(function (c) { return c.id === 'diger'; })) KAT.push({ id: 'diger', ad: 'Diğer' });
    Object.keys(KAT_AD).forEach(function (k) { delete KAT_AD[k]; });
    KAT.forEach(function (c) { KAT_AD[c.id] = c.ad; });
    Arama.kategorileriAyarla(KAT);
    if (durum && durum.kategori && !KAT_AD[durum.kategori]) durum.kategori = '';
  }
  var durum = null;
  katlarAyarla(null);
  var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

  var I = {
    mik: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    ara: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    geri: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    durdur: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#ff5c8a" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
    oynat: '<svg width="14" height="14" viewBox="0 0 24 24" fill="#ff5c8a" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
    foto: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    kamera: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    zil: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ff5c8a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/></svg>',
    ileri: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    etiket: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
    kalem: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/></svg>',
    cop: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    arti: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    yol: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 21 9 3M19 21 15 3M12 6v2M12 11v2M12 16v2"/></svg>',
    kat: {
      arac: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3z"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/></svg>',
      ev: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-5h4v5"/></svg>',
      saglik: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
      is: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/></svg>',
      diger: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/></svg>'
    }
  };

  durum = { kullanici: null, kayitlar: [], ekran: 'ara', sorgu: '', kategori: '', yuklendi: false };
  var dinlemeDur = null, aboneSon = null, katAboneSon = null;

  function kac(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function bugun() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function tarihYaz(t) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t || '');
    return m ? (+m[3]) + ' ' + AYLAR[+m[2] - 1] + ' ' + m[1] : '';
  }
  function sureYaz(sn) { sn = Math.max(0, Math.round(sn || 0)); return Math.floor(sn / 60) + ':' + String(sn % 60).padStart(2, '0'); }
  function kmYaz(km) { return Number(km).toLocaleString('tr-TR') + ' km'; }

  var toastZaman = null;
  function toast(m) {
    var t = $('#toast'); t.textContent = m; t.hidden = false;
    clearTimeout(toastZaman); toastZaman = setTimeout(function () { t.hidden = true; }, 3200);
  }

  /* ---------- Giriş ---------- */
  $('#girisBtn').onclick = function () {
    $('#girisMesaj').textContent = '';
    Veri.girisYap().catch(function (e) { $('#girisMesaj').textContent = Veri.hataMetni(e); });
  };

  /* ---------- Alt menü ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.sekme'), function (b) {
    b.onclick = function () { ekranaGit(b.dataset.ekran); };
  });
  $('#ekleBtn').onclick = function () { formAc(null); };

  function ekranaGit(ad, kategori) {
    durum.ekran = ad;
    if (kategori !== undefined) durum.kategori = kategori;
    Array.prototype.forEach.call(document.querySelectorAll('.sekme'), function (b) {
      if (b.dataset.ekran === ad) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    ciz();
    window.scrollTo(0, 0);
  }

  function ust() {
    var u = durum.kullanici || {}, bas = (u.ad || u.eposta || '?').split(' ').map(function (p) { return p[0]; }).join('').slice(0, 2).toUpperCase();
    return '<div class="ust"><div class="logo"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#8fd3ff"/><path d="M10 22c0-6 3-10 7-10s7 4 7 10" stroke="#0a2540" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="17" cy="20" r="2.6" fill="#ff5c8a"/></svg>Hafızam</div>' +
      '<button class="avatar" id="avatarBtn" aria-label="Ayarlar">' + (u.foto ? '<img src="' + kac(u.foto) + '" alt="" referrerpolicy="no-referrer">' : kac(bas)) + '</button></div>';
  }

  function ciz() {
    var h = ust();
    if (durum.ekran === 'ara') h += araEkrani();
    else if (durum.ekran === 'kategoriler') h += katEkrani();
    else if (durum.ekran === 'takvim') h += takvimEkrani();
    else h += ayarEkrani();
    $('#uyg').innerHTML = h;
    $('#avatarBtn').onclick = function () { ekranaGit('ayarlar'); };
    if (durum.ekran === 'ara') araBagla();
    if (durum.ekran === 'kategoriler') katBagla();
    if (durum.ekran === 'ayarlar') ayarBagla();
    if (durum.ekran === 'takvim') takvimBagla();
    kartlariBagla();
  }

  /* ---------- Ara ---------- */
  function araEkrani() {
    var cip = '<button class="cip" data-kat="" aria-pressed="' + (!durum.kategori) + '">Tümü</button>' +
      KAT.map(function (c) { return '<button class="cip" data-kat="' + c.id + '" aria-pressed="' + (durum.kategori === c.id) + '">' + kac(c.ad) + '</button>'; }).join('');
    return '<h1 class="baslik">Ne hatırlamak istiyorsun?</h1>' +
      '<form class="arama" id="araForm" role="search"><span aria-hidden="true">' + I.ara + '</span>' +
      '<label for="araGirdi" class="gizli">Ara</label>' +
      '<input id="araGirdi" type="search" enterkeyhint="search" autocomplete="off" placeholder="Örn: aracımın yağı" value="' + kac(durum.sorgu) + '">' +
      '<button type="button" class="temizle" id="temizleBtn" aria-label="Aramayı temizle"' + (durum.sorgu ? '' : ' hidden') + '>' + I.x + '</button>' +
      '<button type="button" class="mik" id="sesAraBtn" aria-label="Sesle ara" style="color:#fff">' + I.mik + '</button></form>' +
      '<div class="cipler" role="group" aria-label="Kategori">' + cip + '</div>' +
      '<div id="sonuclar">' + sonucHtml() + '</div>';
  }

  function sonucHtml() {
    if (!durum.yuklendi) return '<p class="bilgi">Kayıtlar yükleniyor…</p>';
    if (durum.hata) return '<p class="bilgi"></p><div class="bos"><strong>Kayıtlar açılamadı</strong>' + kac(durum.hata) + ' Kayıtlarınız silinmedi; sayfayı yenileyip tekrar deneyin.</div>';
    if (!durum.kayitlar.length) return '<p class="bilgi"></p><div class="bos"><strong>Henüz kayıt yok</strong>Alttaki + düğmesiyle ilk kaydınızı ekleyin: yağ kodu, lastik ölçüsü, garanti belgesi…</div>';
    var liste = Arama.ara(durum.kayitlar, durum.sorgu, durum.kategori);
    var yak = '';
    if (!Arama.kelimeler(durum.sorgu).length && !durum.kategori) {
      var y = Takvim.yaklasanlar(durum.kayitlar, bugun(), 60).slice(0, 3);
      if (y.length) yak = '<p class="bilgi">' + I.zil + ' Yaklaşan hatırlatmalar</p><div class="liste">' + y.map(kart).join('') + '</div>';
    }
    var baslik;
    if (Arama.kelimeler(durum.sorgu).length) baslik = liste.length ? liste.length + ' sonuç bulundu' : '';
    else { baslik = durum.kategori ? KAT_AD[durum.kategori] + ' · ' + liste.length + ' kayıt' : 'Son kayıtlar'; liste = durum.kategori ? liste : liste.slice(0, 12); }
    if (!liste.length) return '<p class="bilgi">Sonuç yok</p><div class="bos"><strong>Bulunamadı</strong>"' + kac(durum.sorgu) + '" ile eşleşen kayıt yok. Başka bir kelimeyle deneyin' + (durum.kategori ? ' ya da "Tümü"ne geçin' : '') + '.</div>';
    return yak + '<p class="bilgi">' + kac(baslik) + '</p><div class="liste">' + liste.map(kart).join('') + '</div>';
  }

  function sonuclariCiz() {
    var s = $('#sonuclar');
    if (!s) { ciz(); return; }
    s.innerHTML = sonucHtml();
    var t = $('#temizleBtn'); if (t) t.hidden = !durum.sorgu;
    kartlariBagla();
  }

  function araBagla() {
    var g = $('#araGirdi'), zaman = null;
    $('#araForm').onsubmit = function (e) { e.preventDefault(); g.blur(); };
    g.oninput = function () { clearTimeout(zaman); zaman = setTimeout(function () { durum.sorgu = g.value; sonuclariCiz(); }, 120); };
    $('#temizleBtn').onclick = function () { g.value = ''; durum.sorgu = ''; sonuclariCiz(); g.focus(); };
    Array.prototype.forEach.call(document.querySelectorAll('.cip'), function (b) {
      b.onclick = function () {
        durum.kategori = b.dataset.kat;
        Array.prototype.forEach.call(document.querySelectorAll('.cip'), function (c) { c.setAttribute('aria-pressed', c === b); });
        sonuclariCiz();
      };
    });
    var m = $('#sesAraBtn');
    m.onclick = function () {
      if (dinlemeDur) { dinlemeDur(); return; }
      m.classList.add('dinliyor'); g.placeholder = 'Dinliyorum…';
      function sifirla() { dinlemeDur = null; m.classList.remove('dinliyor'); g.placeholder = 'Örn: aracımın yağı'; }
      dinlemeDur = Medya.dinle(function (metin, bitti) {
        if (metin) { g.value = metin; durum.sorgu = metin; sonuclariCiz(); }
        if (bitti) sifirla();
      }, function (h) { toast(h); });
      if (!dinlemeDur) sifirla();
    };
  }

  function kart(k) {
    var f = (k.fotolar || [])[0], s = k.sesler || [];
    var ek = [];
    if ((k.fotolar || []).length > 1) ek.push('<span class="etiket">' + I.foto + k.fotolar.length + ' fotoğraf</span>');
    if (s.length) ek.push('<span class="etiket">' + I.oynat + 'Sesli not ' + sureYaz(s[0].sure) + (s.length > 1 ? ' +' + (s.length - 1) : '') + '</span>');
    if (k.km != null && k.km !== '') ek.push('<span class="etiket">' + I.yol + kmYaz(k.km) + '</span>');
    if (k.hatirlat && k.hatirlat.tarih) ek.push('<span class="etiket">' + I.zil + kac(hatYaz(k.hatirlat)) + '</span>');
    var ozet = k.not || k.sesYazi || '';
    return '<button class="kart" data-id="' + kac(k.id) + '">' +
      '<div class="kart-ust">' + (f ? '<img class="kucuk" src="' + kac(f.kucuk) + '" alt="">' : '') +
      '<div><div class="ust-yazi">' + kac(KAT_AD[k.kategori] || 'Diğer') + (k.tarih ? ' · ' + tarihYaz(k.tarih) : '') + '</div>' +
      '<h3>' + kac(k.baslik || 'Başlıksız') + '</h3>' + (ozet ? '<p>' + kac(ozet) + '</p>' : '') + '</div></div>' +
      (ek.length ? '<div class="etiketler">' + ek.join('') + '</div>' : '') + '</button>';
  }

  function kartlariBagla() {
    Array.prototype.forEach.call(document.querySelectorAll('.kart'), function (b) {
      b.onclick = function () { detayAc(b.dataset.id); };
    });
  }

  /* ---------- Kategoriler / Son / Ayarlar ---------- */
  function katSayilari() {
    var say = {}; durum.kayitlar.forEach(function (k) { var c = KAT_AD[k.kategori] ? k.kategori : 'diger'; say[c] = (say[c] || 0) + 1; });
    return say;
  }
  function katIkon(id) { return I.kat[id] || I.etiket; }
  function katEkrani() {
    var say = katSayilari();
    return '<div class="baslik-satir"><h2 class="baslik">Kategoriler</h2><button class="dugme d-cizgi" id="katDuzBtn">' + I.kalem + 'Düzenle</button></div><div class="katlar">' + KAT.map(function (c) {
      return '<button class="kat" data-kat="' + c.id + '"><span class="ikon">' + katIkon(c.id) + '</span><span><b>' + kac(c.ad) + '</b><small>' + (say[c.id] || 0) + ' kayıt</small></span></button>';
    }).join('') + '<button class="kat kat-yeni" id="katYeniBtn"><span class="ikon">' + I.arti + '</span><span><b>Yeni kategori</b><small>Kendi başlığını ekle</small></span></button></div>';
  }
  function katBagla() {
    Array.prototype.forEach.call(document.querySelectorAll('.kat[data-kat]'), function (b) {
      b.onclick = function () { durum.sorgu = ''; ekranaGit('ara', b.dataset.kat); };
    });
    $('#katDuzBtn').onclick = katDuzenleAc;
    $('#katYeniBtn').onclick = function () { katEkle(); };
  }

  /* ---------- Kategori ekle / düzenle ---------- */
  function katAdHatasi(ad, haric) {
    if (!ad) return 'Bir ad yazın.';
    var f = Arama.katla(ad);
    if (KAT.some(function (c) { return c.id !== haric && Arama.katla(c.ad) === f; })) return 'Bu adla bir kategori zaten var.';
    return '';
  }
  function katlarKaydet(liste) {
    katlarAyarla(liste);
    Veri.kategorileriKaydet(KAT).catch(function (e) { toast(Veri.hataMetni(e)); });
    if (!katmanlar.length || durum.ekran !== 'ara') ciz();
  }
  // tamam(yeniKategori) — form içinden çağrılınca yeni kategoriyi seçmek için
  function katEkle(tamam) {
    adSor('Yeni kategori', '', 'Ekle', function (ad) {
      var h = katAdHatasi(ad); if (h) return h;
      var c = { id: 'k' + Date.now().toString(36), ad: ad };
      var liste = KAT.filter(function (x) { return x.id !== 'diger'; }).concat([c], KAT.filter(function (x) { return x.id === 'diger'; }));
      katlarKaydet(liste);
      toast('"' + ad + '" eklendi');
      if (tamam) tamam(c);
      return '';
    });
  }
  function katDuzenleAc() {
    var el = document.createElement('section'); el.className = 'katman';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Kategorileri düzenle');
    function yenile() {
      var say = katSayilari();
      el.innerHTML = '<div class="ic"><div class="kbaslik"><button class="ikondugme" data-kapat aria-label="Kapat">' + I.x + '</button><h2>Kategorileri düzenle</h2></div>' +
        '<div class="kduz">' + KAT.map(function (c) {
          return '<div class="kduz-satir"><span class="ikon">' + katIkon(c.id) + '</span><span class="kduz-ad"><b>' + kac(c.ad) + '</b><small>' + (say[c.id] || 0) + ' kayıt</small></span>' +
            '<button class="ikondugme" data-adla="' + c.id + '" aria-label="' + kac(c.ad) + ' adını değiştir">' + I.kalem + '</button>' +
            (c.id === 'diger' ? '<span class="ikondugme bos-yer"></span>' : '<button class="ikondugme sil" data-katsil="' + c.id + '" aria-label="' + kac(c.ad) + ' kategorisini sil">' + I.cop + '</button>') + '</div>';
        }).join('') + '</div>' +
        '<button class="dugme d-gok d-tam" id="kduzYeni" style="margin-top:21px">' + I.arti + 'Yeni kategori</button>' +
        '<p class="kduz-not">"Diğer" silinemez; silinen kategorideki kayıtlar oraya taşınır.</p></div>';
      $('[data-kapat]', el).onclick = function () { katmanKapat(el); };
      $('#kduzYeni', el).onclick = function () { katEkle(function () { yenile(); }); };
      Array.prototype.forEach.call(el.querySelectorAll('[data-adla]'), function (b) {
        b.onclick = function () {
          var id = b.dataset.adla;
          adSor('Adını değiştir', KAT_AD[id], 'Kaydet', function (ad) {
            var h = katAdHatasi(ad, id); if (h) return h;
            katlarKaydet(KAT.map(function (c) { return c.id === id ? { id: id, ad: ad } : c; }));
            yenile(); return '';
          });
        };
      });
      Array.prototype.forEach.call(el.querySelectorAll('[data-katsil]'), function (b) {
        b.onclick = function () {
          var id = b.dataset.katsil, ad = KAT_AD[id], n = say[id] || 0;
          onayIste('"' + ad + '" silinsin mi?', n ? n + ' kayıt "' + KAT_AD.diger + '" kategorisine taşınacak. Kayıtlar silinmez.' : 'Bu kategoride kayıt yok.', 'Sil', function () {
            durum.kayitlar.filter(function (k) { return k.kategori === id; }).forEach(function (k) {
              var x = JSON.parse(JSON.stringify(k)); x.kategori = 'diger';
              Veri.kaydet(x, []).catch(function (e) { toast(Veri.hataMetni(e)); });
            });
            katlarKaydet(KAT.filter(function (c) { return c.id !== id; }));
            toast('"' + ad + '" silindi');
            yenile();
          });
        };
      });
    }
    katmanAc(el, function () { if (durum.ekran === 'kategoriler') ciz(); });
    yenile();
  }

  /* ---------- Takvim ---------- */
  var GUNLER = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'];
  function takvimDurum() {
    if (!durum.takvim) { var b = bugun().split('-').map(Number); durum.takvim = { y: b[0], m0: b[1] - 1, secili: bugun() }; }
    return durum.takvim;
  }
  function gunDizini() {
    var kayit = {}, hat = {};
    durum.kayitlar.forEach(function (k) {
      if (k.tarih) (kayit[k.tarih] = kayit[k.tarih] || []).push(k);
      if (k.hatirlat && k.hatirlat.tarih) (hat[k.hatirlat.tarih] = hat[k.hatirlat.tarih] || []).push(k);
    });
    return { kayit: kayit, hat: hat };
  }
  function takvimEkrani() {
    var t = takvimDurum(), d = gunDizini(), bg = bugun();
    var hucre = Takvim.ayHucreleri(t.y, t.m0).map(function (h) {
      if (!h.tarih) return '<span></span>';
      var nk = (d.kayit[h.tarih] || []).length, nh = (d.hat[h.tarih] || []).length;
      var etiket = tarihYaz(h.tarih) + (nk ? ', ' + nk + ' kayıt' : '') + (nh ? ', ' + nh + ' hatırlatma' : '');
      return '<button class="tk-gun' + (h.tarih === bg ? ' bugun' : '') + '" data-gun="' + h.tarih + '" aria-pressed="' + (h.tarih === t.secili) + '" aria-label="' + kac(etiket) + '">' +
        '<span>' + h.gun + '</span><span class="tk-isaret">' + (nk ? '<i class="nokta"></i>' : '') + (nh ? '<i class="zilnokta"></i>' : '') + '</span></button>';
    }).join('');
    var hk = d.hat[t.secili] || [], kk = d.kayit[t.secili] || [];
    var alt = '<p class="bilgi">' + kac(tarihYaz(t.secili)) + (t.secili === bg ? ' · Bugün' : '') + '</p>';
    if (hk.length) alt += '<p class="tk-alt">' + I.zil + ' Hatırlatmalar</p><div class="liste">' + hk.map(kart).join('') + '</div>';
    if (kk.length) alt += (hk.length ? '<p class="tk-alt">Bu tarihli kayıtlar</p>' : '') + '<div class="liste">' + kk.map(kart).join('') + '</div>';
    if (!hk.length && !kk.length) alt += '<div class="bos">Bu gün için kayıt ya da hatırlatma yok.</div>';
    return '<h2 class="baslik">Takvim</h2><div class="takvim"><div class="tk-ust">' +
      '<button class="ikondugme" id="tkOnce" aria-label="Önceki ay">' + I.geri + '</button>' +
      '<b>' + AYLAR[t.m0] + ' ' + t.y + '</b>' +
      '<button class="ikondugme" id="tkSonra" aria-label="Sonraki ay">' + I.ileri + '</button></div>' +
      '<div class="tk-izgara tk-bas">' + GUNLER.map(function (g) { return '<span>' + g + '</span>'; }).join('') + '</div>' +
      '<div class="tk-izgara">' + hucre + '</div>' +
      (t.secili !== bg || t.y + '-' + String(t.m0 + 1).padStart(2, '0') !== bg.slice(0, 7) ? '<button class="dugme d-cizgi tk-bugun" id="tkBugun">Bugüne dön</button>' : '') +
      '</div>' + alt;
  }
  function takvimBagla() {
    var t = takvimDurum();
    function ay(n) { var x = t.y * 12 + t.m0 + n; t.y = Math.floor(x / 12); t.m0 = x % 12; ciz(); }
    $('#tkOnce').onclick = function () { ay(-1); };
    $('#tkSonra').onclick = function () { ay(1); };
    if ($('#tkBugun')) $('#tkBugun').onclick = function () { durum.takvim = null; ciz(); };
    Array.prototype.forEach.call(document.querySelectorAll('.tk-gun'), function (b) {
      b.onclick = function () { t.secili = b.dataset.gun; ciz(); var l = $('#uyg .bilgi'); if (l) l.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    });
  }

  function hatYaz(h) { return tarihYaz(h.tarih) + (h.saat ? ' · ' + h.saat : ''); }

  function takvimeEkleSor(x) {
    var d = document.createElement('div'); d.id = 'onay';
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="pencere"><h3>Hatırlatma kaydedildi</h3><p>' + kac(hatYaz(x.hatirlat)) + ' günü telefonunuzun çalması için Google Takvim\'e ekleyin. Açılan sayfada sadece Kaydet\'e basmanız yeterli.</p>' +
      '<div class="eylemler"><button class="dugme d-cizgi" id="onayHayir">Sonra</button>' +
      '<a class="dugme d-gok" id="onayTakvim" target="_blank" rel="noopener" href="' + kac(Takvim.takvimLinki(x.baslik, x.not, x.hatirlat.tarih, x.hatirlat.saat)) + '" style="text-decoration:none">Takvime ekle</a></div></div>';
    document.body.appendChild(d);
    $('#onayHayir', d).onclick = function () { d.remove(); };
    $('#onayTakvim', d).onclick = function () { setTimeout(function () { d.remove(); }, 300); };
  }

  function ayarEkrani() {
    var u = durum.kullanici || {}, k = durum.kayitlar;
    var foto = 0, ses = 0; k.forEach(function (x) { foto += (x.fotolar || []).length; ses += (x.sesler || []).length; });
    return '<h2 class="baslik">Ayarlar</h2>' +
      '<div class="ayar"><h3>' + kac(u.ad || 'Hesabım') + '</h3><p>' + kac(u.eposta || '') + '</p>' +
      '<div class="sayilar"><div><b>' + k.length + '</b><span>kayıt</span></div><div><b>' + foto + '</b><span>fotoğraf</span></div><div><b>' + ses + '</b><span>sesli not</span></div></div></div>' +
      (Veri.demo ? '' : '<div class="ayar"><h3>Yedek</h3><p>Tüm kayıtların yazılarını bir dosya olarak indirir. Fotoğraf ve sesler hesabınızda güvende kalır.</p><button class="dugme d-cizgi" id="yedekBtn">Yedeği indir</button></div>') +
      '<div class="ayar"><h3>Telefona yükle</h3><p>Chrome menüsünden (⋮) "Ana ekrana ekle"ye dokunun. Hafızam uygulama gibi açılır.</p></div>' +
      (Veri.demo ? '<div class="ayar"><h3>Önizleme</h3><p>Bu bir önizlemedir: deneme kayıtları gösterilir, değişiklikler saklanmaz. Mikrofon önizlemede çalışmayabilir.</p></div>' : '') +
      '<button class="dugme d-pembe d-tam" id="cikisBtn">Çıkış yap</button>';
  }

  function ayarBagla() {
    $('#cikisBtn').onclick = function () { onayIste('Çıkış yapılsın mı?', 'Kayıtlarınız silinmez, tekrar girişte yine burada olur.', 'Çıkış yap', function () { Veri.cikisYap(); }); };
    if ($('#yedekBtn')) $('#yedekBtn').onclick = function () {
      var veri = durum.kayitlar.map(function (k) {
        return { baslik: k.baslik, not: k.not, kategori: KAT_AD[k.kategori], tarih: k.tarih, km: k.km, sesliNotYazisi: k.sesYazi, fotografSayisi: (k.fotolar || []).length, sesliNotSayisi: (k.sesler || []).length };
      });
      var b = new Blob([JSON.stringify(veri, null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'hafizam-yedek-' + bugun() + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      toast('Yedek indiriliyor');
    };
  }

  /* ---------- Katmanlar (geri tuşu ile kapanır) ---------- */
  var katmanlar = [], yutulacak = 0;
  // kirli(): kapatınca kaybolacak iş varsa true döner
  function katmanAc(el, kapaninca, kirli) {
    $('#katmanlar').appendChild(el);
    katmanlar.push({ el: el, kapaninca: kapaninca, kirli: kirli });
    document.body.style.overflow = 'hidden';
    try { history.pushState({ hafizam: katmanlar.length }, ''); } catch (e) {}
  }
  function kaldir(item) {
    var i = katmanlar.indexOf(item); if (i < 0) return;
    katmanlar.splice(i, 1);
    if (item.kapaninca) item.kapaninca();
    item.el.remove();
    if (!katmanlar.length) document.body.style.overflow = '';
  }
  function kaybolacakMi(item, devam) {
    if (item.kirli && item.kirli()) {
      onayIste('Kaydetmeden çıkılsın mı?', 'Yazdıklarınız, eklediğiniz fotoğraf ve ses kayıtları silinecek.', 'Kaydetmeden çık', devam);
      return true;
    }
    return false;
  }
  // el verilmezse en üstteki; zorla: uyarı sormadan
  function katmanKapat(el, zorla) {
    var item = el && el.nodeType ? katmanlar.filter(function (k) { return k.el === el; })[0] : katmanlar[katmanlar.length - 1];
    if (!item) return;
    if (!zorla && kaybolacakMi(item, function () { katmanKapat(item.el, true); })) return;
    var ustte = item === katmanlar[katmanlar.length - 1];
    kaldir(item);
    var gecmis = false;
    try { gecmis = history.state && history.state.hafizam; } catch (e) {}
    if (ustte && gecmis) { yutulacak++; history.back(); }
  }
  function katmanlariKapat() { while (katmanlar.length) kaldir(katmanlar[katmanlar.length - 1]); }
  window.addEventListener('popstate', function () {
    if (yutulacak) { yutulacak--; return; }
    var ust = katmanlar[katmanlar.length - 1]; if (!ust) return;
    if (ust.kirli && ust.kirli()) {
      try { history.pushState({ hafizam: katmanlar.length }, ''); } catch (e) {}
      kaybolacakMi(ust, function () { katmanKapat(ust.el, true); });
      return;
    }
    kaldir(ust);
  });

  function onayIste(baslik, metin, evet, tamam) {
    var d = document.createElement('div'); d.id = 'onay';
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="pencere"><h3>' + kac(baslik) + '</h3><p>' + kac(metin) + '</p><div class="eylemler"><button class="dugme d-cizgi" id="onayHayir">Vazgeç</button><button class="dugme d-pembe" id="onayEvet">' + kac(evet) + '</button></div></div>';
    document.body.appendChild(d);
    $('#onayHayir', d).focus();
    $('#onayHayir', d).onclick = function () { d.remove(); };
    $('#onayEvet', d).onclick = function () { d.remove(); tamam(); };
  }

  // Tek satırlık ad sorar; tamam(ad) hata metni döndürürse pencere açık kalır
  function adSor(baslik, deger, evet, tamam) {
    var d = document.createElement('div'); d.id = 'adPencere'; d.className = 'diyalog';
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<form class="pencere" novalidate><h3>' + kac(baslik) + '</h3><input class="girdi" id="adGirdi" maxlength="24" autocomplete="off" placeholder="Örn: Bahçe" value="' + kac(deger) + '" aria-label="Kategori adı">' +
      '<p class="ad-hata" id="adHata" role="alert"></p><div class="eylemler"><button type="button" class="dugme d-cizgi" id="adHayir">Vazgeç</button><button type="submit" class="dugme d-gok" id="adEvet">' + kac(evet) + '</button></div></form>';
    document.body.appendChild(d);
    var g = $('#adGirdi', d); g.focus(); g.select();
    g.oninput = function () { $('#adHata', d).textContent = ''; };
    $('#adHayir', d).onclick = function () { d.remove(); };
    $('form', d).onsubmit = function (e) {
      e.preventDefault();
      var h = tamam(g.value.replace(/\s+/g, ' ').trim());
      if (h) { $('#adHata', d).textContent = h; g.focus(); } else d.remove();
    };
  }

  /* ---------- Detay ---------- */
  var acikDetay = null;
  function detayAc(id) {
    var k = durum.kayitlar.find(function (x) { return x.id === id; });
    if (!k) return;
    var el = document.createElement('section'); el.className = 'katman detay';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', k.baslik || 'Kayıt');
    var urller = {};
    acikDetay = { id: id, el: el, ciz: function () { detayCiz(el, id, urller); } };
    katmanAc(el, function () { Object.keys(urller).forEach(function (k) { URL.revokeObjectURL(urller[k]); }); acikDetay = null; });
    detayCiz(el, id, urller);
  }
  function acikDetayiYenile() {
    if (!acikDetay) return;
    if (!durum.kayitlar.some(function (x) { return x.id === acikDetay.id; })) { katmanKapat(acikDetay.el, true); return; }
    acikDetay.ciz();
  }

  function detayCiz(el, id, urller) {
    var k = durum.kayitlar.find(function (x) { return x.id === id; }); if (!k) return;
    var f = k.fotolar || [], s = k.sesler || [];
    el.innerHTML = '<div class="ic"><div class="kbaslik"><button class="ikondugme" data-geri aria-label="Geri">' + I.geri + '</button><h2></h2>' +
      '<button class="dugme d-cizgi" data-duzenle style="min-height:44px">Düzenle</button></div>' +
      '<div class="ust-yazi">' + kac(KAT_AD[k.kategori] || 'Diğer') + (k.tarih ? ' · ' + tarihYaz(k.tarih) : '') + '</div>' +
      '<h1>' + kac(k.baslik || 'Başlıksız') + '</h1>' +
      (k.km != null && k.km !== '' ? '<div class="km">' + I.yol + kmYaz(k.km) + '</div>' : '') +
      (k.not ? '<p class="not">' + kac(k.not) + '</p>' : '') +
      (f.length ? '<div class="galeri">' + f.map(function (x) { return '<img data-foto="' + kac(x.id) + '" src="' + kac(x.kucuk) + '" alt="Kayıt fotoğrafı">'; }).join('') + '</div>' : '') +
      (s.length ? '<div class="sesler">' + s.map(function (x, i) { return '<button class="ekses" data-ses="' + kac(x.id) + '" style="border:0;text-align:left;min-height:52px">' + I.oynat + '<span>Sesli not ' + (s.length > 1 ? (i + 1) + ' ' : '') + '· ' + sureYaz(x.sure) + '</span><b style="color:#8fd3ff;font-size:14px;padding-right:8px">Dinle</b></button>'; }).join('') + '</div>' : '') +
      (k.hatirlat && k.hatirlat.tarih ? '<div class="kutu"><div class="ust-yazi">' + I.zil + ' Hatırlatma</div><b style="font-size:19px">' + kac(hatYaz(k.hatirlat)) + '</b>' +
        '<a class="dugme d-gok d-tam" style="margin-top:12px;text-decoration:none" target="_blank" rel="noopener" href="' + kac(Takvim.takvimLinki(k.baslik, k.not, k.hatirlat.tarih, k.hatirlat.saat)) + '">Google Takvim\'e ekle</a></div>' : '') +
      (k.sesYazi ? '<div class="kutu"><div class="ust-yazi">Sesli notun yazısı</div>' + kac(k.sesYazi) + '</div>' : '') +
      '<button class="dugme d-cizgi d-tam" data-sil style="color:#ff8fb0;border-color:#5a3350">Bu kaydı sil</button></div>';
    $('[data-geri]', el).onclick = function () { katmanKapat(el); };
    $('[data-duzenle]', el).onclick = function () { formAc(k); };
    $('[data-sil]', el).onclick = function () {
      onayIste('Kayıt silinsin mi?', '"' + (k.baslik || 'Başlıksız') + '" fotoğraf ve sesleriyle birlikte silinecek. Bu geri alınamaz.', 'Sil', function () {
        Veri.kayitSil(k.id).then(function () { toast('Kayıt silindi'); }).catch(function (e) { toast(Veri.hataMetni(e)); });
        katmanKapat(el, true);
      });
    };
    Array.prototype.forEach.call(el.querySelectorAll('[data-foto]'), function (img) {
      var fid = img.dataset.foto;
      if (urller[fid]) { img.src = urller[fid]; return; }
      Veri.dosyaGetir(fid).then(function (b) {
        if (!urller[fid]) urller[fid] = URL.createObjectURL(b);
        img.src = urller[fid];
      }).catch(function () {});
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-ses]'), function (b) {
      b.onclick = function () {
        b.querySelector('b').textContent = 'Yükleniyor…';
        Veri.dosyaGetir(b.dataset.ses).then(function (blob) {
          var sid = b.dataset.ses;
          if (!urller[sid]) urller[sid] = URL.createObjectURL(blob);
          var u = urller[sid];
          var a = document.createElement('audio'); a.controls = true; a.src = u;
          b.replaceWith(a);
          var p = a.play(); if (p && p.catch) p.catch(function () {});
        }).catch(function () { b.querySelector('b').textContent = 'Açılamadı'; });
      };
    });
  }

  /* ---------- Kayıt formu ---------- */
  function formAc(eski) {
    var k = eski ? JSON.parse(JSON.stringify(eski)) : { baslik: '', not: '', kategori: durum.kategori || (KAT_AD.arac ? 'arac' : KAT[0].id), tarih: bugun(), km: null, sesYazi: '', fotolar: [], sesler: [] };
    var yeniFoto = [], yeniSes = [], silinecek = [], kaydedici = null, sayacZaman = null, dikteDur = null, kaydediliyor = false, isleniyor = 0;
    var ilk = JSON.stringify([k.baslik, k.not, k.kategori, k.tarih, k.km]), ilkHat = JSON.stringify(k.hatirlat || null);
    function hatDeger() {
      if ($('#hatAlan', el).hidden) return null;
      var t = $('#fHTarih', el).value;
      return t ? { tarih: t, saat: $('#fHSaat', el).value || '09:00' } : null;
    }
    var el = document.createElement('section'); el.className = 'katman';
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', eski ? 'Kaydı düzenle' : 'Yeni kayıt');
    el.innerHTML = '<div class="ic"><div class="kbaslik"><button class="ikondugme" data-kapat aria-label="Kapat">' + I.x + '</button><h2>' + (eski ? 'Kaydı düzenle' : 'Yeni kayıt') + '</h2></div>' +
      '<form id="kayitForm" novalidate>' +
      '<div class="alan"><label for="fBaslik">Ne kaydediyorsun?</label><input class="girdi" id="fBaslik" maxlength="120" placeholder="Örn: Aracın motor yağı" value="' + kac(k.baslik) + '"></div>' +
      '<div class="alan"><label for="fNot">Açıklama / not</label><div class="dikte"><textarea class="girdi" id="fNot" placeholder="Örn: Castrol Edge 5W-30, 4,5 litre">' + kac(k.not) + '</textarea>' +
      '<button type="button" class="mik" id="fDikte" aria-label="Notu sesle yaz" style="color:#fff">' + I.mik + '</button></div></div>' +
      '<div class="alan"><span class="etk" id="fKatEtk">Kategori</span><div class="cipler" role="group" aria-labelledby="fKatEtk" style="margin-top:0">' +
      KAT.map(function (c) { return '<button type="button" class="cip" data-fkat="' + c.id + '" aria-pressed="' + (k.kategori === c.id) + '">' + kac(c.ad) + '</button>'; }).join('') +
      '<button type="button" class="cip cip-yeni" id="fKatYeni">+ Yeni</button></div></div>' +
      '<div class="yanyana"><div class="alan"><label for="fTarih">Tarih</label><input class="girdi" type="date" id="fTarih" value="' + kac(k.tarih || '') + '"></div>' +
      '<div class="alan" id="kmAlan"><label for="fKm">Kilometre</label><input class="girdi" id="fKm" inputmode="numeric" placeholder="98400" value="' + (k.km != null ? kac(k.km) : '') + '"></div></div>' +
      '<div class="alan"><span class="etk" id="fHEtk">Hatırlat</span><div class="cipler" role="group" aria-labelledby="fHEtk" style="margin-top:0">' +
      [['', 'Yok'], ['1', '1 ay sonra'], ['6', '6 ay sonra'], ['12', '1 yıl sonra'], ['ozel', 'Tarih seç']].map(function (c) {
        return '<button type="button" class="cip" data-hat="' + c[0] + '" aria-pressed="' + ((k.hatirlat ? 'ozel' : '') === c[0]) + '">' + c[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="yanyana" id="hatAlan"' + (k.hatirlat ? '' : ' hidden') + ' style="margin-top:12px"><div class="alan" style="margin:0"><label for="fHTarih">Hatırlatma günü</label><input class="girdi" type="date" id="fHTarih" value="' + kac(k.hatirlat ? k.hatirlat.tarih : '') + '"></div>' +
      '<div class="alan" style="margin:0"><label for="fHSaat">Saat</label><input class="girdi" type="time" id="fHSaat" value="' + kac(k.hatirlat ? k.hatirlat.saat : '09:00') + '"></div></div></div>' +
      '<div class="alan"><span class="etk">Fotoğraflar</span><div class="ekler" id="fotoListe"></div>' +
      '<label class="dugme d-cizgi" style="margin-top:6px">' + I.kamera + 'Fotoğraf ekle<input type="file" accept="image/*" multiple id="fFoto" class="gizli"></label></div>' +
      '<div class="alan"><span class="etk">Sesli notlar</span><div class="ekler" id="sesListe"></div><div id="kayitAlan"></div>' +
      '<button type="button" class="dugme d-cizgi" id="sesBtn" style="margin-top:6px;color:#fff">' + I.mik + 'Ses kaydet</button></div>' +
      '<div class="eylemler"><button type="button" class="dugme d-cizgi" data-kapat>Vazgeç</button><button type="submit" class="dugme d-gok" id="kaydetBtn">Kaydet</button></div>' +
      '</form></div>';

    function kapat() { sesDur(); sesUrl.forEach(function (u) { URL.revokeObjectURL(u); }); if (kaydedici) kaydedici.iptal(); if (dikteDur) dikteDur(); clearTimeout(sayacZaman); }
    function kirli() {
      if (kaydediliyor) return false;
      if (yeniFoto.length || yeniSes.length || silinecek.length || kaydedici || isleniyor) return true;
      if (JSON.stringify(hatDeger()) !== ilkHat) return true;
      var km = $('#fKm', el).value.replace(/[^\d]/g, '');
      return JSON.stringify([$('#fBaslik', el).value.trim(), $('#fNot', el).value.trim(), k.kategori, $('#fTarih', el).value || k.tarih, k.kategori === 'arac' && km ? Number(km) : (k.kategori === 'arac' ? null : k.km)]) !== ilk;
    }
    katmanAc(el, kapat, kirli);
    Array.prototype.forEach.call(el.querySelectorAll('[data-kapat]'), function (b) { b.onclick = function () { katmanKapat(el); }; });

    function kmGoster() { $('#kmAlan', el).style.visibility = k.kategori === 'arac' ? 'visible' : 'hidden'; }
    kmGoster();
    Array.prototype.forEach.call(el.querySelectorAll('[data-hat]'), function (b) {
      b.onclick = function () {
        Array.prototype.forEach.call(el.querySelectorAll('[data-hat]'), function (c) { c.setAttribute('aria-pressed', c === b); });
        var v = b.dataset.hat, alan = $('#hatAlan', el);
        alan.hidden = !v;
        if (v && v !== 'ozel') $('#fHTarih', el).value = Takvim.tarihEkle(bugun(), Number(v));
        if (v === 'ozel') { if (!$('#fHTarih', el).value) $('#fHTarih', el).value = Takvim.tarihEkle(bugun(), 1); $('#fHTarih', el).focus(); }
      };
    });
    function fkatSec(b) {
      k.kategori = b.dataset.fkat;
      Array.prototype.forEach.call(el.querySelectorAll('[data-fkat]'), function (c) { c.setAttribute('aria-pressed', c === b); });
      kmGoster();
    }
    Array.prototype.forEach.call(el.querySelectorAll('[data-fkat]'), function (b) { b.onclick = function () { fkatSec(b); }; });
    $('#fKatYeni', el).onclick = function () {
      katEkle(function (c) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'cip'; b.dataset.fkat = c.id; b.textContent = c.ad;
        var diger = el.querySelector('[data-fkat=diger]');
        diger.parentNode.insertBefore(b, diger);
        b.onclick = function () { fkatSec(b); };
        fkatSec(b);
      });
    };

    // Formdaki sesli notları kaydetmeden önce dinleme (y0 = yeni, e0 = kayıtlı)
    var calan = null, calanAnahtar = '', sesUrl = new Map();
    function dinleDugme(a) {
      var c = calanAnahtar === a;
      return '<button type="button" class="dinle" data-dinle="' + a + '" aria-label="' + (c ? 'Durdur' : 'Dinle') + '" aria-pressed="' + c + '">' + (c ? I.durdur : I.oynat) + '</button>';
    }
    function sesDur() { if (calan) { calan.pause(); calan = null; } calanAnahtar = ''; }
    function sesDinle(a) {
      if (calanAnahtar === a) { sesDur(); ekleriCiz(); return; }
      sesDur();
      var s = a[0] === 'y' ? yeniSes[+a.slice(1)] : k.sesler[+a.slice(1)];
      if (!s) return;
      var blobSoz = s.blob ? Promise.resolve(s.blob) : Veri.dosyaGetir(s.id);
      calanAnahtar = a; ekleriCiz();
      blobSoz.then(function (blob) {
        if (calanAnahtar !== a) return;
        if (!sesUrl.has(s)) sesUrl.set(s, URL.createObjectURL(blob));
        calan = new Audio(sesUrl.get(s));
        calan.onended = function () { if (calanAnahtar === a) { calan = null; calanAnahtar = ''; ekleriCiz(); } };
        return calan.play();
      }).catch(function () { if (calanAnahtar === a) { sesDur(); ekleriCiz(); toast('Ses çalınamadı'); } });
    }
    function ekleriCiz() {
      var fl = $('#fotoListe', el);
      fl.innerHTML = k.fotolar.map(function (f, i) { return '<div class="ekfoto"><img src="' + kac(f.kucuk) + '" alt="Fotoğraf"><button type="button" class="sil-x" data-eskifoto="' + i + '" aria-label="Fotoğrafı kaldır">' + I.x + '</button></div>'; }).join('') +
        yeniFoto.map(function (f, i) { return '<div class="ekfoto"><img src="' + kac(f.kucuk) + '" alt="Yeni fotoğraf"><button type="button" class="sil-x" data-yenifoto="' + i + '" aria-label="Fotoğrafı kaldır">' + I.x + '</button></div>'; }).join('');
      var sl = $('#sesListe', el);
      sl.innerHTML = k.sesler.map(function (s, i) { return '<div class="ekses">' + dinleDugme('e' + i) + '<span>Sesli not · ' + sureYaz(s.sure) + '</span><button type="button" class="sil-x" data-eskises="' + i + '" aria-label="Sesli notu kaldır">' + I.x + '</button></div>'; }).join('') +
        yeniSes.map(function (s, i) { return '<div class="ekses">' + dinleDugme('y' + i) + '<span>Yeni sesli not · ' + sureYaz(s.sure) + (s.yazi ? ' · ' + kac(s.yazi) : '') + '</span><button type="button" class="sil-x" data-yenises="' + i + '" aria-label="Sesli notu kaldır">' + I.x + '</button></div>'; }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('[data-eskifoto]'), function (b) { b.onclick = function () { silinecek.push(k.fotolar.splice(+b.dataset.eskifoto, 1)[0].id); ekleriCiz(); }; });
      Array.prototype.forEach.call(el.querySelectorAll('[data-yenifoto]'), function (b) { b.onclick = function () { yeniFoto.splice(+b.dataset.yenifoto, 1); ekleriCiz(); }; });
      Array.prototype.forEach.call(el.querySelectorAll('[data-eskises]'), function (b) { b.onclick = function () { sesDur(); silinecek.push(k.sesler.splice(+b.dataset.eskises, 1)[0].id); ekleriCiz(); }; });
      Array.prototype.forEach.call(el.querySelectorAll('[data-yenises]'), function (b) { b.onclick = function () { sesDur(); yeniSes.splice(+b.dataset.yenises, 1); ekleriCiz(); }; });
      Array.prototype.forEach.call(el.querySelectorAll('[data-dinle]'), function (b) { b.onclick = function () { sesDinle(b.dataset.dinle); }; });
    }
    ekleriCiz();

    $('#fFoto', el).onchange = function (e) {
      var dosyalar = Array.prototype.slice.call(e.target.files || []);
      e.target.value = '';
      if (!dosyalar.length) return;
      isleniyor++;
      toast(dosyalar.length > 1 ? dosyalar.length + ' fotoğraf hazırlanıyor…' : 'Fotoğraf hazırlanıyor…');
      Medya.fotolariHazirla(dosyalar, function (r) {
        if (r) yeniFoto.push(r); else toast('Bir fotoğraf açılamadı');
        ekleriCiz();
      }).then(function () { isleniyor--; if (!isleniyor) $('#toast').hidden = true; });
    };

    var dikteBtn = $('#fDikte', el), notAlan = $('#fNot', el);
    dikteBtn.onclick = function () {
      if (dikteDur) { dikteDur(); return; }
      var once = notAlan.value.trim();
      dikteBtn.classList.add('dinliyor');
      dikteDur = Medya.dinle(function (m, bitti) {
        if (m) notAlan.value = (once ? once + ' ' : '') + m;
        if (bitti) { dikteDur = null; dikteBtn.classList.remove('dinliyor'); }
      }, function (h) { toast(h); });
      if (!dikteDur) dikteBtn.classList.remove('dinliyor');
    };

    var sesBtn = $('#sesBtn', el), kAlan = $('#kayitAlan', el);
    function kaydiBitir() {
      if (!kaydedici) return;
      var r = kaydedici; kaydedici = null; clearTimeout(sayacZaman);
      sesBtn.disabled = true;
      r.durdur().then(function (s) {
        kAlan.innerHTML = ''; sesBtn.disabled = false; sesBtn.innerHTML = I.mik + 'Ses kaydet';
        if (s.blob.size) yeniSes.push(s);
        ekleriCiz();
      });
    }
    sesBtn.onclick = function () {
      sesDur(); ekleriCiz();
      if (kaydedici) { kaydiBitir(); return; }
      kaydedici = Medya.sesKaydedici();
      kaydedici.baslat(function (yazi) {
        var c = $('.canli', kAlan); if (c) c.textContent = yazi;
      }, function () { toast('En fazla 3 dakika kaydedilebilir'); kaydiBitir(); }).then(function () {
        kAlan.innerHTML = '<div class="kayitpanel" role="status"><div class="dalga" aria-hidden="true">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<i style="animation-delay:' + (i * 0.12) + 's"></i>'; }).join('') + '</div>' +
          '<div class="sure">0:00</div><div class="canli">Konuşun, söyledikleriniz yazıya da çevriliyor…</div></div>';
        sesBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>Kaydı bitir';
        (function say() { var e = $('.sure', kAlan); if (e && kaydedici) { e.textContent = sureYaz(kaydedici.sure()); sayacZaman = setTimeout(say, 500); } })();
      }).catch(function (e) {
        kaydedici = null; kAlan.innerHTML = ''; sesBtn.innerHTML = I.mik + 'Ses kaydet';
        if (e.message !== 'iptal') toast(e.message || 'Ses kaydı başlatılamadı');
      });
    };

    $('#kayitForm', el).onsubmit = function (e) {
      e.preventDefault();
      if (kaydediliyor) return;
      if (kaydedici) { toast('Önce ses kaydını bitirin'); return; }
      if (isleniyor) { toast('Fotoğraflar hazırlanıyor, biraz bekleyin'); return; }
      // k değiştirilmez: hata olursa tekrar Kaydet'e basmak kopya oluşturmaz
      var x = JSON.parse(JSON.stringify(k));
      x.baslik = $('#fBaslik', el).value.trim();
      x.not = notAlan.value.trim();
      x.tarih = $('#fTarih', el).value || bugun();
      var km = $('#fKm', el).value.replace(/[^\d]/g, '');
      x.km = x.kategori === 'arac' && km ? Number(km) : null;
      x.hatirlat = hatDeger();
      x.sesYazi = [k.sesYazi].concat(yeniSes.map(function (s) { return s.yazi; })).filter(Boolean).join(' ');
      if (!x.baslik) {
        var kaynak = x.not || x.sesYazi;
        if (!kaynak && !x.fotolar.length && !yeniFoto.length && !x.sesler.length && !yeniSes.length) { toast('Bir başlık ya da not yazın'); $('#fBaslik', el).focus(); return; }
        x.baslik = kaynak ? kaynak.split(/\s+/).slice(0, 6).join(' ') : (KAT_AD[x.kategori] + ' kaydı');
      }
      var dosyalar = [];
      yeniFoto.forEach(function (f) { var id = f.id || (f.id = Veri.yeniDosyaId()); dosyalar.push({ id: id, tur: 'foto', blob: f.blob }); x.fotolar.push({ id: id, kucuk: f.kucuk }); });
      yeniSes.forEach(function (s) { var id = s.id || (s.id = Veri.yeniDosyaId()); dosyalar.push({ id: id, tur: 'ses', blob: s.blob }); x.sesler.push({ id: id, sure: s.sure }); });
      kaydediliyor = true;
      var btn = $('#kaydetBtn', el); btn.disabled = true; btn.textContent = 'Kaydediliyor…';
      Veri.kaydet(x, dosyalar).then(function (r) {
        silinecek.forEach(function (id) { Veri.dosyaSil(id); });
        var cevrimdisi = navigator.onLine === false;
        toast((eski ? 'Değişiklikler kaydedildi' : 'Kaydedildi') + (cevrimdisi ? '. İnternet gelince eşitlenecek.' : ''));
        r.sunucu.catch(function (err) { toast(Veri.hataMetni(err)); });
        katmanKapat(el, true);
        if (x.hatirlat && JSON.stringify(x.hatirlat) !== ilkHat) takvimeEkleSor(x);
      }).catch(function (err) {
        kaydediliyor = false; btn.disabled = false; btn.textContent = 'Kaydet';
        toast(Veri.hataMetni(err));
      });
    };
    setTimeout(function () { if (!eski) $('#fBaslik', el).focus(); }, 60);
  }

  /* ---------- Başlat (tüm tanımlardan sonra) ---------- */
  Veri.baslat(function (u) {
    durum.kullanici = u;
    $('#yukleniyor').hidden = true;
    if (aboneSon) { aboneSon(); aboneSon = null; }
    if (katAboneSon) { katAboneSon(); katAboneSon = null; }
    katlarAyarla(null);
    katmanlariKapat(true);
    if (!u) {
      $('#giris').hidden = false; $('#uyg').hidden = true; $('#altMenu').hidden = true;
      durum.kayitlar = []; return;
    }
    $('#giris').hidden = true; $('#uyg').hidden = false; $('#altMenu').hidden = false;
    durum.yuklendi = false; durum.hata = '';
    ciz();
    katAboneSon = Veri.kategorileriDinle(function (liste) {
      katlarAyarla(liste);
      if (!katmanlar.length) { if (durum.ekran === 'ara') { if (durum.yuklendi) ciz(); } else ciz(); }
    });
    aboneSon = Veri.kayitlariDinle(function (liste) {
      durum.kayitlar = liste; durum.yuklendi = true;
      if (durum.ekran === 'ara') sonuclariCiz(); else ciz();
      acikDetayiYenile();
    }, function (e) { durum.yuklendi = true; durum.hata = Veri.hataMetni(e); ciz(); });
  });

})();
