# orangegoat Deluxe — fikir listesi

"build" denince yapılacaklar. Numarayla seçilebilir (ör. "build 1, 7, 15") veya "build hepsi".

## Sırada (kullanıcı seçti, 2026-11-14)
7–15, 17–21, 23–53 — v2.1’de yapıldı (2026-11-14).
Sırada (2026-11-15): 56, 58, 59, 60, 63, 64, 65, 66, 67, 70. Yeni sekme planı 71–80 onaylandı ve sırada (80 kullanıcı kararıyla değiştirildi).
(18: renk körlüğü seçeneği hariç. 22, 27’nin içinde.)


## Veri ve tahmin
1. **[yapıldı v2.33]** Geçmiş bilançoları tarihli saklama → değer sinyalinin (kâr verimi, defter değeri) de test edilmesi
2. **[yapıldı v2.32]** Temettüye göre düzeltilmiş fiyatlar (BIST getirilerinin doğru ölçülmesi)
3. **[zaten vardı]** TCMB Piyasa Katılımcıları Anketi ile mevduat faizi ve kur beklentisinin her ay otomatik güncellenmesi
4. **[zaten vardı]** Kişisel tahmin karnesi: her fon için "o gün ne tahmin edildi, ne oldu" kaydı
5. **[zaten vardı]** Piyasa rejimi tespiti (sakin / çalkantılı dönem) ile risk bantlarının ve sinyal ağırlıklarının döneme göre ayarlanması
6. **[zaten vardı]** Aracı kurum hedef fiyatları ve konsensüs ile model tahmininin yan yana gösterilmesi

## Arayüz ve kullanım
7. **[yapıldı v2.1]** Ana ekranda "Bugün ne yapmalıyım?" kartı (vadesi dolan mevduat, hedefe ulaşan hisse, atıl nakit tek listede)
8. **[yapıldı v2.1]** Her rakamın yanında sözlüğe bağlanan küçük "?"
9. **[yapıldı v2.1]** Telefon için kart görünümü ve alttan açılan menü
10. **[yapıldı v2.1]** "Basit / Uzman" görünüm anahtarı
11. **[yapıldı v2.1]** Gün sonu piyasa notu (endeksler, kur, en çok yükselen/düşen, fonların günlük değişimi)
12. **[yapıldı v2.1]** Her fon için aylık "factsheet" PDF'i (tek sayfa, Wall Street fon bülteni biçiminde)
13. **[yapıldı v2.1]** Kâr/zarar ısı haritası
14. **[yapıldı v2.1]** Uygulama açıldığında vade, hedef ve zarar-kes uyarıları
15. **[yapıldı v2.1]** Etkileşimli senaryo kaydırıcıları ("dolar %20 artarsa", "faiz 5 puan düşerse" → fon değeri anında)
16. **[yapıldı v2.32]** Hedef tabanlı plan ("2 yılda 1 milyon TL": ulaşma olasılığı ve gereken aylık ekleme)

## Estetik
17. **[yapıldı v2.1]** Yazı sistemi: metinler tek bir sade yazı tipinde (ör. IBM Plex Sans / Inter), yalnızca rakamlar eşit genişlikli (tabular) mono; şu an kalem adları da mono
18. **[yapıldı v2.1]** Rakam hiyerarşisi: ana tutar büyük ve koyu, USD karşılığı küçük ve soluk; yeşil/kırmızı yalnızca değişimde
19. **[yapıldı v2.1]** Kutu içinde kutu yerine ince ayraçlar; 8 piksellik ızgara ile tutarlı boşluklar; panellerde daha fazla nefes alanı
20. **[yapıldı v2.1]** Tek grafik dili: aynı eksen, ızgara ve renkler; üzerine gelince artı imleçli ipucu; uç değer etiketleri; çakışan etiketlerin düzeltilmesi (fan grafiğindeki 290k/300k gibi)
21. **[yapıldı v2.1]** Varlık türü renkleri ve simgeleri: hisse, fon, altın, döviz, mevduat, VİOP her yerde aynı renk ve küçük çizgi simgeyle
22. **[zaten vardı]** Yeni tema "Private Banking": lacivert ve krem, ince altın vurgu, başlıklarda zarif serif; mevcut Paper / Slate / Terminal / Mono korunur
23. **[yapıldı v2.1]** Akıcılık: "Yükleniyor…" yerine iskelet yükleme, değişen rakamlarda yumuşak geçiş, panelin kayarak açılması, sade bildirim balonları
24. **[yapıldı v2.1]** Marka: orangegoat için küçük bir keçi logosu, turuncu vurgu rengi, uyumlu favicon ve uygulama simgesi; üst çubuğun sadeleştirilmesi
25. **[yapıldı v2.1]** Boş durumlar: fon yokken, veri gelmemişken kısa yönlendirme ve tek tıkla başlama düğmesi
26. **[yapıldı v2.1]** PDF ve Word raporlarının uygulamayla aynı tasarım dilinde olması (aynı renk, yazı tipi, grafik stili)
27. **[yapıldı v2.1]** Kullanıcı kararı (2026-11-14): "Private Banking" ve "Bloomberg Terminal" temaları birlikte, Ayarlar'dan seçilebilir; daha özelleştirilebilir görünüm (vurgu rengi, yazı tipi, yoğunluk / satır aralığı, köşe yuvarlaklığı, rakam boyutu). Mevcut temalar korunur. 22. madde bunun içine alınır.

## Enstrümanlar ve öngörüler (2026-11-14)
28. **[yapıldı v2.1]** VİOP öngörüleri daha net ve detaylı: her sözleşme için beklenen uzlaşma fiyatı ve aralığı, vadeye kadar senaryolar (iyi / orta / kötü), teminat tamamlama çağrısı olasılığı ve hangi fiyatta geleceği, kaldıraçlı getiri (teminata göre), başabaş fiyatı, taşıma maliyeti (spot–vadeli farkı, ima edilen faiz), vade devri maliyeti, sade dille özet cümle
29. **[yapıldı v2.1]** Emtialar: petrol (Brent, WTI), gümüş, altın (ons ve gram), bakır, platin, paladyum, doğalgaz ve diğerleri; fiyat, grafik, istatistik, öngörü, fona eklenebilme (TL karşılığıyla)
30. **[yapıldı v2.1]** Emtia fonları: TEFAS kıymetli maden / emtia fonları ve borsada işlem gören altın-gümüş fonları; listede görülebilir, karşılaştırılabilir, fona eklenebilir
31. **[yapıldı v2.1]** Her enstrüman için ayrı ROI öngörüsü: 1 ay / 3 ay / 6 ay / 1 yıl ve tutma süresi sonu için beklenen getiri, aralık, mevduata göre fark; hem fon içinde hem enstrüman sayfasında
32. **[yapıldı v2.1]** Fon kartının sonunda hem kırılımlı (her kalem ayrı: değer, getiri, öngörü) hem konsolide (fonun tamamı: değer, beklenen getiri, aralık, mevduata göre) durum. Kullanıcı: kırılımda her enstrüman ayrı ayrı gösterilsin

## Fon içi kırılım (kullanıcı seçti)
33. **[yapıldı v2.1]** Varlık sınıfı kırılımı: hisse, fon, emtia, döviz, mevduat, VİOP — ağırlık, değer, getiri, öngörü
34. **[yapıldı v2.1]** Gizli döviz riski: ABD hissesi, altın, USD mevduat ve dolar bazlı VİOP dahil gerçek TL / USD dağılımı
35. **[yapıldı v2.1]** Risk katkısı: her kalemin ağırlığı ile fonun riskine katkısı yan yana (ör. %16 ağırlık, %55 risk)
36. **[yapıldı v2.1]** Getiri katkısı (attribution): toplam getirinin hangi kalemden, varlık sınıfından ve kurdan geldiği; şelale grafik
37. **[yapıldı v2.1]** Vade merdiveni: mevduat vadeleri ve VİOP vade tarihleri takvim üzerinde, hangi ay ne kadar paranın serbest kalacağı
38. **[yapıldı v2.1]** Yoğunlaşma: en büyük 5 kalemin payı, sektör dağılımı, tek kaleme bağımlılık uyarısı
39. **[yapıldı v2.1]** Faktör maruziyeti: BIST betası, dolar, emtia ve faiz duyarlılığı tek tabloda
40. **[yapıldı v2.1]** Likidite: kalemlerin kaç günde nakde dönebileceği (düşük likidite, vadeli mevduat kırma, VİOP)

## Yatırım iyileştirici motor (kullanıcı seçti)
41. **[yapıldı v2.1]** Optimizasyon: beklenen getiri ile risk arasında en iyi dağılım (ortalama-varyans ve risk paritesi), kalem başına üst sınır gibi kısıtlarla; bugünkü dağılıma göre “ne alınmalı, ne satılmalı”
42. **[yapıldı v2.1]** Maliyet ve vergi farkındalığı: komisyon, BSMV, stopaj ve alış-satış farkı hesaba katılarak yalnızca maliyetini çıkaran değişikliklerin önerilmesi
43. **[yapıldı v2.1]** Yeniden dengeleme bantları: hedef ağırlıktan belirli bir oranda sapınca uyarı ve tek tıkla düzeltme planı
44. **[yapıldı v2.1]** Riskten korunma (hedge) önerileri: BIST riskine karşı endeks vadeli kısa pozisyon, kur riskine karşı dolar vadeli; ne kadar sözleşme gerektiği ve maliyeti
45. **[yapıldı v2.1]** Mevduat merdiveni optimizasyonu: nakit ihtiyacı ve faiz eğrisine göre vadelerin bölünmesi
46. **[yapıldı v2.1]** Atıl nakit süpürme: belirli tutarın üstündeki nakdin otomatik olarak mevduat / para piyasası fonu önerisi
47. **[yapıldı v2.1]** Stres dayanımlı öneri: önerilen değişikliğin kötü senaryolarda (kur şoku, endeks düşüşü) fonu daha kötüye götürmediğinin kontrolü
48. **[yapıldı v2.1]** Önce / sonra karşılaştırması: önerinin uygulanmasıyla beklenen getiri, risk, VaR ve mevduata göre farkın yan yana gösterilmesi
49. **[yapıldı v2.1]** “Neden?” açıklaması: her önerinin hangi sinyale, hangi riske ve hangi geçmiş isabet oranına dayandığının sade dille yazılması
50. **[yapıldı v2.1]** Hedefe göre motor: kullanıcının hedefi (ör. mevduatı yenmek, sermayeyi korumak, dolar bazında büyümek) seçilerek önerilerin buna göre değişmesi

## Kayıt düzeltme, para ve toplam varlık (2026-11-14)
51. **[yapıldı v2.1]** Kalem bazında geriye etkili düzeltme, her yerden kolay erişimle. Mevcut “Fon içeriği → Düzenle / Kaldır” (2026-11-13'te yayında) genişletilecek: fon kartındaki ve enstrüman sayfasındaki her kalemde Düzenle / Kaldır; yanlış eklenen VİOP'u hiç etki doğurmamış gibi silme; Midas vb. rapordan çekilen alımların tarih, adet, fiyat, komisyon düzeltmesi; mevduat vadesi, faiz, başlangıç tarihi düzeltmesi; değişiklik geçmişi (ne, ne zaman, eski → yeni) ve geri alma
52. **[yapıldı v2.1]** Fonda “Para ekle” kaldırılacak: bir işlem girildiğinde o paranın zaten var olduğu kabul edilir (alım tutarı fona otomatik giriş sayılır, “yetersiz nakit” uyarısı çıkmaz); satış ve vade sonu paraları fon içinde nakit olarak kalır
53. **[yapıldı v2.1]** Ana sayfada toplam varlık: bütün fonlar + fon dışı vadesiz mevduat birlikte; kırılım hisse / fon / emtia / mevduat / döviz / VİOP / nakit; her satır hem TL hem USD; ana sayfada “Para ekle” ile vadesiz mevduattaki (TL veya döviz) varlığın kaydedilmesi, düzenlenmesi ve silinmesi

## Yapay zekâ asistanı — sonraki sürüme ertelendi (kullanıcı kararı, 2026-11-14)
54. **[iptal — kullanıcı kararı 2026-11-16]** Claude'a bağlı sohbet penceresi: uygulamanın kullanımı ve yatırım aksiyonları hakkında soru-cevap, Türkçe, akışlı (yazarken görünen) yanıt.
    - Bağlantı: Anthropic Claude API (claude.ai aboneliğinden ayrı, kullandıkça ödenen bir API anahtarı gerekir; anahtar platform.claude.com üzerinden alınır). Varsayılan model Claude Opus 5.5 (`claude-opus-5-5`); Ayarlar'dan Sonnet 5.5 / Haiku 5.5 seçilebilir. Reddedilen isteklerde sunucu tarafı yedek model (fallbacks) açık.
    - Anahtarın saklanması: GitHub sürümünde yalnızca bu tarayıcıda (IndexedDB), depoya ve siteye asla yazılmaz; bilgisayar sürümünde config.json'da, sunucu üzerinden çağrılır.
    - Kod: resmî Anthropic SDK (`@anthropic-ai/sdk`). Kurulum kullanıcı onayı gerektirir (kural: Node.js dışında kurulum için izin).
    - Asistanın araçları (yalnızca okuma ve hesaplama): fonları ve defteri okuma, enstrüman bilgisi, simülasyon, plan, konsolide durum, stres testi, model karnesi, sözlük. İşlem önerisi yalnızca doldurulmuş form olarak açılır; kullanıcı kaydetmeden hiçbir şey değişmez.
    - Gizlilik: soru sorulduğunda ilgili fon ve piyasa verisi Anthropic'e gönderilir; ilk kullanımda açık onay, Ayarlar'dan kapatılabilir; sohbet geçmişi yalnızca cihazda.
    - Yanıtlar uygulamadaki rakamlara dayanır ve kaynağını gösterir; “yatırım tavsiyesi değildir” notu.
    - Maliyet: soru başına yaklaşık birkaç cent (Opus 5.5: girdi $4, çıktı $20 / milyon token); Ayarlar'da aylık harcama sayacı ve üst sınır.

## Benzer uygulamalarla karşılaştırma — eksikler (2026-11-15, seçim bekliyor)
55. **[yapıldı v2.33]** Cihazlar arası şifreli eşitleme (telefon + bilgisayar aynı veri; uçtan uca şifreli, kendi Google Drive / GitHub alanınızda)
56. **[yapıldı v2.2]** Temettü ve sermaye artırımları fonlara otomatik: temettü kaydı (brüt, stopaj, net), bedelsiz / bedelli / bölünme uyarlaması, temettü takvimi ve yıllık temettü geliri tahmini
57. **[yapıldı v2.32]** Vergi / beyanname yardımcısı: yıl içi gerçekleşen kazançlar (ABD hisseleri için ÜFE endekslemesi, FIFO, TCMB kuru), temettü gelirleri, kesilen stopaj; PDF / Excel çıktısı
58. **[yapıldı v2.2]** Dönemsel performans tablosu: her fon için ay / çeyrek / yıl bazında zaman ağırlıklı (TWR) ve para ağırlıklı (XIRR) getiri; getirinin fiyat, temettü ve kur etkisine ayrılması
59. **[yapıldı v2.2]** Reel (enflasyondan arındırılmış) görünüm: her getirinin TÜFE’ye göre reel karşılığı ve “enflasyonu yendim mi” göstergesi
60. **[yapıldı v2.2]** Yeni varlık türleri: kripto (BTC, ETH), Eurobond / DİBS / özel sektör tahvili, BES fonları, fiziki altın (çeyrek, cumhuriyet), gayrimenkul ve araç (elle değerleme), borçlar (kredi, kart) → gerçek net varlık *(Kripto, kullanıcı kararıyla kapsamdan çıkarıldı.)*
61. **[yapıldı v2.33]** Telefona bildirim: fiyat, hedef / zarar-kes, vade ve KAP uyarıları (kişisel Telegram botu veya web push; yalnızca sembol listesi paylaşılır)
62. **[yapıldı v2.32]** Hedef ve emeklilik planlayıcı: aylık düzenli yatırım (DCA), hedef tutar / tarih, Monte Carlo ile ulaşma olasılığı, düzenli yatırım hatırlatıcısı
63. **[yapıldı v2.2]** Masraf analizi: yıl bazında ödenen komisyon, BSMV, fon yönetim ücreti; 10 yıllık birikimli etkisi ve daha ucuz alternatif önerisi
64. **[yapıldı v2.2]** Ekonomik takvim ve haber akışı: TCMB faiz kararı, enflasyon, ABD verileri; elde tutulan hisselerin KAP bildirimleri kısa özetlerle; olayın fona olası etkisi
65. **[yapıldı v2.2]** Fon içi “X-ray”: TEFAS fonlarının portföy dağılımı (KAP raporlarından) ile tüm fonlardaki gerçek hisse ve sektör maruziyeti
66. **[yapıldı v2.2]** Temel analiz kartı: değerleme (F/K, PD/DD sektöre göre), büyüme, borçluluk, temettü güvenliği — tek bakışta görsel özet
67. **[yapıldı v2.2]** “Ya bunun yerine şunu alsaydım?”: her alımın aynı tarihte BIST 100, altın, dolar veya mevduat ile karşılaştırması
68. **[yapıldı v2.33]** Aracı kurum ekstrelerinin düzenli içe aktarımı: banka / aracı kurum şablonları, mükerrer kayıt tespiti, toplu içe aktarma
69. **[yapıldı v2.33]** Uygulama kilidi (PIN / Windows Hello / parmak izi) ve güvenilir kişiye acil durum dosyası (varlık listesi, hesaplar)

## Emtia işlemleri (2026-11-15)
70. **[yapıldı v2.2]** Emtianın kendisiyle (vadeli değil) işlem: Brent, WTI, altın ons, gümüş, platin, paladyum, bakır, doğalgaz için “Al / Sat” — birim (varil, ons, libre, MMBtu), kesirli miktar, USD fiyat ve o günün kuru; fonda “Emtia” sınıfında, VİOP’tan ayrı. Vadeli sözleşmeler ayrıca kalır; emtia sayfasında “Vadeli sözleşmeler” bölümü olarak görünür.

## Yeni sekme planı ve sadeleştirme (2026-11-15, onaylandı)
71. **[yapıldı v2.2]** Beş ana sekme: Özet · Fonlarım · Piyasalar · Analiz (yalnızca Uzman görünümde) · Ayarlar. F tuşları etikette görünmez, kısayol olarak kalır.
72. **[yapıldı v2.2]** Özet: “Bugün ne yapmalıyım?”, toplam varlık, fon kartları (kısa), takvim (vade, temettü, ekonomik veri), ısı haritası, gün sonu notu (katlanır). Ayrı “Takvim” sekmesi kalkar.
73. **[yapıldı v2.2]** Fonlarım: fon listesi + “Tüm varlıklar” (eski Pozisyonlar), “Performans” (dönemsel ve reel getiri), “İşlem defteri” (tüm fonlar), “Vergi”. Sepet → Paket → Emirler akışı kalkar; yerine tek “Yeni fon” sihirbazı (boş, rapordan, öneriden).
74. **[yapıldı v2.2]** Fon sayfası sekmeli: Genel bakış · İçerik · Performans · Riskler (kırılımlar, stres, senaryo) · Gelecek (simülasyon, görünüm) · İyileştir · Defter ve geçmiş. Uzun tek sayfa kalkar.
75. **[yapıldı v2.2]** Piyasalar: tek “Enstrümanlar” ekranı ve üstte segmentler: BIST · ABD · Fonlar · Emtia · Döviz · VİOP; ardından Takip listesi, Makro, Halka arz. Karşılaştır, Araştırma, Lighthouse, Model karnesi ve Lab “Analiz” sekmesine taşınır.
76. **[yapıldı v2.2]** Tek enstrüman sayfası: fiyat, grafik, getiri öngörüsü, “fonlarınızda”, ilgili VİOP sözleşmeleri, KAP / haber; tek ana düğme “Al / Sat”.
77. **[yapıldı v2.2]** Tek ad, tek yer: “Paket / Sepet / Fon” yerine yalnızca “Fon”; işlem yalnızca fon veya enstrüman sayfasından girilir; “Raporlar” düğmesi yerine her sayfada “Dışa aktar”.
78. **[yapıldı v2.2]** Bildirimler tek yerde: Gelen kutusu ile “Bugün ne yapmalıyım?” birleşir.
79. **[yapıldı v2.2]** İlk açılışta 4 adımlı kısa tanıtım; yeni kullanıcı için varsayılan Basit görünüm; Sözlük ve Yardım Ayarlar altına (her terimin yanındaki “?” kalır).
80. **[yapıldı v2.2]** Dil, para birimi ve tarih (kullanıcı kararı 2026-11-15): arayüz seçime göre tamamen İngilizce veya tamamen Türkçe (karışık metin kalmaz); USD karşılığı her tutarın yanında her zaman görünür (gizleme yok); tarih biçimi ay-gün-yıl (ör. Nov 15, 2026 / 15 Kas yerine Kas 15, 2026; kısa biçim 11/15/2026).

## Görünüm incelemesi (2026-11-15, seçim bekliyor)
81. **[yapıldı v2.2]** Açılış ekranı: keçi logolu kısa açılış, “piyasa verisi yükleniyor %…” ilerleme çubuğu, ardından verinin saati; ilk boyamada iskelet görünüm. Kurulum penceresi ve karşılama mesajı seçilen dilde; telefonda alt menünün üstüne binmez.
82. **[yapıldı v2.2]** Borsa durumu ışıkları: her borsa için renkli ışık — yeşil (açık, hafif nabız), sarı (açılış / kapanış seansı), gri (kapalı), mavi (tatil); “açılışa 20 sa 52 dk” geri sayımı; BIST, VİOP, ABD, TEFAS fiyat saati, kripto (7/24); tek satırda kompakt.
83. **[yapıldı v2.2]** Veri sağlığı ışığı: “Sources 7 failing” kırmızı yazısı yerine tek ışık (yeşil taze < 1 sa, sarı eski, kırmızı sorunlu) ve tıklayınca hangi kaynağın neden çalışmadığı.
84. **[yapıldı v2.2]** Fon sağlığı ışığı: her fon kartında trafik ışığı — mevduatın önünde / yakın / gerisinde; uyarı varsa turuncu nokta.
85. **[yapıldı v2.2]** Üst çubuk sadeleşmesi: sürüm yazısı ve F tuşları kaldırılır (sürüm Ayarlar’da); arama kutusu “Sembol ara…” (kesilmeyen metin) ve ⌘K / Ctrl K ile açılan komut paleti; Raporlar ve ? düğmeleri tek “⋯” menüsünde.
86. **[yapıldı v2.2]** Yazı: rakamlar mono yerine aynı yazı ailesinde eşit genişlikli (tabular) rakamlarla — daha kurumsal görünüm; mono yalnızca Terminal temasında. Panel başlıklarında BÜYÜK HARF yerine normal yazım; Türkçe büyük harf hatası (“SİLVER”) giderilir. Kullanıcı: yazı tipi Ayarlar’dan seçilebilsin, birkaç seçenek olsun (ör. IBM Plex Sans, Inter, Source Serif, IBM Plex Mono / Terminal).
87. **[yapıldı v2.2]** Tek tarih ve saat biçimi: her yerde ay-gün-yıl (Nov 15, 2026 / Kas 15, 2026; kısa 11/15/2026), saat 13:18, “24 sa önce” gibi göreli zaman ve üzerine gelince tam tarih.
88. **[yapıldı v2.2]** USD her yerde: tarayıcı, fon kartı, kırılımlar, raporlar dahil her TL tutarın yanında küçük USD karşılığı (gizleme yok).
89. **[yapıldı v2.2]** Renk uyumu: logo turuncusu ile vurgu rengi (teal) çakışıyor — marka paleti: lacivert + turuncu vurgu (Paper / Slate / Private Banking temalarında uyumlu tonlar); yeşil / kırmızı yalnızca yön için, yanında ▲▼ işareti.
90. **[yapıldı v2.2]** Tablolar: sabit başlık satırı, satır üzerine gelince vurgu, tekrar eden etiketler (her satırda “BIST equity”, “12 months”) yerine sütun başlığında bir kez; 1 aylık mini grafik (sparkline); “Zaman” sütunu varsayılanda gizli; satır başındaki renkli çizginin anlamı açıklanır.
91. **[yapıldı v2.2]** Fiyat değişince yumuşak yanıp sönme (yeşil / kırmızı), sayıların kayarak değişmesi; panel açılış-kapanış geçişleri; odak halkası ve klavye ile gezinme.
92. **[yapıldı v2.2]** Boş ve ilk kullanım durumları: “0 TRY” büyük rakamı yerine “İlk fonunuzu ekleyin” çağrısı; boş paneller gizlenir.
93. **[zaten vardı]** Bugün sayfasının sadeleşmesi: eski “Bir bakışta / Gelen kutusu / Dünkü kapanıştan beri / Karar kontrolü / Son bakışınızdan beri / …” panelleri birleştirilir veya kaldırılır (72 ile birlikte); en üstte yalnızca 4–5 kart.
94. **[yapıldı v2.2]** Telefon: üst çubuk tek satır (logo + arama + bildirim), kart görünümü, büyük dokunma alanları, alt menüde simgeler; bildirim balonu alt menünün üstünde.
95. **[yapıldı v2.2]** Grafikler: tek renk paleti, ince ızgara, sağda son değer etiketi, üzerine gelince artı imleç ve değer; açık ve koyu temada aynı okunurluk.
96. **[yapıldı v2.2]** Erişilebilirlik ve okunurluk: en küçük yazı 12 px, gri metinlerde yeterli kontrast, ışıkların yanında metin etiketi (renk tek başına anlam taşımaz). Kullanıcı: yazı büyüklüğü Ayarlar’dan seçilebilsin (Küçük / Normal / Büyük / Çok büyük).

97. **[yapıldı v2.2]** Açılıştaki “Set up GNC Terminal” penceresi kaldırılır (kullanıcı onayı 2026-11-15). Puanlama profili Ayarlar’da kalır; çekirdek pay ve USD payı hedefleri (eski Sepet / Pozisyonlar ekranı, ana sayfa öneri cümlesi, USD sapma uyarısı) fon bazlı hedef dağılımla değiştirilerek emekliye ayrılır; aylık katkı ileride 62 seçilirse orada kullanılır; kullanılmayan “ufuk” ayarı kaldırılır. İlk açılışta yerine 79’daki kısa tanıtım.

98. **[yapıldı v2.3]** Puanlama v3: 10 yıllık BIST ve ABD verisiyle geriye dönük test (2017–2026). Sinyaller grup içinde sıralanıp normal puana çevrilir; değer ve kalite sektör içinde karşılaştırılır (UMS 29 nedeniyle BIST’te PD/DD yarım ağırlık); toplam puan şirket büyüklüğünden arındırılır; fiyat sinyali ağırlıkları her hafta kalibrasyonda sıralama IC’sinden öğrenilir (araştırma önceliklerine büzülerek). BIST IC 0,064 → 0,112.
99. **[yapıldı v2.3]** Yükselenler paneli (Piyasalar): bugün / 1 hafta / 1 ay en çok yükselenler; hacim artışı, 52 hafta zirvesine uzaklık ve geçmiş teste dayalı yükseliş türü etiketi (yeşil: devam eğilimli, turuncu: geri verme eğilimli).

100. **[yapıldı v2.4]** Süre önerisi: her hisse için maliyet ve vergi sonrası mevduata göre en iyi tutma süresi (puan dilimi × süre test tablosundan), mevduatı geçme olasılığı ve çıkış kuralı.
101. **[yapıldı v2.4]** “Yanına ne eklemeli”: hisse sayfasında ve fonda, bütünün risk başına getirisini en çok artıran adaylar (marjinal Sharpe kuralı, korelasyon, yarım Kelly pay).
102. **[yapıldı v2.4]** “Bu fon değer mi?”: fonun 12 aylık beklentisi mevduat, dolar, altın ve BIST 100 ile karşılaştırılır; devam / zayıf / mevduat daha iyi kararı ve TL kazancına göre sıralı iyileştirme listesi.
103. **[yapıldı v2.4]** VİOP net pozisyon motoru: trend (1/3/12 ay) + taşıma, oynaklığa göre boyutlama, %30 teminat sınırı, döviz için şok koruması ve 1,5× sınır, zarar kes ve devalüasyon stres kaybı; 10 yıllık test sonuçları gösterilir.
104. **[yapıldı v2.4]** Davranış uyarıları: al/sat penceresinde süre önerisi, piyango hissesi uyarısı, düşük puan uyarısı, “kazananı satıp kaybedeni tutma” uyarısı.
105. **[yapıldı v2.4]** Akıcı geçişler: sekme ve fon açılışında paneller kayarak gelir, sayılar değerine doğru sayar (hareket azaltma ayarına uyar).

### v2.5 adayları (2026-11-16)

106. **[yapıldı v2.5]** Fon düzenleme: yalnızca hisseler değil, fondaki her kalem düzenlenebilir — vadeli/vadesiz mevduat (anapara, faiz, başlangıç ve vade), TL ve USD nakit, döviz çevirileri, gram altın, ABD hissesi, TEFAS fonu, BYF ve VİOP pozisyonu (yön, adet, giriş fiyatı). Her kalem kendi türüne uygun alanlarla gösterilir.
107. **[yapıldı v2.5]** Fon düzenleme: fonun kuruluş tarihi ve her kalemin alış tarihi düzenlenebilir; değişiklikten sonra geçmiş değer serisi, getiri ve mevduat karşılaştırması yeniden hesaplanır; fiyat verisinin başladığı tarihten önceki tarihlerde uyarı verilir.
108. **[yapıldı v2.5]** Tutar girişi her yerde aynı kuralla: binlik ayırıcı virgül, ondalık ayırıcı nokta. Kullanıcı virgülü kendisi yazabilir; yazmazsa uygulama yazarken ekler (100000 → 100,000). Nokta yalnızca ondalıktır (1,250.75). Tutar, adet ve fiyat alanlarının tamamı (104 alan) bu biçime geçer; yapıştırılan değerler de aynı kuralla okunur.
109. **[yapıldı v2.5]** Fon teşhisi “Sorun → Çözüm → Sonuç”: fonun tek cümlelik ana sorunu (ör. “THYAO’ya %46 bağımlı ve iki hissesi mevduatın altında”), bunu gideren somut işlem bileti (ör. “THYAO’dan 120 adet sat ≈ 38,400 TL → TSKB 3,600 adet al”, “AKSGY’yi sat → 32 günlük vadeli mevduat”) ve işlem sonrası rakamlar (beklenen getiri, risk, risk başına getiri, mevduat farkı, yıllık TL etkisi) öncesi/sonrası olarak.
110. **[yapıldı v2.5]** Gerçekçi iyileştirme motoru: aday işlemler (azalt/sat/al/mevduata geç/koruma ekle) arasından risk başına getiriyi en çok artıran en fazla 3 işlem seçilir; komisyon, BSMV, alış-satış farkı, vergi, lot yuvarlama dahil; kazanç maliyetin altında kalıyorsa veya iyileşme küçükse (ör. +1 puan / +0,05 risk başına getiri altı) “değişiklik gerekmiyor” denir; tek hisse %20, sektör %40, en az 5 kalem sınırları; “Uygula” düğmesi işlemleri onaylı taslak emir olarak fona ekler.
111. **[yapıldı v2.5]** Öneri karnesi: verilen her öneri kaydedilir; 1, 3 ve 6 ay sonra “uygulanmış olsaydı / uygulanmasaydı” farkı gösterilir, böylece motorun isabeti zamanla ölçülür.
112. **[iptal]** AI asistan — yer: her sayfada açılabilen yan panel; bulunduğu sayfayı bağlam olarak alır (“bu fonun sorunu ne?”, “bu hisseyi kaç ay tutmalıyım?”); Türkçe/İngilizce arayüz diline göre; yanıtlar yazılırken akar.
113. **[iptal]** AI asistan — araçlar: rakamları kendisi uydurmaz, uygulamanın motorunu araç olarak çağırır: fonları/kalemleri oku, fon kararı ve teşhisi, hisse kartı ve puan dökümü, süre önerisi, “yanına ne eklemeli”, işlem simülasyonu (öncesi/sonrası), VİOP net pozisyon, makro ve takvim, sözlük; yanıtında rakamın hangi panelden geldiğini belirtir.
114. **[iptal]** AI asistan — güvenlik: hiçbir işlemi kendiliğinden yapmaz; önerdiği işlemleri taslak olarak hazırlar, kullanıcı onaylar; yatırım tavsiyesi uyarısı; veriler yalnızca soru sorulduğunda ve gösterilen kapsamda gönderilir.
115. **[iptal]** AI asistan — anahtar: GitHub sürümünde sunucu olmadığı için kullanıcının kendi Anthropic API anahtarı Ayarlar’a girilir ve yalnızca bu tarayıcıda saklanır; bilgisayar sürümünde anahtar config.json’da durur ve sunucu üzerinden çağrılır.
116. **[iptal]** AI asistan — model ve maliyet: varsayılan Claude Opus 5.5 (girdi $4, çıktı $20 / milyon token; önbelleğe alınmış girdi $0.20); ekonomik seçenek Claude Haiku 5.5 ($0.10 / $0.50). Sistem talimatı ve araç tanımları önbelleğe alınır; aylık harcama sınırı ve soru başına maliyet göstergesi Ayarlar’da.
117. **[iptal]** AI asistan — isteğe bağlı: web araması ile güncel haber/KAP özeti (ek maliyet), sohbet geçmişinin tarayıcıda saklanması, “haftalık fon raporu” gibi hazır komutlar.

### Pointer — analiz akıl yürütme katmanı (öneri, 2026-11-16)

Pointer, uygulamanın kendi verisiyle (fiyat, puan, SEC/EDGAR ve İş Yatırım mali tabloları, temettü, VİOP, makro) her enstrüman için analist kontrol listesini kural tabanlı olarak çalıştırır; yapay zekâ/API anahtarı gerektirmez. Her bulgu: tek cümlelik sonuç → rakam, dönem ve kaynak bağlantısı → eksik veri uyarısı → güven etiketi (kanıt / varsayım). Adı “Pointer”, yanında küçük bir av köpeği (pointer) logosu.

118. **[yapıldı v2.6]** Pointer ekranı ve logo: Analiz altında “Pointer” sekmesi + her hisse, fon ve VİOP sayfasında “Pointer ile incele” düğmesi; küçük pointer köpeği SVG logosu (işaret pozunda, tema renkleriyle); rapor PDF/Word olarak dışa aktarılabilir.
119. **[yapıldı v2.6]** Veri genişletme (ABD, SEC): mevcut EDGAR alanlarına yatırım harcaması (capex), hisse bazlı ödeme, işletme sermayesi değişimi, hisse geri alımı, ödenen temettü, nakit, borç ve borç vadeleri (1/2 yıl), amortisman, faiz gideri, vergi, brüt kâr, çeyreklik (10-Q) değerler ve dosyalama bağlantıları eklenir.
120. **[yapıldı v2.6]** Veri genişletme (BIST, İş Yatırım): gelir tablosu, bilanço ve nakit akışı çeyreklik ve yıllık; UMS 29 (enflasyon muhasebesi) uyarısı; karşılaştırmalar reel veya USD bazında yapılır.
121. **[yapıldı v2.6]** Tarama (1): kriterlerle hisse tarama — piyasa değeri, gelir büyümesi, serbest nakit akışı (işletme nakdi − capex), puan, sektör; BIST ve ABD; rakam, dönem ve kaynakla sıralı liste.
122. **[yapıldı v2.6]** Kâr nakde dönüyor mu (4): 3 yıl net kâr, işletme nakdi, capex, serbest nakit; aradaki farkı işletme sermayesi, hisse bazlı ödeme ve tek seferlik kalemlerle açıklar; geçici artışları işaretler.
123. **[yapıldı v2.6]** Bilanço stres testi (5): nakit, kullanılabilir kredi, 2 yıl içinde vadesi gelen borç; işletme nakdi %25 düşer, harcama sabit, yeniden finansman yok → yıl sonu nakit ve açık uyarısı. Bankalarda bunun yerine sermaye yeterliliği ve özkaynak kârlılığı.
124. **[yapıldı v2.6]** Emsal karşılaştırma ve rekabet avantajı (6–7): F/K, FD/FAVÖK, gelir büyümesi, faaliyet marjı; emsal ortancasına göre prim/iskonto ve gerekçesi; 3 yıllık marj istikrarı ve fiyatlama gücü göstergeleri; sıfır/negatif paydalar “yok” olarak işaretlenir.
125. **[yapıldı v2.6]** Ters indirgenmiş nakit akışı (8): bugünkü firma değerinin ima ettiği 5 yıllık gelir büyümesi (uzun vade %2,5, iskonto %8/9/10; BIST için USD veya reel bazda), marj, vergi ve yeniden yatırım varsayımları gösterilir ve gerçekleşen 3 yıllık büyümeyle karşılaştırılır.
126. **[yapıldı v2.6]** Ayı / baz / boğa senaryoları (9): sonraki mali yıl için gelir, faaliyet marjı ve hisse başı kâr; her senaryoda izlenecek bir tetikleyici; ana sürücü %5 değişirse hisse başı kâr etkisi.
127. **[yapıldı v2.6]** Geri alım ve sulanma (10): 3 yıl geri alım harcaması, alınan hisse, dönem başı/sonu hisse sayısı, çalışan hisseleri ile mutabakat, net değişim %; açıklanamayan farklar işaretlenir. BIST’te sermaye artırımları (bedelli/bedelsiz) dahil.
128. **[yapıldı v2.6]** Katalizör takvimi (11): önümüzdeki 90 günde bilanço tarihi, temettü, genel kurul, endeks değişimi, VİOP vadesi, TCMB/Fed/TÜFE, halka arz kilidi; “kesin/tahmini” etiketi ve izlenecek sonuç.
129. **[yapıldı v2.6]** Tezini çürüt (12): kullanıcı tek cümlelik tezini yazar (ör. “THYAO marjlarını korur”); Pointer verilerden en güçlü 3 karşı kanıtı bulur, her birinin hangi varsayımı zorladığını ve 2 çeyrekte tezi zayıflatacak ölçülebilir eşiği (varsayım olarak) yazar.
130. **[yapıldı v2.6]** Gelir ve kâr kaynakları / kazanç sürprizi (2–3): yıllık ve çeyreklik gelir/kâr değişimi, en büyük katkılar; segment verisi ve analist beklentisi bulunamazsa açıkça “veri yok” denir (SEC özet verisinde segment yok; beklenti verisi ücretsiz kaynaklarda sınırlı).
131. **[yapıldı v2.6]** Hisse dışı enstrümanlar için Pointer: TEFAS/BYF (içerik, ücret, endekse göre sapma), altın/emtia (mevduata göre taşıma, trend, reel faiz), döviz (faiz farkı, ima edilen değer kaybı, şok testi), VİOP (baz, vade geçişi, teminat stresi — mevcut net pozisyon motoruyla), mevduat (reel getiri, PPK yolu), tahvil/Eurobond (getiri, süre, faiz şoku).
132. **[yapıldı v2.8]** Dolar değerlemesi ve getirisi Ziraat Bankası günlük gişe döviz satış kuruna endeksli, alış kuruyla değer parantez içinde; çevirmede Ziraat kuru önerisi; çevirme satırında ödenen kur, Ziraat satışına göre fark ve kur hareketi ayrımı.
133. **[yapıldı v2.8]** Döviz çevirmede KMV alanı (%0,2 otomatik), satır maliyeti ve getirisine dahil; kur–tutar tutarlılık uyarısı ve tek tıkla düzeltme; Ziraat döviz dekontundan (PDF/metin) otomatik doldurma.

## Hız ve akıcılık (ölçüm: 16.11.2026, 1440 px masaüstü, Chromium)
Sekme geçişi 180–450 ms sürüyor (Piyasalar en yavaşı: 418–451 ms). JS işi geçiş başına yalnızca 100–130 ms; geri kalanı her geçişte tüm görünümün baştan çizilmesi, sayfanın tamamında çeviri/tarih taraması, ~100 stil hesaplaması ve 25 zorunlu yerleşim (layout). Bellek sızıntısı yok (3 tur sonra düğüm ve heap sabit).
134. **[yapıldı v2.9]** Kirli bayrak ile çizim: her görünüm yalnızca verisi değiştiyse yeniden çizilsin; veri değişmeden sekmeye dönülünce son çizim aynen gösterilsin (beklenen: geçiş 180 ms → 30–60 ms).
135. **[yapıldı v2.9]** Çeviri ve tarih düzeltmesini sayfanın tamamında değil yalnızca yeni çizilen kapta yap (dlTr/dlWalk/dlFixDates: geçiş başına 40–60 ms).
136. **[gerek kalmadı]** (tablo zaten yaklaşık 60 satır çiziyor; Piyasalar’daki gecikme 134–135 ile giderildi) Piyasalar tablosunu sanallaştır: ekranda görünen ~60 satır + kaydırdıkça devamı (beklenen: 420 ms → 120 ms; çöp toplama duraklaması 100 ms → ~0).
137. **[yapıldı v2.8]** Panel giriş animasyonundaki zorunlu yerleşimleri kaldır (panel başına offsetWidth okuması → tek requestAnimationFrame içinde sınıf ekleme); okuma ve yazmaları toplu yap.
138. **[yapıldı v2.8–v2.10]** Rakamların gelişi: tabular rakam (sabit genişlik) ile zıplamasız yerleşim; hazır olmayan değerde rakam boyunda iskelet (hafif parıltılı gri çubuk); sayıların sıfırdan sayması yerine yalnızca değer değiştiğinde eski değerden yeniye 250–300 ms geçiş ve 1 sn hafif yeşil/kırmızı vurgu; aynı değere dönülen sekmede animasyon yok; “hareketi azalt” tercihine uyum.
139. **[yapıldı v2.10, boşta zaman ile]** Ağır hesapları (Monte Carlo, fon değer serisi, puanlama) arka plan iş parçacığına (Web Worker) veya boşta zamana (requestIdleCallback) al; panel kendi iskeletini gösterip sonuç gelince dolsun — sekme hiç donmasın.
140. **[yapıldı v2.10]** Önceden hazırlık: fare sekmenin üzerine geldiğinde (ya da dokunmada) o sekmenin verisini hesaplamaya başla; geçiş anında hazır olsun.
141. **[yapıldı v2.10]** GitHub sürümünde açılış: view.json (8,8 MB) ve series.json (11,9 MB) önce tarayıcı önbelleğinden anında gösterilsin, yenisi arkadan gelip yalnızca değişen rakamları güncellesin; seriler sembol gruplarına bölünüp ihtiyaç oldukça yüklensin.
142a. **[yapıldı v2.9]** Piyasa ışığının sürekli “nabız” animasyonu ekran kartına taşındı: boştayken saniyede ~60 stil hesabı → 0.
142. **[yapıldı v2.10]** Hız bütçesi ve gösterge: Ayarlar’da “Hız” paneli (son 20 geçişin süresi, en yavaş bileşen); hedef sekme geçişi < 100 ms, fon açma < 150 ms; testlerde bu sınırın aşılması hata sayılsın.

143. **[yapıldı v2.11]** Dolar bazında getiri, Ziraat satış kuruyla: o gün aynı parayla kaç dolar, bugün kaç dolar, fark (her kalem ve fon); USD mevduat maliyeti açılış günü Ziraat satışı.
144. **[yapıldı v2.11]** Fon düzenleme ekranı: geniş iki sütunlu pencere, gruplanmış ve filtrelenebilir kayıtlar, kayıt ekleme kartları.
145. **[yapıldı v2.11]** Geri tarihli VİOP işlemi (açılış + kapanış), vadesi geçmiş sözleşme elle.
146. **[yapıldı v2.11]** Fon ayarlarında hedef yıllık getiri, renk etiketi ve notlar.

## Fon ekranı: işlem, Fon Pointer'ı ve sadeleştirme (19.11.2026)
Bugünkü fon ekranında 7 sekme ve 19 panel bulunuyor: Genel bakış (6), İçerik (2), Performans (4), Riskler (4), Gelecek (2), İyileştir (2), Defter ve geçmiş (1). Bazı paneller birbirini tekrarlıyor ("Performance since" ile "Başlangıçtan bugüne fon değeri"; "Analitik" ile "Kırılımlar"), ikisi hâlâ İngilizce ("Bu fonu yönet · converted to orders", "Performance since").
147. **[yapıldı v2.12]** **İşlem bileti (düzenleme değil, alım-satım):** Fon açık olduğu sürece İçerik'te her satırda "Sat" ve "Değiştir", üstte "Al" düğmesi. "Değiştir": X'ten şu kadar sat → gelirle Y'den şu kadar al; tek pencerede adet/tutar, fiyat (bugün veya geçmiş tarih), komisyon ve BSMV, satıştan doğan kâr/zarar ve stopaj, artan nakit fonun nakdine. Kayıtlar sat + al olarak deftere işlenir; geri alınabilir.
148. **[yapıldı v2.12]** **Fon Pointer'ı:** Pointer fonun içinde çalışır. Tek ekranda: fonun temel sorunu (bir cümle, örn. "THYAO fonun %62'si, tek hisse riski"), rakamı ve kaynağı; 2–3 ikincil sorun; her biri için kırmızı/sarı/yeşil işaret.
149. **[yapıldı v2.12]** **Düzeltme reçetesi:** "Hangi hisseden ne kadar al/sat" listesi: sembol, adet, yaklaşık tutar, fonun yeni ağırlığı, sorunu nasıl azalttığı. Önce/sonra görseli (ağırlık çubukları, risk ve beklenen getiri oku). Tek tıkla 147'deki işlem biletine aktarılır.
150. **[yapıldı v2.12]** **"Başka bir fikir" (another opinion):** Aynı sorunu farklı yoldan çözen alternatif reçete; sıra (kullanıcı seçimi): 1) hisse çeşitlendirme, 2) mevduata kısmi geçiş, 3) altın/dolar koruması, 4) VİOP ile hedge. Her basışta bir sonraki yaklaşım; artı ve eksileri yan yana.
151. **[yapıldı v2.12]** **Sekme sadeleştirme (kullanıcı seçimi):** 7 sekme → 4 sekme: Özet · İçerik ve İşlem · Pointer · Geçmiş; tekrarlayan ve İngilizce kalan paneller silinmez, sekmenin altındaki kapalı "Ayrıntılar" bölümüne alınır, Riskler/Gelecek/İyileştir içerikleri Pointer'a özet olarak taşınır, ayrıntılar katlanır bölümde kalır.
152. **[yapıldı v2.12]** Düzenleme penceresinin üstündeki İngilizce açıklama satırı Türkçeleştirilir.

## Uygulama sekmelerini sadeleştirme (19.11.2026)
Bugün 5 üst sekme ve 18 alt sekme var: Özet; Fonlarım (Fonlar, Tüm varlıklar, Performans, İşlem defteri, Masraflar, Vergi); Piyasalar (Tüm enstrümanlar, İzleme listesi, Makro, Halka arz takibi); Analiz (Pointer, Karşılaştır, Araştırma, Deniz feneri, Laboratuvar, Model karnesi); Ayarlar (Ayarlar, Sözlük).
153. **[yapıldı v2.12]** **Fonlarım 6 → 4 (kullanıcı seçimi):** Fonlar (Tüm varlıklar ve Fon röntgeni bunun içinde) · Performans · Defter · Masraf ve vergi.
154. **[yapıldı v2.12]** **Piyasalar (kullanıcı seçimi):** Enstrümanlar · İzleme · Makro · Duyurular (Araştırma + Deniz feneri + Halka arz tek sekmede, bölümler halinde).
155. **[yapıldı v2.12]** **Analiz → Pointer (kullanıcı seçimi):** Üst sekmenin adı Pointer olur; alt sekmeler: Pointer (Karşılaştır içinde, 2–4 enstrüman yan yana modu) · Model karnesi. Laboratuvar (çıkış kurallarını geçmiş fiyatlarla test) kaldırılır.
156. **[yapıldı v2.12]** Ayarlar ve Sözlük olduğu gibi kalır (kullanıcı seçimi). Sonuç: 5 üst sekme (Özet · Fonlarım · Piyasalar · Pointer · Ayarlar), 18 alt sekme → 12. Eski sekme adlarına giden kısayollar ve komutlar (ör. LAB, IPO, LIGHT, RSRCH, FEES, TAX, ALLPOS) yeni yerlerine yönlendirilir; tekrarlayan veya İngilizce kalan paneller silinmez, kapalı “Ayrıntılar” bölümüne alınır.

## Piyasalar ekranı: görsel, anlaşılır, yön gösteren (19.11.2026)
Bugün: 198 satırlık tek tablo (puan, beklenen getiri, faktörler) + “Yükselenler” paneli (etiket: 2017–2026 BIST geçmişinde bu tür yükselişin sonucu). Düşenler listesi yok; “ne kadar süre tutulmalı” bilgisi yok; hazır listeler yok.
157. **[yapıldı v2.12]** **Görsel mod:** Tablo/kart geçişi. Kart: sembol, ad, 3 aylık mini grafik, puan halkası (0–100, renkli), beklenen getiri aralığı çubuğu, tek işaret (▲ Al adayı / ● İzle / ▼ Kaçın) ve nedenini anlatan 2–3 etiket. Üstte sektör ısı haritası (kutu boyu piyasa değeri, renk değişim) ve varlık sınıfı kartları (BIST, ABD, fonlar, altın/emtia, döviz, VİOP); tıklayınca filtreler.
158. **[yapıldı v2.12]** **Düşenler ve “Kaçın” işareti:** Yükselenlerin karşısına “Düşenler” paneli. Her düşüşe, 2017–2026 geçmişinde aynı tür düşüşün sonraki 5/10/21/63 günde ne yaptığına göre etiket: “Düşen bıçak — kaçın” (200 günlük ortalamanın altında, 52 hafta dibine yakın, momentum zayıf), “Tek gün aşırı tepki — izle” (yüksek puanlı hissede tek gün sert düşüş), “Hacimli satış — kaçın”, “Trend içinde düzeltme — fırsat olabilir”. Kırmızı/sarı/gri işaretli, geçmiş isabet oranıyla.
159. **[yapıldı v2.12]** **Yükselenler için süre:** Her yükseliş türü için geçmişte 5/10/21/63 günlük ortalama sonuç ve isabet oranı; bunlardan “önerilen tutma süresi” (örn. “≈1 ay; geçmişte %58 isabet, piyasaya göre ort. +3,1%”), önerilen zarar-kes ve hedef seviyesi. Turuncu etiketlilerde “kısa tut / girme” uyarısı. Aynı geriye dönük test yeniden çalıştırılıp sonuçları veriyle saklanır.
160. **[yapıldı v2.12]** **Hazır listeler (sekme şeridi):** Puana göre en iyiler · Ucuz (F/K, PD/DD, FD/FAVÖK emsal ortancasına göre iskontolu) · Kısa vadede en yüksek beklenen getiri (1–3 ay, model; olasılık ve kötü senaryo ile) · Zirvedeki güçlüler · Temettü · Sakin ve düşük riskli · Kalite (marj, nakit dönüşümü, düşük borç) · Toparlanma adayları. Her listede ilk 10–20, satırda “neden bu listede” etiketleri; liste tek tıkla fona eklenebilir.
161. **[yapıldı v2.12]** **Dürüstlük kuralı:** “Süper kâr” iddiası yerine model tahmini, olasılık, kötü senaryo ve modelin geçmiş isabeti birlikte gösterilir (Model karnesi bağlantısı); spekülatif (düşük likidite, tek gün sıçrama) olanlar ayrı işaretlenir.
162. **[yapıldı v2.12]** **Enstrüman sayfası özeti:** Hisseye tıklayınca üstte tek satır karar kartı: işaret, önerilen süre, beklenen aralık, en büyük risk; “Pointer ile incele” ve “Fona ekle” düğmeleri.

## Teknik göstergeler (19.11.2026)
Bugün hesaplananlar: RSI 14, 20/50/200 günlük ortalamalar, ATR, 52 hafta zirvesine uzaklık, hacim patlaması, 12-1 momentum, beta, oynaklık, en büyük düşüş. Hesaplanmayanlar: MACD, Bollinger bantları, Stokastik, ADX, OBV, destek/direnç, altın/ölüm kesişimi. Göstergeler bugün yalnızca puanın içinde kullanılıyor; kullanıcıya ayrı ve görsel olarak gösterilmiyor.
163. **[yapıldı v2.12]** **Eksik göstergelerin eklenmesi:** MACD (12/26/9), Bollinger (20, 2σ) ve bant genişliği, Stokastik (14,3), ADX (14, trend gücü), OBV (hacim teyidi), son 1 yılın destek/direnç seviyeleri, 50/200 kesişimi ve tarihi. Hisse, BYF, emtia, döviz ve VİOP dayanakları için aynı motor.
164. **[yapıldı v2.12; araştırma: research/GOSTERGELER.md]** **Göstergeler gerçekten işe yarıyor mu (geriye dönük test):** Her göstergenin her sinyali (örn. RSI<30, MACD kesişimi, Bollinger alt bant, ADX>25 + yükseliş, altın kesişim) için 2017–2026 BIST ve ABD verisinde sonraki 5/10/21/63 günlük ortalama sonuç (piyasaya göre), isabet oranı ve örnek sayısı. Sonuç tablosu Model karnesinde; işe yaramayan sinyal “geçmişte etkisiz” etiketiyle gösterilir, puana eklenmez.
165. **[yapıldı v2.12]** **Gösterge paneli (enstrüman sayfası):** Göstergeler ibre/çubuk olarak (aşırı satım–nötr–aşırı alım; trend zayıf–güçlü), fiyat grafiğinde ortalamalar, Bollinger bantları, destek/direnç çizgileri ve sinyal noktaları (▲/▼). Her göstergenin yanında tek cümle açıklama ve 164'teki geçmiş isabeti. Altta göstergelerin toplu okuması: “Teknik görünüm: güçlü / nötr / zayıf”, kaç göstergenin hangi yöne baktığı.
166. **[yapıldı v2.12]** **Piyasalar'da gösterge filtreleri ve listeleri:** Hazır listelere (160) ek: “Aşırı satımda ama trendi sağlam”, “Yeni altın kesişim”, “Bant daralması (sert hareket öncesi)”, “Güçlü trend (ADX)”. Kart görünümünde (157) gösterge işaretleri küçük simgelerle. Yalnızca 164'te geçmişte işe yaradığı görülen sinyaller öne çıkarılır.

### Gösterge araştırmasının sonuçlarına göre ek maddeler (research/GOSTERGELER.md)
167. **[yapıldı v2.12]** **Piyasaya göre ters yorum:** BIST’te aşırı satım (RSI<30, Bollinger alt bandı, 1 ayda −%25) “düşüş sürebilir” (21 günde −0,7…−3,1%, t −2…−5); ABD’de “kısa tepki olabilir” (+0,3%, t ≈ 3). Uygulamadaki tüm “aşırı satım = fırsat” ifadeleri BIST için kaldırılır.
168. **[yapıldı v2.12]** **BIST Kaçın kuralları (puandan bağımsız kırmızı bayrak):** taban benzeri gün (−7,0%/21g), hacimli düşüş (−6,4%), 1 ayda −%25 (−3,1%), güçlü trendde sert düşüş (−2,9%), 200G altında RSI>70 (−2,9%); bayrak 21 işlem günü kalır.
169. **[yapıldı v2.12]** **Tavan benzeri gün:** “En fazla 1 hafta” etiketi (+0,9% 5g; −0,6% 21g; −2,7% 63g); Yükselenler ve kartlarda süre önerisi buna göre.
170. **[yapıldı v2.12]** **Hacimli yükselişi kovalama uyarısı:** BIST’te 3× hacimli yükseliş günü sonrası −2,0%/21g (t −4,2); mevcut “Hacim patlaması” etiketi bu rakamla güncellenir.
171. **[yapıldı v2.12]** **Etkisiz göstergeler:** Stokastik, ADX, OBV, altın/ölüm kesişimi, bant daralması, 200G kesişimi — gösterilir ama “geçmişte etkisiz (BIST ve ABD, 2017–2026)” etiketiyle; puana girmez.
172. **[yapıldı v2.12, kısmen: kanıt tablosu uygulamada; çeyreklik yeniden test elle (research/indicator-backtest.mjs), kotasyondan çıkan hisseler henüz eklenmedi]** **Yaşayan kanıt tablosu:** research/indicator-backtest.json uygulamaya veri olarak eklenir; her gösterge satırında N, 5/21/63 gün sonucu, isabet, iki dönem tutarlılığı ve maliyet sonrası değer. Test her çeyrek yeniden çalışır; kotasyondan çıkan hisseler eklenerek hayatta kalan yanlılığı azaltılır.

### Fonlarım hatası, sekme görünümü, tarih ve yanıp sönen ışıklar (2026-11-20)
173. **[yapıldı v2.12.1]** **Fonlarım'da fon kartlarının görünmemesi:** v2.11'den kalan “son alt sekme” tercihi (Tüm varlıklar, Vergi, Deniz feneri, Halka arzlar, Karşılaştır, Laboratuvar) artık birleştirilmiş bir görünümü gösterdiği için Fonlarım açıldığında fon kartları çizilmiyordu. Eski tercihler yeni sekmelere çevrilir; fonlar kayıtlı olduğu hâlde kart yoksa kartlar yeniden çizilir.
174. **[yapıldı v2.13]** **Sekme ve alt sekmelerin sade, geçişli görünümü:** Üst sekmelerde kutu ve kalın çerçeve yerine ince alt çizgi; seçili sekmenin altındaki çizgi sekmeler arasında kayarak geçer. Alt sekmeler daha küçük, gri metin, seçili olan tek renkli “hap” zemin; görünüm değişirken içerik kısa bir solma/kayma ile gelir. Simgeler tek renk ve küçük.
175. **[yapıldı v2.13]** **Üst çubukta tarih:** Logonun yanında bugünün tarihi ve saati (örn. “20 Kas 2026 Per · 09:18 İstanbul”), dakikada bir güncellenir; dil ayarına göre Türkçe/İngilizce.
176. **[yapıldı v2.13; kapatma düğmesi Ayarlar yerine ışık listesinde, KAP bildirimi henüz ışık vermiyor]** **Önemli enstrümanlar için yanıp sönen ışıklar:** Fonlardaki ve izleme listesindeki enstrümanlarda önemli bir durum olduğunda satırın/kartın yanında yanıp sönen nokta: kırmızı = Kaçın bayrağı, taban benzeri gün veya stop seviyesine yaklaşma; yeşil = hedefe ulaşma veya tavan benzeri gün; sarı = fiyat alarmı veya KAP bildirimi. Üst çubuktaki zil, kaç önemli ışık olduğunu gösterir; ışığın üzerine gelince nedeni yazar. Ayarlar'dan kapatılabilir; hareket azaltma tercihi açıksa yanıp sönme yerine sabit nokta.

177. **[yapıldı v2.13]** **TEFAS'ın yeni veri adresleri ve tüm fonlar:** TEFAS Nisan 2026'da eski /api/DB adreslerini kapattı; uygulama yeni /api/funds adreslerine (JSON) taşınır, kendini her istekte “GNC-Terminal” olarak tanıtır, istekler arasında bekler ve 429 yanıtında 50 saniye durur. TEFAS'ta işlem gören tüm yatırım fonları uygulamaya eklenir (günlük fiyat, büyüklük, yatırımcı sayısı, kategori sırası); Piyasalar'da tüm yatırım ve emeklilik fonlarını gösteren “TEFAS fon rehberi” bulunur. Fiyatlar her çalışmada zaman sınırıyla çekilir, yetişmeyenler sonraki çalışmaya kalır.

178. **[yapıldı v2.14; araştırma notu ışığı henüz yok]** **Işıkların sayısı ve çeşitliliği:** 176'daki üç renk ve beş kurala ek olarak:
   - **Renkler ve biçimler:** kırmızı (hemen bak), turuncu (yakında karar), sarı (alarm/olay), yeşil (fırsat/kâr al), mavi (bilgi), mor (Pointer önerisi), gri (veri eski). Aciliyete göre üç hız: hızlı çift atım (acil), yavaş yanıp sönme (dikkat), sabit halka (bilgi).
   - **Yeni kırmızı:** 52 haftanın dibi, satırda %20'den fazla zarar, fonun mevduatın gerisine düşmesi, fonda tek satırın %40'ı aşması, USD/TRY'de günde %2'den fazla hareket, VİOP teminat tamamlama riski.
   - **Yeni turuncu:** planlanan çıkış tarihine 7 günden az kalması, VİOP vadesine 5 günden az kalması, Kaçın işaretinin bitmesine 3 gün kalması.
   - **Yeni sarı:** 7 gün içinde temettü hak kullanımı, bilanço tarihi veya genel kurul; elinizdeki hisse için yeni KAP bildirimi; aracı kurum not/hedef değişikliği.
   - **Yeni yeşil:** 52 haftanın zirvesi (geçmişte olumlu sinyal), fonun hedef getiriye ulaşması, aracı kurum hedefinin %30 üstü potansiyel.
   - **Mavi:** temettü hesaba geçti, yeni halka arz, elinizdeki hisse için yeni araştırma notu.
   - **Mor:** fonun Pointer'ında kırmızı ana sorun ve uygulanabilir reçete.
   - **Gri:** fiyatı 3 işlem gününden eski veya TEFAS'tan çekilemeyen enstrüman.
   - **Nerede:** fon kartları ve içerik, Tüm varlıklar, izleme listesi, Özet sayfasında “Bugün dikkat” şeridi, Piyasalar kartları ve hareket edenler tablosu, üst sekmelerde (ilgili sekmenin yanında küçük nokta), VİOP pozisyonları.
   - **Liste:** zilin yanındaki listede renge göre gruplama ve süzme; her ışığın nedeni, tarihi ve “gördüm” (o gün için susturma) düğmesi; renk başına aç/kapat.

179. **[kapandı v3.3: yerini 413 Kurul aldı (beş bakış açısı, isimsiz)]** **Yatırımcı heyeti (virattt/ai-hedge-fund'dan, MIT lisansı):** Seçim: uygulamaya taşı, model sağlayıcısı Anthropic.
   - **Ne taşınır:** Beş yatırımcı ajanının talimatları (Buffett, Munger, Graham, Lynch, Druckenmiller), tarih sızıntısını önleyen kurallar (“yalnızca verilen veriden, son bilanço tarihini bugün say, sayı uydurma”), JSON yanıt biçimi (yön, güven 0–100, 2–4 cümle gerekçe) ve kazanç sürprizi (PEAD) modeli. Kaynak ve lisans dosyada belirtilir.
   - **Veri:** Financial Datasets yerine uygulamanın kendi tarihli temel verileri (ABD: SEC EDGAR, BIST: İş Yatırım; fund.json). Böylece BIST hisseleri de değerlendirilir.
   - **Nerede çalışır:** Her gece yayın işleminde; fonlardaki hisseler, izleme listesi ve en yüksek puanlı hisseler için sınırlı sayıda. Temel veri değişmedikçe aynı hisse yeniden sorulmaz (içerik özeti ile önbellek); günlük istek ve süre sınırı vardır.
   - **Anahtar:** ANTHROPIC_API_KEY, GitHub deposunun gizli değerlerine kullanıcı tarafından eklenir; kodda ve sohbette yer almaz. Anahtar yoksa bölüm boş kalır, uygulama etkilenmez.
   - **Görünüm:** Hisse sayfasında “Yatırımcı heyeti” paneli (beş ajanın yönü, güveni, Türkçe gerekçesi, oy dağılımı); fonun Pointer'ında fondaki hisselerin heyet görüşü; Piyasalar'da “Heyetin sevdikleri” listesi.
   - **Karne:** Her görüş tarihiyle saklanır; 1, 3 ve 12 ay sonra piyasaya göre sonucu Model karnesinde gösterilir. Kanıt birikene kadar puana eklenmez ve “deneysel” etiketi taşır.

180. **[yapıldı v2.14]** **Yönetim Kurulu (Board of Directors) sekmesi:** Yeni üst sekme; simgesi yukarıdan görünen oval toplantı masası ve çevresinde sandalyeler. 17 kişi, 15 oy (basit çoğunluk, eşitlik olmaz).
   - **Oy veren 13 yatırımcı** (gerçek kişiler değil, yayımlanmış ilkelerinin yaklaşık modeli; ağızlarına alıntı konmaz): Warren Buffett (kalıcı kârlılık, düşük borç, makul fiyat), Charlie Munger (kalite, “tersine çevir”: neyin batıracağını sorar), Benjamin Graham (güvenlik marjı, Graham sayısı, PD/DD, cari oran), Peter Lynch (PEG, anlaşılır büyüme, hisse türü), Stanley Druckenmiller (likidite, trend, pozisyon büyüklüğü, yanılınca hızlı çıkış), Howard Marks (döngü, risk primi, kötü senaryo), Ray Dalio (çeşitlendirme, korelasyon, enflasyon ve kur rejimi), Jim Simons (yalnızca istatistiksel kanıt: 2017–2026 sinyal testleri ve model puanı), George Soros (makro, TL ve kur, refleksivite), Mark Mobius (gelişmekte olan piyasa ve Türkiye riski), Joel Greenblatt (sihirli formül: sermaye getirisi + kazanç getirisi), Ed Thorp (beklenen değer, Kelly ile pozisyon büyüklüğü, vadeli işlem matematiği), John Bogle (maliyet ve vergi sonrası endeks/mevduata karşı: “neden yalnızca BIST 100 veya mevduat değil?”).
   - **Chief Risk Officer** (kurgusal, oy verir): VaR, stop, yoğunlaşma, teminat, en kötü senaryoda kayıp; risk sınırlarını aşan kararı açıkça işaretler.
   - **Chief Financial Officer** (kurgusal, oy verir): kararın kaç TL ile, hangi paradan (fondaki nakit, yeni para, mevduattan çekiş) uygulanacağı; komisyon, BSMV, stopaj ve vergi; mevduatın fırsat maliyeti; nakit tamponu.
   - **Chief General Counsel** (kurgusal, oy vermez): SPK mevzuatına göre yan bilgi: yatırım danışmanlığı uyarısı, piyasa dolandırıcılığı ve içsel bilgi yasakları (6362 sayılı SPKn), VBTS tedbirleri (brüt takas, açığa satış ve kredili işlem yasağı, tek fiyat), VİOP uygunluk testi, teminat ve kaldıraç kuralları, açığa satış, stopaj ve beyan. “Genel bilgidir, hukuki görüş değildir.”
   - **Executive Director** (kurgusal, başkan, oy vermez): soruyu yorumlar, oturumu yönetir, 15 oyu sayar, sonucu yazar.
   - **Hazır sorular (gruplu düğmeler; sembol, tutar ve kontrat alanları otomatik doldurulur):**
     - Hisse: “X alayım mı?”, “X'i satayım mı, yarısını mı?”, “X'e ekleme yapayım mı?”, “X'te zarardayım, ne yapayım?”, “X'te kârdayım, kârı alayım mı?”, “X için doğru giriş fiyatı ve stop nedir?”, “X mi Y mi?”, “X'i ne kadar süre tutmalıyım?”, “X temettü/bedelsiz öncesi alınır mı?”, “X halka arzına katılayım mı?”
     - VİOP: “XU030 vadeli uzun mu kısa mı?”, “Kaç kontrat ve ne kadar teminat?”, “Fonumu VİOP ile nasıl korurum?”, “Dolar vadeli alayım mı?”, “Altın vadeli mi gram altın mı?”, “Vade dönümünde ne yapayım?”, “Teminat tamamlama çağrısı gelirse ne yapayım?”
     - Fon ve portföy: “Fonum için ne yapmalıyım?”, “Fonumun en zayıf halkası hangisi?”, “Fonumu yeniden dengeleyeyim mi?”, “Elimdeki nakdi nereye koyayım?”, “X TL yeni param var, nasıl dağıtayım?”, “Fonum mevduatı geçecek mi?”, “Fonumu kapatıp mevduata mı geçeyim?”
     - Piyasa ve makro: “Bugün ne yapmalıyım?”, “Bu hafta neye dikkat edeyim?”, “Faiz kararı öncesi ne yapayım?”, “Dolar/TL'de sert hareket olursa ne yapayım?”, “BIST mi ABD mi?”, “Altın mı hisse mi mevduat mı?”, “Hangi sektörler öne çıkıyor?”
     - Fonlar (TEFAS): “Hangi TEFAS fonunu alayım?”, “Para piyasası fonu mu mevduat mı?”, “X fonu ile Y fonu hangisi?”
     - Vergi ve hukuk: “Bu satışın vergisi ne olur?”, “Yurt dışı kazancı beyan etmem gerekir mi?”, “Brüt takastaki hisseyi alabilir miyim?”, “Açığa satış yapabilir miyim?”
   - **Ekran düzeni:** ortada yukarıdan görünen oval masa ve 17 koltuk (baş harfli rozetler; daire rengi yatırım okulu: değer, büyüme, makro, nicel, endeks, yönetim; kenar halkası oy rengine döner). Konuşma balonu yerine: (1) masanın altında TV alt yazısı biçiminde “söz şeridi” (konuşanın rozeti, adı, okulu ve görüşü; önceki sözler yukarı kayar); (2) konuşan koltuktan masanın ortasına ışık çizgisi; (3) itirazlar iki koltuk arasında renkli yay olarak çizilir. Sağda karar kartı ve 15 oyun yarım daire meclis grafiği (Al / Tut / Sat / Uzak dur); altta açılır tam tutanak.
   - **Akış:** canlı; görüşler birkaç saniyeye yayılarak sırayla gelir, “Atla” düğmesi hepsini anında açar. Sıra: 1) başkan soruyu ve ilgili veriyi özetler; 2) her üye oy ve gerekçe verir; 3) karşı görüşteki üyeler birbirine itiraz eder; 4) Risk Officer, CFO ve General Counsel notları; 5) meclis grafiği ve karar kartı: ne yapılacağı, tutar/adet veya kontrat, hangi paradan, süre, stop, beklenen aralık, en büyük risk; “Bilete aktar”.
   - **Motor:** kural tabanlı kurul her zaman çalışır (API ve ücret gerekmez, uygulamanın kendi verisiyle anında). İsteğe bağlı: kullanıcı Yönetim Kurulu sekmesinde kendi Anthropic API anahtarını girerse aynı kurul yapay zekâ ile serbest tartışır; anahtar yalnızca o tarayıcıda saklanır, rakamlar yine uygulamanın verisinden gelir.
   - **Tutanak ve karne:** her oturum tarihiyle tutanak olarak saklanır; 1, 3 ve 12 ay sonra kararın ve her üyenin oyunun sonucu gösterilir (üye karnesi).

181. **[yapıldı v2.15]** **Yönetim Kurulu düzeltmeleri ve etkileşim:** Her sorunun kendi cevabı karar kartının başında (“Sorunuzun cevabı”): ne kadar süre (vade motorundan en iyi süre, süreye göre mevduat farkı ve olasılık tablosu), giriş fiyatı/stop/hedef, zarardayken, kârdayken (iz süren stop), temettü öncesi, halka arz (sembolsüz kontrol listesi), altın vadeli mi gram altın mı, fonun en zayıf halkası, fon mevduatı geçer mi (olasılık), faiz kararı ve bu hafta (takvim). General Counsel yalnızca soruyla ilgili hukuki/vergisel konu varsa konuşur; genel uyarı sayfa altında. Etkileşim: devam soruları (“Neden?”, “Ya %10 düşerse?”, tutar, süre, daha temkinli/atak; kurul önceki oturumu hatırlar ve yeniden oylar, fikrini değiştirenler gösterilir), “İtiraz et” (8 gerekçe; yeniden oylama), masadaki üyeye tıklayınca gerekçesi, baktığı rakamlar, karnesi ve yalnız o üyeye soru.

182. **[yapıldı v2.16]** **Kurul piyasayı tarar ve size soru sorar:** “Which share should I add/buy”, “ne alayım”, “fonuma hangi hisseyi ekleyeyim” gibi her ifade (Türkçe/İngilizce, yazım hatalı da) piyasa taramasına gider. Tarama seçilen piyasadaki tüm enstrümanlara bakar (fiyat ve likidite kapısı, Kaçın elemesi, elde olanlar hariç) ve altı ayrı taramadan (model puanı, ucuz ve kaliteli, güçlü trend, düşük risk, temettü, fonlarda olmayan sektör) kısa liste çıkarır; kurul bu listeden oylar. Cevaptan sonra kurul eksik bilgiyi sorar (piyasa, süre, risk, tutar, hangi fon; satışta “neden?”, VİOP'ta teminat, fonda hedef); seçiminizle yeniden tarar ve oylar. Tutar satırı artık gerçek maliyeti gösterir; Türkçe sayı ekleri düzeltildi.

183. **[yapıldı v2.17]** **Kurula 66 hazır soru, fon teşhisi, satış listesi, al-sat ve önce-soru akışı:** Dokuz grupta 66 hazır soru (Fonlarımız, Ne satmalı, Ne almalı, Al ve sat, Tek hisse, VİOP, Piyasa ve para, TEFAS, Vergi ve hukuk); hepsi Türkçe ve İngilizce test edildi. Yeni soru türleri: tüm fonların teşhisi (önce toplam: yoğunlaşma, ortak hisseler, mevduata göre durum, TL koruması, boşta nakit, Kaçın sinyalleri; sonra her fon ayrıntılı: değer, getiri ve mevduat, ana sorun, tüm kırmızı/sarı kontroller, Pointer'ın çözümü), bu hafta ne satılmalı (uyarı ve stop, mevduatın gerisinde, kâr al, yoğunlaşma, planlanan çıkış; her aday için satış oyu, adet ve tutar), ne alınmalı ne satılmalı / neyi neyle değiştirmeli (satış adayları + piyasa taraması + değişim çiftleri), odaklı taramalar (temettü, düşük risk, güçlü trend, ucuz ve kaliteli, yeni sektör, kısa/uzun vade). Eksik kritik bilgi varsa kurul önce sorar (piyasa, tutar, süre, risk); cevaplar tercih profili olarak hatırlanır, “değiştir” ile sıfırlanır, “Varsayılanlarla şimdi toplan” ile beklemeden toplanır. İngilizce soru ayrıştırma düzeltildi (ABD kodlarıyla çakışan kelimeler: low, has, cash, gold…).

184. **[yapıldı v2.18]** **Fon içi değişim (hisse ↔ mevduat ↔ döviz):** Fonun “İçerik ve İşlem” sekmesine “⇆ Hisse · Mevduat · Döviz” düğmesi eklendi. Kaynak olarak açık bir hisse/fon/altın satırı, TL nakit, USD nakit veya açık bir mevduat; hedef olarak hisse/fon/altın, TL nakit, dolar, TL vadeli mevduat veya USD vadeli mevduat seçilir. Gerekli adımlar (satış, Ziraat kuruyla çevirme ve %0,2 KMV, mevduat açma veya bozma, alış) aynı tarihte tek seferde deftere yazılır; önizleme önce/sonra dağılımını gösterir; vadeden önce bozmada faiz kaybı seçilebilir; geri alınabilir. Ayrıca fon kayıtlarındaki “Undo” düğmesinin kayıttan sonra çalışmaması hatası düzeltildi.

185. **[yapıldı v2.19]** **Telefonda alım-satım düğmelerinin görünür olması:** Al, Sat, Değiştir ve “Hisse · Mevduat · Döviz” düğmeleri yalnızca “İçerik ve İşlem” sekmesindeydi; telefonda fon “Özet” sekmesinde açıldığı için görülmüyordu. Düğmeler artık fonun sekmelerinin hemen altında her sekmede görünür (telefonda iki sütun, kaydırırken üstte sabit kalır); ayrıca Fonlarım’daki her fon kartına “⇆ Sat / değiştir” düğmesi eklendi.
186. **[yapıldı v2.20]** **Fon alım-satımında geri alma:** Geri alma yalnızca 7 saniyelik “Undo” bildirimindeydi; mevduat ve döviz çevirme işlemleri değişiklik geçmişine hiç yazılmıyordu. Artık fonun işlem satırında ve fon kartında kalıcı, onaylı, adım adım çalışan “↶ Geri al” düğmesi vardır; tüm fon işlemleri geçmişe kaydedilir.
187. **[yapıldı v2.21]** **İşlem penceresinde otomatik fiyat, uyarılı elle giriş ve onay ekranı:** Fiyat varsayılan olarak piyasa / kapanış fiyatından otomatik gelir ve adet ↔ tutar birbirinden hesaplanır; kullanıcı isterse adet, fiyat ve tutarı elle girer. Fiyat piyasadan %10’dan fazla saparsa yüzde ve TL farkıyla uyarı verilir. Tüm fon işlemleri “Emin misiniz?” ekranında işlem ve sonuçları gösterildikten sonra “Onayla ve kaydet” ile gerçekleşir.
188. **[yapıldı v2.23]** **Üst alanın tek satıra inmesi:** Piyasa durumu ve veri zamanı tek ince satırda; “Ana para TRY” kalkar. Telefonda içerik daha yukarıdan başlar.
189. **[yapıldı v2.23]** **Uyarıların tek yerde toplanması:** Okunmamış mesaj ve veri uyarısı yalnızca zil rozetinde gösterilir; “Bugün ne yapmalı” kutusundaki tekrar ve ayrı kırmızı ışık kalkar.
190. **[yapıldı v2.23]** **Piyasa kartlarının sadeleşmesi:** Puan yalnızca halkada; renk yalnızca karar etiketinde; “Fona ekle” üzerine gelince veya kart menüsünde.
191. **[yapıldı v2.23]** **Ayırt edici puan ölçeği:** 98–100 yığılması yerine liste içi sıra (ilk %5) veya harf notu (A+/A/B…).
192. **[yapıldı v2.23]** **Hazır listelerin iki seviyeye ayrılması:** En sık 4–5 liste görünür, kalanlar “Diğer listeler ▾” altında; hiçbir liste kaldırılmaz.
193. **[yapıldı v2.23]** **Fon başlığındaki düğmelerin gruplanması:** Düzenle görünür; PDF/Word/Factsheet “Rapor ▾”; Sil ve Fonu kapat “⋯” menüsünde.
194. **[yapıldı v2.23]** **Tutarlı sayı yazı tipi:** Tüm sayılarda tabular rakamlı tek yazı tipi; sütunlar hizalı.
195. **[yapıldı v2.23]** **Işıkların tek anlamı:** Yeşil normal, sarı dikkat, kırmızı müdahale; yanıp sönme yalnızca bugün yapılacak bir iş varken.
196. **[yapıldı v2.23]** **Veri ışığının nedenini söylemesi:** “Fiyatlar 8 gün önce güncellendi” gibi açıklama; 1 günden eski sarı, 1 haftadan eski kırmızı.
197. **[yapıldı v2.23]** **Sade ve kısa geçişler:** 150–200 ms solma; kayma/sıçrama yok; sistemde “hareketi azalt” açıksa animasyon kapalı.
198. **[yapıldı v2.23]** **Değişen değerin kısa vurgusu:** Güncellenen fiyat/NAV yaklaşık 1 sn yeşil/kırmızı zeminle vurgulanır.
199. **[yapıldı v2.23]** **İskelet yükleme görünümü:** Veri gelirken kutuların gri iskeletleri; düzen kaymaz.
200. **[yapıldı v2.23]** **Kısa ve işlevli açılış ekranı:** Logo + “Fiyatlar yükleniyor… 2/4”; en fazla ~1 sn; sonraki açılışlarda yalnızca veri yoksa.
201. **[yapıldı v2.23]** **Özet sayfasının tek ana bilgiyle açılması:** En üstte büyük toplam varlık, bugünkü değişim, mevduata göre fark; altında “Bugün yapılacaklar”; takvim ve gün sonu notu katlanır.
202. **[yapıldı v2.23]** **Tutarlı dil:** Seçili dilde bütün metinler aynı dilde (ör. döviz çevirme kaydı, Factsheet).
203. **[yapıldı v2.23]** **Terimlerin tek tıkla açıklanması:** Alfa, Sharpe, Oynaklık vb. için tutarlı ? simgesi; tek cümle + somut örnek.
204. **[yapıldı v2.31]** **Fon sağlık halkaları:** Apple Watch tarzı üç iç içe halka: mevduata göre getiri, risk bütçesi kullanımı, çeşitlendirme. Fonun durumu tek bakışta okunur.
205. **[yapıldı v2.31]** **Zaman makinesi kaydırıcısı:** Fon sayfasının altında tarih kaydırıcısı; sürüklendikçe NAV, dağılım ve kâr/zarar o güne akıcı biçimde döner.
206. **[yapıldı v2.31]** **Servet nehri:** Özet’te fon bileşiminin zaman içindeki değişimini gösteren akış (streamgraph) grafiği; durağan pasta yerine.
207. **[yapıldı v2.31]** **Beklenti yelpazesi:** Tek tahmin sayısı yerine hedef tarihe uzanan güven bantlı yelpaze grafiği; hedef çizgisi ve “hedefe ulaşma olasılığı %”.
208. **[yapıldı v2.31]** **Fon röntgeni ağaç haritası:** Fon içeriği ağırlığa göre boyutlanan, kâr/zarara göre renklenen kareler; dokununca içine inilir.
209. **[yapıldı v2.31]** **Getiri takvim ısı haritası:** Fonun günlük getirisi GitHub tarzı takvim karelerinde; iyi ve kötü dönemler bir bakışta.
210. **[yapıldı v2.31]** **Piyasa saatine göre ortam tonu:** Üst şeridin rengi BIST seansına göre çok hafif değişir (açılış öncesi, açık, kapalı); akşam sistem koyu moddaysa koyu tema. Ayarlara seçenek eklenmez.
211. **[yapıldı v2.31]** **Sayaç tarzı sayı geçişi:** NAV ve toplam varlık değiştiğinde rakamlar sayaç gibi kayarak yeni değere geçer (hareketi azalt açıksa kapalı).
212. **[yapıldı v2.31]** **Günün hikâyesi (telefon):** Açılışta kaydırılabilir 4–5 kart: toplam varlık, en çok kazandıran/kaybettiren, bugün yapılacaklar, yaklaşan olaylar.
213. **[yapıldı v2.31]** **Onayda dokunsal ve görsel geri bildirim:** İşlem onaylanınca kısa bir onay işareti animasyonu ve telefonda hafif titreşim.
214. **[yapıldı v2.31]** **Paylaşılabilir fon kartı:** Fonun özetini (getiri, mevduata göre fark, dağılım) şık bir PNG kart olarak indirme; tutarlar isteğe bağlı gizlenir.
215. **[yapıldı v2.31]** **Komut paleti:** Ctrl K araması eylem de alır: “THYAO sat”, “mevduat aç”, “GNC II’yi aç”; ilgili pencere dolu açılır.
216. **[yapıldı v2.31]** **Korelasyon ağı:** Fondaki varlıkların birbirleriyle ilişkisi ağ grafiği; birlikte hareket edenler yakın ve kalın çizgiyle — çeşitlendirmenin görsel kanıtı.
217. **[yapıldı v2.31]** **Kurumsal tipografi ve marka:** Logo turuncusu yalnızca vurgu rengi; başlıklar için ince ve geniş bir display yazı tipi, metin için okunaklı sans; 4–6 boyutlu net tipografi ölçeği.
218. **[yapıldı v2.23]** **Logonun sıfırdan oluşması:** Açılışta keçi logosunun hatları SVG ile boş ekrandan çizilir, ardından turuncu dolgu ve “GNC” yazısı belirir (~0,9 sn). Çizimin ilerlemesi veri yüklemesine bağlıdır: logo tamamlandığında veri hazırdır.
219. **[yapıldı v2.31]** **Logo ailesi:** Tek renk monogram, küçük boyutta okunur sade favicon, açık/koyu tema varyantları; turuncu yalnızca vurgu.
220. **[yapıldı v2.31]** **Yaşayan logo:** Piyasa açıkken logoda çok hafif bir nabız, veri eskiyse logo griye döner; logo durum göstergesi olarak da çalışır.
221. **[yapıldı v2.25]** **“Ya olursa” simülatörü:** Kaydırıcılarla BIST (−%30…+%30), USD/TRY ve faiz değiştirilir; fonun değeri ve kalemleri canlı çubuklarla tepki verir.
222. **[yapıldı v2.25]** **Olası yollar grafiği:** Monte Carlo’nun 200 olası yolu ince çizgiler, ortanca kalın çizgi, hedef çizgisi ve “hedefe ulaşma olasılığı %”.
223. **[yapıldı v2.25]** **Geriye dönük oynatıcı:** “Bu fonu 2018’de kursaydım” — oynat düğmesiyle grafik zamanla çizilir; kur şoku, pandemi gibi krizler işaretlenir.
224. **[yapıldı v2.25]** **Kriz kartları:** 2018 kur şoku, 2020 pandemi, Aralık 2021 gibi senaryolarda fonun kaybı ve toparlanma süresi kart hâlinde.
225. **[yapıldı v2.31]** **Odak modu:** Tek dokunuşla yalnızca toplam varlık, bugünkü değişim ve bugün yapılacaklar görünür.
226. **[yapıldı v2.31]** **Tutarları gizle:** Üst çubukta göz simgesiyle tüm tutarlar ••• olur, yüzdeler kalır; kalabalık ortamda kullanım için.
227. **[yapıldı v2.31]** **Sistem tercihine uyum:** Cihazda büyük yazı veya yüksek kontrast açıksa uygulama kendiliğinden uyar; Ayarlara seçenek eklenmez.
228. **[yapıldı v2.31]** **Tek durum küresi:** Üst çubukta piyasa, veri ve fonların ortak durumunu gösteren tek küre; dokununca nedenler listelenir.
229. **[yapıldı v2.31]** **Fon kartında ışık yerine renk çubuğu:** Kartın sol kenarında mevduata göre durumu gösteren ince renk çubuğu; parlama yok.
230. **[yapıldı v2.31]** **Takvim nabzı:** TCMB, TÜİK gibi yaklaşan önemli günler takvimde ve özet satırında yalnızca son 48 saatte hafifçe vurgulanır.
231. **[yapıldı v2.22]** **Sekme yerleşimi sorunu:** Telefonda fonun sekmeleri (Özet, İçerik ve İşlem, Pointer, Geçmiş) satıra sığmıyor ve “Basit görünüm” düğmesi sekme satırında kesiliyor; sekmeler tam görünür hâle getirilecek, görünüm düğmesi sekme satırından çıkarılacak.
232. **[yapıldı v2.24]** **Yönetim Kurulu: net cevap ve süreç:** En üstte tek karar kutusu (ör. “THYAO’nun %30’unu sat — güven: orta”), 3 maddelik gerekçe, “Bunu uygula” düğmesi (işlem penceresi dolu açılır); süreç adımları Soru → Veri → Tartışma → Oylama → Karar ilerleme çubuğuyla; oy dağılımı tek çubuk; tartışma ayrıntısı katlanır.
233. **[yapıldı v2.24]** **Pointer: görselli ve kolay analiz:** Her bulgu bir cümle + bir grafik: mevduata göre fark iki çubuk, risk kadranı, yoğunlaşma halka grafiği, “ne yapmalı” tek düğme; teknik terim yok, gerekirse ? ile açıklanır.
234. **[yapıldı v2.22]** **Ekran görüntüsünden fon içi işlem:** Fonda “📷 Ekran görüntüsünden ekle”: aracı kurum emir ekranı yüklenir; yalnızca tarayıcı içinde (Tesseract.js OCR, görüntü cihazdan çıkmaz) sembol, yön, tarih-saat, adet, fiyat, para birimi, ücret ve toplam çıkarılır; toplam kontrolü yapılır (ör. NVIDIA limit satış 0,18 × 135,20 $ − 1,50 $ = 22,83 $); işlem penceresi dolu açılır ve onay ekranından sonra fona işlenir. Örnek görüntü test olarak eklenir.
235. **[yapıldı v2.24]** **Masaüstünde animasyonlar çalışmıyor:** İşletim sisteminde animasyon efektleri kapalıyken uygulama bütün animasyon ve geçişleri kapatıyordu; uygulama artık bu sistem ayarından bağımsız olarak animasyonları gösterir.
236. **[yapıldı v2.25]** **Ekran görüntüsünden talimat alınamıyor:** “📷 Ekran görüntüsünden” düğmesi v2.22’de yalnızca İçerik sekmesindeki eski işlem çubuğuna eklenmişti; v2.23’ten sonra görünen işlem çubuğunda bulunmadığı için özellik kullanılamıyordu. Düğme görünen çubuğa taşındı; ayrıca fon sayfasına görüntü yapıştırma (Ctrl+V) ve sürükleyip bırakma eklendi.
237. **[yapıldı v2.26]** **Bankayla eşitle (mutabakat):** Fonda “Bankayla eşitle” düğmesi: bankanın/aracı kurumun ekranındaki toplam değer, nakit bakiye ve her kalemin adedi girilir (veya portföy ekranının görüntüsü/raporu okunur). Uygulama farkı kalem kalem ve nedeniyle gösterir (adet farkı, fiyat zamanı, kur alış/satış farkı, mevduat faizi ve stopaj, eksik temettü/bölünme, ücret). Her fark için tek tıkla düzeltme önerir: eksik işlemi kaydet, adedi düzelt, nakit düzeltme kaydı ekle, değerlemede bankanın fiyatını/kurunu kullan. Son eşitleme tarihi fon başlığında görünür.
238. **[yapıldı v2.33]** **Banka hesap dökümü içe aktarma:** Bankanın internet/mobil şubesinden indirilen hesap hareketleri (Excel/CSV/PDF ekstre) ve mevduat/yatırım hesabı dökümü tarayıcıda okunur; dosya hiçbir yere gönderilmez. Para girişleri, çıkışları, faiz, döviz alım-satımı ve fon/hisse işlemleri tanınıp fona önerilir; daha önce girilenler atlanır; kullanıcı onaylamadan hiçbir şey kaydedilmez. Desteklenecek bankalar için örnek ekstre gerekir. Doğrudan banka bağlantısı (açık bankacılık) lisans gerektirdiğinden bu yol izlenir.
239. **[yapıldı v2.26]** **Ekran görüntüsüyle eşitleme (kullanıcının tercihi):** Kullanıcı ekstre yerine ekran görüntüsü göndermeyi tercih ediyor. Birden çok görüntü aynı anda yüklenir veya yapıştırılır; her görüntünün türü tanınır: portföy/hesap özeti (kalemler, adet, değer, nakit), mevduat hesabı (anapara, faiz, vade), döviz hesabı, işlem geçmişi ve emir detayı. Okunanlar tek tabloda uygulamadaki fonla karşılaştırılır (237) ve eksik işlemler tek tıkla önerilir; aynı işlem iki kez kaydedilmez. Okuma tarayıcıda yapılır, görüntü hiçbir yere gönderilmez. Bankalara göre okuma kuralları kullanıcının örnek görüntüleriyle ayarlanır.
240. **[yapıldı v2.27]** **Güncellemelerin aksamadan çalışması:** Takvim her 30 dakikada bir güncelleme ister, ancak GitHub zamanlanmış çalışmaları büyük ölçüde atlıyor (26–27 Kasım'da günde 2–3 çalışma; borsa saatlerinde 12 saate varan boşluk). Çözüm: her çalışma bittiğinde, borsa saatlerindeyse bir sonrakini kendisi başlatır (workflow_dispatch, GITHUB_TOKEN ile); böylece fiyatlar gün içinde yaklaşık 30 dakikada bir tazelenir. Zamanlanmış çalışma yedek olarak kalır.
241. **[yapıldı v2.27]** **Adı değişen / borsadan çıkan BIST hisseleri:** KOZAL, KOZAA, IPEKE, DOBUR, METUR, MARKA, SELGD, SNKRN, YGYO, DMLKT ve benzerleri Yahoo'da artık bulunmuyor (HTTP 404); fiyatları donuk kalıyor (19 BIST hissesi 4 günden eski). Yeni kodlar eşlenir (örn. KOZAL → TRALT), gerçekten çıkanlar "işlem görmüyor" olarak işaretlenir; fonda tutuluyorsa kullanıcıya bildirilir. Yahoo'da olmayanlar için İş Yatırım fiyatı yedek kaynak olur.
242. **[yapıldı v2.27]** **Yedek fiyat kaynağının onarılması:** Toplu fiyat (Yahoo quotes) çalışmadığında devreye giren "spark" yedeği HTTP 400 veriyor (istek başına sembol sınırı düşmüş). Parça boyutu küçültülür; böylece ana kaynak düştüğünde fiyatlar 2.000 ayrı istek yerine birkaç toplu istekle gelir.
243. **[yapıldı v2.27]** **Nasdaq-100 üyelik listesi:** Endeks üyeliği kaynağı Nasdaq-100 için 0 üye okuyor; sayfa yapısı değişmiş. Ayrıştırıcı düzeltilir, bulunamazsa son geçerli liste korunur.
244. **[yapıldı v2.27]** **Veri tazeliğinin görünmesi:** Her güncellemede sınıf başına "bugün / 1–4 gün / daha eski" fiyat sayısı ve çalışmayan kaynaklar derleme günlüğüne yazılıyor (v2.26 sonrası eklendi); aynı özet uygulamada fiyat tarihi eski olan varlıkların listesiyle gösterilir.
245. **[yapıldı v2.27]** **Puanın karara yansıması (kullanıcı: "puanlar hep olumlu, gösterge olmuyor"):** 19 Kasım verisiyle ölçüldü: puan 0–100 arasında düzgün dağılıyor, fakat karar mutlak beklenen getiriye bakıyor. BIST'te piyasa beklentisi (%51,7) mevduatı (%41,5) her durumda geçtiği için puanı 0–20 olan hisseler dahil 645 hissenin 644'ü "12 ay tut" görünüyor; ABD'de ise 1.275 hissenin tamamı "kaçın". Çözüm: renk ve karar, hissenin kendi katkısına (BIST 100'e / S&P 500'e göre beklenen fark, puan beşlisinden) göre verilir; piyasa beklentisi ayrı bir satırda gösterilir. Bantlar: 80+ "Güçlü al adayı", 60–80 "Olumlu", 40–60 "Nötr", 20–40 "Zayıf", 0–20 "Sat adayı"; elde tutulan zayıf hisseler için uyarı çıkar.
246. **[yapıldı v2.27]** **ABD puanının kanıt düzeyi:** Geriye dönük testte ABD hisselerinde puan beşlileri arasında getiri farkı çok küçük (6 ayda en iyi ile en kötü arası ~1 puan; BIST'te ~7 puan). ABD puanı "zayıf kanıt" olarak etiketlenir veya yeniden ayarlanır; kanıtı zayıf olan puan kararda daha az ağırlık alır.
247. **[yapıldı v2.32]** **Puanın sınanması ekranda:** Geçmişte verilen puanların sonrasında ne olduğu (puanı yüksekler endeksi geçti mi, düşükler geride kaldı mı) aylık bir tabloyla gösterilir; puanın güvenilirliği kullanıcıya rakamla görünür.
248. **[yapıldı v2.27]** **Açılış hızı:** Sayfa açılışta view.json (14,6 MB) ve series.json (17,8 MB) indiriyor. Liste ve özet için gereken küçük bir dosya önce yüklenir; fiyat geçmişi yalnızca açılan varlık ve tutulan varlıklar için, gerektiğinde çekilir. Açılış süresinin belirgin kısalması beklenir.
249. **[yapıldı v2.27]** **Tek bakışta fon ekranı:** Fonun Özet sekmesi en üstte üç rakam (değer, mevduata göre fark, risk) ve tek bir "şimdi yapılacak" önerisiyle başlar; diğer paneller kapalı başlar ve açıldığında yüklenir. Hiçbir araç kaldırılmaz.
250. **[yapıldı v2.27]** **Renk dilinin tutarlılığı:** Yeşil yalnızca alternatifinden (mevduat veya endeks) iyi olanı, kırmızı yalnızca kötü olanı gösterir; mutlak getiri pozitif diye yeşil gösterilmez. Bütün ekranlarda aynı kural uygulanır.
251. **[yapıldı v2.28]** **Türkçe ekranda kalan İngilizce metinler:** Bütün ekranlar taranarak Türkçe görünümde kalan 28 İngilizce metin (fon "Satırlar ve çıkış planı" notu, piyasa ve kurum araştırması açıklamaları, puan açıklaması, hedef ve risk notları, grafik açıklaması, "BIST equity", "by" vb.) Türkçeye çevrildi.
252. **[yapıldı v2.28]** **Türkçe sektör adları:** Isı haritası, piyasa tablosu ve X-ray'deki İngilizce sektör adları (Finance, Retail Trade, Non-Energy Minerals…) Türkçe gösterilir; aynı sektörün büyük/küçük harf farklı yazımları da aynı adı alır.
253. **[yapıldı v2.28]** **Piyasa tablosunda tek karar:** Tablonun son sütunu her hisseye "Al" yazıyordu; artık kartlardaki kararın aynısı (Al adayı / İzle / Kaçın) renkli etiketle gösterilir.
254. **[yapıldı v2.28]** **Beklenti sütunları renksiz:** "Bekl. 6 ay" ve "Beklenen" sütunları yeşil/kırmızı gösterilmez (tahmin, sonuç değildir); yargıyı karar ve puan bandı taşır.
255. **[yapıldı v2.28]** **Hisse sayfasında çelişki giderildi:** Dolar hisselerde görülen "Avoid — TL mevduat daha çok kazandırıyor" ifadesi "Mevduatın altında" olarak değiştirildi; "Kaçın" yalnızca kararın kendisi için kullanılır. Üst çubuktaki ışık sayaçlarının önüne "Dikkat" yazıldı ve her rengin anlamı ipucunda açıklandı.
256. **[yapıldı v2.30]** **Görünüm seçici (Ayarlar'a dokunmadan):** Üst çubuktaki ⋯ menüsünde "Görünüm": 12 tema (yeni: Gece mavisi, Orman, Kum, Okyanus, Mürdüm, Yüksek kontrast), 7 yazı tipi (yeni: Atkinson Hyperlegible, Nunito), yazı boyutu, grafik renkleri (Canlı, Pastel, Renk körü dostu, Toprak), kazanç/kayıp renkleri (mavi/turuncu seçeneği) ve köşe biçimi. Bu tarayıcıda saklanır.
257. **[yapıldı v2.30]** **Fon simülasyonu — deneme işlemi:** Fonun al/sat çubuğunda "🧪 Simüle et"; Simülasyonlar panelinin ilk sekmesi "Deneme işlemi". Alış/satış yazılır veya öneriden seçilir (zayıf hisseyi sat, bugünün al adayları); fonun şimdi ve sonra beklenen getirisi, mevduata göre farkı, riski, risk başına getirisi, hisse seçiminin endekse göre katkısı, en büyük tek kalemi ve dağılımı gösterilir. "Fona uygula" işlem girişini dolu açar.
258. **[yapıldı v2.30]** **Ana ekrandan ekran görüntüsü veya rapor:** Özet ve Fonlarım'da "📥 Ekran görüntüsü veya rapor" düğmesi; fon açık değilken yapıştırma ve sürükleyip bırakma da çalışır. Emir görüntüsü hisseyi tutan fona bağlanır (bilet dolu açılır); portföy/geçmiş/mevduat görüntüsü o fonun "Bankayla eşitle" paneline gider; hisse sayfası da açılabilir. PDF/CSV raporda, rapordaki hisseleri tutan fon "Mevcut fona ekle" olarak önceden seçilir.
259. **[yapıldı v2.30]** **What If Manager:** Her fonun Geçmiş sayfasında ve her hisse/döviz sayfasında kendi logosuyla: gün gün kâr, aynı paranın vadeli mevduatta getireceği kâr, fonun tamamı / kalem kalem / tek kalem görünümü, "Bunun yerine…" (mevduat, dolar, altın, BIST 100, S&P 500 veya yüksek puanlı hisseler) ve "Bir de bunu ekleseydim…" senaryoları, üzerine gelince tarih tarih değerler; "Şunu dene": aynı günlerde daha iyi olacak seçenekler (geriye dönük) ve bugünün al adayları (simülasyonda denenir). Elde olmayan hisse için tarih ve tutar seçilerek "alsaydım" hesabı.
260. **[yapıldı v2.30]** **Deck ve Sub deck:** Üst sekmeler "Deck", ikinci sıra "Sub deck" olarak adlandırıldı. Her Deck, Sub deck ve fon sayfası sekmesinde küçük simge ve rozet (yapılacak iş sayısı, açık fon, zayıf hisse, kayıt sayısı, getiri, fon kararı); fon sayfasında fonun baş harfleriyle renkli küçük logo, hisse sayfasında sınıf simgesi ve puan bandı rozeti.
261. **[yapıldı v2.34]** **Yeniden dengeleme bekçisi:** Her fon için hedef ağırlıklar belirlenir; bir kalem hedeften belirli bir oranda saptığında bildirim gelir ve dengeyi geri getiren işlemler (vergi ve masraf dahil) hazır gelir.
262. **[yapıldı v2.34]** **Hisse karşılaştırma ekranı:** 2–4 hisse yan yana: fiyat grafiği, puan bandı, temel göstergeler, What If kârı ve risk; "hangisi?" sorusuna tek ekranda cevap.
263. **[yapıldı v2.34]** **Kayıtlı senaryolar:** What If ve deneme işlemi senaryoları adıyla kaydedilir; zamanla "senaryom tuttu mu?" karnesi çıkar.
264. **[yapıldı v2.34]** **Temettü planlayıcı:** Gelecek temettü takvimi, yıllık temettü geliri tahmini ve temettülerin yeniden yatırılması simülasyonu.
265. **[yapıldı v3.5]** **Haftalık otomatik rapor:** Her pazar fonların haftası tek sayfalık PDF olarak hazır olur (isteğe bağlı Telegram ile gönderilir).
266. **[yapıldı v2.34]** **Risk profili anketi:** 6–8 soruluk anketle risk toleransı belirlenir; öneriler, risk bütçesi ve hedef planlayıcı buna göre ayarlanır.
267. **[yapıldı v2.34]** **Aracı kurum maliyet karşılaştırması:** Komisyon, saklama ve döviz makası farklarıyla aynı işlemlerin hangi kurumda kaça mal olacağı.
268. **[yapıldı v2.34]** **Fiyat alarmı merkezi:** Her hisse için fiyat, puan bandı değişimi ve haber alarmları tek listede; bildirimlerle bağlı.
269. **[yapıldı v2.35]** **What If Manager'ı kolay bulmak (kullanıcı: mobilde bulamadım):** Fon sayfasında kendi Sub deck'i "What If" (telefonda beş sütun), fonun Özet'inde ona götüren şerit, hisse ve döviz sayfasının en üstünde atlama düğmesi, ⋯ menüsünün ilk satırı ve Ctrl K'da "what if".
270. **[yapıldı v2.36]** **Bütün "what if" araçları ayrı bir fon Sub deck'inde (kullanıcı: What If Pointer'da görünüyor):** Simülasyonlar paneli ve "Ya şöyle olursa" kaydırıcıları Pointer'dan What If Sub deck'ine taşındı; "Simüle et" oraya gider.

### What If: alternatif senaryolar, 20 yol (kullanıcı: "what if bana alternatif senaryolar göstersin", 2026-11-29)
271. **[yapıldı v2.37]** **Senaryo galerisi:** Gerçek tarih ve tutarlarla hesaplanan senaryolar kârına göre sıralı kartlarda: kâr, size göre fark, en büyük düşüş, küçük çizgi.
272. **[yapıldı v2.37]** **Varlık senaryoları:** Hepsi mevduatta, dolarda, gram altında, BIST 100'de, S&P 500'de.
273. **[yapıldı v2.37]** **Karma portföyler:** Sürekli portföy (dörtte bir), 60/40, altın + dolar, yerli + global.
274. **[yapıldı v2.37]** **Eşit ağırlık, aylık denge:** Aynı isimler eşit ağırlıkla, her ay yeniden eşitlenir, satış yok.
275. **[yapıldı v2.37]** **Zamanlama: bir ay erken / geç:** Her alış 30 gün önce veya sonra; bekleyen para mevduatta.
276. **[yapıldı v2.37]** **Kademeli alım:** Her alış altı aylık eşit parçada; kalanı mevduatta bekler.
277. **[yapıldı v2.37]** **Hiç satmasaydım:** Satışların hiçbiri yapılmasa ne olurdu (satış varsa).
278. **[yapıldı v2.37]** **Zirvede / dipte çıksaydım:** Fonun en yüksek ve en düşük gününde hepsi satılıp mevduata geçseydi.
279. **[yapıldı v2.37]** **Zarar kes:** Maliyetinin %15 altına düşen kalem mevduata geçer.
280. **[yapıldı v2.37]** **Kâr al:** Maliyetinin %25 üstüne çıkan kalem mevduata geçer.
281. **[yapıldı v2.37]** **En iyi / en kötü 5 gün:** Piyasanın en iyi beş gününü kaçırmak ve en kötü beş gününden kaçmak.
282. **[yapıldı v2.37]** **Ölçü birimi:** Kâr TL, dolar veya gram altın cinsinden.
283. **[yapıldı v2.37]** **Dönem seçici:** 1A, 3A, 6A, YB, 1Y, Tümü; ana grafik de uyar.
284. **[yapıldı v2.37]** **Mevduat faizi kaydırıcısı:** Farklı faizle bütün mevduat karşılaştırmaları; bugünkü faize dönüş.
285. **[yapıldı v2.37]** **Yan yana grafik:** Karta dokununca en çok 3 senaryo gerçek ve mevduatla aynı grafikte.
286. **[yapıldı v2.37]** **Sıra göstergesi:** Seçiminizin bütün senaryolar arasındaki yeri bir ölçek çubuğunda.
287. **[yapıldı v2.37]** **Kalem katkısı:** Her kalemin mevduata göre kazandırdığı / kaybettirdiği, çubuklarla.
288. **[yapıldı v2.37]** **Buradan sonra ya olursa:** Fonun günlük hareketlerinden 12 aylık iyi / orta / kötü yelpaze ve mevduatı geçme olasılığı.
289. **[yapıldı v2.37]** **Oynat:** Yan yana grafik ilk günden bugüne akarak çizilir.
290. **[yapıldı v2.37]** **Özet paragrafı ve CSV:** Sıra, en iyi / en kötü senaryo, mevduata göre durum ve en iyi günlerin bedeli tek paragrafta; senaryo tablosu CSV olarak.

### Işık, görsel, animasyon, yükleme, arayüz ve renk, 30 yol (2026-11-29)
291. **[yapıldı v2.37]** **Seans halkası:** Açık piyasa ışığının çevresinde seansın geçen kısmı.
292. **[yapıldı v2.37]** **Işık şekilleri:** Görünüm › Işıklar: renk + şekil (kırmızı elmas, turuncu üçgen, gri halka …).
293. **[yapıldı v2.37]** **Acil ışık dalgası:** Hızlı yanıp sönen ışıktan yayılan dalga.
294. **[yapıldı v2.37]** **Yeni ışık halkası:** Bir ışık belirdiğinde bir kez açılan halka.
295. **[yapıldı v2.37]** **Koyu tema parıltısı ve nefes:** Koyu temalarda ışık parıltısı; kapalı piyasa ışıkları yavaşça nefes alır.
296. **[yapıldı v2.37]** **Harf avatarları:** Piyasa kartlarında sembolden üretilen renkli harf rozeti.
297. **[yapıldı v2.37]** **Kapak tonu:** Her fon ve hisse sayfasının üst çubuğunda kendine özgü renk tonu.
298. **[yapıldı v2.37]** **Boş durum çizimi:** Boş mesajların üstünde küçük grafik çizimi.
299. **[yapıldı v2.37]** **Tema önizlemesi:** Görünüm'de temalar küçük ekran olarak.
300. **[yapıldı v2.37]** **Sub deck geçişi:** Sub deck değişince paneller kayarak gelir.
301. **[yapıldı v2.37]** **Deck geçişi:** Deck değişince kartlar sırayla gelir.
302. **[yapıldı v2.37]** **Kendini çizen grafikler:** Grafik çizgileri ilk açılışta çizilerek belirir.
303. **[yapıldı v2.37]** **Dokunma dalgası:** Düğmeye dokunulan noktada kısa dalga.
304. **[yapıldı v2.37]** **Hareket ayarı:** Görünüm › Hareket: Tam / Az / Kapalı.
305. **[yapıldı v2.37]** **İlerleme çubuğu:** Veri gelirken üstte ince çubuk (0,3 sn'den uzun yüklemelerde).
306. **[yapıldı v2.37]** **Vurgu renkli iskelet:** Yükleme iskeletleri temanın vurgu rengiyle parlar.
307. **[yapıldı v2.37]** **Hayalet grafik:** What If hesaplanırken kesik çizgili hayalet grafik.
308. **[yapıldı v2.37]** **Açılış ipuçları:** İlk açılış ekranında dönen ipuçları.
309. **[yapıldı v2.37]** **Çevrimdışı şeridi:** Bağlantı kopunca alt şerit, gelince kısa bildirim.
310. **[yapıldı v2.37]** **Buzlu cam üst çubuk:** Sayfa kayınca üst çubuk buzlu cam olur.
311. **[yapıldı v2.37]** **Kaydırarak Sub deck:** Telefonda fon sayfasında sağa-sola kaydırma.
312. **[yapıldı v2.37]** **Hafif titreşim:** Telefonda önemli dokunuşlarda 8 ms titreşim.
313. **[yapıldı v2.37]** **Başa dön:** Uzun sayfalarda yuvarlak ↑ düğmesi.
314. **[yapıldı v2.37]** **Yoğunluk kısayolu:** Görünüm'de Ayarlar'daki yoğunluk tercihine kısayol (Terminal, Analist, Rahat, Okuma).
315. **[yapıldı v2.37]** **Odak halkası:** Klavyeyle gezinmede vurgu renkli odak halkası.
316. **[yapıldı v2.37]** **Dört yeni tema:** Gün batımı, Kutup ışığı, Gül, orangegoat.
317. **[yapıldı v2.37]** **Saate göre tema:** 07–19 Kâğıt, sonra Gece mavisi; 10 dakikada bir kontrol.
318. **[yapıldı v2.37]** **Vurgu rengi kısayolu:** Görünüm'de Ayarlar'daki vurgu rengi tercihine kısayol.
319. **[yapıldı v2.37]** **Kâr/zarar zemini:** Tablolarda kâr ve zarar hücrelerine yumuşak renk zemini.
320. **[yapıldı v2.37]** **Kaydırma çubuğu ve seçim:** Temaya uygun ince kaydırma çubukları ve metin seçim rengi.

### Deck yerleşimi, 10 yol (kullanıcı: "deck yerleşimini 10 yolla geliştir", 2026-11-29)
321. **[yapıldı v2.37]** **Bilgisayarda Deck yeri:** Üstte, sol kenarda (dikey şerit) veya altta (yüzen çubuk).
322. **[yapıldı v2.37]** **Telefonda Deck yeri:** Altta veya üstte.
323. **[yapıldı v2.37]** **Deck sırası:** Görünüm'de ↑ ↓ ile; tarayıcıda saklanır.
324. **[yapıldı v2.37]** **Deck gizleme:** Kullanılmayan Deck gizlenir; Özet ve Ayarlar hep kalır; açık olan gizli Deck geçici görünür.
325. **[yapıldı v2.37]** **"+" düğmesi:** Gizlenen Deck'ler çubuğun sonundaki "+" menüsünden tek dokunuşla açılır.
326. **[yapıldı v2.37]** **Görünür kalan çubuk:** Bilgisayarda sayfa kayarken üst çubuk ve Deck'ler görünür kalır; istenirse kayar.
327. **[yapıldı v2.37]** **Sub deck menüsü:** Deck üzerinde durunca, sağ tıklayınca veya telefonda uzun basınca o Deck'in Sub deck'leri.
328. **[yapıldı v2.37]** **Tuşlar:** Alt+1…9 sıradaki Deck; [ ve ] Sub deck'ler (fon sayfasında fonun Sub deck'leri) arasında.
329. **[yapıldı v2.37]** **Kayan işaret:** Açık Deck'i gösteren işaret yeni Deck'e kayarak geçer.
330. **[yapıldı v2.37]** **Telefonda çekilen çubuk:** Aşağı kaydırırken alt çubuk çekilir, yukarı kaydırınca gelir; kapatılabilir.
331. **[yapıldı v2.38]** **Tema telefonda bulunamıyordu (kullanıcı):** Üst çubuğa Görünüm'ü açan palet düğmesi; ⋯ düğmesi belirgin; menüde Görünüm ilk sırada; menüdeki İngilizce kalan satırlar uygulama diline çevrildi.
332. **[yapıldı v2.39]** **Deck çubuğundaki asimetri (kullanıcı, telefon ekran görüntüsü):** Eşit sütunlar, aynı simge kutusu, rozet simgenin sağ üstünde, ışık noktası sol üstünde, etiketler bölünmeden.
333. **[yapıldı v2.39]** **Üst çubuk fon sayfasını örtüyordu (test turunda bulundu):** Görünür kalan üst çubuğun katman sırası fon sayfasının altına alındı.
334. **[yapıldı v2.40]** **Yeni sürüm telefonda görünmüyordu (kullanıcı: "hiçbiri olmamış"):** Servis çalışanı sayfayı tarayıcı önbelleğini atlayarak ister; yayın damgasında sürüm numarası; açılışta yeni sürüm varsa bir kez kendini yeniler, açıkken "Yeni sürüm hazır" şeridi.
335. **[yapıldı v2.41]** **Palet Ayarlar'ın içinde (kullanıcı):** Görünüm bölümü Ayarlar'ın en üstünde; üst çubuktaki palet düğmesi kaldırıldı; ⋯ › Görünüm ve Ctrl K oraya gider.
336. **[yapıldı v2.41]** **Alt Deck çubuğu boşluksuz ve eşit (kullanıcı):** Altı eşit hücre, kenardan kenara ve en alta; eski gizli işaret öğesi (sağdaki boşluğun sebebi) kaldırıldı.
337. **[yapıldı v2.41]** **Kaydırınca yerinden oynayan Deck çubuğu (bulundu):** Buzlu cam efekti sabit çubuğun çerçevesini değiştiriyordu; Deck çubuğu sabitken efekt kapalı.
338. **[yapıldı v2.41]** **Ayarlar simgesi iki dişli (kullanıcı).**
339. **[yapıldı v2.41]** **Sub deck menüsü tıklamadan sonra açılmaz; telefonda çubuğun gizlenmesi varsayılan kapalı.**
340. **[yapıldı v2.42]** **Telefon kenarındaki turuncu çubuklar tema renginde (kullanıcı):** theme-color temanın arka planını izler; bildirim dosyasında koyu nötr renk.

## Executive Line: toplu yenileme önerisi (kullanıcı: "total make over, kullanıcı için kolay olmalı", 2026-11-30)
Kullanıcı önizlemeyi onayladı; orangegoat v3.0 Executive Line olarak yapıldı.

### Mantık ve kural seti
341. **[yapıldı v3.0]** **Tek karar motoru:** Puan, Pointer görüşü, Kurul kararı, fon kararı ve uyarılar tek bir karar katmanından beslenir; aynı enstrüman için iki ekranda farklı söz çıkmaz.
342. **[yapıldı v3.0]** **Beş kelimelik karar dili:** Her yerde yalnızca Sat, Azalt, Tut, Ekle, Güçlü al; ayrıca Bekle (veri eski veya yetersiz).
343. **[yapıldı v3.0]** **Kararda gecikme payı (histerezis):** Karar ancak eşiği belirgin aşınca ve en az 3 gün sürünce değişir; günlük gidip gelme biter.
344. **[yapıldı v3.0]** **Eski veriyle karar yok:** Fiyat 2 iş gününden eskiyse karar Bekle olur ve nedeni yazılır.
345. **[yapıldı v3.0]** **Kişisel uygunluk kuralı:** Karar kullanıcının risk profili, vadesi, vergi durumu ve fondaki pay sınırıyla süzülür.
346. **[yapıldı v3.0]** **Uyarı bütçesi:** Günde en fazla 3 önemli bildirim; tekrarlar birleşir, aynı konu 7 gün susar; kalanlar Gelen kutusunda.
347. **[yapıldı v3.0]** **Kural kataloğu:** Her kuralın adı, eşiği, kaynağı ve geçmiş isabeti Ayarlar'da tek listede görünür, açılıp kapatılabilir.

### Puanlama
348. **[yapıldı v3.0]** **Executive Puanı (0–100):** Üç ayak: Getiri beklentisi (maliyet ve vergi sonrası, mevduata göre), Risk, Uyum. Mevcut v3 puanı Getiri ayağının girdisi olur.
349. **[yapıldı v3.0]** **Mutlak çıpa:** Göreli sıralamaya ek olarak mevduatı geçme olasılığı; düşen piyasada ilk sıradaki hisse otomatik olarak iyi görünmez.
350. **[yapıldı v3.0]** **Güven düzeyi:** Veri derinliği, sinyallerin uyumu ve geçmiş isabete göre düşük, orta, yüksek.
351. **[yapıldı v3.0]** **Portföy ve fon sağlık puanı:** Getiri, Risk, Çeşitlilik, Maliyet alt puanlarıyla 0–100.
352. **[yapıldı v3.0]** **Puan karnesi:** Geçmiş kararların mevduata göre sonucu, karar türüne ve piyasaya göre ayrı; her kararın yanında kısa isabet notu.
353. **[yapıldı v3.0]** **Haftalık yeniden ayar:** Ağırlıklar haftalık kalibrasyonda yeniden öğrenilir; büyük ağırlık değişimi karnede raporlanır.

### Tavsiye
354. **[yapıldı v3.0]** **Bugün 3 karar:** Özet'te önem sırasına göre en fazla üç eylem, tek dokunuşla taslak işlem.
355. **[yapıldı v3.0]** **Neden ve ne zaman değişir:** Her kararda en güçlü 4 sebep (artı/eksi) ve kararı değiştirecek fiyat veya koşul.
356. **[yapıldı v3.0]** **Elimde X TL var:** Danışman'da serbest soru; profile göre dağılım, beklenen net getiri ve en kötü senaryo.
357. **[yapıldı v3.0]** **Tek düzeltme:** Her fon için en çok puan kazandıran tek işlem, önce/sonra ve maliyetiyle.
358. **[yapıldı v3.0]** **Gözden geçirme takvimi:** Her pozisyon için bir sonraki kontrol tarihi; o gün gelmeden gereksiz uyarı yok.
359. **[yapıldı v3.0]** **Sade dil:** Tavsiye metinleri kısa cümle, rakam ve tarihle; terimler dokunulunca açıklanır.

### Arayüz ve kolay kullanım
360. **[yapıldı v3.0]** **Beş Deck:** Özet, Portföy, Piyasalar, Danışman, Ayarlar. Pointer, Yönetim Kurulu, What If ve Tavsiye karnesi Danışman'ın Sub deck'leri olur; hiçbir araç kaldırılmaz.
361. **[yapıldı v3.0]** **Sade üst çubuk:** Logo, arama, bildirim; piyasa ışıkları ve veri durumu tek satırlık durum çizgisine iner.
362. **[yapıldı v3.0]** **Yönetici brifingi:** Özet'te toplam varlık, bugünkü değişim, mevduata göre fark, 3 karar ve portföy sağlığı; geri kalanı aşağıda katlanır.
363. **[yapıldı v3.0]** **Tek karar kartı:** Hisse sayfası karar, puan, üç ayak, neden ve ne zaman değişir ile açılır; ayrıntılar altta.
364. **[yapıldı v3.0]** **Üç soruluk başlangıç:** Risk, vade, hedef; tavsiyeler hemen kişiselleşir.
365. **[yapıldı v3.0]** **Piyasalar kısalır:** Bir bakışta kartlar ve ısı haritası üstte, diğer bölümler katlanır.
366. **[yapıldı v3.0]** **Basit görünüm varsayılan:** Uzman görünüm Ayarlar'dan açılır.

### Görünüm
367. **[yapıldı v3.0]** **Executive kimliği:** Gece laciverti zemin, şampanya altını vurgu, turuncu keçi yalnızca logoda; adı "orangegoat Executive Line".
368. **[yapıldı v3.0]** **Yazı:** Rakam ve başlıkta Charter (serif), metinde Inter, sembolde JetBrains Mono; sayılar hizalı.
369. **[yapıldı v3.0]** **İki ana tema:** Gece laciverti ve Fildişi (açık); mevcut temalar Görünüm › Diğer temalar altında korunur.
370. **[yapıldı v3.0]** **Yeni monogram:** Altın çerçeveli keçi monogramı; uygulama simgesi ve açılış ekranı yenilenir.
371. **[yapıldı v3.0]** **Sakin hareket:** Animasyonlar kısaltılır; yanıp sönen ışıklar yalnızca gerçek acil durumda.

## orangegoat & Co.: yatırım bankası yapısı (kullanıcı, 2026-11-30)
Kullanıcı hiyerarşiyi ve aşamalı planı onayladı. Logo: kayadaki keçi (3. tur, 5. seçenek). İsimler Londra, Frankfurt ve Cenevre bankacıları; “Est. 1920” ve “yatırım bankası” ifadeleri kullanılmayacak (kullanıcı, 2026-12-01).

### Banka yapısı ve aktörler
372. **[yapıldı v3.1]** **orangegoat & Co. yatırım bankası:** Uygulama bir yatırım bankası gibi çalışır; Brifing, Fonlar, Piyasalar, Banka, Ayarlar Deck'leri.
373. **[yapıldı v3.1]** **Hiyerarşi:** Başkan (siz) → Genel Müdür → İcra Kurulu → masa direktörleri → analistler; her fona bir fon yöneticisi. Banka Deck'inde organizasyon şeması.
374. **[yapıldı v3.1]** **İsim ve avatar:** Her aktörün adı, unvanı ve küçük avatarı; departman rozeti.
375. **[yapıldı v3.1]** **Genel Müdür:** Bütün aktörlerin notlarını toplayıp günlük brifingi yazar.
376. **[yapıldı v3.1]** **Chief Economist:** Faiz, kur, enflasyon ve rejime göre ev görüşü ve genel strateji; varlık sınıfı ağırlıklarını önerir.
377. **[yapıldı v3.1]** **Chief Investment Officer:** Fon yöneticilerini denetler, masa direktörlerinin önerilerini fonlara dağıtır.
378. **[yapıldı v3.1]** **Treasurer (Hazine):** Sizi güvenli tarafa çeker; nakit, mevduat payı ve likidite tamponu; aşırı risk alan öneriye şart koyar.
379. **[yapıldı v3.1]** **Chief Risk Officer:** Limitler, zarar-kes, stres testi, yoğunlaşma; limit aşımında uyarır.
380. **[yapıldı v3.1]** **General Counsel:** Lighthouse, SPK, BDDK, KAP ve vergi gelişmelerini izler; fonları etkileyenleri bildirir.
381. **[yapıldı v3.1]** **Reporting Manager:** Raporlardan sorumlu; kişiye göre bölüm ve ayrıntı seçimi.
382. **[yapıldı v3.1]** **Model Doğrulama ve Öğrenme:** Her tahmini sonuçla karşılaştırır, nedenini kaydeder, aynı hatanın tekrarını önleyecek ayarı yapar ve “Ders” notu düşer.
383. **[yapıldı v3.1]** **Data Health Manager:** Veri tazeliği, eksik gün, aykırı fiyat, kaynak hatası; sorun olunca rapor.
384. **[yapıldı v3.1]** **Banka Mutabakat Müdürü:** Uygulamadaki bakiyeleri banka/aracı kurum ekstresiyle karşılaştırır; gerektiğinde ekstre ister.
385. **[yapıldı v3.1]** **Development Manager:** Hataları ve çalışmayan düğmeleri izler; isteğiniz üzerine düzeltme prompt'u üretir.
386. **[yapıldı v3.1]** **Masa direktörleri:** BIST Hisse, ABD Hisse, Fonlar (TEFAS), Options & Futures (VİOP), Commodities, FX & Currency, Deposit, Fixed Income.
387. **[yapıldı v3.1]** **Analistler:** Teknik, Temel, Kantitatif, Makro, Banka, Sanayi, Enerji, Teknoloji, Fon; raporlarını fon yöneticisine verir.

### Fon yöneticisi ve tavsiye dili
388. **[yapıldı v3.1]** **Fon yöneticisi her fonda:** Kâr odaklı; analist raporlarını okur, açık cümleyle karar verir: “X sıkıntılı, elden çıkar”, “X'i sat, Y'yi al”.
389. **[yapıldı v3.1]** **Tutma planı özeti:** “THYAO 3 ay, GARAN 1 hafta tutacağız” ve gerekçesi.
390. **[yapıldı v3.1]** **Gün içi kâr/zarar anlatımı:** Açılıştan beri kalem kalem TL kazanç/kayıp; mevduat ve dolar dahil.
391. **[yapıldı v3.1]** **Gün ve hafta kapanışı tahmini:** Aralığıyla birlikte; gün sonunda “tuttu / tutmadı, çünkü…” değerlendirmesi.
392. **[yapıldı v3.1]** **Daha açık tavsiyeler:** Kısa cümle, rakam, tarih; jargon yok; her tavsiyede ne yapılacak, ne kadar, neden.

### Puanlama, ROI, What If
393. **[yapıldı v3.4]** **Puanlama v4:** Akademik literatür ve 2017–2026 BIST/ABD testleriyle seçilen faktörler (12-1 momentum, 52 hafta zirvesi, düşük oynaklık, kalite, değer) ve kanıtı olan gösterge olayları (taban benzeri düşüş, hacimli düşüş, piyango sıçraması); puan “3 ayda mevduatı geçme olasılığı” olarak okunur; ileriye dönük (walk-forward) doğrulama ve puan dilimlerine göre isabet tablosu.
394. **[yapıldı v3.4]** **ROI ayrı Sub deck:** Tek “en iyi” sayı yerine kötü/orta/iyi senaryo, gerçekleşen ve beklenen, süreye göre dinamik; maliyet ve vergi sonrası.
395. **[yapıldı v3.4]** **What If binlerce simülasyon:** Hisse ve senaryo seçimi kolay; 1.000–10.000 yollu Monte Carlo, sonuç dağılımı ve olasılıklar.

### Fon ve VİOP düzenleme
396. **[yapıldı v3.3]** **Fon düzenleme kolaylaşır:** Tek ekranda kalem listesi, satırda düzenle/sil, sürükle değil tıkla; değişiklik önizlemesi.
397. **[yapıldı v3.5]** **VİOP analizi daha doğru:** Kontrat çarpanı, teminat, uzlaşma fiyatı, vade devri ve günlük kâr/zarar doğrulanır; Options & Futures Director önerir.
398. **[yapıldı v3.5]** **VİOP düzenleme mantıklı:** Pozisyon aç/kapat/devret akışı, teminat hesabıyla.

### Raporlar, logo, düzen
399. **[yapıldı v3.5]** **Raporlar:** Kapak sayfası, 1920 tarzı keçi arması, antet; her zaman Times New Roman 11 punto; anlaşılır bölümler.
400. **[yapıldı v3.5]** **Özelleştirilebilir raporlar:** Bölüm, sıra, ayrıntı ve alıcıya göre şablon; Reporting Manager hazırlar.
401. **[yapıldı v3.2]** **Uygulama logosu:** Daha minimalist keçi; 4 alternatif önerildi.
402. **[yapıldı v3.3]** **Logolar ve rozetler:** Tek bir çizim diliyle yeniden çizilir.
403. **[yapıldı v3.3]** **Düzen:** Her şey yerli yerinde; Deck ve Sub deck yerleşimi yeniden düzenlenir.
404. **[yapıldı v3.5]** **Çalışmayan düğme yok:** Her ekranı tıklayan otomatik tarama her sürümde çalışır.
405. **[yapıldı v3.0]** **“Executive” yazımı:** Türkçe büyük harfte İ olmaz (v3.0'da düzeltildi).

### Önerdiğim ek aktörler ve özellikler
406. **[yapıldı v3.1]** **Compliance (Uyum) Müdürü:** İşlemler profil ve kural ile uyumlu mu; uygunsuz öneriyi işaretler.
407. **[yapıldı v3.1]** **Vergi Müdürü:** Stopaj, temettü vergisi, ABD vergisi; satışı vergi açısından en iyi güne kaydırır.
408. **[yapıldı v3.1]** **İşlem (Trading) Masası:** Emir zamanlaması, maliyet, lot; taslak işlemleri hazırlar.
409. **[yapıldı v3.3]** **Yatırım Komitesi toplantısı:** Haftalık; ekonomist, CIO, hazine, risk ve fon yöneticileri oy verir, tutanak çıkar (mevcut Yönetim Kurulu motoru üzerine).

## Ciddi arayüz, Kurul ve fon düzenleme (kullanıcı, 2026-12-06)
Kullanıcı: banka görevlileri oyun gibi duruyor, isim konmasın; Kurul daha isabetli takip etsin ve daha iyi sorular sorsun; fonlar daha kolay ayarlansın.
410. **[yapıldı v3.3]** **İsimsiz birimler:** İsim, avatar, ofis şehri ve organizasyon şeması kalkar; her birim işlevi, çizgi simgesi, tek cümlelik bulgusu ve durum etiketiyle görünür. Fon yöneticisi “Fon 1 yönetimi” olur.
411. **[yapıldı v3.3]** **Günlük not:** Banka Deck'i en fazla 3 maddelik, aciliyete göre sıralı bir notla açılır.
412. **[yapıldı v3.3]** **Durum etiketi standardı:** Normal / İzle / Aksiyon; renk yalnızca Aksiyon'da.
413. **[yapıldı v3.3]** **Kurulda isim yok:** Ünlü yatırımcı isimleri ve masa çizimi kalkar; oylar beş bakış açısında toplanır (Değer, Büyüme, Makro, Kantitatif, Risk ve Finans).
414. **[yapıldı v3.3]** **Portföyden sorular:** Kurul soruları pozisyon ağırlığı, stop, vade sonu, nakit ve takvimden kendiliğinden üretilir; serbest soru açık kalır.
415. **[yapıldı v3.3]** **Karar defteri:** Her karar fiyatıyla kaydedilir; 1 hafta, 1 ay ve 3 ay sonra mevduata ve BIST'e karşı otomatik notlanır.
416. **[yapıldı v3.3]** **Öğrenen ağırlıklar:** İsabetsiz bakış açısının ağırlığı düşer (alt sınır 0,5); tekrar eden hata için ders kuralı eklenir.
417. **[yapıldı v3.3]** **Gözden geçirme tarihi:** Her karara tarih ve iptal koşulu (fiyat veya stop) yazılır.
418. **[yapıldı v3.3]** **Tek tablo fon düzenleme:** Bütün kalemler tek tabloda; hedef yüzde − / + veya tutar ile; toplam otomatik %100; “⋯” menüsünde düzenle, tarih, sil.
419. **[yapıldı v3.3]** **Kaydetmeden önizleme ve hızlı dağıtım:** Alım/satım listesi, maliyet ve risk etkisi; profile göre, eşit ağırlık, kurul önerisi, mevduata çevir düğmeleri.
420. **[yapıldı v3.3]** **Borsa havası (DAX / NYSE):** Üstte BIST 100, DAX 40, NYSE Composite, S&P 500, USD/TRY ve gram altın şeridi; İstanbul, Frankfurt (Xetra) ve New York (NYSE) saatleri ve açık/kapalı durumu; kayan fiyat bandı; sabit genişlikli rakamlar, keskin köşeler, borsa mavisi vurgu; altın yalnızca markada.

## Ek öneriler (kullanıcı “Başka ne yapabilirsin”, 2026-12-06)
421. **[yapıldı v3.4]** **Reel getiri:** Her fonun getirisi TÜFE (EVDS), mevduat, dolar, altın ve BIST 100 ile yan yana; “enflasyonu yendi mi” tek satırda.
422. **[iptal: kullanıcı istemedi, 2026-12-06]** **Stres testi senaryoları:** Ağustos 2018 kur şoku, Aralık 2021, Mart 2023 ve 2020 pandemi düşüşünü bugünkü fonlara uygular; TL kaybı ve toparlanma süresi.
423. **[yapıldı v3.4]** **Korelasyon ve çeşitlendirme haritası:** Kalemler birlikte mi hareket ediyor; “gerçekte kaç bağımsız kalem” sayısı.
424. **[yapıldı v3.5]** **Takvim Deck'i:** KAP bilanço tarihleri, temettü, genel kurul, TCMB/Fed/ECB kararları, VİOP vade sonu, mevduat vadeleri tek takvimde.
425. **[yapıldı v3.3]** **İşlem öncesi kontrol listesi:** Ağırlık sınırı, stop, likidite, vergi, maliyet ve kurul kararı; hepsi geçmeden bilet açılmaz (isteğe bağlı).
426. **[yapıldı v3.5]** **İzleme listesi ve giriş fiyatı:** Almak istediğiniz hisseye hedef giriş fiyatı; fiyat gelince bildirim ve kurul sorusu.
427. **[yapıldı v3.5]** **Yıl sonu vergi dosyası:** Satış kâr/zararı, stopaj, temettü ve ABD gelirleri; beyanname için hazır tablo.
428. **[yapıldı v3.5]** **Haftalık rapor:** Pazartesi sabahı PDF; geçen hafta, tahminlerin tutup tutmadığı, bu haftanın 3 işi (Times New Roman 11).
429. **[yapıldı v3.3]** **Telefon düzeni:** Altta 5 Deck çubuğu, büyük dokunma alanları, tek elle kullanım.
430. **[yapıldı v3.5]** **Yedek ve geri yükleme:** Tek tıkla bütün fonlar ve ayarlar dosyaya; başka cihaza taşıma.
431. **[yapıldı v3.3]** **Etiket yerine komut (kullanıcı, 2026-12-06):** “Hold, Trim, Sell below, flip, conf” gibi terimler kalkar. Her tavsiye aynı kalıpta: Komut (fiil + lot + TL), Ne zaman ve nasıl (gün, emir türü, limit fiyat, para nereye), Neden (en fazla 3 rakamlı madde), Vazgeçme koşulu, Sonraki kontrol tarihi, Güven (geçmiş isabet). Puan bantları düz cümleyle açıklanır (78 ve üstü: Al; 45–61: Dokunmayın; 32'nin altı: Tamamını satın).

## İki senaryolu tavsiye ve Teknik Analiz birimi (kullanıcı, 2026-12-06)
432. **[yapıldı v3.3]** **İki senaryo:** Her alım ve satım komutunun altında “Yaparsanız” ve “Yapmazsanız” sonuçları 1 ay için TL olarak yan yana; beklenen, kötü (10'da 1) ve iyi durum, mevduata göre olasılık.
433. **[yapıldı v3.3]** **Bunu incele:** Komutun altındaki düğmeyle birimler (Risk, Hazine, Teknik Analiz, Strateji, Vergi) ve kurul bakış açıları o tavsiyeyi tartışır; sonuç onay, şartlı onay veya değişiklik olarak yazılır.
434. **[yapıldı v3.4]** **Teknik Analiz birimi:** Hareketli ortalamalar (50/200 ve BIST için 22 gün), destek/direnç, trend çizgisi, omuz-baş-omuz ve çift dip gibi formasyonlar (algoritmayla, hacim teyidiyle), RSI; grafik üzerinde adım adım hareketli çizim; sonunda sonuç, güven ve gerekçe.
435. **[yapıldı v3.3]** **Formülleri ve hesaplamaları göster:** Her sonucun arkasındaki formül, gerçek rakamlarla adım adım.
436. **[yapıldı v3.3]** **Hesabı bana anlat:** Aynı hesap en sade dille, günlük hayattan benzetmelerle.
437. **[yapıldı v3.4]** **Akademik dayanak paneli:** Brock-Lakonishok-LeBaron (1992), Ülkü (2009, BIST), Park-Irwin (2007), Bajgrowicz-Scaillet (2012), Lo-Mamaysky-Wang (2000), Moskowitz-Ooi-Pedersen (2012), George-Hwang (2004), Odean (1998), Kahneman-Tversky (1979); her birinin uygulamada nasıl kullanıldığı. Teknik sinyal tek başına karar vermez; isabet karnesiyle ağırlıklandırılır.
438. **[yapıldı v3.3]** **Açılış ekranı, işlem salonu (kullanıcı, 2026-12-06):** NYSE ve DAX işlem salonu havası: üstte kayan büyük fiyat panosu ve endeks şeridi, iki yanda DAX ve NYSE eğrisi çizilir, altta perspektifli işlem masaları yanıp söner; ortada kayadaki keçi maskotu yükselir, başını sallar ve göz kırpar; İstanbul, Frankfurt, New York saatleri; yükleme çubuğu. Hareket azaltma ayarında animasyon kısalır.
439. **[yapıldı v3.4]** **Kütüphane 200 kaynak (kullanıcı, 2026-12-06):** 30 kitap ve 170 akademik makale (research/KUTUPHANE.md, research/library.json); her birinin bulgusu ve uygulamada kullanımı. Bank Deck'inde aranabilir “Kütüphane” Sub deck'i; her tavsiyenin “Formülleri göster” bölümünde dayandığı kaynaklar.
440. **[yapıldı v3.3]** **Bekleme odası (kullanıcı, 2026-12-06):** Üst çubukta bir düğme; basınca tam ekran işlem salonu ekran koruyucusu. NYSE, Xetra (DAX) ve BIST üç sütun: endeks büyük rakamla, gün içi eğri, borsa saati ve açık/kapalı ışığı, dikey kayan hisse listesi; üstte iki sıra kayan fiyat panosu; altta ısı haritası ve “Son dakika” bandı; fiyat değişince satır yeşil/kırmızı yanar ve bip sesi; açılış zili düğmesi; ses aç/kapa, tam ekran, Esc ile çıkış. Uygulamada yalnız gerçek son fiyatlar kullanılır, uydurma fiyat hareketi gösterilmez; veri yenilendikçe değişen kalemler yanar. **Kullanıcı minimalist istedi (2026-12-06):** ısı haritası, haber bandı, filigran ve ikinci pano kalkar; tek ince kayan pano altta; ince yazı ve çizgi eğri; ışık yalnız sembolün yanında küçük nokta; bip sesleri yumuşak ve seyrek; düğmeler yalnız yazı; arka plan daha koyu mavi (#06112a); her borsa ayrı kartta ve kendi renginde (NYSE mavi, DAX altın, BIST mercan); eğrinin rengi borsanın rengi, yükseliş/düşüş yalnız rakamda yeşil/kırmızı.

## Kullanıcının ekledikleri
(boş)
441. **[yapıldı v3.6]** **Gonglar (kullanıcı, 2026-12-06):** Bir piyasa açıldığında (İstanbul 10:00, Frankfurt 09:00, New York 09:30 yerel saatle) tek uzun gong; önemli bir gelişmede (Aksiyon uyarısı, giriş fiyatı, fiyat alarmı, teminat çağrısı) kısa aralıklı üçlü gong; bir fon kurulduğunda iki vuruşlu gong; BIST seansı kapandıktan sonra fonlar o seansı kârla kapattıysa yükselen beşli kutlama gongu (günde bir kez, kapanış fiyatları gelince). Ses Web Audio ile bronz gong gibi sentezlenir; Ayarlar › Sesler bölümünde her biri ayrı açılıp kapanır, ses düzeyi ve “Dinle” düğmeleri vardır. Bekleme odasının açılış zili de gong olur. Tarayıcı sesi ancak sayfada bir tıklamadan sonra ve uygulama açıkken çalar. **Kullanıcı daha çok borsa gongu istedi (2026-12-06):** ses, borsa açılışındaki elektrikli zile çevrildi: tokmak bronz kubbeye saniyede yaklaşık 19 kez vurur, sonra kubbe salonda yankılanarak söner. Açılışta yaklaşık 3,5 saniye çalar; önemli gelişmede üç kısa çalış; fon kuruluşunda iki tınlama; kârlı kapanışta yükselen beş çalış, sonuncusu uzun.
442. **[yapıldı v3.7]** **Add transaction orders from SS's (kullanıcı, 2026-12-08):** Fon sayfasında aracı kurumun “Yatırım işlem geçmişi” ekran görüntüsünden (bir veya birkaç görüntü) geçmiş alış ve satışlar okunur; her biri kendi tarihine, en eskiden başlayarak fon defterine tek adımda (geri alınabilir) yazılır ve fonun son durumu buna göre güncellenir. Listeler adet değil tutar gösterdiği için adet o günün kapanış fiyatından tahmin edilir; tutar ekrandakiyle birebir tutar. Okuma bu cihazda yapılır. Sorun olan satırlarda uygulama kullanıcıya soru sorar: tarih veya tutar okunamadıysa, kuruş ayracı belirsizse (“Doğru” düğmesi), fon kurulmadan önceki tarih, satılacak pay yoksa, son satıştan sonra küçük bir kalan varsa (“Tamamı mı satıldı?”). Daha önce kaydedilmiş satırlar tanınır ve atlanır.
443. **[yapıldı v3.7.1]** **Kesirli hissenin tamamı satılamıyordu (kullanıcı, 2026-12-08):** NVDA gibi kesirli adetlerde (örneğin 0,232570516) “Tümü” düğmesi adedi dört basamağa yuvarlayıp eldekinden büyük yazıyordu (0,2326) ve onay düğmesi kapanıyordu; ½ düğmesi kesirli adedi sıfıra yuvarlıyordu; fon düzenleyicide hedef %0 yapılınca 1 lotun altındaki satış atlanıyordu. Artık son gösterilen basamağın yarısı (0,00005) kadar fark tamamı sayılır ve pozisyon kapanır; ½ ve fon düzenleyici ABD hisselerinde ve TEFAS fonlarında 0,0001 adımla kesirli adet kullanır.
444. **[yapıldı v3.8]** **Anlaşılırlık ve takip (kullanıcı, 2026-12-11; tüm uygulama: çok panel, son durum net değil, işlem takibi zor, terimler anlaşılmıyor):** Hiçbir araç kaldırılmadı. Fon sayfasında her sekmenin üstünde “Şu an” satırı (fon değeri, yatırılan, kâr/zarar, fondaki nakit, son seans, son hareket; Özet sekmesinde aynı rakamlar zaten en üstte olduğu için gizli). Geçmiş sekmesinin başında “Hareketler”: her alış, satış, temettü ve nakit hareketi sade bir cümleyle, aylara göre, en yeni üstte; “Tam defteri göster” düğmesi basit görünümde gizli olan düzenlenebilir defteri açar. Fon sekmelerinde ve en kalabalık ekranlarda (Özet, Performans, Model karnesi) ana paneller görünür kalır, gerisi adları başlıkta yazan tek bir “Daha fazlası (n)” bölümünde durur; açık/kapalı tercihi hatırlanır. Teknik terim içeren başlıkların yanına “?” eklendi; basınca tek cümlelik açıklama çıkar; Sözlük'e Pointer, What If, Fon sağlığı, Zaman makinesi, Beklenti yelpazesi, Kurul, Puanlama v4, Isı haritası, Servet nehri eklendi.
445. **[yapıldı v3.9]** **Bugün, son 6 saat, sade What If (kullanıcı, 2026-12-12: “son seans ekranını anlamıyorum; o gün ne kadar kâr/zarar yapıldı ve son 6 saatte ne oldu göstersin; karşılaştırma daha basit çalışsın”):** Günlük kâr/zarar yalnızca kendi piyasasının son seansına ait fiyatları sayar (önceden 36 gün eski fiyatların günlük değişimi de toplanıyordu); kur hareketi yalnızca kur taze ise eklenir; piyasa ve gün adı yazılır, sayılmayan kalemler listelenir. Bugün ekranına “Bugün ve son 6 saat” paneli eklendi: fon bazında günlük sonuç ve en çok etkileyen kalem, ardından son 6 saatteki piyasa açılış/kapanışları (kapanışta fonların seans sonucu), kaydedilen işlemler, yeni önemli uyarılar, veri güncellemesi ve %2’yi aşan hareketler. What If sekmesinin başına tek kart: fonun şu anki kâr/zararı ile aynı para ve aynı günlerle mevduat, dolar, altın, BIST 100, S&P 500 sonuçları ve farkları, tek cümlelik özet; grafik, senaryolar, ayarlar “Ayrıntılı karşılaştırma” bölümünde; verisi eksik veya tekrarlayan senaryolar elendi; Simülasyonlar paneli “Daha fazlası” bölümüne alındı. Fon düzenleyicide yuvarlamadan doğan hayali işlem (0,0076 AAPL) ve “%100’ü aşıyor” uyarısı giderildi.
446. **[yapıldı v3.9]** **Karşılaştırma ve fon düzenleyici kararları (kullanıcı, 2026-12-12, interaktif sorular):** Sade What If kartında yalnızca mevduat, dolar ve altın yer alır. Fon düzenleyicide önizlemedeki her işlemin tarihi, fiyatı ve masrafı seçilebilir; tarih değişince fiyat o günün kapanışından gelir; “Hepsi için tek tarih” alanı vardır; işlemler tarih sırasıyla, önce satışlar kaydedilir. Hedef yalnızca yüzde ile girilir (Hedef TL artık bilgi sütunudur). Telefonda her kalemin altında “150 lot sat ≈ 20.925 TL · hedef 0 TL” satırı görünür. Fon düzenleyiciden kaydedilen işlemler “Son 6 saat” akışına düşer.
447. **[açık]** **Karşılaştırma ve fon düzenleyicide kalan zorluklar:** What If ayrıntılı bölümündeki “Şimdiye kadar kâr” (banka çıkış kuru) ile seçilen dönemin özet cümlesi hâlâ farklı esaslarla hesaplanmaktadır; tek esasa indirilmelidir. Fon düzenleyicide kalem eklerken sembol arama listesi zayıftır (ad ile arama yok); “Profilime göre” ve “Kurul önerisi” düğmeleri ne yapacağını önceden söylememektedir; negatif nakit durumu kırmızı yerine açıklamalı gösterilmelidir.
448. **[yapıldı v3.9.2]** **Günlük kâr/zarar elinizdeki bütün hisseleri sayar (kullanıcı, 2026-12-13: “mantık olarak bende olan hisseleri hesaplaman gerekmez mi”):** Günün değişimi artık her kalemin günlük kapanış serisinden (son kapanış ile bir önceki) hesaplanır; anlık fiyatın tarihi ve değişimi kapanışlardan geride kalabildiği için (THYAO'da 22 Ekim ve %+19,7 yazarken kapanışlar 4 Aralık'a kadar gidiyordu) daha önce THYAO ve GARAN “fiyatı eski” diye dışarıda kalıyordu. Kur değişimi de kurun kapanışlarından alınır. Yalnızca kapanışı gerçekten eski olan kalem sayılmaz.
449. **[yapıldı v3.9.3]** **Günlük kazanç ile kuruluştan bu yana kazanç yan yana (kullanıcı, 2026-12-13):** “Bugün ve son 6 saat” panelinde iki büyük rakam: günlük kâr/zarar ve fonların kuruluşundan bu yana toplam kâr/zarar (yüzdesiyle). Fon tablosunda her fon için kuruluş tarihi, günlük sonuç ve kuruluştan beri sonuç; telefonda yüzde tutarın altında. Günlük not cümlesine “Fonların kuruluşundan bu yana toplam” eklendi; fon sayfasındaki “Şu an” satırında “Kâr / zarar” başlığı “Kuruluştan beri” oldu. Kuruluştan beri rakamı, fon değeri eksi yatırılan paradır ve “Şu an” satırıyla aynıdır.
450. **[yapıldı v3.10]** **Fonlar arası varlık devri (kullanıcı, 2026-12-14: “fund içerisinden başka bir funda, yeni veya mevcut, asset devri: hisse, deposit, dolar”; interaktif sorularla: devir günü piyasa değeriyle, tarih seçilebilir, varsayılan bugün):** “⇄ Başka fona devret” penceresi: hedef fon (mevcut veya yeni, adıyla), tarih, kalemler (hisse ve nakitte miktar, mevduat tamamıyla), toplam. Kayıt mevcut defter girişleriyle yapılır: hisse kaynakta o günün değeriyle satılmış ve çıkmış, hedefte alınmış; nakit kaynakta çıkış, hedefte giriş (dolar bankanın satış kuruyla); mevduat kaynakta birikmiş faiziyle kapanır ve çıkar, hedefte aynı koşullarla açılır, birikmiş faiz nakit olarak durur. Değerler fon değerinin hesaplandığı kurlarla yazıldığı için iki fonun kârı devirden etkilenmez (testte her kalem için fark 0,00 TL). O tarihten sonra işlemi olan hisse ve hedef fonun başlangıcından önceki tarih engellenir; iki defterden biri tutmazsa hiçbiri değişmez. Hareketler listesinde devirler ⇄ işaretiyle ve sade cümleyle görünür. Geri alma her fonda ayrıdır (etikette belirtilir).
451. **[yapıldı v3.10.1]** **Devir düğmesi görünür yerde (kullanıcı, 2026-12-14: “göremedim nerede”):** Düğme Özet sekmesinde sayfanın en altındaki “Fonu düzenle” çubuğunda kalıyordu (telefonda 2.144 piksel aşağıda). Artık her sekmede fon başlığının altındaki işlem çubuğunda, “SS'ten emir” düğmesinin önünde; İçerik ve İşlem sekmesinde işlem düğmelerinin yanında.
452. **[yapıldı v3.11]** **Ayırt edici notlama (kullanıcı, 2026-12-27: “notlama daha düzgün ve ayırt edici olmalı”):** Önceden harf (A+…D; hisselerin üçte biri D alıyordu) ve bant kelimesi (beş eşit dilim) iki ayrı kuraldan geliyor, birbiriyle çelişebiliyordu. Artık tek not: puan, kredi notu gibi 11 basamaklı cetvelde okunur (A+ ≥95, A ≥88, A− ≥80, B+ ≥70, B ≥60, B− ≥50, C+ ≥40, C ≥30, C− ≥20, D ≥10, F altı). Veri eski ise en fazla C+, vekil seriyle fiyatlanıyorsa en fazla B, veri kapısından geçmiyorsa en fazla C−, kaçınma kuralı çalışıyorsa en fazla C, fiyat yoksa F; ABD hisselerinde kanıt zayıf olduğu için A+ verilmez. Sınırlanan notun yanında yıldız ve nedeni görünür; halkanın altında bant kelimesi ve piyasadaki sırası (ör. 12/584) yazar. Bant kelimeleri (Çok güçlü…Çok zayıf) aynı 80/60/40/20 eşiklerini kullanır, bu yüzden harf ve kelime artık hiç çelişmez.
453. **[yapıldı v3.11–v3.11.2]** **Büyük fonlar hangi şirketleri tutuyor (kullanıcı, 2026-12-27):** Piyasalar › Büyük fonlar: tanınmış 18 ABD yöneticisinin (Berkshire, Bridgewater, Pershing Square, Duquesne, Appaloosa, Third Point, Tiger, Baupost, Soros, ARK, Coatue, Viking, Lone Pine, Akre, Fundsmith, Gates Vakfı, Dodge & Cox, Renaissance) son SEC Form 13F bildirimi. Sekmeler: Sizin hisseleriniz (hangi büyük fonlar tutuyor, ağırlığıyla), En çok tutulanlar (kaç fonda, toplam tutar), Fon fon (en büyük 5, istenirse 25 pozisyon). Veri GitHub'da 3 günde bir SEC EDGAR'dan alınır (tools/f13.mjs, data/f13.json); hisse kodları SEC şirket listesinden adla eşleştirilir. Endeks devleri bilerek yok. İlk gerçek çalıştırmadan sonra: değeri binlik dolar olarak bildiren fonlar (Duquesne, Baupost) hisse başı fiyattan tanınıp düzeltilir; kapanan Scion ile bildirimi eski kalan Greenlight listeden çıkarıldı; son çeyrekten 100 günden eski bildirimler “eski bildirim” diye işaretlenir ve toplamlara katılmaz. v3.11.2: kısaltmalı adlar (“CANADIAN NATL RY”, “OCCIDENTAL PETE”) da hisse koduyla eşleşir (ilk kelime aynı, diğer kelimeler harf sırasıyla); SEC listesindeki eyalet ekleri (“MOODYS CORP /DE/”) atılır ve kelime sırası farklı adlar (“DISNEY WALT” / “Walt Disney”) da eşleşir.
454. **[yapıldı v3.11]** **Sade fon ekranı ve Wall Street Expert (kullanıcı, 2026-12-27):** Görünüm düğmesi artık “Basit / Wall Street Expert”. Basit görünümde işlem çubuğunda yalnızca Al, Sat, Değiştir ve Başka fona devret kalır; diğer beş işlem “Diğer işlemler ▾” altında. Wall Street Expert'te Özet sekmesine risk ve getiri masası eklenir: Sharpe, Sortino, Calmar (mevduat üstü), oynaklık, en büyük düşüş ve şu anki düşüş, en uzun su altı süresi, günlük VaR 95 ve CVaR, çarpıklık, BIST 100 ve S&P 500 betası ile korelasyon, Jensen alfa, bilgi oranı ve takip hatası, yükselen gün oranı, en iyi/en kötü gün, HHI yoğunlaşma ve eşdeğer pozisyon sayısı, dolar payı, içeriğin ağırlıklı notu. Büyük fonlar ekranında da çeyreklik değişim (yeni, artırdı, azalttı, tamamen sattı), İlk 10 payı, HHI, devir oranı ve “Bu çeyreğin hareketleri” yalnızca bu görünümde.
455. **[yapıldı v3.11]** **Fonda “Büyük fonlarda” paneli:** İçerik ve İşlem sekmesinde (Daha fazlası içinde) fonun ABD hisselerini hangi büyük fonların tuttuğu.
456. **[yapıldı v3.11]** **Sürüm uyarısı düzeltmesi:** “Yeni sürüm hazır” kontrolü sürümü ondalık sayı gibi okuyordu (3.10, 3.1 sayılıyordu) ve 3.10.1 gibi yama sürümlerini hiç tanımıyordu. Artık parça parça karşılaştırılır.
457. **[açık; 2026-12-31 deneme yapıldı]** **BIST fonlarının hisse dağılımı:** Deneme (claude/kap-probe dalı, yayına dokunmaz): KAP GitHub'dan erişilebiliyor (ana sayfa ve fon listesi 200). Sitenin kullandığı uç noktalar: api/disclosure/funds/byCriteria (POST), api/fund/criteria, api/fund/founder, api/BildirimPdf, api/file/download, api/notification/attachment-detail. Şirket sorgusunu memberType FON ile göndermek boş liste döndürüyor. İkinci deneme: POST api/disclosure/funds/byCriteria gövdesi yalnızca { fromDate, toDate } ile 45 günlük tüm fon bildirimlerini döndürüyor (yaklaşık 1 MB JSON; alanlar fundCode, kapTitle, subject, summary, ruleType “51. Hafta”, disclosureIndex, attachmentCount). “Portföy Dağılım Raporu” konu adıyla süzülebiliyor ve fonlar bu raporu haftalık yayımlıyor. Sıradaki adım (üçüncü deneme): bildirimin ek dosyasını api/notification/attachment-detail ve api/file/download ile indirmek ve PDF metninden hisse kodlarını ve ağırlıkları okuyabildiğimizi doğrulamak. Türk fonlarının aylık portföy dağılım raporları KAP'ta PDF olarak yayımlanır; okunup Büyük fonlar ekranına “Türkiye” sekmesi olarak eklenebilir (iş akışında kap.org.tr erişimi ve PDF okuyucu gerekir).
458. **[açık]** **Gerçek broker ekranıyla kalan farklar:** canlı (gecikmesiz) fiyat ve derinlik (emir defteri) verisi yok, fiyatlar yaklaşık 15 dakika gecikmeli ve iş akışı 30–60 dakikada bir çalışır; gün içi grafik yok; lot bazında (FIFO) maliyet ve vergi raporu yok; emirler aracı kuruma iletilmez (uygulama kayıt tutar); BIST için analist hedef fiyat konsensüsü sınırlı.
459. **[yapıldı v3.12]** **Lot bazında maliyet, FIFO (kullanıcı, 2026-12-27: “ikisi de”):** Kısmi satışlar fondaki tüm alışları orantılı küçülttüğü için (ortalama maliyet) lotlar görünmüyordu. Lot motoru orijinal alışları geri kurar: satışlar sondan başa gezilir ve her satış yalnızca kendi tarihine kadar yapılmış alışları büyütür (satıştan sonra eklenen alış küçültülmemiş sayılır). Ardından her satış en eski lottan düşer (Türk vergi uygulamasındaki ilk giren ilk çıkar). İçerik ve İşlem sekmesinde “Lot bazında maliyet” paneli: hisse başına lot sayısı, FIFO maliyet, değer, kazanç; “Lotlar” ile her lotun alış tarihi, adedi, fiyatı, maliyeti, kazancı ve gün sayısı. Wall Street Expert'te ayrıca ortalama maliyetle fark, geçmiş satışların FIFO kazancı ile ortalama maliyetle kazancı ve kullanılan lotlar, ABD lotlarında bugün satılsa vergiye esas kazanç (Yİ-ÜFE endeksli). Bundan sonra her alış, bir satış onu küçültmeden önceki büyüklüğünü (q0, a0) saklar. Vergi yardımcısı da aynı motoru kullanır; önceki sürüm tek bir katsayıyı tüm alışlara uyguluyor, satıştan sonra yapılan alışları da büyütüyordu. Testte 100 + 50 alış, 60 satış ve 40 alış: lotlar 100/50/40 olarak geri kuruldu, satışın FIFO kazancı 1.800 TL (ortalama maliyetle 1.400 TL); ardından 30 adet devirde FIFO yine en eski lottan düştü.
460. **[yapıldı v3.13]** **Housekeeping Deck (kullanıcı, 2026-12-31):** Varlıklar (kalem kalem, fon, tür, kurum bazlı; yerinde düzenleme, çoklu seçim, geri al/yinele, CSV), Vadesiz TL (elle giriş, ekstre ipuçları) ve Ekstre oku (PDF içindeki taranmış sayfalar ile fotoğraflar cihaz içi OCR ile, metinli PDF’ler rapor okuyucusuyla okunur). Ayrıştırma: bakiye son satırdan, satırlar arası bakiye tutarlılığı ile kontrol; sayfalar bakiye sürekliliğiyle hesaplara bağlanır; vadeli hesapta faiz ve vade metinden, FAİZ/VERGİ satırlarından tahmin; hisse tablosu iki okuma birleştirilerek fiyat × adet = tutar ve kâr yüzdesi ile maliyet doğrulanır.
461. **[açık]** **Housekeeping kalemlerini fona işleme:** Housekeeping’deki bir banka kalemi bugün yalnızca bir fona “etiketlenir”; fonun defterine (mevduat, döviz) gerçek işlem olarak aktarılması isteğe bağlı bir adım olarak eklenebilir.
462. **[yapıldı v3.13.1]** **Housekeeping’e bırakılan PDF okunmuyordu (kullanıcı, 2026-12-31: “attığım pdf i okumuyor”):** Sayfa genelindeki ekran görüntüsü/rapor yakalayıcısı bırakılan dosyayı Housekeeping’den önce alıyor, taranmış PDF’i metin katmanı arayan rapor okuyucusuna gönderiyordu. Housekeeping ekranları açıkken bırakma ve yapıştırma artık önce Housekeeping’e gider (window, capture) ve Ekstre oku’da okunur.
463. **[yapıldı v3.14]** **Hesap numaraları ve sirküler (kullanıcı, 2027-01-02: “Hesap numaralarını alıp bana detay olarak gösterebilirsin. Ve raporlarda. Sirküler vs onlara da bakma”):** Tam IBAN (mod 97 denetimi) ve hesap no okunur; Varlıklar, ayrıntı satırı, Vadesiz TL, Ekstre oku önizlemesi, CSV, “Hesap raporu” ve Raporlar ekranındaki yeni “Hesaplar ve varlıklar” bölümünde gösterilir. Sirküler ve resmî evrak, sayfanın üst üçte birine küçük bir okumayla tanınır ve sayfa okunmadan atlanır.
464. **[açık]** **VİOP testi tarih fikstürü:** t9 testindeki sözleşmenin vadesi 2026-12-31 olduğu için yıl dönümünden sonra test kırılıyor (uygulama hatası değil; önceki sürümde de aynı). Fikstür bugüne göre vade üretmeli.
