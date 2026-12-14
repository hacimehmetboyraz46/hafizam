/* Hafızam — takvim ve hatırlatma hesapları. Tarayıcıda window.Takvim, Node'da module.exports. */
(function () {
  function iki(n) { return String(n).padStart(2, '0'); }
  function yaz(y, m0, g) { return y + '-' + iki(m0 + 1) + '-' + iki(g); }
  function ayGunSayisi(y, m0) { return new Date(Date.UTC(y, m0 + 1, 0)).getUTCDate(); }

  // Ay görünümü: pazartesiden başlayan haftalar; boş hücrelerde tarih null
  function ayHucreleri(y, m0) {
    var bos = (new Date(Date.UTC(y, m0, 1)).getUTCDay() + 6) % 7, n = ayGunSayisi(y, m0), h = [];
    for (var i = 0; i < bos; i++) h.push({ tarih: null, gun: 0 });
    for (var g = 1; g <= n; g++) h.push({ tarih: yaz(y, m0, g), gun: g });
    while (h.length % 7) h.push({ tarih: null, gun: 0 });
    return h;
  }

  // 'YYYY-MM-DD' + ay sayısı; ayın son günü taşmaz (31 Ocak + 1 ay = 28 Şubat)
  function tarihEkle(t, ay) {
    var p = t.split('-').map(Number), top = p[0] * 12 + (p[1] - 1) + ay;
    var y = Math.floor(top / 12), m0 = top % 12;
    return yaz(y, m0, Math.min(p[2], ayGunSayisi(y, m0)));
  }

  function takvimLinki(baslik, not, tarih, saat) {
    var s = (saat || '09:00').split(':').map(Number), d = tarih.replace(/-/g, '');
    var bitDk = s[0] * 60 + s[1] + 30, bitis = Math.min(bitDk, 23 * 60 + 59);
    var bas = d + 'T' + iki(s[0]) + iki(s[1]) + '00', son = d + 'T' + iki(Math.floor(bitis / 60)) + iki(bitis % 60) + '00';
    var q = [['action', 'TEMPLATE'], ['text', baslik], ['dates', bas + '/' + son], ['ctz', 'Europe/Istanbul'],
      ['details', (not ? not + '\n\n' : '') + 'Hafızam hatırlatması']];
    return 'https://calendar.google.com/calendar/render?' + q.map(function (x) {
      return x[0] + '=' + encodeURIComponent(x[1]);
    }).join('&');
  }

  // bugünden (dahil) itibaren gun gün içindeki hatırlatmalar, en yakını önce
  function yaklasanlar(kayitlar, bugun, gun) {
    var p = bugun.split('-').map(Number);
    var d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + (gun || 30)));
    var sinir = yaz(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
    return (kayitlar || []).filter(function (k) {
      return k.hatirlat && k.hatirlat.tarih >= bugun && k.hatirlat.tarih <= sinir;
    }).sort(function (a, b) {
      var x = a.hatirlat.tarih + a.hatirlat.saat, y = b.hatirlat.tarih + b.hatirlat.saat;
      return x < y ? -1 : x > y ? 1 : 0;
    });
  }

  var api = { ayHucreleri: ayHucreleri, tarihEkle: tarihEkle, takvimLinki: takvimLinki, yaklasanlar: yaklasanlar };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.Takvim = api;
})();
