/* Hafızam — fotoğraf küçültme, ses kaydı, konuşmayı yazıya çevirme. window.Medya */
(function () {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var destek = {
    konusma: !!SR,
    kayit: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder)
  };
  var EN_FAZLA_SN = 180, SINIR = 900 * 1024;

  function resimAc(file) {
    if (window.createImageBitmap) {
      return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () { return imgAc(file); });
    }
    return imgAc(file);
  }
  function imgAc(file) {
    return new Promise(function (ok, red) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { ok(im); };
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

  function fotoKucult(file) {
    return resimAc(file).then(function (src) {
      var denemeler = [[1600, 0.8], [1200, 0.6], [900, 0.5]];
      function dene(i) {
        return blobYap(ciz(src, denemeler[i][0]), denemeler[i][1]).then(function (b) {
          if (b.size <= SINIR || i === denemeler.length - 1) return b;
          return dene(i + 1);
        });
      }
      return dene(0);
    });
  }

  function kucukResim(file) {
    return resimAc(file).then(function (src) { return ciz(src, 240).toDataURL('image/jpeg', 0.7); });
  }

  function tanima(surekli) {
    var r = new SR();
    r.lang = 'tr-TR'; r.interimResults = true; r.continuous = !!surekli; r.maxAlternatives = 1;
    return r;
  }

  // Tek seferlik dinleme (arama, dikte). onAra(metin, bitti)
  function dinle(onAra, onHata) {
    if (!SR) { onHata('Sesli kullanım için telefonda Chrome kullanın.'); return function () {}; }
    var r = tanima(false), son = '';
    r.onresult = function (e) {
      son = '';
      for (var i = 0; i < e.results.length; i++) son += e.results[i][0].transcript;
      onAra(son, false);
    };
    r.onerror = function (e) {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') onHata('Mikrofon izni verilmedi.');
      else if (e.error === 'no-speech') onHata('Ses duyulmadı, tekrar deneyin.');
      else if (e.error !== 'aborted') onHata('Ses anlaşılamadı (' + e.error + ').');
    };
    r.onend = function () { onAra(son, true); };
    try { r.start(); } catch (e) { onHata('Mikrofon başlatılamadı.'); }
    return function () { try { r.stop(); } catch (e) {} };
  }

  // Ses kaydı + aynı anda yazıya çevirme.
  function sesKaydedici() {
    var kayit = null, akis = null, parcalar = [], basla = 0, yazi = '', tr = null, bitir = null, zaman = null, durdu = false;
    return {
      baslat: function (onYazi, onOtomatikDur) {
        if (!destek.kayit) return Promise.reject(new Error('Bu tarayıcı ses kaydı yapamıyor.'));
        return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
          akis = s;
          var tip = window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : '';
          var ops = { audioBitsPerSecond: 24000 };
          if (tip) ops.mimeType = tip;
          kayit = new MediaRecorder(s, ops);
          kayit.ondataavailable = function (e) { if (e.data && e.data.size) parcalar.push(e.data); };
          kayit.onstop = function () { if (bitir) bitir(); };
          kayit.start(1000);
          basla = Date.now();
          zaman = setTimeout(function () { if (onOtomatikDur) onOtomatikDur(); }, EN_FAZLA_SN * 1000);
          if (SR) {
            var onceki = '';
            var baslatTr = function () {
              tr = tanima(true);
              tr.onresult = function (e) {
                var ara = '';
                for (var i = 0; i < e.results.length; i++) ara += e.results[i][0].transcript + ' ';
                yazi = (onceki + ' ' + ara).trim();
                if (onYazi) onYazi(yazi);
              };
              tr.onend = function () { if (!durdu) { onceki = yazi; try { baslatTr(); } catch (e) {} } };
              tr.onerror = function () {};
              try { tr.start(); } catch (e) {}
            };
            baslatTr();
          }
        }).catch(function (e) {
          if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) throw new Error('Mikrofon izni verilmedi.');
          throw e;
        });
      },
      sure: function () { return basla ? Math.round((Date.now() - basla) / 1000) : 0; },
      durdur: function () {
        durdu = true;
        clearTimeout(zaman);
        if (tr) { try { tr.stop(); } catch (e) {} }
        return new Promise(function (ok) {
          var sure = Math.max(1, Math.round((Date.now() - basla) / 1000));
          bitir = function () {
            if (akis) akis.getTracks().forEach(function (t) { t.stop(); });
            ok({ blob: new Blob(parcalar, { type: (kayit && kayit.mimeType) || 'audio/webm' }), sure: Math.min(sure, EN_FAZLA_SN), yazi: yazi });
          };
          if (kayit && kayit.state !== 'inactive') kayit.stop(); else bitir();
        });
      },
      iptal: function () {
        durdu = true; clearTimeout(zaman);
        if (tr) { try { tr.abort(); } catch (e) {} }
        bitir = null;
        if (kayit && kayit.state !== 'inactive') { try { kayit.stop(); } catch (e) {} }
        if (akis) akis.getTracks().forEach(function (t) { t.stop(); });
      }
    };
  }

  window.Medya = { destek: destek, fotoKucult: fotoKucult, kucukResim: kucukResim, dinle: dinle, sesKaydedici: sesKaydedici, EN_FAZLA_SN: EN_FAZLA_SN };
})();
