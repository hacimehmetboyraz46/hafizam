/* Hafızam — fotoğraf küçültme, ses kaydı, konuşmayı yazıya çevirme. window.Medya */
(function () {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var destek = {
    konusma: !!SR,
    kayit: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)
  };
  var EN_FAZLA_SN = 180, SINIR = 900 * 1024;
  var KALICI = { 'not-allowed': 1, 'service-not-allowed': 1, 'audio-capture': 1, 'language-not-supported': 1 };

  function tanimaHatasi(kod) {
    if (kod === 'not-allowed' || kod === 'service-not-allowed') return 'Mikrofon izni verilmedi.';
    if (kod === 'no-speech') return 'Ses duyulmadı, tekrar deneyin.';
    if (kod === 'audio-capture') return 'Mikrofon kullanılamıyor.';
    if (kod === 'network') return 'Sesi yazıya çevirmek için internet gerekiyor.';
    return 'Ses anlaşılamadı, tekrar deneyin.';
  }
  function mikrofonHatasi(e) {
    var n = e && e.name;
    if (n === 'NotAllowedError' || n === 'SecurityError') return 'Mikrofon izni verilmedi.';
    if (n === 'NotFoundError') return 'Mikrofon bulunamadı.';
    if (n === 'NotReadableError' || n === 'AbortError') return 'Mikrofon başka bir uygulamada kullanılıyor.';
    return 'Ses kaydı başlatılamadı.';
  }

  /* ---------- Fotoğraf: bir kez açılır, büyük ve küçük hali birlikte çıkar ---------- */
  function resimAc(file) {
    if (window.createImageBitmap) {
      return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return imgAc(file); });
    }
    return imgAc(file);
  }
  function imgAc(file) {
    return new Promise(function (ok, red) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { URL.revokeObjectURL(u); ok(im); };
      im.onerror = function () { URL.revokeObjectURL(u); red(new Error('Fotoğraf açılamadı')); };
      im.src = u;
    });
  }
  function ciz(src, kenar) {
    var w = src.width, h = src.height, o = Math.min(1, kenar / Math.max(w, h));
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * o)); c.height = Math.max(1, Math.round(h * o));
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    return c;
  }
  function blobYap(c, kalite) {
    return new Promise(function (ok, red) {
      c.toBlob(function (b) { b ? ok(b) : red(new Error('Fotoğraf hazırlanamadı')); }, 'image/jpeg', kalite);
    });
  }
  function bosalt(c) { c.width = c.height = 0; }

  // file → {blob (≤ 900 KB), kucuk (data URL)}
  function fotoHazirla(file) {
    return resimAc(file).then(function (src) {
      var kucukC = ciz(src, 240), kucuk = kucukC.toDataURL('image/jpeg', 0.7);
      bosalt(kucukC);
      var denemeler = [[1600, 0.8], [1200, 0.6], [900, 0.5]];
      function dene(i) {
        var c = ciz(src, denemeler[i][0]);
        return blobYap(c, denemeler[i][1]).then(function (b) {
          bosalt(c);
          if (b.size <= SINIR || i === denemeler.length - 1) return b;
          return dene(i + 1);
        });
      }
      return dene(0).then(function (b) {
        if (src.close) src.close();
        return { blob: b, kucuk: kucuk };
      }, function (e) { if (src.close) src.close(); throw e; });
    });
  }

  // Sırayla hazırlar (düşük bellekli telefonlar için). onHer(sonuc|null) her fotoğrafta çağrılır.
  function fotolariHazirla(dosyalar, onHer) {
    return dosyalar.reduce(function (p, d) {
      return p.then(function () {
        return fotoHazirla(d).then(onHer, function () { onHer(null); });
      });
    }, Promise.resolve());
  }

  function tanima(surekli) {
    var r = new SR();
    r.lang = 'tr-TR'; r.interimResults = true; r.continuous = !!surekli; r.maxAlternatives = 1;
    return r;
  }

  // Tek seferlik dinleme (arama, dikte). onAra(metin, bitti). Başlayamazsa null döner.
  function dinle(onAra, onHata) {
    if (!SR) { onHata('Sesli kullanım için telefonda Chrome kullanın.'); return null; }
    var r = tanima(false), son = '';
    r.onresult = function (e) {
      son = '';
      for (var i = 0; i < e.results.length; i++) son += e.results[i][0].transcript;
      onAra(son, false);
    };
    r.onerror = function (e) { if (e.error !== 'aborted') onHata(tanimaHatasi(e.error)); };
    r.onend = function () { onAra(son, true); };
    try { r.start(); } catch (e) { onHata('Mikrofon başlatılamadı.'); return null; }
    return function () { try { r.stop(); } catch (e) {} };
  }

  // Ses kaydı + aynı anda yazıya çevirme.
  function sesKaydedici() {
    var kayit = null, akis = null, parcalar = [], basla = 0, yazi = '', tr = null, trBitti = null;
    var bitir = null, zaman = null, durdu = false, yeniden = 0, trKapali = false;

    function izleriKapat(s) { if (s) s.getTracks().forEach(function (t) { t.stop(); }); }

    function yaziyaCevir(onYazi) {
      if (!SR) return;
      var onceki = '';
      function bas() {
        tr = tanima(true);
        tr.onresult = function (e) {
          var ara = '';
          for (var i = 0; i < e.results.length; i++) ara += e.results[i][0].transcript + ' ';
          yazi = (onceki + ' ' + ara).trim();
          if (onYazi) onYazi(yazi);
        };
        tr.onerror = function (e) { if (KALICI[e.error]) trKapali = true; };
        tr.onend = function () {
          if (durdu || trKapali || yeniden >= 30) { tr = null; if (trBitti) trBitti(); return; }
          onceki = yazi; yeniden++;
          setTimeout(function () { if (!durdu) { try { bas(); } catch (e) { tr = null; } } }, 300);
        };
        try { tr.start(); } catch (e) { tr = null; }
      }
      bas();
    }

    return {
      baslat: function (onYazi, onOtomatikDur) {
        if (!destek.kayit) return Promise.reject(new Error('Bu tarayıcı ses kaydı yapamıyor. Telefonda Chrome kullanın.'));
        return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
          if (durdu) { izleriKapat(s); throw new Error('iptal'); }
          akis = s;
          try {
            var tip = window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : '';
            var ops = { audioBitsPerSecond: 24000 };
            if (tip) ops.mimeType = tip;
            kayit = new MediaRecorder(s, ops);
            kayit.ondataavailable = function (e) { if (e.data && e.data.size) parcalar.push(e.data); };
            kayit.onstop = function () { if (bitir) bitir(); };
            kayit.start(1000);
          } catch (e) { izleriKapat(s); akis = null; throw new Error('Ses kaydı başlatılamadı.'); }
          basla = Date.now();
          zaman = setTimeout(function () { if (onOtomatikDur) onOtomatikDur(); }, EN_FAZLA_SN * 1000);
          yaziyaCevir(onYazi);
        }, function (e) { throw new Error(mikrofonHatasi(e)); });
      },
      sure: function () { return basla ? Math.round((Date.now() - basla) / 1000) : 0; },
      durdur: function () {
        durdu = true;
        clearTimeout(zaman);
        var sure = basla ? Math.max(1, Math.round((Date.now() - basla) / 1000)) : 0;
        // Son söylenen kelimeler gelsin diye yazı çevirmenin bitmesini (en çok 1,5 sn) bekle
        var yaziHazir = new Promise(function (ok) {
          if (!tr) return ok();
          trBitti = ok; setTimeout(ok, 1500);
          try { tr.stop(); } catch (e) { ok(); }
        });
        var sesHazir = new Promise(function (ok) {
          bitir = function () { izleriKapat(akis); ok(); };
          if (kayit && kayit.state !== 'inactive') kayit.stop(); else bitir();
        });
        return Promise.all([yaziHazir, sesHazir]).then(function () {
          return { blob: new Blob(parcalar, { type: (kayit && kayit.mimeType) || 'audio/webm' }), sure: Math.min(sure, EN_FAZLA_SN), yazi: yazi };
        });
      },
      iptal: function () {
        durdu = true; clearTimeout(zaman); bitir = null;
        if (tr) { try { tr.abort(); } catch (e) {} }
        if (kayit && kayit.state !== 'inactive') { try { kayit.stop(); } catch (e) {} }
        izleriKapat(akis);
      }
    };
  }

  window.Medya = { destek: destek, fotoHazirla: fotoHazirla, fotolariHazirla: fotolariHazirla, dinle: dinle, sesKaydedici: sesKaydedici, EN_FAZLA_SN: EN_FAZLA_SN };
})();
