// Ünite 4 — Muhasebe Süreci
export default {
  id: 4,
  title: 'Muhasebe Süreci',
  short: 'Belge, Defter, Mizan',
  topics: [
    {
      id: 'm4-surec', title: 'Muhasebe süreci (döngü)', hot: 5,
      notes: [
        '**Muhasebe süreci (döngüsü)**: bir dönemde belgelerden finansal tablolara kadar yapılan işlemlerin **sırasıdır** ve her dönem tekrarlanır.',
        '1) **Dönem başı envanteri** ve **açılış bilançosu** → 2) **Açılış kaydı** (yevmiye) → 3) Dönem içi işlemlerin **yevmiye** ve **büyük deftere** kaydı → 4) **Genel geçici mizan** → 5) **Dönem sonu envanter** işlemleri → 6) **Kesin mizan** → 7) **Finansal tabloların** düzenlenmesi → 8) Hesapların **kapatılması** (kapanış kaydı) → 9) **Yeni döneme geçiş** (açılış).',
        '**Açılış kaydı**: açılış bilançosundaki **aktif hesaplar borçlu, pasif hesaplar alacaklı** olarak yevmiyeye ilk madde olarak yazılır.',
        '**Kapanış kaydı**: dönem sonunda **aktif hesaplar alacaklı, pasif hesaplar borçlu** yazılarak tüm bilanço hesapları kapatılır (açılışın tersi).',
        'Gelir ve gider hesapları önce **690 Dönem Kârı veya Zararı** hesabına devredilerek kapatılır → bu yüzden **kesin mizanda kalan vermezler**.',
      ],
    },
    {
      id: 'm4-belge', title: 'Belgeler', hot: 4,
      notes: [
        'Kayıtların dayanağı **belgeler**dir (tarafsızlık ve belgelendirme kavramı). **Dış (dışsal) belgeler**: işletme dışıyla ilişki → fatura, gider pusulası, müstahsil makbuzu, serbest meslek makbuzu, sevk irsaliyesi, perakende satış fişi, ödeme kaydedici cihaz fişi.',
        '**Fatura**: satılan mal veya yapılan hizmet karşılığında **satıcının alıcıya** verdiği belge. VUK\'a göre malın teslimi/hizmetin yapılmasından itibaren **azami 7 gün** içinde düzenlenir.',
        '**Gider pusulası**: vergi mükellefi olmayan kişilerden mal/hizmet alınınca **alıcının** düzenlediği belge. **Müstahsil makbuzu**: çiftçiden ürün alınırken düzenlenir. **Serbest meslek makbuzu**: avukat, doktor gibi serbest meslek erbabı düzenler.',
        '**İç (içsel) belgeler — muhasebe fişleri**: **Tahsil fişi** (kasaya para girişi), **Tediye fişi** (kasadan para çıkışı), **Mahsup fişi** (kasayı ilgilendirmeyen işlemler).',
      ],
    },
    {
      id: 'm4-defter', title: 'Defterler', hot: 5,
      notes: [
        'Bilanço esasında tutulan zorunlu (yasal) defterler: **Yevmiye defteri**, **Büyük defter (defter-i kebir)**, **Envanter defteri**.',
        '**Yevmiye (günlük) defteri**: işlemler belgelere dayanarak **tarih sırasıyla** ve **madde** hâlinde ilk kez kaydedilir. Her madde: tarih, madde no, borçlu hesap(lar), alacaklı hesap(lar), açıklama.',
        '**Büyük defter**: yevmiyedeki kayıtlar **hesaplara göre** (sınıflandırılarak) aktarılır; her hesabın borç-alacak durumu görülür.',
        '**Envanter defteri**: dönem başı ve dönem sonu **envanter** sonuçları ve **bilanço** yazılır.',
        '**Yardımcı defterler**: ana hesapların ayrıntısını tutar (kasa defteri, müşteri cari hesapları vb.); yasal zorunlu değildir.',
      ],
    },
    {
      id: 'm4-yevmiye', title: 'Yevmiye maddesi türleri', hot: 6,
      notes: [
        '**Basit madde**: **1 borçlu – 1 alacaklı** hesap. Örn: bankadan kasaya para (100 / 102).',
        '**Bileşik madde**: **1 borçlu – birden çok alacaklı** veya **birden çok borçlu – 1 alacaklı**. Örn: ticari mal alındı; bir kısmı nakit, kalanı veresiye (153 / 100, 320).',
        '**Karma (karışık) madde**: **hem borçlu hem alacaklı tarafta birden çok** hesap. Örn: mal + demirbaş alındı; nakit + senetle ödendi.',
        'Her maddede **borç toplamı = alacak toplamı** olmak zorundadır (çift taraflı kayıt).',
        'Çek işlemleri: işletme **kendi çekini** verir → **103 Verilen Çekler ve Ödeme Emirleri**; müşteriden çek **alır** → **101 Alınan Çekler**.',
      ],
    },
    {
      id: 'm4-mizan', title: 'Mizan', hot: 6,
      notes: [
        '**Mizan**: büyük defterdeki hesapların **borç-alacak toplamlarını ve kalanlarını** gösteren çizelge. Yevmiyeden büyük deftere **aktarmanın doğruluğunu kontrol** eder. **Yasal defter değildir.**',
        'Mizanda: **borç toplamları = alacak toplamları** ve **borç kalanları = alacak kalanları** olmalıdır. Bölümleri: **toplamlar** ve **kalanlar (bakiyeler)**.',
        'Türleri: **Aylık mizan**, **Genel geçici mizan** (dönem sonu, **envanter işlemlerinden önce**), **Kesin mizan** (envanter ve kapanış işlemlerinden **sonra**).',
        '**Genel geçici mizanda** gelir-gider hesapları hâlâ **açıktır**; **kesin mizanda** sıfırlanmıştır, yalnızca **bilanço hesapları** kalan verir.',
        'Mizan **tespit edemez**: işlemin **hiç kaydedilmemesi**, **iki kez** kaydedilmesi, **yanlış hesap** kullanılması, **ters kayıt** (borç-alacak yer değişmesi), aynı tutarlı **karşılıklı hatalar**. Çünkü bunlarda eşitlik bozulmaz.',
        'Mizan **tespit edebilir**: büyük deftere aktarırken veya kalanları mizana taşırken yapılan **aritmetik hatalar**, bir tarafın eksik aktarılması.',
      ],
    },
    {
      id: 'm4-envanter', title: 'Envanter', hot: 4,
      notes: [
        '**Envanter**: belirli bir tarihte işletmenin varlık ve borçlarının **miktar ve değer** olarak tespit edilmesi.',
        '**Muhasebe dışı envanter**: **fiili sayım, ölçüm, tartım ve değerleme** (depoda, kasada yapılan iş).',
        '**Muhasebe içi envanter**: bu tespitlere göre **hesapların düzeltilmesi** ve kayıt (envanter kayıtları).',
        'Zamanına göre: **dönem başı envanteri** (açılış bilançosu için) ve **dönem sonu envanteri** (kesin sonuç için).',
      ],
    },
  ],

  terms: [
    ['m4-surec', 'Muhasebe süreci', 'Belgelerden finansal tablolara kadar her dönem tekrarlanan işlemler dizisi (9 adım).', 1],
    ['m4-surec', 'Açılış kaydı', 'Açılış bilançosundaki aktif hesapların borçlu, pasif hesapların alacaklı yazıldığı ilk yevmiye maddesi.', 1],
    ['m4-surec', 'Kapanış kaydı', 'Dönem sonunda aktif hesapların alacaklı, pasif hesapların borçlu yazılarak kapatılması.'],
    ['m4-belge', 'Fatura', 'Mal/hizmet karşılığında satıcının alıcıya verdiği belge; azami 7 gün içinde düzenlenir.', 1],
    ['m4-belge', 'Gider pusulası', 'Vergi mükellefi olmayandan alımda alıcının düzenlediği belge.'],
    ['m4-belge', 'Müstahsil makbuzu', 'Çiftçiden ürün alınırken düzenlenen belge.'],
    ['m4-belge', 'Tahsil fişi', 'Kasaya para girişinde düzenlenen iç belge.'],
    ['m4-belge', 'Tediye fişi', 'Kasadan para çıkışında düzenlenen iç belge.', 1],
    ['m4-belge', 'Mahsup fişi', 'Kasayı ilgilendirmeyen işlemlerde düzenlenen iç belge.'],
    ['m4-defter', 'Yevmiye defteri', 'İşlemlerin tarih sırasıyla, madde hâlinde ilk kaydedildiği yasal defter.', 1],
    ['m4-defter', 'Büyük defter', 'Yevmiye kayıtlarının hesaplara göre sınıflandırılarak aktarıldığı defter (defter-i kebir).', 1],
    ['m4-defter', 'Envanter defteri', 'Dönem başı/sonu envanter sonuçlarının ve bilançonun yazıldığı defter.'],
    ['m4-yevmiye', 'Basit madde', '1 borçlu – 1 alacaklı hesap.', 1],
    ['m4-yevmiye', 'Bileşik madde', '1 borçlu – çok alacaklı veya çok borçlu – 1 alacaklı.', 1],
    ['m4-yevmiye', 'Karma madde', 'Hem borç hem alacak tarafında birden çok hesap.', 1],
    ['m4-mizan', 'Mizan', 'Büyük defter hesaplarının toplam ve kalanlarını gösteren kontrol çizelgesi; yasal defter değil.', 1],
    ['m4-mizan', 'Genel geçici mizan', 'Dönem sonunda envanter işlemlerinden ÖNCE düzenlenen mizan; gelir-gider hesapları açık.', 1],
    ['m4-mizan', 'Kesin mizan', 'Envanter ve kapanış işlemlerinden SONRA düzenlenen mizan; yalnız bilanço hesapları kalan verir.', 1],
    ['m4-envanter', 'Muhasebe dışı envanter', 'Fiili sayım, ölçüm, tartım ve değerleme.', 1],
    ['m4-envanter', 'Muhasebe içi envanter', 'Tespit sonuçlarına göre hesapların düzeltilmesi ve kaydı.'],
  ],

  // Muhasebe sürecinin 9 adımı — sıralama egzersizi
  process: [
    'Dönem başı envanteri ve açılış bilançosu',
    'Açılış kaydının yevmiyeye yazılması',
    'Dönem içi işlemlerin yevmiye ve büyük deftere kaydı',
    'Genel geçici mizanın düzenlenmesi',
    'Dönem sonu envanter işlemleri',
    'Kesin mizanın düzenlenmesi',
    'Finansal tabloların düzenlenmesi',
    'Hesapların kapatılması (kapanış kaydı)',
    'Yeni döneme geçiş (yeniden açılış)',
  ],

  lists: [
    { topic: 'm4-defter', title: 'Bilanço esasında yasal defterler', items: ['Yevmiye defteri', 'Büyük defter (defter-i kebir)', 'Envanter defteri'] },
    { topic: 'm4-belge', title: 'Muhasebe fişleri (iç belgeler)', items: ['Tahsil fişi → kasaya giriş', 'Tediye fişi → kasadan çıkış', 'Mahsup fişi → kasa dışı işlemler'] },
    { topic: 'm4-yevmiye', title: 'Yevmiye maddesi türleri', items: ['Basit: 1 borçlu – 1 alacaklı', 'Bileşik: 1 – çok veya çok – 1', 'Karma: çok – çok'], hint: 'Karma için HER İKİ tarafta en az 2 hesap' },
    { topic: 'm4-mizan', title: 'Mizanın tespit EDEMEDİĞİ hatalar', items: ['İşlemin hiç kaydedilmemesi', 'İşlemin iki kez kaydedilmesi', 'Yanlış hesap kullanılması', 'Ters kayıt (borç–alacak yer değişmesi)', 'Aynı tutarlı karşılıklı hatalar'] },
  ],

  compare: [
    {
      topic: 'm4-mizan', title: 'Genel geçici vs Kesin mizan',
      cols: ['', 'Genel geçici', 'Kesin'],
      rows: [
        ['Ne zaman?', 'Envanter işlemlerinden ÖNCE', 'Envanter ve kapanıştan SONRA'],
        ['Gelir-gider', 'Açık, kalan verir', 'Kapalı, kalan vermez'],
        ['Kalan veren', 'Tüm hesaplar', 'Yalnızca bilanço hesapları'],
      ],
    },
    {
      topic: 'm4-envanter', title: 'Envanter türleri',
      cols: ['Tür', 'Ne yapılır?'],
      rows: [
        ['Muhasebe DIŞI', 'Sayım, ölçüm, tartım, değerleme'],
        ['Muhasebe İÇİ', 'Sonuçlara göre hesapları düzeltme, kayıt'],
      ],
    },
  ],

  qs: [
    { t: 'm4-surec', q: 'Açılış kaydında açılış bilançosunun aktifindeki hesaplar nasıl kaydedilir?', o: ['Borçlu olarak', 'Alacaklı olarak', 'Kaydedilmez', 'Nazım hesaplara', 'Gelir hesaplarına'], e: 'Açılışta aktif hesaplar borçlu, pasif hesaplar alacaklı yazılır. Kapanışta tersi.', trap: 'Açılış = işleyiş kuralı; kapanış = tersi.', w: 4 },
    { t: 'm4-surec', q: 'Aşağıdakilerden hangisi muhasebe sürecinde genel geçici mizandan hemen SONRA gelen adımdır?', o: ['Dönem sonu envanter işlemleri', 'Açılış kaydı', 'Kesin mizan', 'Yeni döneme geçiş', 'Dönem içi kayıtlar'], e: 'Geçici mizan → dönem sonu envanter → kesin mizan → finansal tablolar → kapanış.', trap: 'Kesin mizan envanterden sonra gelir.', w: 4 },
    { t: 'm4-surec', q: 'Gelir ve gider hesapları dönem sonunda hangi hesaba devredilerek kapatılır?', o: ['690 Dönem Kârı veya Zararı', '500 Sermaye', '100 Kasa', '570 Geçmiş Yıllar Kârları', '102 Bankalar'], e: 'Sonuç hesapları 690\'a devredilerek kapatılır; bu nedenle kesin mizanda görünmezler.', trap: '590 Dönem Net Kârı bilanço hesabıdır; devir önce 690\'a yapılır.', w: 3 },
    { t: 'm4-belge', q: 'VUK\'a göre fatura, malın teslimi veya hizmetin yapıldığı tarihten itibaren en geç kaç gün içinde düzenlenmelidir?', o: ['7', '3', '10', '15', '30'], e: 'Fatura azami 7 gün içinde düzenlenir; aksi hâlde hiç düzenlenmemiş sayılır.', trap: 'Vize deneme sınavlarında görülen bir soru tipi.', w: 3, ns: true },
    { t: 'm4-belge', q: 'Kasadan para çıkışında düzenlenen muhasebe fişi hangisidir?', o: ['Tediye fişi', 'Tahsil fişi', 'Mahsup fişi', 'Gider pusulası', 'Müstahsil makbuzu'], e: 'Tahsil = giriş, tediye = çıkış, mahsup = kasa dışı.', trap: 'Tediye "ödeme" demektir.', w: 4 },
    { t: 'm4-belge', q: 'Vergi mükellefi olmayan bir kişiden mal satın alındığında alıcı işletmenin düzenlediği belge hangisidir?', o: ['Gider pusulası', 'Fatura', 'Müstahsil makbuzu', 'Serbest meslek makbuzu', 'Sevk irsaliyesi'], e: 'Gider pusulası alıcı tarafından düzenlenir. Çiftçiden alımda müstahsil makbuzu düzenlenir.', trap: 'Çiftçi → müstahsil makbuzu; vergi mükellefi olmayan kişi → gider pusulası.', w: 3 },
    { t: 'm4-belge', q: 'Kasayı ilgilendirmeyen işlemlerde düzenlenen muhasebe fişi hangisidir?', o: ['Mahsup fişi', 'Tahsil fişi', 'Tediye fişi', 'Fatura', 'Gider pusulası'], e: 'Mahsup fişi nakit giriş-çıkışı olmayan işlemlerde kullanılır.', trap: 'Bankadan kasaya para çekmek kasayı ilgilendirir → tahsil fişi.', w: 3 },
    { t: 'm4-defter', q: 'Yevmiye defterindeki kayıtların hesaplara göre sınıflandırılarak aktarıldığı defter hangisidir?', o: ['Büyük defter', 'Envanter defteri', 'Mizan', 'Yardımcı defter', 'Kasa defteri'], e: 'Büyük defter (defter-i kebir) sınıflandırma işlevini görür.', trap: 'Mizan defter değildir.', w: 4 },
    { t: 'm4-defter', q: 'Dönem başı ve dönem sonu envanter sonuçları ile bilançonun yazıldığı defter hangisidir?', o: ['Envanter defteri', 'Yevmiye defteri', 'Büyük defter', 'Yardımcı defter', 'Karar defteri'], e: 'Envanter defterine envanter sonuçları ve bilanço yazılır.', trap: 'Adı zaten ipucu veriyor.', w: 3 },
    { t: 'm4-yevmiye', q: 'Bankadan çekilen 5.000 TL\'nin kasaya konulmasına ilişkin yevmiye maddesi hangi türdendir?', o: ['Basit madde', 'Bileşik madde', 'Karma madde', 'Açılış maddesi', 'Kapanış maddesi'], e: '100 Kasa borçlu, 102 Bankalar alacaklı: 1 borçlu – 1 alacaklı.', trap: 'Hesap sayısını say: 1–1 → basit.', w: 5 },
    { t: 'm4-yevmiye', q: 'Hem borç hem alacak tarafında birden fazla hesabın yer aldığı yevmiye maddesi hangisidir?', o: ['Karma madde', 'Bileşik madde', 'Basit madde', 'Ters madde', 'Düzeltme maddesi'], e: 'Karma (karışık) madde: çok borçlu – çok alacaklı.', trap: 'Bir taraf tek hesap ise karma değil bileşiktir.', w: 5 },
    { t: 'm4-yevmiye', q: 'İşletme ticari mal satıp bedelinin bir kısmını nakit, kalanını müşteriden çek olarak almıştır. Bu kayıtta borçlandırılan hesaplar hangileridir? (KDV ihmal)', o: ['100 Kasa ve 101 Alınan Çekler', '100 Kasa ve 103 Verilen Çekler', '600 Yurtiçi Satışlar', '153 Ticari Mallar ve 100 Kasa', '320 Satıcılar'], e: 'Kasa ve Alınan Çekler (aktif) artar → borç; 600 Yurtiçi Satışlar alacaklı. Bileşik madde.', trap: 'Müşteriden alınan çek = 101; kendi çekin = 103.', w: 4 },
    { t: 'm4-mizan', q: 'Aşağıdaki hatalardan hangisi mizan aracılığıyla tespit edilemez?', o: ['Bir işlemin yevmiye defterine hiç kaydedilmemesi', 'Yevmiyeden büyük deftere aktarırken yapılan aritmetik hata', 'Büyük defter kalanlarının mizana yanlış aktarılması', 'Bir tutarın büyük defterde yalnızca bir tarafa aktarılması', 'Hesap toplamlarının yanlış hesaplanması'], e: 'Hiç kaydedilmeyen işlem borç ve alacak eşitliğini bozmaz; mizan fark edemez.', trap: 'Eşitliği bozmayan her hata mizandan kaçar.', w: 5 },
    { t: 'm4-mizan', q: 'Dönem sonunda envanter işlemlerinden önce düzenlenen mizana ne ad verilir?', o: ['Genel geçici mizan', 'Kesin mizan', 'Aylık mizan', 'Açılış mizanı', 'Kapanış mizanı'], e: 'Genel geçici mizan envanterden önce; kesin mizan envanter ve kapanıştan sonra düzenlenir.', trap: '"Geçici" = henüz düzeltme yapılmamış.', w: 5 },
    { t: 'm4-mizan', q: 'Mizanla ilgili aşağıdakilerden hangisi yanlıştır?', o: ['Yasal olarak tutulması zorunlu bir defterdir.', 'Büyük defter hesaplarının toplam ve kalanlarını gösterir.', 'Borç toplamı alacak toplamına eşit olmalıdır.', 'Aylık, genel geçici ve kesin mizan türleri vardır.', 'Aktarma hatalarını kontrol etmeye yarar.'], e: 'Mizan yasal defter değil, kontrol çizelgesidir.', trap: 'Seed soruda da aynı tuzak var: mizan ≠ defter.', w: 4 },
    { t: 'm4-envanter', q: 'Dönem sonunda sayım sonucu ortaya çıkan kasa açığının hesaplara kaydedilmesi hangi kavramla ifade edilir?', o: ['Muhasebe içi envanter', 'Muhasebe dışı envanter', 'Genel geçici mizan', 'Açılış kaydı', 'Dönem başı envanteri'], e: 'Fiziksel sayım muhasebe dışı; sonucun kayda alınması muhasebe içi envanterdir.', trap: 'Sayım = dışı; kayıt = içi.', w: 4 },
    { t: 'm4-envanter', q: 'Envanter işlemi aşağıdakilerden hangisini kapsamaz?', o: ['Satış fiyatlarının belirlenmesi', 'Sayım', 'Ölçüm', 'Tartım', 'Değerleme'], e: 'Envanter; sayım, ölçüm, tartım ve değerlemeyle varlık ve borçların tespitidir.', trap: 'Fiyatlandırma pazarlama kararıdır.', w: 2 },
  ],
};
