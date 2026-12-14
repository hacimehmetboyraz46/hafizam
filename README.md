# Hafızam

Aklınızda tutmanız gerekenleri (aracın yağ kodu, lastik ölçüsü, garanti belgesi…) fotoğraf ve sesli notla kaydedin, istediğiniz an yazarak ya da sesle arayıp bulun.

**Canlı site:** https://hacimehmetboyraz46.github.io/hafizam/ (GitHub Pages, `main` dalı)

## Neler yapar
- Google (Gmail) ile giriş; kayıtlar Firebase Firestore'da, `hafiza/{uid}/kayitlar` ve `hafiza/{uid}/dosyalar` altında, sadece sahibine açık.
- Kayıt: başlık, kategori (Araç, Ev, Sağlık, İş, Diğer), not (sesle yazdırılabilir), tarih, araçlarda km, fotoğraflar, sesli notlar (en fazla 3 dk, konuşma yazıya da çevrilir).
- Arama: Türkçe ek ve harf farklarını tanır ("aracımın yağı neydi" → "Aracın motor yağı"). Mikrofonla sesli arama.
- Fotoğraf ve sesler tarayıcıda küçültülüp Firestore'a konur (Firebase Storage gerekmez, ücretsiz kalır).
- Telefona "Ana ekrana ekle" ile uygulama gibi yüklenir.

## Firestore kuralı
Firebase konsolu › Firestore › Kurallar içine, mevcut kurallara dokunmadan ekleyin:
```
match /hafiza/{uid}/{belge=**} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
```

## Geliştirme
- Arama testleri: `node --test tests/*.test.js`
- Önizleme (deneme verisiyle, girişsiz): `python3 tools/onizleme-yap.py cikis.html`
- Arayüz testleri: `node tests/ui.spec.js cikis.html`
