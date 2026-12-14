/* Hafızam — veri katmanı: Google ile giriş + Firestore (hafiza/{uid}/...). window.Veri */
(function () {
  var cfg = { apiKey: "AIzaSyDC-4NoJrwS4Au9L8-XjhT8y3cPCr-Et8E", authDomain: "cuzdanim-12c1e.firebaseapp.com", projectId: "cuzdanim-12c1e", storageBucket: "cuzdanim-12c1e.firebasestorage.app", messagingSenderId: "350132607244", appId: "1:350132607244:web:fcf1615584d9eaea975129" };
  var auth = null, db = null, uid = null;
  try {
    firebase.initializeApp(cfg);
    auth = firebase.auth(); auth.languageCode = 'tr';
    db = firebase.firestore();
    db.enablePersistence({ synchronizeTabs: true }).catch(function () {});
  } catch (e) { console.error(e); }

  function kok() { return db.collection('hafiza').doc(uid); }
  function kayitlar() { return kok().collection('kayitlar'); }
  function dosyalar() { return kok().collection('dosyalar'); }

  function hataMetni(e) {
    var c = (e && e.code) || '';
    if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') return '';
    if (c === 'auth/unauthorized-domain') return 'Bu site Firebase\'de izinli değil.';
    if (c === 'auth/network-request-failed') return 'İnternet bağlantısı yok.';
    if (c === 'permission-denied') return 'Kayıt izni yok (Firestore kuralı eksik).';
    return 'İşlem yapılamadı (' + (c || 'hata') + ').';
  }

  var Veri = {
    demo: false,
    hataMetni: hataMetni,
    baslat: function (cb) {
      if (!auth) { cb(null); return; }
      auth.getRedirectResult().catch(function () {});
      auth.onAuthStateChanged(function (u) {
        uid = u ? u.uid : null;
        cb(u ? { ad: u.displayName || '', eposta: u.email || '', foto: u.photoURL || '' } : null);
      });
    },
    girisYap: function () {
      if (!auth) return Promise.reject({ code: 'auth/network-request-failed' });
      var p = new firebase.auth.GoogleAuthProvider();
      p.setCustomParameters({ prompt: 'select_account' });
      return auth.signInWithPopup(p).catch(function (e) {
        var c = e && e.code;
        if (c === 'auth/popup-blocked' || c === 'auth/operation-not-supported-in-this-environment') return auth.signInWithRedirect(p);
        throw e;
      });
    },
    cikisYap: function () { return auth.signOut(); },
    kayitlariDinle: function (cb, hata) {
      return kayitlar().onSnapshot(function (snap) {
        cb(snap.docs.map(function (d) { var x = d.data(); x.id = d.id; return x; }));
      }, function (e) { if (hata) hata(e); });
    },
    // Kategori listesi: hafiza/{uid}/ayarlar/kategoriler { liste: [{id, ad}] }; yoksa cb(null)
    kategorileriDinle: function (cb) {
      return kok().collection('ayarlar').doc('kategoriler').onSnapshot(function (d) {
        var x = d.exists ? d.data() : null;
        cb(x && Array.isArray(x.liste) ? x.liste : null);
      }, function () { cb(null); });
    },
    kategorileriKaydet: function (liste) {
      return kok().collection('ayarlar').doc('kategoriler').set({ liste: liste, guncelleme: Date.now() });
    },
    yeniDosyaId: function () { return dosyalar().doc().id; },
    // Dosyaları ve kaydı yazar. Yazılar telefonda hemen sıraya alınır (internet yoksa sonra gider);
    // dönen söz sıraya alınınca çözülür, .sunucu ise sunucu onaylayınca.
    kaydet: function (k, yeniDosyalar) {
      var x = JSON.parse(JSON.stringify(k));
      var id = x.id || kayitlar().doc().id; delete x.id;
      x.guncelleme = Date.now();
      if (!x.olusturma) x.olusturma = x.guncelleme;
      return Promise.all((yeniDosyalar || []).map(function (d) {
        return d.blob.arrayBuffer().then(function (buf) { return { d: d, buf: buf }; });
      })).then(function (hazir) {
        var yazilar = hazir.map(function (h) {
          return dosyalar().doc(h.d.id).set({
            tur: h.d.tur, mime: h.d.blob.type || '', boyut: h.d.blob.size, olusturma: Date.now(),
            veri: firebase.firestore.Blob.fromUint8Array(new Uint8Array(h.buf))
          });
        });
        yazilar.push(kayitlar().doc(id).set(x));
        return { id: id, sunucu: Promise.all(yazilar) };
      });
    },
    kayitSil: function (id) {
      return kayitlar().doc(id).get().then(function (d) {
        var x = d.data() || {};
        var ids = (x.fotolar || []).concat(x.sesler || []).map(function (f) { return f.id; });
        return Promise.all(ids.map(Veri.dosyaSil));
      }).then(function () { return kayitlar().doc(id).delete(); });
    },
    dosyaGetir: function (id) {
      return dosyalar().doc(id).get().then(function (d) {
        var x = d.data();
        if (!x) throw new Error('Dosya bulunamadı');
        return new Blob([x.veri.toUint8Array()], { type: x.mime });
      });
    },
    dosyaSil: function (id) { return dosyalar().doc(id).delete().catch(function () {}); }
  };
  window.Veri = Veri;
})();
