# Asia Minor Web Sitesi

**Ders:** BLM2537 - Ağ Tabanlı Programlamaya Giriş

**Konu:** Fransız-Türk progresif rock grubu **Asia Minor** için hazırlanmış tanıtım ve dinleyici web sitesi.

Bu proje, grubun tarihçesini, diskografisini, konser geçmişini ve grup üyelerini tek bir merkezde toplamak; aynı zamanda ziyaretçilerin iletişim formu, etkileşimli araçlar ve favori albüm listesi üzerinden siteyle etkileşime geçebilmesini sağlamak amacıyla HTML, CSS ve JavaScript kullanılarak geliştirilmiştir.

---

## Nasıl Çalıştırılır?

Proje ek bir kütüphane, kurulum veya sunucu gerektirmez:

1. Depoyu bilgisayarınıza indirin veya klonlayın.
2. Proje klasörünü **VS Code** ile açın.
3. **Live Server** eklentisi ile 'anasayfa.html' dosyasına sağ tıklayıp **"Open with Live Server"** seçeneğine tıklayın *(alternatif olarak 'anasayfa.html' dosyasını doğrudan tarayıcıda açabilirsiniz)*.

---

## Dosya Yapısı ve Sayfalar
* 'anasayfa.html' - Karşılama alanı, *Stamina* albüm duyurusu ve beğeni butonu, günlük dinleme sayacı, favori parça yer değiştirme aracı ve JavaScript doğrulamalı iletişim formu (Fan Mail).
* 'ahakkimizda.html' - Grubun Türkçeye çevrilmiş biyografisi ve *Stamina* albümü hakkında ilk yorumlar.
* 'albumler.html' - JavaScript ile dinamik oluşturulan diskografi kartları ve 'localStorage' destekli favori albüm ekleme, listeleme, sıralama (Yukarı Taşı) ve silme sistemi.
* 'konserler.html' - JavaScript ile dinamik doldurulan konser takvimi tablosu.
* 'galeri.html' - CSS Grid yapısıyla hazırlanmış grup amblemi, logo ve grup üyeleri galerisi.
* 'css/stil.css' - Renk değişkenleri (':root'), Flexbox, CSS Grid, geçiş efektleri ve mobil uyumluluk ('@media') stilleri.
* 'js/uygulama.js' - Tüm DOM işlemleri, tıklama olayları, form doğrulama, dinamik içerik üretimi ve 'localStorage' yönetimi.

---

## 9 Haftalık Gelişim Süreci ve Plan Güncellemeleri

Dönem başında hazırlanan 9 haftalık plan genel olarak takip edilmiş, ancak bazı haftalarda zaman kısıtı ve ders akışına uyum nedeniyle gecikmeler ve düzenlemeler yaşanmıştır. Tüm eksikler takip eden haftalarda telafi edilerek dönem sonunda planlanan tüm isterler tamamlanmıştır:

* **1. Hafta:** Temel HTML5 iskeleti 3 sayfa ('anasayfa.html', 'ahakkimizda.html', 'albumler.html') ile kuruldu. Planda 1. haftada yer alan 'konserler.html' ve 'galeri.html' sayfalarının eklenmesi 3. haftaya aktarıldı.
* **2. Hafta:** 'css/stil.css' bağlandı; renk paleti, Flexbox düzeni ve '@media' ile temel mobil uyumluluk tamamlandı.
* **3. Hafta *(Gecikmeli/Telafi)*:** 3. hafta geliştirmesi ve videosu kendi haftasında yetiştirilemedi; 4. hafta teslim gününde 3. hafta içeriği (CSS Grid, tablo stilleri, geçiş efektleri ve eksik kalan 'konserler.html' ile 'galeri.html' sayfaları) ayrı olarak tamamlanıp GitHub'a ve Drive'a yüklendi.
* **4. Hafta *(Plan Güncellemesi)*:** 3. haftanın telafisinin hemen ardından tamamlandı. Başlangıç planında yalnızca CSS düzenlemeleri yer alırken, ders akışında JavaScript'e geçilmesiyle uyumlu olarak 'js/uygulama.js' bağlantısı ve temel değişken/konsol çalışmaları bu haftaya çekildi.
* **5. Hafta:** DOM erişimi ve tıklama olayları (tanıtım yazısı değiştirme, günlük dinleme sayacı, favori parça aktarma/yer değiştirme) eklendi.
* **6. Hafta:** Ana sayfadaki iletişim formu için JavaScript doğrulama (boş alan ve e-posta format kontrolü) tamamlandı.
* **7. Hafta:** Albüm ve konser verileri JavaScript dizileri üzerinden dinamik hale getirildi; ana sayfa ve albümler sayfasının görsel tasarımı yenilendi. *(Not: Kaydın birkaç kez yeniden alınması nedeniyle bu haftanın videosu  teslim saatinden yaklaşık 15 dakika sonra yüklenebilmiştir; ilgili haftanın kod geliştirmeleri zamanında tamamlanmıştır.)*
* **8. Hafta:** 'localStorage' kullanılarak favori albüm ekleme ve listeleme özellikleri eklendi.
* **9. Hafta:** 'localStorage' üzerinde güncelleme (Yukarı Taşı) ve silme ('splice') işlemleri tamamlandı; ilk haftalardan beri İngilizce kalan 'ahakkimizda.html' sayfası Türkçeye çevrilip *Stamina* yorumlarıyla güncellendi, tüm sayfalarda başlık bütünlüğü sağlandı.




