# orangegoat Executive Line

Kişisel yatırım uygulaması: BIST, ABD hisseleri, TEFAS fonları, gram altın, nakit/mevduat ve VİOP; fon simülasyonu,
stres testi, raporlar. İnternet adresinden açılır, tarayıcıdan **uygulama olarak yüklenir**; bilgisayara program kurmak gerekmez.

**Adres:** https://boraberkaygenc.github.io/orangegoatdeluxe/

## v3.14: Hesap numaraları, sirküler okunmaz

- **Hesap numaraları:** Ekstreden tam IBAN ve bankanın hesap numarası okunur. IBAN'ın denetim haneleri (mod 97) kontrol edilir; tutmayan IBAN “kontrol edin” diye işaretlenir. Numaralar Varlıklar'da kalemin altında ve ayrıntı satırında (Kopyala düğmesiyle), Vadesiz TL tablosunda ve Ekstre oku önizlemesinde görünür ve düzenlenebilir. Aynı IBAN'lı kalem yeniden okunduğunda yeni kalem açılmaz, mevcut kalem güncellenir.
- **Raporlarda:** Varlıklar'daki “Hesap raporu” banka, IBAN, hesap no, bakiye ve TL değerini yazdırılabilir bir sayfada verir. Raporlar ekranına “Hesaplar ve varlıklar (Housekeeping)” bölümü eklendi; aylık ve muhasebeci şablonlarında hazır gelir. CSV dışa aktarımı IBAN ve hesap no sütunlarını içerir.
- **Sirküler ve resmî evrak okunmaz:** İmza sirküleri, noter ve sicil gazetesi sayfaları, sözleşmeler, aydınlatma metinleri ve vekâletnameler tanınmak için yalnızca sayfanın üst kısmına kısaca bakılarak atlanır; sayfanın geri kalanı okunmaz ve hiçbir metni saklanmaz.

## v3.13.1: Ekstre bırakma düzeltmesi

- **Ekstreler doğru okuyucuya gider:** Housekeeping açıkken sayfanın herhangi bir yerine bırakılan veya yapıştırılan PDF ve fotoğraflar Ekstre oku’ya gider. Önceden ekran görüntüsü okuyucusu dosyayı önce alıyor ve taranmış PDF’lerde “no text in the PDF (scanned image?)” diyordu.

## v3.13: Housekeeping

- **Housekeeping Deck:** Tüm varlıklar tek, düzenlenebilir listede: banka hesapları, vadeli hesaplar, döviz, hisseler ve fonlardaki varlıklar. Liste kalem kalem, fon bazlı, tür bazlı veya kurum bazlı gösterilir. Her hücre yerinde değiştirilir (Enter alttaki satıra, Tab yandaki hücreye geçer); çoklu seçimle fona taşıma, tür veya kurum değiştirme, toplamdan çıkarma ve silme yapılır; her değişiklik geri alınabilir (Ctrl+Z, Ctrl+Shift+Z).
- **Ekstre oku:** Banka ekstreleri (taranmış veya indirilmiş PDF, fotoğraf) bu cihazda okunur; dosya hiçbir yere gönderilmez ve saklanmaz. Banka, hesabın son haneleri, döviz, bakiye, vadeli hesabın faizi ve vadesi, hisse varlıkları (kod, adet, ortalama maliyet) okunur; her kalem kaydetmeden önce düzeltilebilir. İmza sirküleri gibi sayfalar atlanır.
- **Vadesiz TL:** Vadesiz TL hesapları kendi Sub deck’inde elle girilir; ekstrede görülen bakiye yalnızca ipucu olarak gösterilir.
- **Vadeli hesaplar:** Bugüne kadar işleyen faiz stopaj düşülerek hesaplanır; vadesi yaklaşan hesaplar listelenir, vadesi dolan hesap faiziyle tek tıkla yenilenir.

## v3.12: Lot bazında maliyet

- **Lotlar (FIFO):** Fon sayfasının İçerik ve İşlem sekmesinde her hissenin alış lotları görünür: alış tarihi, adet, fiyat, maliyet, bugünkü değer ve kazanç. Satışta en eski lot önce çıkar; vergi dairesi de böyle hesaplar. Wall Street Expert görünümünde ortalama maliyetle fark, geçmiş satışların FIFO kazancı ve ABD lotlarında bugün satılsa vergiye esas kazanç (Yİ-ÜFE endeksli) de gösterilir.
- **Vergi yardımcısı:** Yıllık kazanç hesabı aynı lot motorunu kullanır; satıştan sonra yapılan alışlar artık yanlışlıkla büyütülmez.

## v3.11: Büyük fonlar, Wall Street Expert, ayırt edici not

- **Büyük fonlar:** Piyasalar › Büyük fonlar ekranı, tanınmış 18 ABD yöneticisinin (Berkshire Hathaway, Bridgewater, Pershing Square ve diğerleri) son SEC 13F bildirimine göre hangi şirketleri tuttuğunu gösterir: sizin ABD hisselerinizi kimlerin tuttuğu, en çok tutulan şirketler ve fon fon en büyük pozisyonlar. Bildirim çeyrek sonundan 45 gün içinde geldiği için bugünkü değil o tarihteki durumdur. Veri 3 günde bir güncellenir.
- **Basit / Wall Street Expert:** Basit görünümde fon ekranında yalnızca temel bilgiler ve Al, Sat, Değiştir, Başka fona devret düğmeleri kalır; diğer işlemler “Diğer işlemler” altındadır. Wall Street Expert görünümü risk ve getiri masasını (Sharpe, Sortino, Calmar, VaR/CVaR, beta, Jensen alfa, bilgi oranı, yoğunlaşma ve diğerleri) ve büyük fonların çeyreklik alım satımlarını ekler.
- **Not cetveli:** Her hisse ve fon için tek not: A+, A, A−, B+, B, B−, C+, C, C−, D, F. Eski veri, veri kapısı veya kaçınma kuralı notu sınırlar (yıldız ve neden görünür). Harf ve “Güçlü/Zayıf” kelimesi artık aynı kuraldan gelir.

## v3.10: Fonlar arası devir

- **Başka fona devret:** Fon sayfasının üstündeki işlem çubuğunda (Al, Sat, Değiştir’in altındaki satırın başında; İçerik ve İşlem sekmesinde işlem düğmelerinin yanında) hisse, TL veya dolar nakit ve mevduat, yeni ya da mevcut başka bir fona devredilebilir. Hisse ve nakitte miktar seçilir; mevduat tamamıyla geçer.
- **Değer ve tarih:** Devir, seçilen günün piyasa değeriyle yapılır (varsayılan bugün, fiyat o günün kapanışı). Eski fon o güne kadar kazandığını korur, diğer fon bu değerden başlar; iki fonun toplam değeri ve toplam kârı değişmez.
- **Mevduat:** Kaynak fonda o güne kadarki faiziyle kapanır; hedef fonda aynı anapara, faiz, vade ve stopajla açılır, birikmiş faiz nakit olarak geçer. Vade sonunda iki fon birlikte mevduatın ödeyeceği tutarı tutar.
- **Hareketler:** Devirler “⇄ devredildi / devirle geldi” diye görünür.

## v3.9: Bugün, son 6 saat, sade What If

- **Günlük kâr/zarar:** Yalnızca kendi piyasasının son seansına ait fiyatlar sayılır; piyasa ve tarih yazılır, fiyatı eski olan kalemler ayrıca listelenir. Günlük not, “Şu an” satırı ve kapanış zili aynı rakamı kullanır.
- **Bugün ve son 6 saat:** Bugün ekranında günlük kâr/zarar ile fonların kuruluşundan bu yana kâr/zarar yan yana görünür; her fonun günlük ve kuruluştan beri sonucu ile son 6 saatteki piyasa açılış ve kapanışları, kaydedilen işlemler, önemli uyarılar, veri güncellemesi ve büyük fiyat hareketleri saat sırasıyla görünür.
- **Sade What If:** Fon sayfasındaki What If sekmesi, fonu mevduat, dolar ve altınla tek kartta karşılaştırır (endeksler ayrıntılı bölümde kalır); grafik, senaryolar ve ayarlar “Ayrıntılı karşılaştırma” bölümündedir. Verisi eksik ya da başka bir satırla aynı olan senaryolar gösterilmez.
- **Fon düzenleyici:** Açılışta görünen hayali küçük işlem ve “%100’ü aşıyor” uyarısı giderildi. Önizlemedeki her işlemin tarihi, fiyatı ve masrafı değiştirilebilir (tarih değişince fiyat o günün kapanışından gelir); “Hepsi için tek tarih” seçilebilir. Hedef yalnızca yüzde ile girilir; telefonda her kalemin altında alınacak veya satılacak adet yazar; ABD hisselerinin fiyatı $ işaretiyle gösterilir.

## v3.8: Anlaşılırlık

- **Şu an:** Fon sayfasında her sekmenin üstünde fon değeri, yatırılan para, kâr/zarar, fondaki nakit, son seans ve son hareket tek satırda görünür.
- **Hareketler:** Geçmiş sekmesi, fonun bütün hareketlerini sade cümlelerle ve aylara göre gösterir; “Tam defteri göster” ile düzenlenebilir defter açılır.
- **Daha az panel:** Ana paneller görünür kalır; diğerleri adları yazılı tek bir “Daha fazlası” bölümündedir. Hiçbir araç kaldırılmamıştır.
- **Terimler:** Teknik terim içeren başlıkların yanındaki “?” tek cümlelik açıklama gösterir; yeni terimler Sözlük'e eklenmiştir.

## v3.7: Add transaction orders from SS's

- **Ekran görüntüsünden geçmiş işlemler:** Fon sayfasındaki “Add transaction orders from SS's” düğmesi, aracı kurumun işlem geçmişi ekran görüntülerinden alış ve satışları okur ve her birini kendi tarihine fon defterine yazar; fonun son durumu buna göre güncellenir.
- **Adet tahmini:** Listeler tutarı gösterdiği için adet o günün kapanış fiyatından tahmin edilir; fiyat veya adet elle düzeltilebilir, tutar ekrandakiyle aynı kalır.
- **Sorular:** Tarih, tutar veya kalan pay belirsiz olduğunda uygulama satırın altında soru sorar; yanıtlanmadan kayıt yapılmaz. Aynı görüntü ikinci kez eklendiğinde kayıtlı satırlar atlanır.

## v3.6: Gonglar

- **Ses:** Borsa açılışındaki elektrikli zil gibidir: tokmak bronz kubbeye hızla vurur, ardından ses salonda yankılanarak söner.
- **Açılış gongu:** Borsa İstanbul, Xetra ve NYSE açıldığında tek uzun gong çalar ve “… açıldı” bildirimi çıkar (açılıştan sonraki 10 dakika içinde, borsa başına günde bir kez).
- **Önemli gelişme:** Aksiyon düzeyindeki uyarı, giriş fiyatına gelen hisse, fiyat alarmı veya teminat çağrısı yeni çıktığında kısa aralıklı üçlü gong çalar.
- **Fon kuruldu:** Yeni bir fon kurulduğunda iki vuruşlu gong çalar.
- **Kârlı kapanış:** BIST seansı kapandıktan sonra fonlar o seansı kârla kapattıysa yükselen beşli kutlama gongu çalar ve kâr tutarı gösterilir.
- **Ayarlar › Sesler:** Her gong ayrı açılır/kapanır; ses düzeyi ve “Dinle” düğmeleri vardır. Tarayıcılar sesi ancak sayfada bir tıklamadan sonra ve uygulama açıkken çalar.

## v3.5: VİOP kontrolü ve devir, rapor stüdyosu, takvim, giriş fiyatları, vergi dosyası, yedek

- **VİOP:** Her açık pozisyon için sözleşme büyüklüğü, uzlaşma fiyatının tarihi ve vade sonu denetlenir; günlük kâr/zarar uzlaşma geçmişinden yeniden kurulup toplamla karşılaştırılır. Opsiyon ve Vadeli İşlemler masası tek cümlelik öneri verir (tut, kaldıracı azalt, teminat ekle, devret). “Devret” düğmesi pozisyonu tek adımda bir sonraki vadeye taşır; geri alınabilir.
- **Rapor stüdyosu (Fonlar → Raporlar):** Kapak sayfası, keçi arması, her sayfada antet; her zaman Times New Roman 11 punto ve tam Türkçe karakter. Şablonlar (haftalık, aylık, aile, muhasebeci), bölümleri açıp kapama ve sıralama, ayrıntı düzeyi. Yazdırma penceresinden PDF olarak kaydedilir.
- **Haftalık rapor:** Geçen hafta, tahminlerin tutup tutmadığı ve bu haftanın üç işi; her pazartesi Brifing’de hatırlatılır.
- **Takvim (Brifing → Takvim):** Planlı çıkışlar, mevduat vadeleri, VİOP vade sonları, beklenen temettüler, bilanço son günleri, TCMB, Fed ve ECB kararları, TÜFE açıklamaları; ay görünümü, filtreler ve telefon takvimine aktarma (.ics).
- **Giriş fiyatları (Piyasalar → İzleme):** Almak istediğiniz hisse için hedef giriş fiyatı; fiyat gelince bir kez bildirim, satır yeşil yanar, tek dokunuşla Kurul’a sorulur.
- **Yıl sonu vergi dosyası:** Vergi yardımcısına mevduat faizi ve stopajı, VİOP sonuçları, beyannamedeki bölümlere göre özet ve istenecek belgeler listesi eklendi.
- **Yedek:** Tek dosyalık yedek artık Kurul karar defterini, tutanakları, bildirimleri ve rapor şablonlarını da taşır; son yedek 14 günden eskiyse hatırlatılır.
- **Düğme taraması:** Her kod gönderiminde otomatik tarama bütün ekranları açar ve güvenli bütün düğmelere basar; hata çıkarsa yayın kaydında görünür.

## v3.4: Teknik Analiz birimi, Kütüphane, Puanlama v4, getiri ve simülasyon

- **Teknik Analiz birimi:** 50/200 ve BIST için 22 günlük ortalamalar, destek/direnç, trend çizgisi, çift dip/tepe ve omuz-baş-omuz (kuralla, hacim teyidiyle), RSI; grafik adım adım çizilir, sonunda eğilim, güven ve gerekçe yazılır. Her sinyal 2017–2026 isabet karnesiyle ağırlıklandırılır. Komut kartındaki “Teknik analiz” düğmesinden ve Piyasalar → Teknik analiz Sub deck'inden açılır.
- **Kütüphane:** 30 kitap ve 170 makale aranabilir (Banka → Kütüphane); akademik dayanak paneli ve her tavsiyenin “Formülleri göster” bölümünde kaynaklar.
- **Puanlama v4:** 12-1 eğilim, 52 hafta zirvesi, düşük oynaklık, kalite ve değer; taban benzeri gün, düşen bıçak ve piyango sıçraması cezaları. Puan “3 ayda mevduatı geçme olasılığı” olarak okunur; ileriye dönük doğrulama ve dilim isabet tablosu (Piyasalar → Puanlama v4).
- **Getiri (ROI):** Gerçekleşen getiri; seçilen süre için kötü/orta/iyi senaryo, çıkış maliyeti ve vergi sonrası; reel getiri tablosu (TÜFE, mevduat, dolar, altın, BIST 100) ve “enflasyonu yendi mi” satırı.
- **Çeşitlendirme:** Kalemler arası korelasyon haritası ve “gerçekte kaç bağımsız kalem” sayısı.
- **What If:** 1.000–10.000 senaryo; geçen yılın gerçek günleri yeniden çekilir, sonuç dağılımı, zarar ve mevduatı geçme olasılığı, zirveden düşüş.

## v3.3: Executive Line — borsa havası, komut kartı, Kurul ve tek tablo fon düzenleme

- **Borsa şeridi:** Üstte BIST 100, DAX 40, NYSE Composite, S&P 500, USD/TRY ve gram altın; İstanbul, Frankfurt ve New York saatleri, açık/kapalı durumu ve kayan fiyat bandı.
- **Açılış ekranı ve bekleme odası:** İşlem salonu temalı açılış; üst çubuktaki “Bekleme odası” düğmesiyle NYSE, DAX ve BIST kartlarından oluşan sade ekran koruyucu (yalnız gerçek son fiyatlar).
- **İsimsiz birimler:** Kişi adları ve avatarlar kalktı; her birim çizgi simgesi, tek cümlelik bulgusu ve Normal / İzle / Aksiyon etiketiyle görünür. Banka Deck'i en fazla 3 maddelik Günlük notla açılır.
- **Komut kartı:** Etiketler yerine “Al / Biraz ekleyin / Dokunmayın / Bir kısmını satın / Tamamını satın”; lot, TL, emir türü, limit fiyat, paranın gideceği yer, vazgeçme koşulu ve kontrol tarihi. Altında 1 aylık “Yaparsanız / Yapmazsanız” senaryoları; “Bunu incele”, “İşlem öncesi kontrol”, “Formülleri göster” ve “Hesabı bana anlat” düğmeleri.
- **Kurul:** Beş bakış açısı (Değer, Büyüme, Makro, Kantitatif, Risk ve Finans) oy verir; sorular portföyden üretilir; her karar 1 hafta, 1 ay ve 3 ay sonra mevduata ve BIST'e karşı notlanır, isabetsiz bakışın ağırlığı düşer; haftalık komite tutanağı.
- **Tek tablo fon düzenleme:** Bütün kalemler bir tabloda; hedef yüzde veya TL, kaydetmeden önce alım/satım listesi, maliyet, getiri ve risk etkisi; profile göre, eşit ağırlık, kurul önerisi ve mevduata çevir düğmeleri; geri alma.
- **Telefon:** Altta 5 Deck'lik çubuk ve büyük dokunma alanları.

## v3.2: Kayadaki keçi logosu, Frankfurt ve Cenevre bankacıları

- **Logo:** Seçtiğiniz kayadaki keçi; üst çubukta, açılış ekranında ve uygulama simgelerinde (telefon ana ekranı, tarayıcı sekmesi).
- **İsimler:** Kadronun bir kısmı Londra, bir kısmı Frankfurt, bir kısmı Cenevre bankacısı; kişinin penceresinde ofisi yazar. Baş Ekonomist Dr. Heinrich Albrecht, Hazine Madeleine Perrin, Hukuk Maître Édouard Favre, Risk Otto Brenninger, Emtia Henri Delacour, Döviz Marcel Chenevière, Mevduat Hildegard Vogel.
- **Metin:** “Est. 1920” ve “yatırım bankası” ifadeleri kaldırıldı.

## v3.1: orangegoat & Co. — uygulama bir banka gibi çalışıyor

- **Kadro:** 1920'lerin Anglo-Sakson bankacıları; her birinin adı, unvanı ve avatarı var. Genel Müdür Sir Reginald Ashcombe; İcra Kurulu'nda Baş Ekonomist, Yatırım Direktörü, Hazine, Risk, Hukuk, Raporlama, Model Doğrulama, Veri Sağlığı, Banka Mutabakatı, Geliştirme, Uyum ve Vergi; sekiz masa direktörü (BIST, ABD, Fonlar, Opsiyon ve Vadeli, Emtia, Döviz, Mevduat, Sabit Getiri) ve İşlem Masası; dokuz analist; her fona bir fon yöneticisi.
- **Banka Deck'i:** Organizasyon şeması; bir kişiye dokununca görevi, kime bağlı olduğu ve canlı veriden yazdığı notlar açılır. Uyarısı olan kişide renkli nokta görünür.
- **Fon yöneticisi:** Her fonun genel bakışında; son seansta hangi kalemin kaç TL kazandırıp kaybettirdiğini, sonraki seans ve hafta kapanışı tahminini (aralığıyla), tutma planını, sıkıntılı kalemi ve “X'i sat, Y'yi al” önerisini söyler. Hazine ve analist notları altında.
- **Tahmin tuttu mu:** Bir sonraki seansta tahmin gerçekleşenle karşılaştırılır; tutmadıysa nedeni (dolar, piyasanın tamamı, tek kalem) yazılır.
- **Hatalardan öğrenme:** Aralıklar 10 seansın 8'ini tutmuyorsa genişler, fazla genişse daralır; dolar iki kez yanıltırsa kur riski tahmine daha ağır eklenir; aynı kalem iki kez şaşırtırsa yüksek riskli işaretlenir. Her değişiklik “Ders” olarak yazılır.
- **Genel Müdür brifingi:** Brifing'in başında son seansın sonucu, ekonomistin görüşü ve dikkat isteyen yöneticiler.
- **Geliştirme Müdürü:** Tarayıcıda görülen hataları toplar; “Düzeltme prompt'unu ver” Claude Code'a yapıştırılacak metni hazırlar.
- **Deck adları:** Brifing, Fonlar, Piyasalar, Banka, Ayarlar.
- **Düzeltme:** Pencerelerdeki “Vazgeç / Kapat” düğmeleri çalışmıyordu; düzeltildi.

## v3.0: orangegoat Executive Line

- **Tek karar motoru:** Hisse sayfası, Piyasalar listeleri, Özet ve fonlar aynı motordan beslenir; karar her yerde beş kelimeden biridir: Sat, Azalt, Tut, Ekle, Güçlü al (veri eskiyse Bekle).
- **Executive Puanı (0–100):** Üç ayak: Getiri (maliyet ve vergi sonrası mevduata göre beklenti, v3 puanı ve mevduatı geçme olasılığı), Risk (dalgalanma, en büyük düşüş, tehlike sinyalleri), Uyum (risk profiliniz, fondaki pay, likidite). Ağırlıklar profile göre değişir.
- **Kurallar:** Gecikme payı (yeni karar 3 iş günü sürmeli veya bant sınırını belirgin aşmalı), eski veriyle karar yok, zarar-kes/izleyen stop anında Sat, hedefte Azalt, tehlike sinyalinde en fazla Azalt, pay sınırında Ekle yok, Güçlü al için mevduatı geçme olasılığı en az %55, günde en fazla 3 önemli uyarı. Hepsi Ayarlar › Kural kataloğu'nda açılıp kapatılır.
- **Karar kartı:** Hisse sayfası karar, puan, güven, üç ayak, en güçlü 4 sebep, kararı değiştirecek fiyatlar ve bir sonraki gözden geçirme tarihiyle açılır.
- **Yönetici brifingi:** Özet'te toplam varlık, bugünkü değişim, mevduata göre beklenti, önem sırasıyla en fazla 3 karar (tek dokunuşla taslak işlem) ve portföy sağlığı; eski listeler katlanır.
- **Fon sağlığı ve tek düzeltme:** Her fonda Getiri, Risk, Çeşitlilik, Maliyet alt puanlı sağlık puanı ve en faydalı tek işlem, önce/sonra ve maliyetiyle.
- **Danışman Deck'i:** "Elimde X TL var" sorusuna profile göre dağılım, beklenen getiri ve kötü yıl senaryosu; Pointer, Yönetim Kurulu, What If ve Tavsiye karnesi burada. Karne her kararı 21 gün sonra mevduata göre kontrol eder.
- **Kolay kullanım:** Beş Deck (Özet, Portföy, Piyasalar, Danışman, Ayarlar), üç soruluk başlangıç, sade üst çubuk ve durum satırı, Piyasalar'da katlanan bölümler, Basit görünüm varsayılan.
- **Görünüm:** Gece laciverti ve Fildişi temaları, şampanya altını vurgu, altın çerçeveli keçi monogramı, başlık ve rakamlarda serif yazı. Eski temalar Ayarlar › Görünüm'de duruyor.

## v2.42: Telefonun kenar çubukları temanın renginde

- **Kenar rengi:** Telefonun üstteki durum çubuğu ve yüklü uygulamada sistem çubukları sabit turuncu yerine seçili temanın arka plan rengini alır; tema değişince onlar da değişir. Uygulama bildirim dosyasındaki tema rengi de koyu nötr (#0f1115) yapıldı.

## v2.41: Palet Ayarlar'da, alt Deck çubuğu ekranı dolduruyor, Ayarlar'a iki dişli

- **Palet Ayarlar'da:** Görünüm (tema, renk, yazı tipi, vurgu, yoğunluk, hareket, ışıklar, Deck'ler) Ayarlar'ın en üstünde bir bölüm; üst çubuktaki palet düğmesi kaldırıldı. ⋯ › Görünüm ve Ctrl K "tema" Ayarlar'daki bu bölüme götürür.
- **Alt Deck çubuğu (telefon):** Altı Deck eşit hücrelerle ekranı kenardan kenara ve en alta kadar doldurur. Sağdaki boşluğa eski sürümden kalan gizli bir işaret öğesi yol açıyordu; kaldırıldı.
- **Kaydırınca kayan çubuk düzeltildi:** v2.37'deki buzlu cam üst çubuk, sayfa kaydırılınca alttaki Deck çubuğunu (ve bilgisayarda sol kenar / alt çubuğu) yerinden oynatıyordu; artık çubuk hep yerinde.
- **Çubuğun gizlenmesi isteğe bağlı:** Telefonda aşağı kaydırırken çubuğun çekilmesi artık varsayılan olarak kapalı (Görünüm › Deck'ler'den açılabilir).
- **Sub deck menüsü:** Bilgisayarda bir Deck'e tıkladıktan sonra fare üzerinde kalınca menü kendiliğinden açılmaz; sayfa kayınca kapanır.
- **Ayarlar simgesi:** İki dişli.

## v2.40: Yeni sürüm telefona gecikmeden gelir

- **Önbellek düzeltmesi:** Yüklü uygulama (ve tarayıcı) sayfayı açarken tarayıcının kendi önbelleğini atlayıp yayımlanmış son sayfayı ister; önceden yeni sürüm bazen ancak birkaç açılış sonra görünüyordu.
- **Kendiliğinden güncelleme:** Uygulama açılırken yayımlanmış sürümü kontrol eder; daha yeni bir sürüm varsa bir kez kendini yeniler.
- **"Yeni sürüm hazır" şeridi:** Uygulama açıkken yeni sürüm yayımlanırsa altta "Yeni sürüm hazır — Yenile" şeridi çıkar.
- **Verileriniz:** Güncelleme yalnızca sayfayı yeniler; fonlarınız ve ayarlarınız tarayıcıda olduğu gibi kalır.

## v2.39: Simetrik Deck çubuğu ve fon sayfasını örten üst çubuk düzeltmesi

- **Simetrik alt çubuk (telefon):** Deck düğmeleri eşit genişlikte; bütün simgeler aynı boyutta ve aynı hizada; rozetler simgenin sağ üst köşesinde, ışık noktası sol üst köşesinde (artık bazı etiketlerin altında fazladan satır açmıyor); etiketler kelime ortasından bölünmüyor; açık Deck işareti düğmeyi eşit kenar boşluğuyla sarıyor.
- **Hata düzeltmesi (bilgisayar):** v2.37'de görünür kalması sağlanan üst çubuk, açılan fon ve hisse sayfasının üst kısmını (Sub deck düğmelerini) örtüyordu; artık sayfanın altında kalıyor.

## v2.38: Temalar telefonda da tek dokunuşla

- **Palet düğmesi:** Üst çubukta, zilin yanında renkli palet simgesi; dokununca Görünüm (tema, renk, yazı tipi, Deck'ler) açılır.
- **⋯ düğmesi:** Artık çerçeveli, belirgin bir düğme; menüde Görünüm ilk sırada.
- **Menü dili:** ⋯ menüsündeki bütün satırlar uygulamanın diliyle (Türkçe) ve simgeleriyle görünür; bazı satırlar önceden İngilizce kalıyordu.

## v2.37: What If 20 yeni yolla; Deck yerleşiminde 10, ışık, görsel, animasyon, yükleme, arayüz ve renkte 30 yenilik

### What If: alternatif senaryolar (fonun What If Sub deck'i, hisse ve döviz sayfaları)
- **Senaryo galerisi:** Gerçekte yatırdığınız tarih ve tutarlarla 20'ye yakın senaryo aynı anda hesaplanır ve kârına göre sıralanır. Her kartta kâr, size göre fark, en büyük düşüş ve küçük bir çizgi bulunur.
- **Varlıklar:** Mevduat, dolar, gram altın, BIST 100 ve S&P 500.
- **Karmalar:** Sürekli portföy (dörtte bir), 60/40, altın + dolar, yerli + global.
- **Kural senaryoları:** Eşit ağırlık ve aylık denge, hiç satmasaydım, %15 zararda kes, %25 kârda sat.
- **Zamanlama senaryoları:** Bir ay erken / geç alsaydım, 6 aya yayarak alsaydım, zirvede / dipte çıksaydım, en iyi 5 günü kaçırsaydım, en kötü 5 günden kaçsaydım.
- **Gruplar:** Tümü · Varlıklar · Karmalar · Zamanlama · Kurallar.
- **Yan yana grafik:** Karta dokununca en çok 3 senaryo gerçek ve mevduat çizgisiyle birlikte çizilir. ▶ Oynat ile grafik gün gün akar. ⬇ CSV ile tablo indirilir.
- **Dönem ve birim:** 1A · 3A · 6A · YB · 1Y · Tümü (ana grafik de buna uyar). Kâr TL, dolar veya gram altın cinsinden gösterilebilir.
- **Mevduat faizi kaydırıcısı:** Farklı bir faizle bütün mevduat karşılaştırmaları yeniden hesaplanır; "bugünkü" ile geri dönülür.
- **Özet ve sıra göstergesi:** Seçiminizin senaryolar arasındaki sırası, en iyi ve en kötü senaryo, mevduata göre durum ve "en iyi günleri kaçırmanın bedeli" tek paragrafta; senaryolar bir ölçek çubuğunda gösterilir.
- **Kalem katkısı:** Her kalemin mevduata göre ne kazandırdığı veya kaybettirdiği çubuklarla gösterilir.
- **Buradan sonra ya olursa:** Fonun kendi günlük hareketlerinden 12 aylık iyi / orta / kötü yelpaze, mevduat çizgisi ve mevduatı geçme olasılığı (kısa geçmişte beklenti mevduata doğru çekilir).

### Deck yerleşimi (⋯ › Görünüm › Deck'ler)
- **Bilgisayarda yer:** Deck çubuğu üstte, sol kenarda (dikey şerit) veya altta (yüzen çubuk).
- **Telefonda yer:** Altta (varsayılan) veya üstte.
- **Sıra ve görünürlük:** Deck'lerin sırası ↑ ↓ ile değişir; kullanılmayan Deck gizlenir (Özet ve Ayarlar hep kalır), gizlenenler çubuğun sonundaki "+" düğmesinden açılır.
- **Görünür kalan çubuk:** Bilgisayarda sayfa kayarken üst çubuk ve Deck'ler görünür kalır (istenirse "Kaysın").
- **Sub deck menüsü:** Bir Deck'in üzerinde biraz durunca (bilgisayar), sağ tıklayınca veya uzun basınca (telefon) o Deck'in Sub deck'leri açılır; tek dokunuşla gidilir.
- **Tuşlar:** Alt+1…9 sıranıza göre Deck açar; [ ve ] Sub deck'ler (fon sayfasında fonun Sub deck'leri) arasında geçer.
- **Kayan işaret:** Açık Deck'in altındaki işaret yeni Deck'e kayarak geçer.
- **Telefonda çekilen çubuk:** Aşağı kaydırırken alt çubuk çekilir, yukarı kaydırınca geri gelir (istenirse kapatılır).

### Işık, görsel, animasyon, yükleme, arayüz ve renk
- **Işıklar:** Açık piyasanın ışığında seansın ne kadarının geçtiğini gösteren halka; kapalı piyasa ışıkları yavaşça nefes alır; acil ışıklarda dalga; yeni bir ışık belirdiğinde halka; koyu temalarda parıltı; ⋯ › Görünüm › Işıklar ile renk + şekil (renk körü dostu).
- **Görseller:** Piyasa kartlarında harf avatarları; her fon ve hisse sayfasında kendine özgü kapak renk tonu; boş mesajlarda çizim; Görünüm'de temalar küçük ekran önizlemesi olarak.
- **Animasyonlar:** Sub deck değişince paneller kayarak, Deck değişince sırayla gelir; grafik çizgileri kendini çizer; dokunuşta dalga; Görünüm › Hareket: Tam / Az / Kapalı.
- **Yükleme:** Veri gelirken üstte ince ilerleme çubuğu; temanın vurgu rengiyle parlayan iskeletler; What If hesaplanırken hayalet grafik; ilk açılış ekranında ipuçları; bağlantı kopunca "Çevrimdışı" şeridi.
- **Arayüz:** Sayfa kayınca buzlu cam üst çubuk; telefonda fon sayfasında sağa-sola kaydırarak Sub deck değişir; telefonda önemli dokunuşlarda hafif titreşim; uzun sayfalarda "Başa dön" düğmesi; klavyeyle gezinmede belirgin odak halkası.
- **Renkler:** Dört yeni tema (Gün batımı, Kutup ışığı, Gül, orangegoat) ve "Saate göre" (07–19 açık, sonra gece mavisi); Görünüm'de vurgu rengi ve yoğunluk kısayolları (Ayarlar'daki aynı tercihler); tablolarda kâr/zarar için yumuşak renk zemini; temaya uygun kaydırma çubukları ve seçim rengi.

## v2.36: Bütün "what if" araçları tek Sub deck'te

- **What If Sub deck'i:** Fonun What If Manager'ı, Simülasyonlar paneli (ya olursa · olası yollar · geçmişte · krizler · deneme işlemi) ve "Ya şöyle olursa" kaydırıcıları artık Pointer'da değil, fonun **What If** Sub deck'inde bu sırayla durur. Pointer yalnızca analizi gösterir.
- **Simüle et:** Al/sat çubuğundaki "🧪 Simüle et" de What If Sub deck'ini açar.

## v2.35: What If Manager'a kolay ulaşım

- **Kendi Sub deck'i:** Fon sayfasında Özet · İçerik ve İşlem · Pointer · Geçmiş'in yanına beşinci Sub deck olarak **What If** eklendi; telefonda beşi tek sırada durur.
- **Özet'te şerit:** Fonun Özet'inde "What If Manager" şeridine dokununca doğrudan What If Sub deck'i açılır.
- **Hisse ve döviz sayfası:** Sayfanın en üstündeki What If Manager düğmesi panele kaydırır.
- **Her yerden:** ⋯ menüsünün ilk satırı ve Ctrl K'da `what if`; açık fon yoksa fon seçtirir, tek fon varsa onu açar.

## v2.34: Dengeleme, karşılaştırma, senaryolar, temettü, risk profili, kurum maliyeti, alarmlar

- **Yeniden dengeleme bekçisi:** Fonun İçerik ve İşlem sayfasında hedef ağırlıklar; bir kalem bandın dışına çıkınca yapılacaklar listesinde uyarı ve "Şimdi dengele" ile dolu işlem girişi.
- **Hisse karşılaştırma:** ⋯ menüsünden, hisse sayfasındaki "Karşılaştır"dan veya Ctrl K "karşılaştır THYAO GARAN" ile 2–4 hisse yan yana.
- **Kayıtlı senaryolar:** What If ve deneme işlemi senaryoları kaydedilir; Model karnesi'nde "senaryo mu daha iyi çıktı, olduğu gibi mi" karnesi.
- **Temettü planlayıcı:** Fonun Geçmiş sayfasında önümüzdeki 12 ayın temettüleri ve 5 yılda yeniden yatırma ile nakit almanın farkı.
- **Risk profilim:** Yedi soruluk anket; risk bütçesi ve hedef planlayıcının varsayılanı buna göre ayarlanır.
- **Aracı kurum maliyetleri:** Son 12 ayın işlemleri, girdiğiniz her kurumun tarifesiyle fiyatlanır.
- **Alarm merkezi:** Piyasalar › İzleme'de fiyat, puan bandı ve duyuru alarmları; bildirimlerle bağlı.

## v2.33: Eşitleme, kilit, bildirim, banka ekstresi

- **Cihazlar arası şifreli eşitleme:** ⋯ › Cihazlar arası eşitleme. Veriler parolanızla bu cihazda AES-256 ile şifrelenir; size ait gizli bir GitHub Gist'e veya bir dosyaya gider, öbür cihazda aynı parolayla açılır.
- **Banka ekstresi:** Fonlarım'da "🏦 Banka ekstresi" (veya ⋯ menüsü). CSV dosyası ya da yapıştırılan tablo okunur; satırlar para girişi/çıkışı, faiz, masraf, döviz, mevduat olarak tanınır; daha önce kaydedilenler işaretlenir; seçilenler fona tek seferde eklenir.
- **Bildirimler:** Tarayıcı/telefon bildirimi ve isteğe bağlı kendi Telegram botunuz; yalnızca uyarı metni gider, tutarlar gizlenir.
- **Uygulama kilidi ve acil durum dosyası:** PIN (ve destekleyen cihazda Windows Hello / parmak izi); güvendiğiniz kişi için varlık listesi ve hesap notlarıyla tek sayfalık dosya.
- **Tarihli temel veriler:** Veri işi her ay kâr verimi, defter/fiyat ve ROE'yi saklar; değer sinyalinin testi Model karnesi'nde, aylar biriktikçe dolar.

## v2.32: Hedef planlayıcı, vergi yardımcısı, puan karnesi

- **Hedef ve emeklilik planlayıcı:** Fonlarım'da; hedefe ulaşma olasılığı, %50 ve %80 olasılık için gereken aylık tutar, yelpaze grafiği, aylık hatırlatma.
- **Vergi yardımcısı:** Masraf ve vergi Sub deck'inde; yıl yıl gerçekleşen kazanç (ilk giren ilk çıkar, ABD hisselerinde gün kuru ve %10 üstü Yİ-ÜFE endekslemesi), temettü ve kesilen vergi; Excel (CSV) ve PDF.
- **Puan tutuyor mu?:** Model karnesi'nde her ayın en iyi ve en kötü puanlı hisselerinin sonrasındaki getirisi ve 2017–2026 testi.
- **Temettüye göre düzeltilmiş getiri:** Getiri ve risk istatistikleri temettüyü de sayar.

## v2.31: Görseller ve kolay kullanım

- **Fon:** Sağlık halkaları, beklenti yelpazesi ve hedefe ulaşma olasılığı, fon haritası (ağaç harita), getiri takvimi, zaman makinesi, korelasyon ağı, paylaşılabilir PNG kartı.
- **Özet:** Servet nehri, odak modu, tutarları gizle (göz simgesi), tek durum küresi, fon kartında renk çubuğu, takvimde 48 saat vurgusu, telefonda günün hikâyesi.
- **Her yerde:** Ctrl K ile komut ("THYAO sat", "mevduat aç", "odak"), işlem onayında onay işareti ve titreşim, borsa seansına göre üst çubuk tonu, yaşayan logo, tek renk favicon, sistemde yüksek kontrast veya büyük yazı açıksa uyum.

## v2.30: What If Manager, Deck'ler, görünüm seçici, fon simülasyonu

- **What If Manager:** Her fonun Geçmiş sayfasında ve her hisse/döviz sayfasında: gün gün kâr, aynı paranın vadeli mevduatta getireceği kâr, kalem kalem görünüm, "Bunun yerine…" ve "Bir de bunu ekleseydim…" senaryoları, "Şunu dene" önerileri.
- **Deck ve Sub deck:** Üst sekmeler Deck, alt sekmeler Sub deck; her birinde simge ve rozet. Fon ve hisse sayfalarında küçük logo.
- **Görünüm:** ⋯ menüsünde tema, yazı tipi, yazı boyutu, grafik renkleri, kazanç/kayıp renkleri ve köşe biçimi (Ayarlar değişmedi).
- **Fon simülasyonu:** "🧪 Simüle et" ile işlemleri yapmadan önce deneyin; şimdi/sonra karşılaştırması ve "Fona uygula".
- **Ana ekrandan içe aktarma:** Özet ve Fonlarım'dan ekran görüntüsü veya rapor; hisseyi tutan fona bağlanır.

## v2.28: Daha kolay okunur ekranlar

- **Tamamen Türkçe:** Bütün ekranlar taranarak Türkçe görünümde kalan İngilizce metinler (fon çıkış planı notu, araştırma ve puan açıklamaları, hedef ve risk notları, grafik açıklaması) çevrildi; sektör adları da Türkçe.
- **Tek karar dili:** Piyasa tablosu artık her hisseye "Al" yazmıyor; kartlardaki "Al adayı / İzle / Kaçın" kararını gösteriyor. Hisse sayfasındaki "Kaçın" ifadesi, kastedilen anlamla "Mevduatın altında" olarak değiştirildi.
- **Beklentiler renksiz:** Beklenen getiri sütunları yeşil/kırmızı gösterilmiyor; iyi/kötü yargısını karar ve puan bandı taşıyor.
- **Üst çubuk:** Işık sayaçlarının önünde "Dikkat" yazıyor; üzerine gelince her rengin anlamı görünüyor.

## v2.27: Daha taze veri, ayırt eden puanlar, sade fon ekranı

- **Güncellemeler aksamıyor:** GitHub zamanlanmış çalışmaların çoğunu atladığı için borsa saatlerinde (hafta içi 09:00–23:30) her güncelleme, başladıktan yaklaşık 30 dakika sonra bir sonrakini kendisi başlatır. Zamanlanmış çalışma yedek olarak kalır.
- **Fiyatı gelmeyen BIST hisseleri:** Yahoo'da bulunamayan hisselerin günlük kapanışı İş Yatırım'dan alınır. Beş gün hiçbir kaynaktan fiyat gelmezse hisse "işlem görmüyor" olarak işaretlenir; fonda tutuluyorsa yapılacaklar listesinde uyarı çıkar.
- **Yedek fiyat kaynağı ve Nasdaq-100 listesi onarıldı:** Toplu yedek istek 20 sembollük parçalarla yapılır; Nasdaq-100 üye listesi sayfa düzeni değişse de okunur.
- **Puanlar artık ayırt ediyor:** Hissenin rengi ve kararı, puanının endekse (BIST 100 / S&P 500) göre 12 ayda getirmesi beklenen farka göre verilir; mutlak getiri pozitif diye yeşil gösterilmez. Puan beş bantta gösterilir (Çok güçlü, Güçlü, Nötr, Zayıf, Çok zayıf) ve not halkası bandın rengini alır. ABD puanı "zayıf kanıt" olarak işaretlenir.
- **Fon kararı ikiye ayrıldı:** "Bu fon değer mi?" paneli beklenen getiriyi "piyasadan gelen" ve "hisse seçiminden gelen" olarak ayırır; elde tutulan zayıf hisseler gösterilir ve değiştirilmesi önerilir.
- **Tek bakışta fon:** Fon değerinin hemen altında tek satırlık "Şimdi" önerisi yer alır.
- **Veri tazeliği:** Üst satırdaki veri ışığına tıklandığında her piyasa için fiyatların ne kadar yeni olduğu ve fiyatı eski olan elde tutulan varlıklar gösterilir; kaynak hatalarının nedeni de artık görünür.
- **Daha hızlı:** Piyasa verisi dosyası yaklaşık üçte bir küçüldü; açık sayfa veriyi yalnızca yeni bir güncelleme yayımlandığında yeniden indirir.

## v2.26: Bankayla eşitle

- Fonun işlem çubuğunda “⚖ Bankayla eşitle” düğmesi vardır; İçerik ve İşlem sekmesinde aynı adlı panel açılır.
- Banka veya aracı kurum uygulamasının ekran görüntüleri birden çok olarak seçilir, yapıştırılır (Ctrl+V) veya sürüklenir. Her görüntü bu cihazda okunur ve türü tanınır: portföy/bakiye ekranı, mevduat, işlem geçmişi, emir detayı. Görüntü hiçbir yere gönderilmez.
- Kalem kalem tablo: uygulamadaki adet ve değer, bankadaki adet ve değer (okunan veya elle yazılan), fark ve olası neden. Nedenler: adet farkı (eksik alış/satış, bölünme), fiyat zamanı, dolar varlıklarda kur farkı, nakit farkı (kaydedilmemiş para girişi/çıkışı, ücret, temettü), mevduatta bankanın yalnız anaparayı veya stopaj öncesi faizi göstermesi.
- Her fark için tek tıkla düzeltme: eksik alış/satış işlem penceresini, nakit farkı para girişi/çıkışı penceresini, fonda olmayan mevduat mevduat açma penceresini dolu olarak açar. İşlem geçmişi ve emir görüntülerindeki işlemler deftere göre kontrol edilir; defterde olmayanlar “Kaydet” ile eklenir, olanlar “defterde var” diye işaretlenir. Onaylanmadan hiçbir şey kaydedilmez.
- Banka toplamı girildiğinde farkın ne kadarının satırlarla açıklandığı ve ne kadarının açıklanmadığı gösterilir. “Eşitlemeyi kaydet” tarihi ve farkı saklar; fonun Özet sekmesinde “Bankayla son eşitleme” satırı görünür.

## v2.25: Ekran görüntüsünden işlem yeniden çalışıyor ve simülasyonlar

- Ekran görüntüsü düzeltmesi: “📷 Ekran görüntüsünden” düğmesi yalnızca gizli kalan eski işlem çubuğundaydı; artık her sekmede görünen Al / Sat / Değiştir çubuğundadır. Aracı kurumun emir ekranı görüntüsü fon sayfasına yapıştırılabilir (Ctrl+V) veya sürüklenip bırakılabilir; işlem penceresi açılır, görüntü cihazda okunur ve alanlar doldurulur. Kayıt yine kullanıcının onayıyla yapılır.
- Simülasyonlar (fonun Pointer sekmesinde, tek panel, dört bölüm):
  - Ya olursa: BIST 100, Dolar/TL ve TL faizi kaydırıcılarıyla fonun değeri ve her kalemin çubuğu canlı olarak büyür ve küçülür; “2018 tipi şok”, “TL değer kaybeder” gibi hazır seçenekler vardır.
  - Olası yollar: Monte Carlo’nun 200 olası yolu ince çizgilerle (hedefin üstünde bitenler yeşil, altında bitenler kırmızı), ortanca yol kalın çizgiyle ve hedef çizgisiyle çizilir; büyük yazıyla “hedefe ulaşma olasılığı %” gösterilir. Fonun yıllık hedef getirisi varsa hedef odur, yoksa mevduattır.
  - Geçmişte: “Bu fonu 2018’de kursaydım” — yıl seçilip Oynat’a basılınca fonun değeri zamanla çizilir; aynı paranın dolarda tutulması da gösterilir, krizler işaretlenir ve çizgi oradan geçerken yanar.
  - Krizler: 2018 kur şoku, 2020 pandemi, Aralık 2021 kur şoku ve Mart 2025 piyasa şokunda fonun (bugünkü dağılımıyla) kaybı, toparlanma süresi ve küçük bir grafik kart hâlinde.
- Uzun geçmiş: Yayın aşaması, her varlık için 2015’ten bu yana haftalık kapanışları küçük ayrı dosyalara yazar (data/long); sayfa bunları yalnızca Geçmişte ve Krizler açıldığında, yalnızca fondaki varlıklar için yükler.

## v2.24: Kurulun net cevabı, resimli Pointer ve masaüstünde animasyonlar

- Masaüstü düzeltmesi: İşletim sisteminde “animasyon efektleri” kapalı olduğunda (Windows’ta sık görülür) tarayıcı “azaltılmış hareket” bildiriyordu ve uygulama bütün animasyon ve geçişleri kapatıyordu. Bu kural kaldırıldı; açılış logosu, sekme geçişleri, sayfa ve pencere geçişleri, ışıklar ve Kurul tartışması her bilgisayarda çalışır.
- Yönetim Kurulu: En üstte tek karar kutusu bulunur (ör. “Al — Güven: yüksek · 15 oyun 11’i”). Altında üç maddelik sade gerekçe, oyların tek renkli çubukta dağılımı ve “Bunu uygula →” düğmesi vardır; düğme işlem penceresini sembolle dolu açar. Süreç “Soru → Veri → Tartışma → Oylama → Karar” adımlarıyla ilerleme çubuğunda gösterilir. Masa, konuşmalar ve oylar “Tartışmanın ayrıntısı” altında katlanır; tartışma oynarken açılır, karar çıkınca kendiliğinden katlanır.
- Fon Pointer’ı: Üç kart, her biri bir cümle ve bir grafikle: “Mevduata göre” (fon ve mevduat için iki çubuk), “Ne kadar oynar” (sakin–sert kadranı ve tipik yıllık oynama tutarı TL olarak), “Dağılmış mı?” (kalemlerin payını gösteren halka). Altında “Ne yapmalı” satırı ve tek düğme (“Çözümü göster (3 işlem)”) bulunur; düğme çözüm tablosuna götürür ve onu vurgular. Teknik kontrol listesi “Tüm kontroller” altında katlıdır; “Risk (yıllık 1σ)” yerine “Yıllık dalgalanma” yazılır.

## v2.23: Sadeleştirme ve sıfırdan çizilen logo

- Açılışta keçi logosu boş ekrandan çizilir: önce çerçeve ve turuncu dolgu, sonra boynuzlar, yüz, en son gözler, sakal ve “GNC” yazısı. Çizim yükleme adımlarıyla ilerler (“Fiyatlar yükleniyor… 3/4”); veri hazır olunca açılış ekranı yaklaşık 1 saniyede kapanır, en geç 2,6 saniyede çekilir. Sonraki açılışlarda açılış ekranı gösterilmez; üst çubuktaki küçük logo kendini çizer.
- Üst alan tek ince satırdır: veri ışığı nedenini yazar (“Fiyatlar 8 gün önce güncellendi”; 1 günden eski sarı, 1 haftadan eski kırmızı), USD/TRY ve fon sayısı. “Ana para TRY” ve komut ipucu kaldırıldı. Okunmamış mesajlar yalnızca zil rozetinde gösterilir.
- Özet sayfası tek ana bilgiyle açılır: toplam varlık, bugünkü değişim ve mevduata göre fark en üstte; altında “Bugün dikkat” ve “Bugün ne yapmalıyım?”; takvim (sıradaki olay başlıkta) ve gün sonu notu katlıdır, açılan durum hatırlanır.
- Piyasa kartları: puan yalnızca halkada ve piyasa içi sıraya göre harf notuyla gösterilir (A+ = ilk %5, A = ilk %15, B = ilk %35, C = ilk %65, D = kalanı; altında “ilk %3” gibi). Ayrı “puan 100” etiketi ve renkli kart kenarı kalktı, renk yalnızca karar etiketinde. “Fona ekle” bilgisayarda kartın üzerine gelince görünür.
- Hazır listelerin ilk beşi görünür; kalanlar ve geçmişte etkisiz listeler “Diğer listeler ▾” altındadır. Hiçbir liste kaldırılmadı.
- Fon başlığı: “Düzenle” görünür; Fon bülteni (eski adıyla Factsheet), PDF ve Word “Rapor ▾”, “Fonu sil…” ve “Fonu kapat” “⋯” menüsündedir.
- Tüm sayılar aynı yazı tipinde ve eşit genişlikli rakamlarla gösterilir; sütunlar hizalıdır.
- Işıkların tek anlamı vardır; yanıp sönme yalnızca bugün yapılacak bir iş varken olur, piyasa açık ışığı artık nabız atmaz.
- Geçişler kısa solmadır (150–180 ms, kayma yok); cihazda “hareketi azalt” açıksa animasyonlar kapanır. Toplam varlık ve fon değerleri değiştiğinde yaklaşık 1 saniye yeşil/kırmızı vurgulanır. İlk veri gelirken gri iskelet kutular gösterilir.
- İşlem metinleri (döviz çevirme, mevduat, temettü vb.) seçili dilde yazılır. Terimlerin yanındaki “?” tek cümlelik açıklamanın altında somut bir örnek de verir (Alfa, Sharpe, Oynaklık, Beta, En büyük düşüş, VaR vb.).

## v2.22: Ekran görüntüsünden işlem, telefonda sekmeler

- Fonun işlem penceresinde “📷 Ekran görüntüsünden doldur”: aracı kurumun emir/gerçekleşme ekranının görüntüsü seçilir veya yapıştırılır; görüntü yalnızca bu cihazda okunur (Tesseract.js, Türkçe + İngilizce, hiçbir yere gönderilmez). Sembol, alış/satış, gerçekleşme tarihi ve saati, adet, fiyat, para birimi, ücret ve toplam çıkarılır; toplam kontrol edilir ve pencere doldurulur. Ücret dolar ise o günün kuruyla TL’ye çevrilir. Kaydetmeden önce “Emin misiniz?” ekranı gelir.
- “Örnekle dene” düğmesi, fondaki bir varlık için uydurma bir emir ekranı çizip aynı yolu gösterir. Fon sayfasında “📷 Ekran görüntüsünden” düğmesi de vardır.
- Telefonda fonun dört sekmesi tek satıra sığar; “Basit görünüm” düğmesi sekme satırından fon başlığına taşındı. Kaydırırken sekmelerin altında tek satırlık işlem çubuğu (Al, Sat, Değiştir, Çevir, ↶) sabit kalır ve fon başlığı artık içeriğin üstüne binmez.

## v2.21: Fiyat otomatik, elle giriş uyarılı, her işlemde onay ekranı

- Al / Sat / Değiştir penceresinde fiyat varsayılan olarak otomatiktir: bugün için piyasa fiyatı, geçmiş tarih için o günün kapanışı kullanılır ve fiyat kutusu kilitlidir. Satışta adet veya “Satış tutarı (TL)” yazılır; diğeri fiyattan hesaplanır.
- “Elle gir” seçilirse adet, fiyat ve tutar ayrı ayrı girilir (tutar yazılınca fiyat hesaplanır). Girilen fiyat piyasa / kapanış fiyatından %10’dan fazla saparsa kırmızı uyarı çıkar: farkın yüzdesi ve bu işlemde kaç TL tuttuğu yazılır, “Bu mantıklı bir hesap görünmüyor” denir.
- Her işlemde (Al, Sat, Değiştir ve Hisse · Mevduat · Döviz değişimi) önce “Emin misiniz?” ekranı gelir: yapılacak işlem, satış tutarı, maliyet, kâr/zarar, vergi tahmini, nakit kullanımı, varsa uyarı ve fon dağılımının önce → sonra hâli gösterilir. İşlem yalnızca “Onayla ve kaydet” ile yapılır; “Geri dön, düzelt” forma döner.

## v2.20: Fon alım-satımında kalıcı “Geri al” düğmesi

- Fonun Al / Sat / Değiştir satırında (her sekmede) ve Fonlarım’daki fon kartında “↶ Geri al” düğmesi vardır; fondaki son işlemi (alış, satış, değişim, mevduat, döviz çevirme, düzeltme) geri alır. Yanlışlıkla basmaya karşı ikinci dokunuşta onay ister ve neyin geri alınacağını yazar.
- Art arda basılarak işlemler sondan başa doğru tek tek geri alınabilir; her geri alma Değişiklik geçmişine ve günlüğe yazılır. Kaydetmeden sonra çıkan kısa bildirimdeki düğme de artık “Geri al” yazar ve 12 saniye ekranda kalır.

## v2.19: Telefonda satış ve değişim düğmeleri her yerde

- Fon açıldığında Al, Sat, Değiştir ve “Hisse · Mevduat · Döviz” düğmeleri hangi sekme seçili olursa olsun sekmelerin hemen altında görünür; telefonda büyük, iki sütunlu düğmeler olarak gösterilir.
- Fonlarım’daki her fon kartında “⇆ Sat / değiştir” düğmesi vardır; fonu açar ve değişim penceresini doğrudan getirir.

## v2.18: Fon içinde hisse, mevduat ve döviz arasında değişim

- Fonun “İçerik ve İşlem” sekmesindeki “⇆ Hisse · Mevduat · Döviz” düğmesiyle fondaki bir hisseyi, nakdi, doları veya mevduatı tek işlemde başka birine çevirebilirsiniz (örneğin hisse → vadeli mevduat, mevduat → hisse, TL → dolar, dolar → hisse).
- Gereken tüm adımlar (satış, Ziraat kuruyla çevirme, mevduat açma/bozma, alış) aynı tarihte fonun defterine yazılır; yatırılan ana para değişmez, yalnızca masraf ve kur farkı yansır. İşlem “Undo” ile geri alınabilir.

## v2.17: 66 hazır soru, fonların teşhisi, satış listesi ve önce-soru akışı

- “Fonlarımızın sorunu ne?”, “Bu hafta ne satmalıyım?”, “Hangi hisseleri almalı, hangilerini satmalıyım?” gibi yeni soru türleri; dokuz grupta 66 hazır soru, Türkçe ve İngilizce.
- Eksik bilgi varsa kurul önce sorar; cevaplarınız tercih profili olarak hatırlanır.

## v2.16: Kurul piyasayı tarıyor ve size soru soruyor

- “Hangi hisseyi alayım / ekleyeyim?” soruları (Türkçe veya İngilizce) gerçek bir piyasa taramasına gider: tüm enstrümanlar, altı farklı tarama, kısa liste ve kurul oylaması.
- Kurul cevaptan sonra piyasa, süre, risk, tutar ve fon gibi eksik bilgileri sorar; seçtiğiniz cevapla yeniden tarar ve oylar.

## v2.15: Yönetim Kurulu sorulara doğrudan cevap veriyor ve konuşulabiliyor

- Her soru kendi cevabını alır (ne kadar süre, giriş ve stop, zarar/kâr durumu, temettü, halka arz, altın vadeli mi gram altın mı, fonun zayıf halkası, fonun mevduatı geçme olasılığı, faiz kararı, bu hafta).
- General Counsel yalnızca ilgili bir hukuki veya vergisel konu varsa konuşur.
- Kurulla konuşma: devam soruları, karara itiraz ve yeniden oylama, üyeye tıklayıp yalnız ona soru.

## v2.14: Yönetim Kurulu ve daha çok ışık

- Yeni üst sekme “Yönetim Kurulu”: 13 yatırımcı modeli (Buffett, Munger, Graham, Lynch, Druckenmiller, Marks, Dalio, Simons, Soros, Mobius, Greenblatt, Thorp, Bogle), Risk Officer ve CFO oy verir (15 oy, basit çoğunluk; eşitlikte başkan temkinli tarafı seçer), General Counsel SPK mevzuatı notu ekler, Executive Director oturumu yönetir. Hisse, karşılaştırma, VİOP (yön, kontrat, koruma, teminat çağrısı, vade dönümü), fon, para dağılımı, TEFAS fonu, sektör, gündem ve vergi/hukuk soruları; altı grupta yaklaşık 40 hazır soru. Toplantı masası, söz şeridi, itiraz yayları, meclis grafiği, karar kartı (“Bilete aktar”), tutanak ve üye karnesi.
- İsteğe bağlı yapay zekâ modu: Anthropic API anahtarı yalnızca tarayıcıda saklanır; tartışmayı Claude yazar, rakamlar uygulamadan gelir; hata olursa kural tabanlı kurul gösterilir.
- Işıklar: yedi renk (hemen bak, yakında karar, olay/alarm, fırsat, bilgi, Pointer önerisi, eski veri), üç tempo, yeni kurallar (52 hafta dibi/zirvesi, satırda %20 zarar, fon mevduatın gerisinde, tek satır %40'ı aşıyor, USD/TRY'de günde %2, VİOP teminat ve vade, planlanan çıkış, KAP, makro takvim, halka arz, hedef getiri), Özet'te “Bugün dikkat” şeridi, sekmelerde nokta, renge göre süzme, renk başına aç/kapat ve “Gördüm”.

## v2.13: tüm TEFAS fonları, sade sekmeler, tarih ve uyarı ışıkları

- TEFAS Nisan 2026'da veri adreslerini değiştirdi; uygulama yeni adreslere taşındı. TEFAS'ta işlem gören tüm yatırım fonları günlük fiyatlarıyla uygulamada; Piyasalar'daki “TEFAS fon rehberi” tüm yatırım ve emeklilik fonlarını tür, risk ve dönem getirisine göre listeler.
- Üst sekmelerde kayan ince alt çizgi, alt sekmelerde sade hap görünümü, sayfa geçişinde kısa solma.
- Üst çubukta gün, tarih ve İstanbul saati.
- Fonlarınızdaki, izleme listenizdeki ve alarmlarınızdaki önemli durumlar için yanıp sönen ışıklar (kırmızı: Kaçın, taban benzeri gün, stop'a yakın, sert düşüş; yeşil: hedef geldi, tavan benzeri gün, sert yükseliş; sarı: alarm). Zilin yanındaki sayaç nedenleri listeler; ışıklar oradan kapatılıp açılır.

## v2.12.1: düzeltme

- Fonlarım açıldığında fon kartlarının görünmemesi düzeltildi. Önceki sürümden kalan “son alt sekme” tercihi (Tüm varlıklar, Vergi vb.) artık yeni sekmelere çevrilmektedir.

## v2.12: fonda işlem, fonun Pointer’ı, sade sekmeler, yeni Piyasalar ve göstergeler
- **Sekmeler:** Üstte Özet · Fonlarım · Piyasalar · Pointer · Ayarlar. Fonlarım: Fonlar (Tüm varlıklar dahil) · Performans · Defter · Masraf ve vergi. Piyasalar: Enstrümanlar · İzleme · Makro · Duyurular (Araştırma, Deniz feneri, Halka arzlar). Pointer: Pointer (Karşılaştır dahil) · Model karnesi. Laboratuvar kaldırıldı; eski kısayollar yeni yerlerine gider.
- **Fon ekranı 4 sekme:** Özet · İçerik ve İşlem · Pointer · Geçmiş. Tekrarlayan ve eski paneller silinmedi, sekmenin altındaki kapalı “Ayrıntılar” bölümünde.
- **İşlem bileti:** fon açıkken Al, Sat ve Değiştir (birini sat, diğerini al). Satıştan gelen para fonda TL nakit olarak kalır; alım önce bu nakitten ödenir, kalanı yeni para olur — böylece değiştirme “yatırılan” tutarı şişirmez. Geçmiş tarih, komisyon ve BSMV, kâr/zarar ve vergi tahmini, önce → sonra dağılım çubukları. Alıştan önceki tarihe satış kabul edilmez.
- **Fonun Pointer’ı:** temel sorun (tek cümle), yedi kontrol kırmızı/sarı/yeşil (yoğunlaşma, mevduata karşı, boştaki nakit, birlikte hareket, riske göre getiri, uyarı sinyalleri, TL koruması) ve düzeltme reçetesi: hangi hisseden kaç adet al/sat, yeni ağırlık, beklenen getiri / risk / risk başına getiri okları, maliyet, artılar ve eksiler. “Başka bir fikir” sırayla: Pointer’ın önerisi · hisse çeşitlendirme · mevduata kısmi geçiş · altın / dolar koruması · VİOP ile koruma. Reçete tek tıkla işleme veya satır satır işlem biletine aktarılır.
- **Piyasalar:** varlık sınıfı kartları, sektör ısı haritası (gün/hafta/ay), hazır listeler kart veya tablo olarak (puana göre, zirvedeki güçlüler, kısa vadede en yüksek beklenen getiri, emsallerine göre ucuz, temettü, sakin, kalite, kaçın; ayrıca gösterge listeleri). Her kartta ▲ Al adayı / ● İzle / ▼ Kaçın işareti, nedenleri, puan halkası, 3 aylık grafik, beklenen aralık ve “Fona ekle”. Yükselenlerde “Süre” sütunu; yeni “Düşenler” paneli, her düşüşün 2017–2026’daki sonucuyla.
- **Göstergeler:** RSI, MACD, Bollinger, Stokastik, ADX, OBV, 50/200 günlük, destek/direnç; her enstrüman sayfasında ibreler, gösterge grafiği, son 30 günün sinyalleri ve her sinyalin geçmiş sonucu; sayfanın üstünde karar kartı (işaret, süre, beklenen 3 aylık aralık, en büyük risk). Pointer › Model karnesi’nde kanıt tablosu.
- **Araştırma:** research/GOSTERGELER.md — 646 BIST ve 1.276 ABD hissesinde 1,3 milyon sinyal (2017–2026) ve literatür. Ana bulgu: BIST’te aşırı satım alım sinyali değil; taban benzeri, hacimli ve 1 ayda −%25 düşüşler en güçlü “kaçın” sinyali; yeni zirveler en tutarlı olumlu sinyal. Kod: research/indicator-backtest.mjs, research/make-evidence.mjs.

## v2.11: dolar bazı ve yeni fon düzenleme ekranı
- Dolar bazında getiri (Ziraat satış kuruyla): her kalem ve fonun tamamı için “harcanan para o gün kaç dolar alıyordu, bugünkü değer bugün kaç dolar alıyor, fark ne”. USD mevduatı tam olarak net faizi kadar dolar kazanır; TL hisse, TL getirisinden doların yükselişi düşülmüş olarak görünür. USD mevduatının maliyeti açılış gününün Ziraat satış kuruyla hesaplanır.
- Fon düzenleme ekranı büyük, iki sütunlu bir pencere: solda fon ayarları (ad, tutma süresi, gerekçe, kuruluş tarihi, hedef yıllık getiri, renk etiketi, notlar) ve “Kayıt ekle” kartları; sağda tüm kayıtlar türe göre gruplanmış, ara toplamlı, filtre ve aramalı; emir planı altta katlanmış.
- Geri tarihli VİOP işlemi: listedeki sözleşmeler veya vadesi geçmiş bir sözleşme elle (kod, dayanak, çarpan, vade, para birimi); açılış ve isteğe bağlı kapanış, komisyon ve BSMV ile; sonuç kaydetmeden önce gösterilir.
- Hedef getiri ve notlar fon başlığında, renk etiketi fon kartında görünür.

## v2.10: hız, ikinci adım
- Fon açılırken gizli sekmelerdeki ağır paneller (Konsolide durum ve beklenti, Dönemsel getiri) önce iskelet olarak gelir, tarayıcı boşa çıkınca dolar; sekmesine tıklanırsa hemen dolar.
- Fare bir sekmenin üzerine geldiğinde (telefonda dokunuşta) o sekmenin bekleyen güncellemesi önceden yapılır.
- GitHub sürümü son gördüğü piyasa verisiyle anında açılır; yeni veri arkadan gelip yalnızca değişeni günceller.
- Ayarlar › Hız: son 20 sekme geçişi ve fon açılışının süresi (tıklamadan ilk kareye), hedefe göre (sekme 100 ms, fon 150 ms) ve en yavaş bölümler.

## v2.9: hız
- Sekme değiştirmek artık bütün uygulamayı yeniden çizmez: veri değişince yalnızca ekrandaki görünüm çizilir, gizli görünümler açıldıkları anda güncellenir. Sekme geçişinin ilk kareye kadar süresi: Özet 115–160 ms → 20–27 ms, Fonlarım 120–145 ms → 9–15 ms, Analiz 90–135 ms → 12–22 ms, Piyasalar 145–190 ms → 45–115 ms.
- Sayfanın tamamını dolaşan çeviri taraması yalnızca dil değiştiğinde çalışır; yeni metin göründükçe çevrilir.
- Piyasa ışığının nabız animasyonu ekran kartında çalışır: uygulama boştayken işlemciyi meşgul etmez.

## v2.8: Ziraat Bankası kurları
- Fondaki dolar (USD nakit, USD mevduat, döviz çevirme kalemleri, cüzdan) Ziraat Bankası'nın günlük gişe **döviz satış** kuruyla TL'ye çevrilir; değer ve getiri (ROI) bu kura endekslidir. Yanında parantez içinde **alış** kuruyla değer (doları bugün bankaya satsanız eline geçecek tutar) ve getiri gösterilir; fon başlığında da aynı ayrım vardır.
- Döviz çevirme penceresi kuru kendiliğinden doldurur: TL → USD için Ziraat **satış**, USD → TL için **alış** kuru.
- Çevirme satırı ödenen gerçek kuru gösterir ve sonucu ikiye ayırır: o günün Ziraat satış kuruna göre fark ve o günden beri kur hareketi.
- Döviz çevirmede **KMV** (kambiyo muamele vergisi) ayrı alandır: TL ile döviz alırken %0,2 olarak kendiliğinden hesaplanır, değiştirilebilir; satırın maliyetine ve getirisine, fonun toplamına ve Masraflar raporuna (BSMV / KMV sütunu) girer.
- Kur ile TL ve döviz tutarları birbirini tutmazsa (%0,2'den fazla) pencere uyarır ve tek tıkla üç düzeltme önerir: alınan tutar, çevrilen tutar ya da kur. Uyarıya rağmen kaydetmek için Kaydet'e ikinci kez basılır.
- **Dekonttan doldur:** Ziraat Bankası döviz alış/satış dekontu (PDF) yüklendiğinde ya da metni yapıştırıldığında tarih, kur, tutarlar, KMV ve masraf okunup pencere doldurulur. Dekonttan yalnızca tutarlar, kur, tarih ve referans alınır; IBAN, hesap ve vergi numarası saklanmaz. Dekont ana içe aktarma ekranına yüklenirse kullanıcı doğru pencereye yönlendirilir.
- Hareket: rakamlar sabit genişlikte durur; bir rakam ilk göründüğünde kısa bir belirme efekti, değeri değiştiğinde eski değerden yenisine sayma ve kısa yeşil/kırmızı parıltı alır; değişmeyen rakam sekmeye dönüşte yeniden canlandırılmaz. Paneller tarayıcıyı ek ölçüme zorlamadan kayarak gelir. “Hareketi azalt” ayarında efektler kapalıdır.
- Kurlar günde iki kez ve her açılışta (1 saatten eskiyse) alınır; son iki yılın günlük kurları kademeli olarak doldurulur. Kur yayımlanmayan günlerde son kur, hiç kur yoksa piyasa kuru × Ziraat'in olağan alış/satış oranı kullanılır. ABD hisseleri piyasa kuruyla değerlenmeye devam eder.

## v2.6: Pointer

Analiz › Pointer (veya hisse sayfasındaki “Pointer ile incele”), bir enstrümanı analist kontrol listesi gibi inceler: gelir ve kâr sürücüleri, kârın nakde dönüşümü, bilanço stres testi, emsallere göre değerleme, rekabet avantajı, fiyatın ima ettiği büyüme (ters İNA), ayı/baz/boğa senaryoları, geri alım ve sulanma, 90 günlük katalizör takvimi ve isteğe bağlı “tezini çürüt”. Her bulgu rakam, dönem ve kaynak bağlantısıyla gelir; veri yoksa açıkça söyler. Tarama bölümü kriterlere uyan BIST veya ABD hisselerini listeler. Veriler: ABD için SEC EDGAR, BIST için İş Yatırım mali tabloları (gece güncellemesi, data/fund.json).

## v2.5: fon düzenleme ve teşhis

Fon “Düzenle” penceresi artık fondaki her kalemi (hisse, fon, altın, mevduat, nakit, döviz çevirisi, VİOP, para giriş/çıkışı) tarihiyle gösterir ve düzenletir; fonun kuruluş tarihi değiştirilebilir. Tüm tutar alanlarında virgül binlik, nokta ondalık ayırıcıdır; virgül yazılmazsa uygulama ekler. Fon genel bakışındaki “Teşhis: sorun → çözüm → sonuç” bölümü fonun ana sorununu, bunu gideren işlemleri (adet ve TL ile) ve işlem öncesi/sonrası rakamları gösterir; “Taslak işlem olarak uygula” işlemleri onaya hazır açar. İyileştir sekmesindeki “Öneri karnesi” her önerinin 1, 3 ve 6 ay sonraki sonucunu izler.

## v2.4: tavsiye katmanı

Hisse sayfası artık “Ne kadar tutmalı” (maliyet ve vergi sonrası mevduata göre en iyi süre) ve “Yanına ne eklemeli” bölümlerini gösterir. Her fonun genel bakışında “Bu fon değer mi?” kararı ve iyileştirme listesi yer alır. Piyasalar › VİOP’ta “Tutulması gereken net pozisyon” tablosu trend ve taşımaya göre kontrat sayısını, teminatı ve zarar kes seviyesini önerir.

## v2.3: puanlama v3

Hisse puanı artık 2017–2026 BIST ve ABD verisiyle yapılan geriye dönük testte en iyi sonucu veren yöntemle hesaplanır: sinyaller grup içinde sıralanıp sınırlı normal puana çevrilir, değer ve kalite sektör içinde karşılaştırılır, toplam puan şirket büyüklüğünden arındırılır, fiyat sinyallerinin ağırlıkları her hafta kalibrasyonda yeniden öğrenilir. Ayrıntı: Analiz › Model › “Puan nasıl hesaplanıyor”. Piyasalar sekmesindeki “Yükselenler” paneli kısa vadeli yükselişleri, geçmişte nasıl sonuçlandıklarını gösteren etiketlerle listeler.

## v2.1 yenilikleri
- **Emtialar:** altın, gümüş, platin, paladyum, bakır, Brent ve WTI petrol, doğalgaz; gram gümüş; borsadaki altın ve gümüş fonları (GLDTR, ZGOLD, ISGLK, GMSTR). Tarama ekranında **Emtia** sekmesi.
- **Her enstrüman için getiri öngörüsü:** 1, 3, 6, 12 ay ve tutma süresi sonu; maliyet ve vergi sonrası beklenen getiri, olası aralık, mevduatı geçme olasılığı.
- **VİOP öngörüsü:** vadeye kadar senaryolar, başabaş, teminat çağrısı fiyatı, taşıma ve vade devri. Dolar bazlı sözleşmeler artık TL’ye çevrilerek değerlenir.
- **Fon:** “Para ekle” gerekmez — girilen işlem paranın var olduğu anlamına gelir. Her kalem fon kartından, fon ekranından ve enstrüman sayfasından düzeltilir veya hiç girilmemiş gibi kaldırılır; **değişiklik geçmişi** ile önceki her hâle dönülür.
- **Kırılımlar:** varlık sınıfı, gizli döviz riski, risk katkısı, getiri kaynağı, vade merdiveni, yoğunlaşma, duyarlılık, likidite.
- **Yatırım iyileştirici:** hedef (mevduatı geç, sermayeyi koru, dolar bazında büyü, en yüksek getiri), maliyet ve vergi farkındalığı, kalem başına sınır, yeni para, stres kontrolü, önce/sonra, “neden”, koruma (hedge), mevduat merdiveni, hedef dağılım ve sapma uyarısı.
- **Ana sayfa:** toplam varlık (TL ve USD), fon dışı hesaplar için **Para ekle**, “Bugün ne yapmalıyım?”, ısı haritası, gün sonu notu, açılışta acil uyarılar.
- **Kullanım:** terimlerin yanında “?” açıklaması, **Basit / Uzman** görünüm, telefon düzeni, “Ya şöyle olursa” kaydırıcıları, tek sayfalık **Factsheet**.
- **Görünüm:** Ayarlar › Görünüm’de **Private Banking** ve **Bloomberg Terminal** temaları; yazı tipi, köşeler, rakam boyutu ve istenen vurgu rengi. Yeni keçi logosu.

## Kurulum (bir kez)
1. Adresi **Edge** veya **Chrome** ile açın.
2. Adres çubuğundaki “Uygulamayı yükle” simgesine (veya Ayarlar › “Bu tarayıcıdaki verileriniz” › **Uygulama olarak yükle**) tıklayın.
   Uygulama kendi penceresinde açılır; Başlat menüsünde ve görev çubuğunda yer alır. Android’de: Chrome menüsü › **Uygulamayı yükle**.
3. Bilgisayardaki eski sürümden geçiyorsanız: Ayarlar › **Bu tarayıcıdaki verileriniz** › **Geri yükle / bilgisayar sürümünden aktar** ve
   eski klasördeki `data\store.json` dosyasını seçin. Fonlarınız, işlem defteriniz, günlüğünüz ve ayarlarınız aktarılır.

## Verileriniz
- Fonlar, işlem defteri, günlük ve ayarlar **yalnızca bu cihazdaki tarayıcıda** tutulur; hiçbir yere gönderilmez.
- Aracı kurum raporları (Ak Yatırım İşlem Sonuç Formu, Midas, diğer PDF/CSV) **tarayıcıda okunur**; dosya hiçbir yere gönderilmez.
- Düzenli olarak **Yedek indir** düğmesiyle yedek alın. Başka bir cihazda kullanmak için yedeği orada geri yükleyin.

## Piyasa verisi
- GitHub Actions iş günleri 09:00–23:30 arasında yaklaşık 30 dakikada bir (GitHub zaman zaman geciktirebilir) ve her gece tam güncelleme yapar.
- Kaynaklar: Yahoo Finance, TEFAS, TCMB EVDS, Borsa İstanbul (VİOP gün sonu dosyaları), KAP, SPK, SEC, İş Yatırım.
- TCMB EVDS anahtarı depo ayarlarında **EVDS_KEY** adlı “secret” olarak saklanır (Settings › Secrets and variables › Actions); kodda veya sayfada yer almaz.

## Bilgisayar sürümü
Aynı kod bilgisayarda da çalışır (Node.js 18+): `node launcher/gnc.mjs --setup` — ayrıntılar `README.txt` dosyasında.

## Geliştirme
`engine.js`, `reports.js`, `deluxe.js`, `ui-deluxe.js` dosyaları `node tools/build-page.mjs` ile `public/index.html` içine gömülür.
GitHub sürümü `tools/static-build.mjs` ile üretilir (`tools/static/`: tarayıcı veri katmanı ve service worker).
