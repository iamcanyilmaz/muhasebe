// 5 günlük plan (schema.json "days")
export default [
  {
    day: 1, unit: 1, title: 'İşletmenin Dili: Muhasebe', estimatedMinutes: 70, drillType: 'concept_match',
    objectives: ['Muhasebenin 4 işlevini ve araçlarını eşleştir', '12 temel kavramı senaryodan tanı', 'Finansal / yönetim / maliyet muhasebesini ayırt et', 'Meslek kanunlarını (3568, 5786) bil'],
    examTips: ['Senaryo verip "hangi kavram?" diye sorarlar: kilit kelimeye bak (belge → tarafsızlık, karşılık → ihtiyatlılık, vadeli çek → özün önceliği).', '"12 temel kavramdan biri değildir" sorusunda çeldirici genelde Karşılaştırılabilirlik.'],
  },
  {
    day: 2, unit: 2, title: 'Finansal Tablolar', estimatedMinutes: 75, drillType: 'balance_classifier',
    objectives: ['V = B + Ö eşitliğiyle sermaye/borç hesapla', 'Kalemleri dönen–duran–KVYK–UVYK–özkaynak olarak sınıflandır', 'İşlemlerin bilanço toplamına 4 etkisini ayırt et', 'Bilanço (tarih) ile gelir tablosunu (dönem) ayır'],
    examTips: ['Sermaye sorusunda borçları varlıklara ekleme; varlıklardan çıkar.', 'Peşin alım → toplam değişmez; kredili alım → toplam artar; borç ödeme → toplam azalır.'],
  },
  {
    day: 3, unit: 3, title: 'Hesaplar', estimatedMinutes: 70, drillType: 't_account_sim',
    objectives: ['Aktif/pasif/gelir/gider hesaplarının işleyişini uygula', 'Kalanı ve yönünü hesapla', 'Düzenleyici (−) hesapları tanı', 'THP sınıf kodlarını ezberle'],
    examTips: ['(−) işaretli hesaplar bulunduğu tarafın TERSİ gibi çalışır: 103 ve 257 aktifte ama alacak kalanı verir.', '6 = gelir tablosu, 7 = maliyet, 9 = nazım.'],
  },
  {
    day: 4, unit: 4, title: 'Muhasebe Süreci', estimatedMinutes: 70, drillType: 'process_order',
    objectives: ['Muhasebe döngüsünün 9 adımını sırala', 'Basit / bileşik / karma maddeyi ayırt et', 'Geçici ve kesin mizanı, mizanın sınırlarını bil', 'Belgeleri ve yasal defterleri tanı'],
    examTips: ['Karma madde için HER İKİ tarafta en az 2 hesap gerekir.', 'Mizan hiç kaydedilmemiş işlemi, ters kaydı ve yanlış hesabı yakalayamaz.'],
  },
  {
    day: 5, unit: 0, title: 'Genel Tekrar & AÖF Simülasyonu', estimatedMinutes: 60, drillType: 'full_mock_exam',
    objectives: ['20 soru / 30 dakikalık gerçek AÖF simülasyonu çöz', 'Yanlış havuzunu sıfırla (her soru art arda 2 doğru)', 'Çok çıkan kalıpları son kez tekrar et'],
    examTips: ['4 yanlış 1 doğruyu götürür: emin olmadığın ve 2 şıkka indiremediğin soruyu boş bırak.', 'Baraj 35, hedef 75+. Net × 5 = puan.'],
  },
];
