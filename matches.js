/*
 * بيانات مباريات كأس العالم 2026 (USA / Canada / Mexico)
 * ----------------------------------------------------------
 * كل مباراة:
 *   id      : رقم/معرّف المباراة
 *   stage   : المرحلة (group | r32 | r16 | qf | sf | third | final)
 *   group   : اسم المجموعة (للمرحلة الأولى فقط)
 *   utc     : موعد البداية بصيغة ISO‑8601 بتوقيت UTC (مهم للعد التنازلي الدقيق)
 *   home/away : اسم المنتخب أو خانة الترتيب (مثل "A1") + علم emoji
 *   venue   : الملعب
 *   city    : المدينة
 *
 * المواعيد إرشادية وقابلة للتعديل بسهولة من هذا الملف.
 */
window.WC_MATCHES = [
  // ===== المرحلة الأولى — الجولة 1 =====
  { id: 1,  stage: "group", group: "A", utc: "2026-06-11T19:00:00Z", home: { name: "المكسيك", flag: "🇲🇽" }, away: { name: "A2", flag: "🏳️" }, venue: "استاد أزتيكا", city: "مكسيكو سيتي" },
  { id: 2,  stage: "group", group: "A", utc: "2026-06-11T22:00:00Z", home: { name: "A3", flag: "🏳️" }, away: { name: "A4", flag: "🏳️" }, venue: "استاد غوادالاخارا", city: "غوادالاخارا" },
  { id: 3,  stage: "group", group: "B", utc: "2026-06-12T19:00:00Z", home: { name: "كندا", flag: "🇨🇦" }, away: { name: "B2", flag: "🏳️" }, venue: "استاد تورنتو", city: "تورنتو" },
  { id: 4,  stage: "group", group: "B", utc: "2026-06-12T22:00:00Z", home: { name: "B3", flag: "🏳️" }, away: { name: "B4", flag: "🏳️" }, venue: "استاد بي سي بليس", city: "فانكوفر" },
  { id: 5,  stage: "group", group: "D", utc: "2026-06-12T16:00:00Z", home: { name: "الولايات المتحدة", flag: "🇺🇸" }, away: { name: "D2", flag: "🏳️" }, venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },
  { id: 6,  stage: "group", group: "C", utc: "2026-06-13T16:00:00Z", home: { name: "C1", flag: "🏳️" }, away: { name: "C2", flag: "🏳️" }, venue: "استاد نيويورك", city: "نيوجيرسي" },
  { id: 7,  stage: "group", group: "C", utc: "2026-06-13T19:00:00Z", home: { name: "C3", flag: "🏳️" }, away: { name: "C4", flag: "🏳️" }, venue: "استاد فيلادلفيا", city: "فيلادلفيا" },
  { id: 8,  stage: "group", group: "E", utc: "2026-06-13T22:00:00Z", home: { name: "E1", flag: "🏳️" }, away: { name: "E2", flag: "🏳️" }, venue: "استاد دالاس", city: "دالاس" },
  { id: 9,  stage: "group", group: "F", utc: "2026-06-14T16:00:00Z", home: { name: "F1", flag: "🏳️" }, away: { name: "F2", flag: "🏳️" }, venue: "استاد أتلانتا", city: "أتلانتا" },
  { id: 10, stage: "group", group: "G", utc: "2026-06-14T19:00:00Z", home: { name: "G1", flag: "🏳️" }, away: { name: "G2", flag: "🏳️" }, venue: "استاد سياتل", city: "سياتل" },
  { id: 11, stage: "group", group: "H", utc: "2026-06-15T19:00:00Z", home: { name: "H1", flag: "🏳️" }, away: { name: "H2", flag: "🏳️" }, venue: "استاد هيوستن", city: "هيوستن" },
  { id: 12, stage: "group", group: "I", utc: "2026-06-15T22:00:00Z", home: { name: "I1", flag: "🏳️" }, away: { name: "I2", flag: "🏳️" }, venue: "استاد سان فرانسيسكو", city: "سان فرانسيسكو" },
  { id: 13, stage: "group", group: "J", utc: "2026-06-16T19:00:00Z", home: { name: "J1", flag: "🏳️" }, away: { name: "J2", flag: "🏳️" }, venue: "استاد كانساس سيتي", city: "كانساس سيتي" },
  { id: 14, stage: "group", group: "K", utc: "2026-06-16T22:00:00Z", home: { name: "K1", flag: "🏳️" }, away: { name: "K2", flag: "🏳️" }, venue: "استاد ميامي", city: "ميامي" },
  { id: 15, stage: "group", group: "L", utc: "2026-06-17T19:00:00Z", home: { name: "L1", flag: "🏳️" }, away: { name: "L2", flag: "🏳️" }, venue: "استاد بوسطن", city: "بوسطن" },

  // ===== المرحلة الأولى — الجولة 2 (مختارات) =====
  { id: 16, stage: "group", group: "A", utc: "2026-06-18T19:00:00Z", home: { name: "المكسيك", flag: "🇲🇽" }, away: { name: "A3", flag: "🏳️" }, venue: "استاد غوادالاخارا", city: "غوادالاخارا" },
  { id: 17, stage: "group", group: "B", utc: "2026-06-18T22:00:00Z", home: { name: "كندا", flag: "🇨🇦" }, away: { name: "B3", flag: "🏳️" }, venue: "استاد بي سي بليس", city: "فانكوفر" },
  { id: 18, stage: "group", group: "D", utc: "2026-06-19T19:00:00Z", home: { name: "الولايات المتحدة", flag: "🇺🇸" }, away: { name: "D3", flag: "🏳️" }, venue: "استاد سياتل", city: "سياتل" },

  // ===== المرحلة الأولى — الجولة 3 (مختارات) =====
  { id: 19, stage: "group", group: "A", utc: "2026-06-24T22:00:00Z", home: { name: "المكسيك", flag: "🇲🇽" }, away: { name: "A4", flag: "🏳️" }, venue: "استاد مكسيكو سيتي", city: "مكسيكو سيتي" },
  { id: 20, stage: "group", group: "D", utc: "2026-06-25T22:00:00Z", home: { name: "الولايات المتحدة", flag: "🇺🇸" }, away: { name: "D4", flag: "🏳️" }, venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },

  // ===== دور الـ 32 =====
  { id: 73, stage: "r32", utc: "2026-06-28T19:00:00Z", home: { name: "متصدر A", flag: "🏳️" }, away: { name: "ثالث B/E/F", flag: "🏳️" }, venue: "استاد لوس أنجلوس", city: "لوس أنجلوس" },
  { id: 74, stage: "r32", utc: "2026-06-29T19:00:00Z", home: { name: "متصدر C", flag: "🏳️" }, away: { name: "وصيف D", flag: "🏳️" }, venue: "استاد هيوستن", city: "هيوستن" },
  { id: 75, stage: "r32", utc: "2026-06-30T19:00:00Z", home: { name: "متصدر D", flag: "🏳️" }, away: { name: "ثالث A/B/C", flag: "🏳️" }, venue: "استاد دالاس", city: "دالاس" },
  { id: 76, stage: "r32", utc: "2026-07-01T19:00:00Z", home: { name: "متصدر F", flag: "🏳️" }, away: { name: "وصيف E", flag: "🏳️" }, venue: "استاد أتلانتا", city: "أتلانتا" },

  // ===== دور الـ 16 =====
  { id: 89, stage: "r16", utc: "2026-07-04T19:00:00Z", home: { name: "فائز 1", flag: "🏳️" }, away: { name: "فائز 2", flag: "🏳️" }, venue: "استاد فيلادلفيا", city: "فيلادلفيا" },
  { id: 90, stage: "r16", utc: "2026-07-05T19:00:00Z", home: { name: "فائز 3", flag: "🏳️" }, away: { name: "فائز 4", flag: "🏳️" }, venue: "استاد نيويورك", city: "نيوجيرسي" },

  // ===== ربع النهائي =====
  { id: 97, stage: "qf", utc: "2026-07-09T19:00:00Z", home: { name: "فائز 1", flag: "🏳️" }, away: { name: "فائز 2", flag: "🏳️" }, venue: "استاد بوسطن", city: "بوسطن" },
  { id: 98, stage: "qf", utc: "2026-07-10T19:00:00Z", home: { name: "فائز 3", flag: "🏳️" }, away: { name: "فائز 4", flag: "🏳️" }, venue: "استاد لوس أنجلوس", city: "لوس أنجلوس" },
  { id: 99, stage: "qf", utc: "2026-07-11T19:00:00Z", home: { name: "فائز 5", flag: "🏳️" }, away: { name: "فائز 6", flag: "🏳️" }, venue: "استاد كانساس سيتي", city: "كانساس سيتي" },
  { id: 100, stage: "qf", utc: "2026-07-11T22:00:00Z", home: { name: "فائز 7", flag: "🏳️" }, away: { name: "فائز 8", flag: "🏳️" }, venue: "استاد ميامي", city: "ميامي" },

  // ===== نصف النهائي =====
  { id: 101, stage: "sf", utc: "2026-07-14T19:00:00Z", home: { name: "فائز ربع 1", flag: "🏳️" }, away: { name: "فائز ربع 2", flag: "🏳️" }, venue: "استاد دالاس", city: "دالاس" },
  { id: 102, stage: "sf", utc: "2026-07-15T19:00:00Z", home: { name: "فائز ربع 3", flag: "🏳️" }, away: { name: "فائز ربع 4", flag: "🏳️" }, venue: "استاد أتلانتا", city: "أتلانتا" },

  // ===== تحديد المركز الثالث =====
  { id: 103, stage: "third", utc: "2026-07-18T19:00:00Z", home: { name: "خاسر نصف 1", flag: "🏳️" }, away: { name: "خاسر نصف 2", flag: "🏳️" }, venue: "استاد ميامي", city: "ميامي" },

  // ===== النهائي =====
  { id: 104, stage: "final", utc: "2026-07-19T19:00:00Z", home: { name: "فائز نصف 1", flag: "🏳️" }, away: { name: "فائز نصف 2", flag: "🏳️" }, venue: "استاد نيويورك (ميت لايف)", city: "نيوجيرسي" },
];
