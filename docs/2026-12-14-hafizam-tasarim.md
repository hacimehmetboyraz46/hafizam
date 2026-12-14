# Hafızam — kısa tasarım (2026-12-14)

## Amaç
Akılda tutulması gereken her şeyi (aracın yağ kodu, lastik ölçüsü, ev/iş bilgileri…) kaydedip
istenen an **arayıp bulmak**. Bildirim/hatırlatma çaldırmak amaç değil (kullanıcı kararı).

## Hedefler
- Google (Gmail) ile giriş; her kullanıcı yalnız kendi kayıtlarını görür.
- Kayıt: başlık, not, kategori, tarih, isteğe bağlı km; **fotoğraf** ve **ses kaydı** eklenebilir.
- Ana ekran = büyük arama çubuğu + mikrofonla sesli arama ("aracımın yağı neydi").
- Ses kaydı yapılırken konuşma yazıya da çevrilir → sesli notlar da aramada çıkar.
- Kategoriler: Araç, Ev, Sağlık, İş, Diğer (renkli çipler).
- Modern tasarım (altın oran ölçüleri, açık/koyu tema), telefona yüklenebilir (PWA simgesi).

## Hedef dışı
- Zamanı gelince telefon bildirimi / takvim entegrasyonu (ileride istenirse eklenir).
- Paylaşım, birden çok kullanıcının ortak defteri.

## Kısıtlar
- Ücretsiz kalmalı: Firebase Storage ücretli plan istediği için dosyalar Storage'a değil,
  sıkıştırılıp Firestore'a konur (foto ~150–250 KB WebP/JPEG; ses Opus/WebM ~16 kbps,
  kayıt başına en fazla ~2 dk; 1 MB belge sınırını aşan veri parçalara bölünür).
- Mevcut Firebase projesi `cuzdanim-12c1e` kullanılır; Cüzdanım ve Veresiye kuralları bozulmaz.
- Barındırma: GitHub Pages (tek index.html, Veresiye Defteri ile aynı yapı).

## Yaklaşımlar
1. **Firebase (Auth + Firestore) + GitHub Pages, dosyalar Firestore'da** — seçildi. Ücretsiz,
   Veresiye'de denenmiş altyapı, kullanıcı hiçbir şey kurmaz.
2. Firebase Storage ile dosya — Blaze (ücretli) plan gerektirir, elendi.
3. Kullanıcının Google Drive'ına dosya — saatlik token yenileme ve ek izin ekranı karmaşası, elendi.

## Yapımcıya kalanlar
- Veri yolu: `hafiza/{uid}/kayitlar` (+ `hafiza/{uid}/dosyalar` parçaları). Firestore kuralına
  `hafiza/{uid}/{doc=**}` için `request.auth.uid == uid` satırı eklenmeli (konsoldan).
- Arama: istemcide, Türkçe harf katlamalı (ı/i, ş/s…) ve "aracımın" → "araç" gibi basit kök eşleştirme.
- Sesle arama ve konuşmayı yazıya çevirme: tarayıcının Web Speech API'si (Chrome, tr-TR).
- Görünüm: kullanıcının seçeceği taslak (A Gece Mavisi / B Beyaz Kâğıt / C Grafit ve Mercan).
- Önizleme: giriş gerektirmeyen, deneme verili önizleme sayfası; her güncellemede link verilir.
