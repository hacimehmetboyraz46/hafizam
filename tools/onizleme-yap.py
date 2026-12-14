#!/usr/bin/env python3
"""Deneme verili tek dosya önizleme üretir: python3 tools/onizleme-yap.py cikis.html"""
import re, sys, pathlib
kok = pathlib.Path(__file__).resolve().parent.parent
h = (kok / 'index.html').read_text(encoding='utf-8')
def js(ad): return '<script>\n' + (kok / 'js' / ad).read_text(encoding='utf-8').replace('</script', '<\\/script') + '\n</script>'
h = re.sub(r'<!--VERI:BASLA-->.*?<!--VERI:BITIS-->', lambda m: js('veri-demo.js'), h, flags=re.S)
for ad in ['arama.js', 'takvim.js', 'medya.js', 'uygulama.js']:
    h = h.replace('<script src="js/%s"></script>' % ad, js(ad))
h = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n?', '', h)
h = h.replace('<title>Hafızam</title>', '<title>Hafızam Önizleme</title>\n<meta name="claude:search" content="Hafızam uygulamasının deneme verili önizlemesi. Notları fotoğraf ve sesli notla saklayıp arama çubuğu veya mikrofonla bulmaya yarayan koyu lacivert bir hafıza defteri. Alt menüde Ara, Kategoriler, yeni kayıt, Son eklenen ve Ayarlar bulunur.">')
assert 'src="js/' not in h and 'gstatic.com/firebasejs' not in h
pathlib.Path(sys.argv[1]).write_text(h, encoding='utf-8')
print('yazıldı', sys.argv[1], len(h), 'bayt')
