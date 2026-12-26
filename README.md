# Yaşar OTO Dijital Servis Panosu v1.2.5

## Vestel Smart TV uyumluluk düzeltmesi

Bu sürümde mevcut pano tasarımı korunarak tarih/saat ve hava durumu JavaScript kodu eski Smart TV tarayıcılarıyla daha uyumlu hale getirildi.

### Yapılan değişiklikler
- Tarih ve saat kodu ES5 uyumlu hale getirildi.
- `Intl.DateTimeFormat` bağımlılığı kaldırıldı.
- Türkiye saati sabit UTC+3 olarak hesaplanıyor.
- Saat ilk sayfa açılışında hemen gösteriliyor ve saniyede bir yenileniyor.
- Hava durumu için `fetch`, `async/await`, template string, optional chaining ve `AbortSignal.timeout` yerine `XMLHttpRequest` kullanılıyor.
- Hava durumu başarısız olsa bile tarih ve saat çalışmaya devam ediyor.
- Tam ekran özelliği desteklenmeyen TV'lerde hata vermeyecek şekilde korumalı hale getirildi.
- CSS ve JavaScript dosyalarına `v=1.2.4` önbellek sürümü eklendi.

## Vercel'e yükleme
1. ZIP dosyasını açın.
2. İçindeki `yasar-oto-v1.2.3` klasörünün içindeki tüm dosyaları GitHub deposunun köküne yükleyin.
3. `index.html`, `app.js`, `style.css` ve `assets` klasörünün birlikte güncellendiğinden emin olun.
4. Commit/push yapın ve Vercel deploy işleminin tamamlanmasını bekleyin.
5. Vestel TV tarayıcısında pano adresini yeniden açın. Mümkünse tarayıcı önbelleğini temizleyin veya sayfayı kapatıp yeniden açın.

## Test notu
Saat/tarih internet gerektirmeden çalışır; ancak televizyonun sistem saati doğru olmalıdır. Bu sürüm hava durumu servisine mevcut projedeki Visual Crossing adresi üzerinden bağlanmayı sürdürür. Gerçek Vestel modelinde test edilmelidir.


## v1.2.5 ekran okunabilirliği
Tarih ve saat yazıları büyütüldü. Vestel gibi eski Smart TV tarayıcılarında daha tutarlı sonuç için sabit piksel değerleri kullanıldı; pano üst bilgi panelinin genişliği de artırıldı. Tasarımın geri kalanı korunmuştur.
