const test = require('node:test');
const assert = require('node:assert/strict');
const { katla, kok, kelimeler, ara } = require('../js/arama.js');

const k = [
  { id: '1', baslik: 'Aracın motor yağı', not: 'Castrol Edge 5W-30, 4,5 litre. Filtre de değişti.', kategori: 'arac', tarih: '2026-03-12', km: 98400, sesYazi: '' },
  { id: '2', baslik: 'Şanzıman yağı', not: 'Mobil ATF 3309, sanayide Ahmet usta.', kategori: 'arac', tarih: '2025-01-03', km: null, sesYazi: '' },
  { id: '3', baslik: 'Lastik ölçüsü', not: '205/55 R16, kışlıklar depoda.', kategori: 'arac', tarih: '2024-10-20', km: null, sesYazi: '' },
  { id: '4', baslik: 'Çamaşır makinesi', not: 'Garanti belgesi mutfak çekmecesinde.', kategori: 'ev', tarih: '2025-06-01', km: null, sesYazi: 'servis numarası buzdolabının üstünde' },
];

test('katla', () => {
  assert.equal(katla('Aracın YAĞI!'), 'aracin yagi');
  assert.equal(katla('İŞÇİ Ölçü'), 'isci olcu');
});

test('kok eşleşmeleri', () => {
  assert.equal(kok('aracımın'), kok('araç'));
  assert.equal(kok('yağı'), kok('yağ'));
  assert.equal(kok('lastiğin'), kok('lastik'));
  assert.equal(kok('evin'), kok('ev'));
  assert.equal(kok('yag'), kok('yağ'));
});

test('kelimeler gereksizleri atar', () => {
  assert.equal(kelimeler('aracımın yağı neydi').length, 2);
  assert.deepEqual(kelimeler(''), []);
});

test('ara: konuşma dili sorgusu', () => {
  assert.equal(ara(k, 'aracımın yağı neydi')[0].baslik, 'Aracın motor yağı');
});

test('ara: tüm kelimeleri tutanlar varsa yarım eşleşenler gösterilmez', () => {
  assert.deepEqual(ara(k, 'aracımın yağı neydi').map(x => x.id), ['1', '2']);
  assert.equal(ara(k, 'lastik garanti').length, 2);
});

test('ara: aksansız yazım', () => {
  assert.equal(ara(k, 'yag').length, 2);
  assert.equal(ara(k, 'arac yagi')[0].id, '1');
});

test('ara: başka kategori ve ses yazısı', () => {
  assert.equal(ara(k, 'garanti')[0].kategori, 'ev');
  assert.equal(ara(k, 'servis numarası')[0].id, '4');
});

test('ara: boş sorgu tarihe göre sıralar, kategori süzer', () => {
  assert.deepEqual(ara(k, '').map(x => x.id), ['1', '4', '2', '3']);
  assert.equal(ara(k, '', 'ev').length, 1);
  assert.equal(ara(k, 'yağ', 'ev').length, 0);
});

test('ara: yağ, yakıtı öne geçirmez', () => {
  const y = k.concat([{ id: '5', baslik: 'Yakıt kartı', not: 'Opet kart şifresi kasada', kategori: 'arac', tarih: '2026-12-01', km: null, sesYazi: '' }]);
  assert.equal(ara(y, 'yağ')[0].id, '1');
  assert.ok(!ara(y, 'yağ').some(x => x.id === '5'));
  assert.equal(ara(y, 'yakıt')[0].id, '5');
});

test('ara: sadece gereksiz kelime boş sorgu sayılır', () => {
  assert.equal(kelimeler('neydi').length, 0);
});

test('ara: 5W30 yazımı 5W-30 ile eşleşir', () => {
  assert.equal(ara(k, '5w30')[0].id, '1');
});

test('ara: bulunamayan', () => {
  assert.equal(ara(k, 'pasaport').length, 0);
});
