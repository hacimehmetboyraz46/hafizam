const test = require('node:test');
const assert = require('node:assert/strict');
const T = require('../js/takvim.js');

test('ayHucreleri: pazartesi başlar, 7nin katı', () => {
  const h = T.ayHucreleri(2026, 11); // Aralık 2026, 1 Aralık salı
  assert.equal(h.length % 7, 0);
  assert.equal(h[0].tarih, null);
  assert.equal(h[1].tarih, '2026-12-01');
  assert.equal(h.filter(x => x.tarih).length, 31);
  const s = T.ayHucreleri(2026, 5); // Haziran 2026, 1 Haziran pazartesi
  assert.equal(s[0].tarih, '2026-06-01');
});

test('tarihEkle: ay sonu taşmaz', () => {
  assert.equal(T.tarihEkle('2026-01-31', 1), '2026-02-28');
  assert.equal(T.tarihEkle('2026-12-14', 6), '2027-06-14');
  assert.equal(T.tarihEkle('2028-02-29', 12), '2029-02-28');
});

test('takvimLinki: Google Takvim adresi, İstanbul saati, 30 dk', () => {
  const u = new URL(T.takvimLinki('Yağ değişimi', 'Castrol 5W-30', '2027-06-14', '09:00'));
  assert.equal(u.origin + u.pathname, 'https://calendar.google.com/calendar/render');
  assert.equal(u.searchParams.get('action'), 'TEMPLATE');
  assert.equal(u.searchParams.get('text'), 'Yağ değişimi');
  assert.equal(u.searchParams.get('dates'), '20270614T090000/20270614T093000');
  assert.equal(u.searchParams.get('ctz'), 'Europe/Istanbul');
  assert.match(u.searchParams.get('details'), /Castrol/);
});

test('yaklasanlar: bugünden itibaren, sıralı, sınırlı', () => {
  const k = [
    { id: 'a', hatirlat: { tarih: '2027-01-10', saat: '09:00' } },
    { id: 'b', hatirlat: { tarih: '2026-12-20', saat: '08:00' } },
    { id: 'c', hatirlat: { tarih: '2026-12-01', saat: '09:00' } },
    { id: 'd', hatirlat: null },
    { id: 'e', hatirlat: { tarih: '2027-09-01', saat: '09:00' } },
  ];
  assert.deepEqual(T.yaklasanlar(k, '2026-12-14', 60).map(x => x.id), ['b', 'a']);
});
