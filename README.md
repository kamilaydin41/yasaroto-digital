# Yaşar OTO — Dijital Servis Panosu v1.1.0

Bu sürüm **saf HTML + CSS + JavaScript** olarak hazırlanmıştır. React, Vite, npm paketi veya derleme adımı gerektirmez. Bu nedenle Vercel'e statik site olarak doğrudan yayınlanır.

## GitHub'a yükleme

1. ZIP'i açın.
2. `yasar-oto-dijital-ekran` klasörünün **içindeki** `index.html`, `style.css`, `app.js` ve `assets` klasörünü GitHub deposunun köküne yükleyin.
3. `index.html` dosyası repository ana sayfasında görünmelidir; projeyi bir alt klasör içinde bırakmayın.

## Vercel ayarları

GitHub deposunu Vercel'de **Add New → Project** ile içe aktarın.

- Framework Preset: **Other**
- Root Directory: `./` (repository kökü)
- Build Command: **Override kapalı / boş**
- Output Directory: **Override kapalı / boş** (site dosyaları kökten sunulur)
- Install Command: **boş**

Sonra Deploy'a basın. Bu sürümde `npm install` veya `npm run build` çalıştırılmamalıdır.

## Özellikler

- Saat ve tarih her saniye cihazın yerel saatine göre güncellenir.
- QR kod gerçek QR standardında üretilmiştir ve `https://www.yasaroto41.com/` adresini açar.
- QR görseline tıklamak da web sitesini yeni sekmede açar.
- Tam ekran düğmesi vardır.
- 16:9 pano oranı korunur.

## Dosyalar

- `index.html` — ana sayfa
- `style.css` — pano yerleşimi
- `app.js` — canlı saat/tarih ve tam ekran davranışı
- `assets/yasar-oto-pano.png` — pano görseli
- `assets/yasar-oto-qr.svg` — çalışan web sitesi QR kodu
