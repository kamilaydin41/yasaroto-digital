# Yaşar OTO — Dijital Servis Panosu v1.2.0

Saf HTML + CSS + JavaScript. React, Vite, npm paketi veya derleme adımı gerektirmez; Vercel'de statik site olarak yayınlanır.

## GitHub / Vercel
1. ZIP'i açın.
2. Bu klasörün içindeki dosyaları GitHub deposunun köküne yükleyin. `index.html` depo kökünde görünmelidir.
3. Vercel'de Framework Preset: **Other**; Build Command, Output Directory ve Install Command boş/override kapalı olmalıdır.
4. Yeni commit sonrasında Vercel otomatik deploy eder.

## Özellikler
- 16:9 Full HD pano, canlı tarih ve saniyeli saat.
- QR kod: https://www.yasaroto41.com/
- Tam ekran düğmesi.
- İzmit / Kocaeli için güncel sıcaklık, koşul, hissedilen sıcaklık ve rüzgâr.
- Hava verisi 20 dakikada bir yenilenir; bağlantı hatasında güvenli durum mesajı gösterilir.
- Hava kaynağı: Visual Crossing Weather. Kaynak bağlantısı hava panelinin içinde gösterilir. Anahtarsız ücretsiz erişim adil kullanım sınırlarına ve kaynak belirtme koşullarına tabidir.

## Dosyalar
- `index.html` — ana sayfa ve hava durumu paneli
- `style.css` — pano yerleşimi
- `app.js` — saat, tam ekran ve hava durumu entegrasyonu
- `assets/yasar-oto-pano.png` — pano görseli
- `assets/yasar-oto-qr.svg` — web sitesi QR kodu
