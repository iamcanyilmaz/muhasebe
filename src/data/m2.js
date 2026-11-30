// Ünite 2 — Finansal Tablolar
export default {
  id: 2,
  title: 'Finansal Tablolar',
  short: 'Bilanço & Gelir Tablosu',
  topics: [
    {
      id: 'm2-esitlik', title: 'Temel muhasebe eşitliği', hot: 6,
      notes: [
        '**Temel muhasebe eşitliği**: **Varlıklar = Kaynaklar** → **Varlıklar = Yabancı Kaynaklar (Borçlar) + Özkaynaklar**.',
        'Buradan: **Özkaynak (Sermaye) = Varlıklar − Borçlar**. **Borçlar = Varlıklar − Özkaynak**.',
        '**Varlık (aktif)**: işletmenin sahip olduğu ekonomik değerler (kasa, banka, mal, bina…). **Kaynak (pasif)**: bu varlıkların nereden geldiği.',
        '**Yabancı kaynak**: üçüncü kişilerin varlıklar üzerindeki hakları (borçlar). **Özkaynak**: işletme sahiplerinin hakları (sermaye + yedekler + dağıtılmamış kâr).',
        'Sermaye sorusunda tuzak: **Banka kredileri, satıcılar, borç senetleri** borçtur → varlıklara **eklenmez**, varlıklardan **çıkarılır**.',
        'Her işlemden sonra eşitlik **bozulmaz**: aktif toplam = pasif toplam her zaman.',
      ],
    },
    {
      id: 'm2-bilanco', title: 'Bilanço ve sınıflandırma', hot: 6,
      notes: [
        '**Bilanço (finansal durum tablosu)**: işletmenin **belirli bir tarihteki** varlık, borç ve özkaynaklarını gösterir → **statik** tablo ("fotoğraf").',
        'Aktif: **1 Dönen Varlıklar** (1 yıl içinde paraya dönecek / tüketilecek) ve **2 Duran Varlıklar** (1 yıldan uzun kullanılacak).',
        'Pasif: **3 Kısa Vadeli Yabancı Kaynaklar** (1 yıl içinde ödenecek borçlar), **4 Uzun Vadeli Yabancı Kaynaklar** (1 yıldan uzun), **5 Özkaynaklar**.',
        'Aktif kalemler **likidite** sırasına göre (paraya en hızlı dönen en üstte), pasif kalemler **vade** sırasına göre (en kısa vadeli en üstte) dizilir.',
        'Dönen varlık grupları: **10 Hazır Değerler** (kasa, alınan çekler, bankalar), **11 Menkul Kıymetler**, **12 Ticari Alacaklar** (alıcılar, alacak senetleri), **13 Diğer Alacaklar**, **15 Stoklar** (ticari mallar), **18 Gelecek Aylara Ait Giderler**, **19 Diğer Dönen Varlıklar** (indirilecek KDV).',
        'Duran varlık grupları: **22 Ticari Alacaklar**, **24 Mali Duran Varlıklar**, **25 Maddi Duran Varlıklar** (arsa, bina, taşıt, demirbaş), **26 Maddi Olmayan Duran Varlıklar** (haklar, şerefiye), **27 Özel Tükenmeye Tabi Varlıklar**.',
        'KVYK grupları: **30 Mali Borçlar** (banka kredileri), **32 Ticari Borçlar** (satıcılar, borç senetleri), **33 Diğer Borçlar**, **34 Alınan Avanslar**, **36 Ödenecek Vergi ve Diğer Yükümlülükler**.',
        'Özkaynak grupları: **50 Ödenmiş Sermaye**, **52 Sermaye Yedekleri**, **54 Kâr Yedekleri**, **57 Geçmiş Yıllar Kârları**, **58 Geçmiş Yıllar Zararları (−)**, **59 Dönem Net Kârı (Zararı)**.',
        'En sık karışan çift: **120 Alıcılar** (alacağımız → dönen varlık) ↔ **320 Satıcılar** (borcumuz → KVYK).',
      ],
    },
    {
      id: 'm2-gelir', title: 'Gelir tablosu', hot: 4,
      notes: [
        '**Gelir tablosu (kâr veya zarar tablosu)**: **belirli bir dönemin** gelir ve giderlerini, dolayısıyla **kâr/zararını** gösterir → **dinamik** tablo ("film").',
        '**Gelir**: işletmenin mal/hizmet satışı veya diğer faaliyetlerinden kazandığı tutar (satış, faiz, kira geliri). **Gider**: gelir elde etmek için katlanılan tüketimler (ücret, kira, elektrik).',
        '**Gelir > Gider → Kâr** (özkaynak **artar**). **Gider > Gelir → Zarar** (özkaynak **azalır**).',
        'Kademeler: **Brüt satışlar − Satış indirimleri = Net satışlar**; **Net satışlar − Satışların maliyeti = Brüt satış kârı**; **− Faaliyet giderleri = Faaliyet kârı**; diğer gelir/giderler ve finansman giderleri sonrası **dönem kârı**, vergiden sonra **dönem net kârı**.',
        'Gelir **değildir**: sermaye artışı (özkaynak), kredi çekmek (borç), alacağın tahsili (varlık yer değiştirir). Gelirdir: **kira geliri tahsili**, satış, faiz geliri.',
      ],
    },
    {
      id: 'm2-etki', title: 'İşlemlerin bilançoya etkisi', hot: 6,
      notes: [
        'Her finansal işlem bilançoyu **4 şekilden biriyle** etkiler ama eşitlik **asla bozulmaz**.',
        '**1) Aktif artar + Pasif artar → toplam ARTAR.** Örn: kredili mal alımı (ticari mal ↑, satıcılar ↑), banka kredisi çekmek, ortağın nakit sermaye koyması.',
        '**2) Aktif azalır + Pasif azalır → toplam AZALIR.** Örn: satıcıya borcu nakit ödemek (kasa ↓, satıcılar ↓), kredi geri ödemesi.',
        '**3) Aktif içinde değişim → toplam DEĞİŞMEZ.** Örn: bankadan kasaya para çekmek, peşin mal almak, alacağı tahsil etmek.',
        '**4) Pasif içinde değişim → toplam DEĞİŞMEZ.** Örn: satıcıya borç senedi vermek (satıcılar ↓, borç senetleri ↑), kısa vadeli borcun uzun vadeliye çevrilmesi.',
        'Gelir ve giderler bilançoyu **özkaynak** üzerinden etkiler: nakit kira geliri → kasa ↑, özkaynak (kâr) ↑. Nakit ücret ödemesi → kasa ↓, özkaynak ↓.',
      ],
    },
  ],

  terms: [
    ['m2-esitlik', 'Temel muhasebe eşitliği', 'Varlıklar = Yabancı Kaynaklar + Özkaynaklar.', 1],
    ['m2-esitlik', 'Varlık (aktif)', 'İşletmenin sahip olduğu, para ile ölçülebilen ekonomik değerler.'],
    ['m2-esitlik', 'Yabancı kaynak', 'Üçüncü kişilerin işletme varlıkları üzerindeki hakları; borçlar.'],
    ['m2-esitlik', 'Özkaynak', 'İşletme sahiplerinin varlıklar üzerindeki hakları: sermaye + yedekler + dağıtılmamış kârlar. = Varlıklar − Borçlar.', 1],
    ['m2-bilanco', 'Bilanço', 'Belirli bir tarihteki varlık, borç ve özkaynakları gösteren statik tablo.', 1],
    ['m2-bilanco', 'Likidite', 'Bir varlığın paraya dönüşme hızı; aktif kalemler likidite sırasına göre dizilir.', 1],
    ['m2-bilanco', 'Dönen varlık', 'Bir yıl veya bir faaliyet dönemi içinde paraya dönüşmesi ya da tüketilmesi beklenen varlık.'],
    ['m2-bilanco', 'Duran varlık', 'Bir yıldan uzun süre kullanılmak üzere edinilen varlık (bina, taşıt, demirbaş).'],
    ['m2-bilanco', 'Kısa vadeli yabancı kaynak', 'Bir yıl içinde ödenecek borçlar (banka kredisi, satıcılar, borç senetleri).'],
    ['m2-gelir', 'Gelir tablosu', 'Belirli bir dönemin gelir ve giderlerini, kâr/zararını gösteren dinamik tablo.', 1],
    ['m2-gelir', 'Brüt satış kârı', 'Net satışlar − satışların maliyeti.'],
    ['m2-etki', 'Aktif-pasif artışı', 'Toplam artar: kredili mal alımı, kredi çekme, nakit sermaye.', 1],
    ['m2-etki', 'Aktif içi değişim', 'Toplam değişmez: bankadan kasaya para, peşin mal alımı, alacak tahsili.', 1],
    ['m2-etki', 'Pasif içi değişim', 'Toplam değişmez: satıcıya borç senedi verme, borç yapılandırma.'],
  ],

  lists: [
    { topic: 'm2-bilanco', title: 'Bilanço sınıfları', items: ['1 Dönen Varlıklar', '2 Duran Varlıklar', '3 Kısa Vadeli Yabancı Kaynaklar', '4 Uzun Vadeli Yabancı Kaynaklar', '5 Özkaynaklar'], hint: '1-2 aktif · 3-4-5 pasif' },
    { topic: 'm2-bilanco', title: '10 Hazır Değerler (likidite sırası)', items: ['100 Kasa', '101 Alınan Çekler', '102 Bankalar', '103 Verilen Çekler ve Ödeme Emirleri (−)'] },
    { topic: 'm2-etki', title: 'İşlemin bilançoya 4 etkisi', items: ['Aktif ↑ Pasif ↑ → toplam artar', 'Aktif ↓ Pasif ↓ → toplam azalır', 'Aktif içi → toplam aynı', 'Pasif içi → toplam aynı'] },
    { topic: 'm2-gelir', title: 'Gelir tablosu kademeleri', items: ['Brüt satışlar', '− Satış indirimleri = Net satışlar', '− Satışların maliyeti = Brüt satış kârı', '− Faaliyet giderleri = Faaliyet kârı', '± Diğer gelir/gider, finansman giderleri = Dönem kârı', '− Vergi = Dönem net kârı'] },
  ],

  compare: [
    {
      topic: 'm2-gelir', title: 'Bilanço vs Gelir tablosu',
      cols: ['', 'Bilanço', 'Gelir tablosu'],
      rows: [
        ['Zaman', 'Belirli bir TARİH', 'Belirli bir DÖNEM'],
        ['Nitelik', 'Statik (fotoğraf)', 'Dinamik (film)'],
        ['Gösterir', 'Varlık, borç, özkaynak', 'Gelir, gider, kâr/zarar'],
        ['THP', '1-5 sınıflar', '6 sınıf'],
      ],
    },
    {
      topic: 'm2-etki', title: 'Örnek işlemler — toplam ne olur?',
      cols: ['İşlem', 'Etki', 'Toplam'],
      rows: [
        ['Kredili mal alımı', 'Mal ↑ / Satıcılar ↑', 'Artar'],
        ['Peşin mal alımı', 'Mal ↑ / Kasa ↓', 'Değişmez'],
        ['Satıcıya nakit ödeme', 'Kasa ↓ / Satıcılar ↓', 'Azalır'],
        ['Bankadan kasaya para', 'Kasa ↑ / Banka ↓', 'Değişmez'],
        ['Satıcıya senet verme', 'Satıcılar ↓ / Borç sen. ↑', 'Değişmez'],
        ['Banka kredisi çekme', 'Banka ↑ / Kredi ↑', 'Artar'],
      ],
    },
  ],

  qs: [
    { t: 'm2-esitlik', q: 'Varlıkları 500.000 TL, yabancı kaynakları 180.000 TL olan bir işletmenin özkaynakları kaç TL\'dir?', o: ['320.000', '680.000', '500.000', '180.000', '250.000'], e: 'Özkaynak = Varlıklar − Yabancı kaynaklar = 500.000 − 180.000 = 320.000 TL.', trap: 'Toplamak değil çıkarmak gerekir (680.000 çeldiricidir).', w: 5, ns: true },
    { t: 'm2-esitlik', q: 'Özkaynakları 240.000 TL, toplam varlıkları 400.000 TL olan işletmenin borçları kaç TL\'dir?', o: ['160.000', '640.000', '240.000', '400.000', '120.000'], e: 'Borçlar = Varlıklar − Özkaynaklar = 400.000 − 240.000 = 160.000 TL.', trap: 'Eşitliği önce yaz: V = B + Ö.', w: 4, ns: true },
    { t: 'm2-esitlik', q: 'Temel muhasebe eşitliği aşağıdakilerden hangisidir?', o: ['Varlıklar = Yabancı Kaynaklar + Özkaynaklar', 'Varlıklar + Borçlar = Özkaynaklar', 'Gelirler = Giderler + Varlıklar', 'Özkaynaklar = Varlıklar + Borçlar', 'Aktif = Pasif − Özkaynak'], e: 'V = YK + Ö. Buradan Ö = V − YK türetilir.', trap: 'Borçlar eşitliğin sağ tarafında kaynak olarak yer alır.', w: 4 },
    { t: 'm2-esitlik', q: 'Aşağıdakilerden hangisi işletmenin varlıkları üzerinde üçüncü kişilerin haklarını ifade eder?', o: ['Yabancı kaynaklar', 'Özkaynaklar', 'Dönen varlıklar', 'Duran varlıklar', 'Gelirler'], e: 'Üçüncü kişilerin hakları = borçlar = yabancı kaynaklar; sahiplerin hakları = özkaynaklar.', trap: 'Sahipler ↔ özkaynak; üçüncü kişiler ↔ yabancı kaynak.', w: 3 },
    { t: 'm2-bilanco', q: 'Belirli bir tarih itibarıyla işletmenin varlıklarını, yabancı kaynaklarını ve özkaynaklarını özlü biçimde gösteren tablo hangisidir?', o: ['Bilanço', 'Gelir tablosu', 'Nakit akış tablosu', 'Mizan', 'Satışların maliyeti tablosu'], e: 'Bilanço, belirli bir tarihteki finansal durumu gösteren statik tablodur.', trap: '"Tarih itibarıyla" → bilanço; "dönem" → gelir tablosu.', w: 5 },
    { t: 'm2-bilanco', q: 'Aşağıdakilerden hangisi duran varlıklar arasında yer alır?', o: ['Taşıtlar', 'Ticari mallar', 'Alıcılar', 'Bankalar', 'Alınan çekler'], e: 'Taşıtlar (254) 25 Maddi Duran Varlıklar grubundadır; diğerleri dönen varlıktır.', trap: 'Bir yıldan uzun kullanılan varlıklar duran varlıktır.', w: 4 },
    { t: 'm2-bilanco', q: 'Bilançonun aktif tarafındaki kalemler hangi ölçüte göre sıralanır?', o: ['Likidite (paraya dönüşme hızı)', 'Vade (ödeme süresi)', 'Tutar büyüklüğü', 'Alfabetik sıra', 'Edinme tarihi'], e: 'Aktif → likidite sırası; pasif → vade sırası.', trap: 'Vade sırası pasif tarafa aittir.', w: 4 },
    { t: 'm2-bilanco', q: 'Aşağıdakilerden hangisi özkaynaklar grubunda yer alır?', o: ['Geçmiş yıllar kârları', 'Banka kredileri', 'Satıcılar', 'Borç senetleri', 'Alınan sipariş avansları'], e: 'Geçmiş yıllar kârları (570) özkaynaktır; diğerleri yabancı kaynaktır.', trap: 'Kâr kalemleri sahiplere ait olduğu için özkaynaktır.', w: 3 },
    { t: 'm2-bilanco', q: 'Şirketin geçmiş yıllara ilişkin kârlarını sermayesine eklemesi sonucunda aşağıdakilerden hangisi olur?', o: ['Özkaynak toplamı değişmez, özkaynak kalemleri arasında yer değiştirme olur.', 'Varlıklar artar.', 'Yabancı kaynaklar artar.', 'Özkaynak toplamı artar.', 'Bilanço toplamı azalır.'], e: 'Geçmiş yıllar kârları azalır, sermaye artar; ikisi de özkaynak olduğundan toplam değişmez (iç kaynaklardan sermaye artırımı).', trap: 'Sermaye arttı diye bilanço büyüdü sanma; para girmedi.', w: 3 },
    { t: 'm2-gelir', q: 'Aşağıdaki finansal olaylardan hangisi gelir olarak kaydedilir?', o: ['Dönem kirasının tahsil edilmesi', 'Sermaye artışı', 'Bankadan kredi alınması', 'Alacakların tahsil edilmesi', 'Kâr payı ödenmesi'], e: 'Kira geliri işletmenin kazancıdır. Sermaye artışı özkaynak, kredi borç, alacak tahsili varlık yer değiştirmesidir.', trap: 'Kasaya para girmesi her zaman gelir değildir.', w: 4 },
    { t: 'm2-gelir', q: 'Net satışlar 900.000 TL, satışların maliyeti 600.000 TL, faaliyet giderleri 120.000 TL ise brüt satış kârı kaç TL\'dir?', o: ['300.000', '180.000', '780.000', '420.000', '1.500.000'], e: 'Brüt satış kârı = Net satışlar − Satışların maliyeti = 300.000 TL. Faaliyet giderleri düşülünce faaliyet kârı 180.000 TL olur.', trap: '180.000 faaliyet kârıdır; soru brüt satış kârını soruyor.', w: 3, ns: true },
    { t: 'm2-gelir', q: 'Bir dönemde giderlerin gelirlerden fazla olması özkaynakları nasıl etkiler?', o: ['Zarar oluşur, özkaynaklar azalır.', 'Kâr oluşur, özkaynaklar artar.', 'Özkaynaklar değişmez.', 'Yabancı kaynaklar azalır.', 'Varlıklar artar.'], e: 'Gider > gelir → zarar → özkaynak azalır.', trap: 'Kâr/zarar her zaman özkaynağı etkiler.', w: 3 },
    { t: 'm2-etki', q: 'İşletmenin satıcılara olan 20.000 TL borcunu nakit ödemesi bilançoyu nasıl etkiler?', o: ['Aktif ve pasif toplamı 20.000 TL azalır.', 'Bilanço toplamı değişmez.', 'Aktif ve pasif toplamı 20.000 TL artar.', 'Özkaynaklar 20.000 TL azalır.', 'Yalnızca pasif içinde değişim olur.'], e: 'Kasa (aktif) ↓ 20.000, Satıcılar (pasif) ↓ 20.000 → bilanço küçülür.', trap: 'Borç ödemek gider değildir; özkaynak değişmez.', w: 5 },
    { t: 'm2-etki', q: 'Peşin olarak 15.000 TL\'lik ticari mal satın alınmasının bilançoya etkisi nedir?', o: ['Aktif içinde değişim olur, toplam değişmez.', 'Aktif ve pasif 15.000 TL artar.', 'Aktif ve pasif 15.000 TL azalır.', 'Pasif içinde değişim olur.', 'Özkaynak 15.000 TL azalır.'], e: 'Ticari mallar ↑, kasa ↓ — ikisi de aktif.', trap: 'Peşin alım = aktif içi; kredili alım = aktif ve pasif artar.', w: 5 },
    { t: 'm2-etki', q: 'Satıcıya olan senetsiz borç için borç senedi verilmesi bilançoyu nasıl etkiler?', o: ['Pasif içinde değişim olur, toplam değişmez.', 'Aktif içinde değişim olur.', 'Aktif ve pasif artar.', 'Aktif ve pasif azalır.', 'Özkaynak artar.'], e: 'Satıcılar (320) ↓, Borç senetleri (321) ↑ — ikisi de KVYK.', trap: 'İki kalem de borç olduğu için toplam sabit kalır.', w: 4 },
    { t: 'm2-etki', q: 'Ortakların işletmeye 100.000 TL nakit sermaye koyması bilançoyu nasıl etkiler?', o: ['Kasa ve özkaynak 100.000 TL artar.', 'Kasa artar, yabancı kaynaklar artar.', 'Bilanço toplamı değişmez.', 'Özkaynak azalır.', 'Gelir tablosunda gelir oluşur.'], e: 'Aktif (kasa) ↑, pasif (sermaye) ↑ → toplam artar. Sermaye gelir değildir.', trap: 'Sermaye koyma gelir tablosuna girmez.', w: 4 },
    { t: 'm2-etki', q: 'Müşteriden 8.000 TL alacağın nakit tahsil edilmesi bilanço toplamını nasıl etkiler?', o: ['Değiştirmez', '8.000 TL artırır', '8.000 TL azaltır', '16.000 TL artırır', 'Özkaynağı artırır'], e: 'Kasa ↑, Alıcılar ↓ — aktif içi değişim.', trap: 'Alacak tahsili gelir değildir; gelir satış anında oluşmuştur.', w: 4 },
    { t: 'm2-etki', q: 'Aşağıdaki işlemlerden hangisi bilanço toplamını artırır?', o: ['Bankadan kredi çekilmesi', 'Bankadan kasaya para çekilmesi', 'Peşin demirbaş alımı', 'Satıcıya borç senedi verilmesi', 'Alacak senedinin tahsili'], e: 'Kredi: banka (aktif) ↑, banka kredileri (pasif) ↑.', trap: 'Diğerlerinin hepsi aktif içi veya pasif içi değişimdir.', w: 4 },
  ],
};
