// Ünite 1 — İşletmenin Dili: Muhasebe
// Soru: { t: konu, q, o: 5 şık (doğru ilk sırada yazılır), e: açıklama, trap: tuzak notu, w: çıkma ağırlığı 1-5 }
export default {
  id: 1,
  title: 'İşletmenin Dili: Muhasebe',
  short: 'Muhasebe & Temel Kavramlar',
  topics: [
    {
      id: 'm1-tanim', title: 'Muhasebenin tanımı ve işlevleri', hot: 4,
      notes: [
        '**Muhasebe**: işletmede gerçekleşen, **para ile ifade edilebilen** ve **finansal nitelikteki** işlemleri kaydeden, sınıflandıran, özetleyen, analiz edip yorumlayan bir **bilgi sistemi**dir. "İşletmenin dili" olarak anılır.',
        'Muhasebeye konu olan olay **finansal nitelikte** ve **para ile ölçülebilir** olmalıdır. Personel alımı için mülakat yapmak kayda girmez; maaş ödemek girer.',
        'Muhasebenin 4 işlevi: **Kaydetme → Sınıflandırma → Özetleme → Analiz ve yorumlama**.',
        'Araç eşleşmesi: **Kaydetme = yevmiye defteri**, **Sınıflandırma = büyük defter (defter-i kebir)**, **Özetleme = finansal tablolar** (bilanço, gelir tablosu).',
        'Bazı kaynaklar 5. işlev olarak **raporlama**yı da sayar; özetlenen bilgiler ilgililere sunulur.',
        'Çift taraflı kayıt yöntemi: **Luca Pacioli**, 1494 Venedik — her işlem en az iki hesabı etkiler; borç toplamı = alacak toplamı.',
      ],
    },
    {
      id: 'm1-kullanici', title: 'Bilgi kullanıcıları ve muhasebe türleri', hot: 3,
      notes: [
        '**İç kullanıcılar**: işletme yöneticileri, sahipler (yönetimde ise). **Dış kullanıcılar**: devlet (vergi), kredi verenler (bankalar), yatırımcılar, ortaklar, çalışanlar, müşteriler, tedarikçiler.',
        '**Finansal (genel) muhasebe**: ağırlıklı olarak **dış kullanıcılara**, yasal düzenlemelere uygun, **geçmişe dönük** standart finansal tablolar sunar.',
        '**Maliyet muhasebesi**: mal/hizmetin **birim maliyetini** hesaplar; üretim işletmelerinde önemlidir.',
        '**Yönetim muhasebesi**: yasal zorunluluk olmadan, **yöneticilerin** planlama, kontrol ve karar alma ihtiyacı için **geleceğe dönük** raporlar üretir; finansal ve maliyet muhasebesinin verilerini kullanır.',
        'Diğer dallar: **vergi muhasebesi**, **denetim**, **sosyal muhasebe**, **enflasyon muhasebesi**, kamu (devlet) muhasebesi.',
      ],
    },
    {
      id: 'm1-kavram', title: '12 temel kavram', hot: 6,
      notes: [
        'Türkiye\'de temel kavramlar **Muhasebe Sistemi Uygulama Genel Tebliği** (1 Sıra No, **26 Aralık 1992**, uygulama **1 Ocak 1994**) ile belirlenmiştir. Sayısı **12**.',
        '**Sosyal sorumluluk**: muhasebe belli kişi/grupların değil **toplumun** çıkarını gözetir; bilgiler dürüst ve tarafsız üretilir.',
        '**Kişilik**: işletme, **sahip ve ortaklarından ayrı** bir kişiliktir; sahibin özel harcaması işletme gideri yazılmaz.',
        '**İşletmenin sürekliliği**: işletmenin ömrünün **sınırsız** olduğu, faaliyetlerini sürdüreceği varsayılır.',
        '**Dönemsellik**: sınırsız ömür **dönemlere** (genelde 1 yıl) bölünür; gelir ve giderler ait oldukları döneme yazılır.',
        '**Parayla ölçülme**: yalnızca **para ile ölçülebilen** işlemler kaydedilir; ortak ölçü **para**dır.',
        '**Maliyet esası**: varlıklar **edinme maliyeti** (satın alma bedeli + giderler) ile kaydedilir.',
        '**Tarafsızlık ve belgelendirme**: kayıtlar **gerçeği yansıtan belgelere** dayanmalı, tarafsız olmalıdır.',
        '**Tutarlılık**: seçilen muhasebe politikaları (ör. stok yöntemi) **dönemden döneme değiştirilmeden** uygulanır; karşılaştırma sağlar.',
        '**Tam açıklama**: tablolar, kullanıcıların karar vermesine yetecek **açık ve yeterli** bilgiyi (dipnotlarla) içermelidir.',
        '**İhtiyatlılık**: **muhtemel giderler ve zararlar için karşılık** ayrılır, **muhtemel gelirler ve kârlar kaydedilmez**. Temkinli davranma.',
        '**Önemlilik**: bir kalemin **göreli ağırlığı** kararları etkileyecek düzeydeyse ayrı gösterilir; önemsiz tutarlar birleştirilebilir.',
        '**Özün önceliği**: işlemler **biçiminden çok özüne** göre kaydedilir. Klasik örnekler: **vadeli çek** (senet gibi değerlendirilir), finansal kiralama.',
      ],
    },
    {
      id: 'm1-nitelik', title: 'Finansal bilginin nitelikleri ve standartlar', hot: 3,
      notes: [
        'Finansal bilginin **temel niteliksel özellikleri**: **ihtiyaca uygunluk** (kararı etkileme, tahmin ve teyit değeri) ve **gerçeğe uygun sunum**.',
        '**Destekleyici** nitelikler: **karşılaştırılabilirlik**, **doğrulanabilirlik**, **zamanında sunum**, **anlaşılabilirlik**.',
        'Dikkat: **Karşılaştırılabilirlik** bir niteliksel özelliktir, **12 temel kavramdan biri değildir**. **Tutarlılık** ise temel kavramdır.',
        'Standartlar: Uluslararası **UFRS/IFRS (IASB)**; Türkiye\'de **TMS/TFRS** ve büyük-orta boy işletmeler için **BOBİ FRS** — hepsini **Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumu (KGK)** yayımlar.',
        '**Tekdüzen Muhasebe Sistemi**: ülke genelinde **1 Ocak 1994**\'ten beri uygulanıyor; ortak hesap planı ve tablo biçimi sağlar.',
      ],
    },
    {
      id: 'm1-meslek', title: 'Muhasebe mesleği', hot: 2,
      notes: [
        'Mesleği düzenleyen kanun: **3568 sayılı Serbest Muhasebeci Mali Müşavirlik ve Yeminli Mali Müşavirlik Kanunu** (**1989**).',
        'Başlangıçta 3 meslek unvanı vardı (serbest muhasebeci, SMMM, YMM). **5786 sayılı Kanun (2008)** ile serbest muhasebecilik kaldırıldı → bugün **2 grup**: **SMMM** ve **YMM**.',
        '**Serbest Muhasebeci Mali Müşavir (SMMM)**: defter tutma, beyanname, mali müşavirlik. **Yeminli Mali Müşavir (YMM)**: **defter tutamaz**; tasdik ve denetim yapar.',
        'Meslek örgütü: **TÜRMOB** (Türkiye Serbest Muhasebeci Mali Müşavirler ve Yeminli Mali Müşavirler Odaları Birliği).',
      ],
    },
  ],

  terms: [
    ['m1-tanim', 'Muhasebe', 'Finansal nitelikteki, para ile ifade edilebilen işlemleri kaydeden, sınıflandıran, özetleyen, analiz edip yorumlayan bilgi sistemi; işletmenin dili.'],
    ['m1-tanim', 'Muhasebenin işlevleri', 'Kaydetme (yevmiye) → Sınıflandırma (büyük defter) → Özetleme (finansal tablolar) → Analiz ve yorumlama.', 1],
    ['m1-tanim', 'Çift taraflı kayıt', 'Her işlemin en az iki hesabı etkilediği, borç = alacak eşitliğine dayanan yöntem; Luca Pacioli, 1494.'],
    ['m1-kullanici', 'Finansal (genel) muhasebe', 'Dış kullanıcılara yönelik, yasal düzenlemelere uygun, geçmişe dönük standart tablolar üreten dal.'],
    ['m1-kullanici', 'Yönetim muhasebesi', 'Yöneticilerin planlama, kontrol ve karar ihtiyacına yönelik, yasal zorunluluk olmayan, geleceğe dönük raporlar.', 1],
    ['m1-kullanici', 'Maliyet muhasebesi', 'Mal veya hizmetin birim maliyetinin hesaplanmasıyla ilgilenen dal.'],
    ['m1-nitelik', 'İhtiyaca uygunluk', 'Bilginin kararları etkileyebilmesi; tahmin değeri ve teyit değeri taşıması. Temel niteliksel özellik.'],
    ['m1-nitelik', 'Karşılaştırılabilirlik', 'Destekleyici niteliksel özellik; 12 temel kavramdan biri DEĞİLDİR.', 1],
    ['m1-nitelik', 'KGK', 'Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumu; TMS/TFRS ve BOBİ FRS\'yi yayımlar.'],
    ['m1-meslek', '3568 sayılı Kanun', '1989 tarihli muhasebe meslek kanunu (SMMM ve YMM).'],
    ['m1-meslek', '5786 sayılı Kanun', '2008\'de serbest muhasebeciliği kaldırarak meslek gruplarını ikiye (SMMM, YMM) indiren kanun.', 1],
    ['m1-meslek', 'Yeminli Mali Müşavir (YMM)', 'Tasdik ve denetim yapan; defter tutamayan meslek mensubu.'],
  ],

  // 12 temel kavram kartları (senaryolu) — eşleştirme oyunu da bunları kullanır
  concepts: [
    ['Sosyal sorumluluk', 'Muhasebe belli kişi ya da grupların değil, toplumun çıkarını gözetir; bilgiler dürüst ve tarafsız üretilir.', 'Muhasebeci, banka kredisi alınabilsin diye borçları olduğundan az göstermeyi reddediyor.'],
    ['Kişilik', 'İşletme, sahip ve ortaklarından ayrı bir kişiliktir; kayıtlar yalnızca işletme adına tutulur.', 'İşletme sahibinin evinin kirası işletme kasasından ödendi; bu tutar işletme gideri yazılmıyor.'],
    ['İşletmenin sürekliliği', 'İşletmenin ömrünün sınırsız olduğu, faaliyetlerine devam edeceği varsayılır.', 'Binalar tasfiye değeriyle değil, işletme devam edecek varsayımıyla maliyet değerinden izleniyor.'],
    ['Dönemsellik', 'Sınırsız ömür belirli dönemlere bölünür; gelir ve giderler ait olduğu döneme yazılır.', 'Aralık ayına ait elektrik faturası ocakta geldi ama gideri aralık dönemine kaydediliyor.'],
    ['Parayla ölçülme', 'Yalnızca para ile ölçülebilen işlemler kaydedilir; ortak ölçü birimi paradır.', 'Çalışanların motivasyonunun yüksek olması bilançoda bir varlık olarak yer almıyor.'],
    ['Maliyet esası', 'Varlıklar edinme maliyetiyle (satın alma bedeli + ilgili giderler) kaydedilir.', 'Alınan makine; satın alma bedeli, nakliye ve montaj giderleri toplamıyla kaydediliyor.'],
    ['Tarafsızlık ve belgelendirme', 'Kayıtlar gerçeği yansıtan objektif belgelere dayanmalı ve tarafsız olmalıdır.', 'Faturası olmayan bir harcama için kayıt yapılmıyor.'],
    ['Tutarlılık', 'Seçilen muhasebe politikaları dönemden döneme değiştirilmeden uygulanır.', 'İşletme geçen yıl FIFO ile değerlediği stoklarını bu yıl da FIFO ile değerliyor.'],
    ['Tam açıklama', 'Finansal tablolar karar vermeye yetecek açık ve yeterli bilgiyi (dipnotlar dahil) içermelidir.', 'Devam eden büyük bir dava, dipnotlarda açıklanıyor.'],
    ['İhtiyatlılık', 'Muhtemel giderler ve zararlar için karşılık ayrılır; muhtemel gelirler ve kârlar kaydedilmez.', 'Tahsili şüpheli hâle gelen alacak için karşılık ayrılıyor ama beklenen kur kazancı kaydedilmiyor.'],
    ['Önemlilik', 'Bir kalemin göreli ağırlığı kararları etkileyecekse ayrı gösterilir; önemsiz tutarlar birleştirilebilir.', 'Birkaç liralık kırtasiye alımı demirbaş yerine doğrudan gider yazılıyor.'],
    ['Özün önceliği', 'İşlemler hukuki biçiminden çok ekonomik özüne göre kaydedilir.', 'Vadeli düzenlenen çek, dönem sonunda senet gibi değerlendiriliyor.'],
  ],

  lists: [
    { topic: 'm1-tanim', title: 'Muhasebenin işlevleri ve araçları', items: ['Kaydetme → Yevmiye defteri', 'Sınıflandırma → Büyük defter', 'Özetleme → Finansal tablolar', 'Analiz ve yorumlama'], hint: 'KSÖA: Kaydet-Sınıflandır-Özetle-Analiz' },
    { topic: 'm1-kavram', title: '12 temel kavram', items: ['Sosyal sorumluluk', 'Kişilik', 'İşletmenin sürekliliği', 'Dönemsellik', 'Parayla ölçülme', 'Maliyet esası', 'Tarafsızlık ve belgelendirme', 'Tutarlılık', 'Tam açıklama', 'İhtiyatlılık', 'Önemlilik', 'Özün önceliği'], hint: '"SKİD PMT TTİÖÖ" — Sosyal, Kişilik, İşletme, Dönem · Para, Maliyet, Tarafsız · Tutarlı, Tam, İhtiyat, Önem, Öz' },
    { topic: 'm1-nitelik', title: 'Destekleyici niteliksel özellikler', items: ['Karşılaştırılabilirlik', 'Doğrulanabilirlik', 'Zamanında sunum', 'Anlaşılabilirlik'], hint: 'Bunlar temel kavram DEĞİL — çeldirici olarak gelir' },
  ],

  compare: [
    {
      topic: 'm1-kullanici', title: 'Finansal vs Yönetim muhasebesi',
      cols: ['', 'Finansal (genel)', 'Yönetim'],
      rows: [
        ['Kime?', 'Dış kullanıcılar', 'İşletme içi yöneticiler'],
        ['Zaman', 'Geçmişe dönük', 'Geleceğe dönük'],
        ['Kural', 'Yasal, standartlara bağlı', 'Zorunluluk yok, ihtiyaca göre'],
      ],
    },
    {
      topic: 'm1-kavram', title: 'Sınavda karıştırılan kavramlar',
      cols: ['İpucu', 'Kavram'],
      rows: [
        ['Sahibin şahsi harcaması', 'Kişilik'],
        ['Vadeli çek, biçim değil öz', 'Özün önceliği'],
        ['Karşılık ayır, kârı yazma', 'İhtiyatlılık'],
        ['Aynı yöntemi sürdür', 'Tutarlılık'],
        ['Gideri ait olduğu aya yaz', 'Dönemsellik'],
        ['Dipnotta açıkla', 'Tam açıklama'],
        ['Belge yoksa kayıt yok', 'Tarafsızlık ve belgelendirme'],
      ],
    },
  ],

  qs: [
    { t: 'm1-tanim', q: 'Aşağıdakilerden hangisi muhasebenin konusuna giren bir olaydır?', o: ['Personele ücret ödenmesi', 'Yeni personel için mülakat yapılması', 'Bir müşteriyle telefonda görüşülmesi', 'Yöneticinin istifa etmeyi düşünmesi', 'Rakip firmanın fiyat düşürmesi'], e: 'Muhasebeye yalnızca finansal nitelikte ve para ile ölçülebilen işlemler konu olur. Ücret ödemesi kasadan para çıkışıdır.', trap: 'İşletmeyi ilgilendiren her olay muhasebe olayı değildir; para ile ölçülmesi şart.', w: 3 },
    { t: 'm1-tanim', q: 'Muhasebenin özetleme işlevi hangi araçla yerine getirilir?', o: ['Finansal tablolar', 'Yevmiye defteri', 'Büyük defter', 'Envanter defteri', 'Muhasebe fişleri'], e: 'Kaydetme → yevmiye, sınıflandırma → büyük defter, özetleme → finansal tablolar (bilanço, gelir tablosu).', trap: 'Yevmiye = kaydetme; büyük defter = sınıflandırma. Sık karışır.', w: 4 },
    { t: 'm1-tanim', q: 'Çift taraflı kayıt yöntemini 1494 yılında Venedik\'te yayımladığı eserinde sistemli biçimde açıklayan kişi kimdir?', o: ['Luca Pacioli', 'Adam Smith', 'Leonardo da Vinci', 'Karl Marx', 'John Maynard Keynes'], e: 'Luca Pacioli, Summa de Arithmetica adlı eserinde çift taraflı kayıt yöntemini anlatmıştır.', trap: 'Da Vinci, Pacioli\'nin arkadaşıydı; ama yöntemi yazan Pacioli\'dir.', w: 2 },
    { t: 'm1-kullanici', q: 'Aşağıdakilerden hangisi muhasebe bilgisinin iç kullanıcısıdır?', o: ['İşletme yöneticileri', 'Vergi idaresi', 'Kredi veren bankalar', 'Potansiyel yatırımcılar', 'Tedarikçiler'], e: 'Yöneticiler işletme içinden bilgi kullanır; diğerleri dış kullanıcılardır.', trap: 'Devlet ve bankalar en sık verilen dış kullanıcı örnekleridir.', w: 3 },
    { t: 'm1-kullanici', q: 'Mal ve hizmetlerin birim maliyetlerinin hesaplanmasıyla ilgilenen muhasebe dalı hangisidir?', o: ['Maliyet muhasebesi', 'Finansal muhasebe', 'Vergi muhasebesi', 'Sosyal muhasebe', 'Denetim'], e: 'Maliyet muhasebesi özellikle üretim işletmelerinde birim maliyeti belirler.', trap: 'Yönetim muhasebesi maliyet verisini kullanır ama hesaplayan dal maliyet muhasebesidir.', w: 3 },
    { t: 'm1-kavram', q: 'Aralık ayına ait telefon faturasının ocak ayında gelmesine rağmen giderinin aralık ayına kaydedilmesi hangi temel kavramın gereğidir?', o: ['Dönemsellik', 'Tutarlılık', 'İhtiyatlılık', 'Kişilik', 'Önemlilik'], e: 'Dönemsellik kavramına göre gelir ve giderler ait oldukları döneme yazılır.', trap: 'Tarih ve "ait olduğu dönem" vurgusu → Dönemsellik.', w: 5 },
    { t: 'm1-kavram', q: 'Tahsil edilemeyeceği anlaşılan bir alacak için karşılık ayrılması, ancak beklenen bir kârın kaydedilmemesi hangi kavramla ilgilidir?', o: ['İhtiyatlılık', 'Tam açıklama', 'Önemlilik', 'Maliyet esası', 'Sosyal sorumluluk'], e: 'İhtiyatlılık: muhtemel giderler ve zararlar için karşılık ayrılır, muhtemel gelir ve kârlar kaydedilmez.', trap: '"Karşılık ayırmak" kelimesini gördüğün an İhtiyatlılık.', w: 5 },
    { t: 'm1-kavram', q: 'Bir işletmenin stok değerleme yöntemini dönemden döneme değiştirmeden uygulaması hangi kavramın gereğidir?', o: ['Tutarlılık', 'Dönemsellik', 'İşletmenin sürekliliği', 'Tarafsızlık ve belgelendirme', 'Özün önceliği'], e: 'Tutarlılık: muhasebe politikaları dönemden döneme değiştirilmeden uygulanır; karşılaştırma imkânı doğar.', trap: 'Karşılaştırılabilirlik bir niteliktir; kavram adı Tutarlılık\'tır.', w: 5 },
    { t: 'm1-kavram', q: 'Satın alınan bir makinenin; alış bedeli, nakliye ve montaj giderleri toplamıyla kaydedilmesi hangi kavramın gereğidir?', o: ['Maliyet esası', 'Parayla ölçülme', 'İhtiyatlılık', 'Önemlilik', 'Tutarlılık'], e: 'Maliyet esası: varlıklar edinme maliyetiyle kaydedilir.', trap: 'Edinme maliyeti = alış bedeli + varlığı kullanıma hazırlayan giderler.', w: 4 },
    { t: 'm1-kavram', q: 'İşletmenin faaliyetlerini süresiz devam ettireceği varsayımına dayanan kavram hangisidir?', o: ['İşletmenin sürekliliği', 'Dönemsellik', 'Kişilik', 'Sosyal sorumluluk', 'Tam açıklama'], e: 'İşletmenin ömrü sınırsız kabul edilir; dönemsellik bu sınırsız ömrü dönemlere böler.', trap: 'Süreklilik → ömür sınırsız; Dönemsellik → bu ömrü parçalara ayırır.', w: 4 },
    { t: 'm1-kavram', q: 'Finansal tablolarda, devam eden önemli bir davanın dipnotlarda açıklanması hangi kavramın gereğidir?', o: ['Tam açıklama', 'Önemlilik', 'Kişilik', 'Tutarlılık', 'Maliyet esası'], e: 'Tam açıklama: kullanıcıların karar vermesine yetecek açık ve yeterli bilgi sunulur.', trap: 'Önemlilik "ayrı göster/birleştir" der; dipnot ve açıklama → Tam açıklama.', w: 4 },
    { t: 'm1-kavram', q: 'Muhasebenin belirli kişi veya grupların değil, toplumun çıkarlarını gözetmesini ifade eden kavram hangisidir?', o: ['Sosyal sorumluluk', 'Kişilik', 'Tarafsızlık ve belgelendirme', 'Tam açıklama', 'İhtiyatlılık'], e: 'Sosyal sorumluluk kavramı muhasebenin topluma karşı sorumluluğunu ifade eder.', trap: 'Kişilik "işletme ≠ sahibi"; Sosyal sorumluluk "toplumun çıkarı".', w: 4 },
    { t: 'm1-kavram', q: 'Değeri çok düşük bir zımbanın demirbaş yerine doğrudan gider olarak kaydedilmesi hangi kavramla açıklanır?', o: ['Önemlilik', 'İhtiyatlılık', 'Maliyet esası', 'Dönemsellik', 'Tutarlılık'], e: 'Önemlilik: göreli ağırlığı küçük kalemler ayrıntılı izlenmek zorunda değildir.', trap: 'Küçük tutar / göreli ağırlık → Önemlilik.', w: 3 },
    { t: 'm1-kavram', q: 'Muhasebe kayıtlarının gerçeği yansıtan objektif belgelere dayanması gerektiğini ifade eden kavram hangisidir?', o: ['Tarafsızlık ve belgelendirme', 'Tam açıklama', 'Sosyal sorumluluk', 'Parayla ölçülme', 'Kişilik'], e: 'Belge olmadan kayıt yapılmaz; kayıtlar tarafsız olmalıdır.', trap: '"Belge" kelimesi doğrudan bu kavramı işaret eder.', w: 3 },
    { t: 'm1-kavram', q: 'Muhasebenin temel kavramları Türkiye\'de hangi düzenlemeyle belirlenmiştir?', o: ['Muhasebe Sistemi Uygulama Genel Tebliği', 'Türk Borçlar Kanunu', 'Gelir Vergisi Kanunu', 'Sermaye Piyasası Kanunu', 'Türk Ceza Kanunu'], e: '1 Sıra No\'lu MSUGT (26 Aralık 1992) 12 temel kavramı belirlemiş, 1 Ocak 1994\'te uygulamaya girmiştir.', trap: 'Yürürlük: 1994; yayım: 1992.', w: 2 },
    { t: 'm1-nitelik', q: 'Finansal tabloların, işletme hakkında tahmin yapmaya olanak sağlaması ve kullanıcıların kararlarını etkilemesi hangi niteliksel özelliktir?', o: ['İhtiyaca uygunluk', 'Anlaşılabilirlik', 'Doğrulanabilirlik', 'Zamanında sunum', 'Karşılaştırılabilirlik'], e: 'İhtiyaca uygunluk temel niteliksel özelliktir; tahmin değeri ve teyit değeri taşır.', trap: '"Kararları etkiler" → ihtiyaca uygunluk. Vize deneme sorularında görüldü.', w: 4 },
    { t: 'm1-nitelik', q: 'Türkiye\'de TMS/TFRS\'yi yayımlayan kurum hangisidir?', o: ['Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumu (KGK)', 'Sermaye Piyasası Kurulu', 'Gelir İdaresi Başkanlığı', 'TÜRMOB', 'Merkez Bankası'], e: 'KGK; TMS/TFRS ve BOBİ FRS\'yi yayımlar.', trap: 'TÜRMOB meslek örgütüdür, standart koymaz.', w: 2 },
    { t: 'm1-meslek', q: 'Muhasebe meslek grupları hangi kanunla iki gruba (SMMM ve YMM) ayrılmıştır?', o: ['5786 sayılı Kanun', '3568 sayılı Kanun', '6102 sayılı Türk Ticaret Kanunu', '213 sayılı Vergi Usul Kanunu', '6098 sayılı Türk Borçlar Kanunu'], e: '3568 sayılı Kanun (1989) mesleği düzenledi; 5786 sayılı Kanun (2008) serbest muhasebeciliği kaldırarak iki grup bıraktı.', trap: 'Meslek kanunu 3568; "iki gruba ayıran" değişiklik 5786.', w: 3 },
    { t: 'm1-meslek', q: 'Aşağıdakilerden hangisi Yeminli Mali Müşavirin (YMM) yapamayacağı bir iştir?', o: ['İşletmelerin defterlerini tutmak', 'Tasdik yapmak', 'Denetim yapmak', 'Mali müşavirlik yapmak', 'Rapor düzenlemek'], e: 'YMM defter tutamaz; tasdik ve denetim yapar.', trap: 'Defter tutan SMMM\'dir.', w: 2 },
  ],
};
