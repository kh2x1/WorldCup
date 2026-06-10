/*
 * جدول مباريات كأس العالم 2026 (كندا/المكسيك/الولايات المتحدة) — كامل 104 مباراة
 * ---------------------------------------------------------------------------
 * المصدر: القرعة النهائية الرسمية (5 ديسمبر 2025) والجدول الرسمي.
 * كل مباراة:
 *   id      : رقم المباراة
 *   stage   : المرحلة (group | r32 | r16 | qf | sf | third | final)
 *   group   : اسم المجموعة (للمرحلة الأولى)
 *   utc     : موعد البداية بصيغة ISO‑8601 بتوقيت UTC (يُحوّل تلقائياً لتوقيتك)
 *   home/away : المنتخب (الاسم + العلم) أو خانة التأهل لمراحل خروج المغلوب
 *   venue/city: الملعب والمدينة
 *
 * ملاحظة: مواعيد المباريات بتوقيت UTC مأخوذة من التوقيت الشرقي الأمريكي (ET).
 * مواعيد ومواقع بعض مباريات الجولات الأخيرة قد تتغيّر، والملف قابل للتعديل بسهولة.
 */

// اختصارات الأعلام والأسماء لإعادة الاستخدام
var T = {
  MEX: { name: "المكسيك", flag: "🇲🇽" }, RSA: { name: "جنوب أفريقيا", flag: "🇿🇦" },
  KOR: { name: "كوريا الجنوبية", flag: "🇰🇷" }, CZE: { name: "تشيكيا", flag: "🇨🇿" },
  CAN: { name: "كندا", flag: "🇨🇦" }, SUI: { name: "سويسرا", flag: "🇨🇭" },
  QAT: { name: "قطر", flag: "🇶🇦" }, BIH: { name: "البوسنة والهرسك", flag: "🇧🇦" },
  BRA: { name: "البرازيل", flag: "🇧🇷" }, MAR: { name: "المغرب", flag: "🇲🇦" },
  HAI: { name: "هايتي", flag: "🇭🇹" }, SCO: { name: "اسكتلندا", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿" },
  USA: { name: "الولايات المتحدة", flag: "🇺🇸" }, PAR: { name: "باراغواي", flag: "🇵🇾" },
  AUS: { name: "أستراليا", flag: "🇦🇺" }, TUR: { name: "تركيا", flag: "🇹🇷" },
  GER: { name: "ألمانيا", flag: "🇩🇪" }, CIV: { name: "ساحل العاج", flag: "🇨🇮" },
  ECU: { name: "الإكوادور", flag: "🇪🇨" }, CUW: { name: "كوراساو", flag: "🇨🇼" },
  NED: { name: "هولندا", flag: "🇳🇱" }, SWE: { name: "السويد", flag: "🇸🇪" },
  TUN: { name: "تونس", flag: "🇹🇳" }, JPN: { name: "اليابان", flag: "🇯🇵" },
  BEL: { name: "بلجيكا", flag: "🇧🇪" }, EGY: { name: "مصر", flag: "🇪🇬" },
  IRN: { name: "إيران", flag: "🇮🇷" }, NZL: { name: "نيوزيلندا", flag: "🇳🇿" },
  ESP: { name: "إسبانيا", flag: "🇪🇸" }, CPV: { name: "الرأس الأخضر", flag: "🇨🇻" },
  KSA: { name: "السعودية", flag: "🇸🇦" }, URU: { name: "أوروغواي", flag: "🇺🇾" },
  FRA: { name: "فرنسا", flag: "🇫🇷" }, SEN: { name: "السنغال", flag: "🇸🇳" },
  IRQ: { name: "العراق", flag: "🇮🇶" }, NOR: { name: "النرويج", flag: "🇳🇴" },
  ARG: { name: "الأرجنتين", flag: "🇦🇷" }, ALG: { name: "الجزائر", flag: "🇩🇿" },
  AUT: { name: "النمسا", flag: "🇦🇹" }, JOR: { name: "الأردن", flag: "🇯🇴" },
  POR: { name: "البرتغال", flag: "🇵🇹" }, COD: { name: "الكونغو الديمقراطية", flag: "🇨🇩" },
  UZB: { name: "أوزبكستان", flag: "🇺🇿" }, COL: { name: "كولومبيا", flag: "🇨🇴" },
  ENG: { name: "إنجلترا", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" }, CRO: { name: "كرواتيا", flag: "🇭🇷" },
  GHA: { name: "غانا", flag: "🇬🇭" }, PAN: { name: "بنما", flag: "🇵🇦" },
};
function slot(label) { return { name: label, flag: "🏳️" }; }

window.WC_MATCHES = [
  // ========== المجموعة A ==========
  { id: 1,  stage: "group", group: "A", utc: "2026-06-11T19:00:00Z", home: T.MEX, away: T.RSA, venue: "استاد أزتيكا", city: "مكسيكو سيتي" },
  { id: 2,  stage: "group", group: "A", utc: "2026-06-12T02:00:00Z", home: T.KOR, away: T.CZE, venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },
  { id: 3,  stage: "group", group: "A", utc: "2026-06-18T16:00:00Z", home: T.CZE, away: T.RSA, venue: "ملعب مرسيدس-بنز", city: "أتلانتا" },
  { id: 4,  stage: "group", group: "A", utc: "2026-06-19T01:00:00Z", home: T.MEX, away: T.KOR, venue: "استاد أكرون", city: "غوادالاخارا" },
  { id: 5,  stage: "group", group: "A", utc: "2026-06-25T01:00:00Z", home: T.RSA, away: T.KOR, venue: "استاد بي بي في إيه", city: "مونتيري" },
  { id: 6,  stage: "group", group: "A", utc: "2026-06-25T01:00:00Z", home: T.CZE, away: T.MEX, venue: "استاد أزتيكا", city: "مكسيكو سيتي" },

  // ========== المجموعة B ==========
  { id: 7,  stage: "group", group: "B", utc: "2026-06-12T19:00:00Z", home: T.CAN, away: T.BIH, venue: "ملعب بي إم أو", city: "تورنتو" },
  { id: 8,  stage: "group", group: "B", utc: "2026-06-13T19:00:00Z", home: T.QAT, away: T.SUI, venue: "استاد ليفايز", city: "سان فرانسيسكو" },
  { id: 9,  stage: "group", group: "B", utc: "2026-06-18T19:00:00Z", home: T.SUI, away: T.BIH, venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },
  { id: 10, stage: "group", group: "B", utc: "2026-06-18T22:00:00Z", home: T.CAN, away: T.QAT, venue: "استاد بي سي بليس", city: "فانكوفر" },
  { id: 11, stage: "group", group: "B", utc: "2026-06-24T19:00:00Z", home: T.SUI, away: T.CAN, venue: "استاد بي سي بليس", city: "فانكوفر" },
  { id: 12, stage: "group", group: "B", utc: "2026-06-24T19:00:00Z", home: T.BIH, away: T.QAT, venue: "استاد لومن", city: "سياتل" },

  // ========== المجموعة C ==========
  { id: 13, stage: "group", group: "C", utc: "2026-06-13T22:00:00Z", home: T.BRA, away: T.MAR, venue: "استاد ميت لايف", city: "نيويورك/نيوجيرسي" },
  { id: 14, stage: "group", group: "C", utc: "2026-06-14T01:00:00Z", home: T.HAI, away: T.SCO, venue: "استاد جيليت", city: "بوسطن" },
  { id: 15, stage: "group", group: "C", utc: "2026-06-19T22:00:00Z", home: T.SCO, away: T.MAR, venue: "استاد جيليت", city: "بوسطن" },
  { id: 16, stage: "group", group: "C", utc: "2026-06-20T01:00:00Z", home: T.BRA, away: T.HAI, venue: "استاد لينكولن فاينانشال", city: "فيلادلفيا" },
  { id: 17, stage: "group", group: "C", utc: "2026-06-24T22:00:00Z", home: T.SCO, away: T.BRA, venue: "استاد هارد روك", city: "ميامي" },
  { id: 18, stage: "group", group: "C", utc: "2026-06-24T22:00:00Z", home: T.MAR, away: T.HAI, venue: "ملعب مرسيدس-بنز", city: "أتلانتا" },

  // ========== المجموعة D ==========
  { id: 19, stage: "group", group: "D", utc: "2026-06-13T01:00:00Z", home: T.USA, away: T.PAR, venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },
  { id: 20, stage: "group", group: "D", utc: "2026-06-13T04:00:00Z", home: T.AUS, away: T.TUR, venue: "استاد بي سي بليس", city: "فانكوفر" },
  { id: 21, stage: "group", group: "D", utc: "2026-06-18T19:00:00Z", home: T.USA, away: T.AUS, venue: "استاد لومن", city: "سياتل" },
  { id: 22, stage: "group", group: "D", utc: "2026-06-19T04:00:00Z", home: T.TUR, away: T.PAR, venue: "استاد ليفايز", city: "سان فرانسيسكو" },
  { id: 23, stage: "group", group: "D", utc: "2026-06-26T07:00:00Z", home: T.USA, away: T.TUR, venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },
  { id: 24, stage: "group", group: "D", utc: "2026-06-26T07:00:00Z", home: T.PAR, away: T.AUS, venue: "استاد ليفايز", city: "سان فرانسيسكو" },

  // ========== المجموعة E ==========
  { id: 25, stage: "group", group: "E", utc: "2026-06-14T17:00:00Z", home: T.GER, away: T.CUW, venue: "استاد إن آر جي", city: "هيوستن" },
  { id: 26, stage: "group", group: "E", utc: "2026-06-14T23:00:00Z", home: T.CIV, away: T.ECU, venue: "استاد لينكولن فاينانشال", city: "فيلادلفيا" },
  { id: 27, stage: "group", group: "E", utc: "2026-06-19T20:00:00Z", home: T.GER, away: T.CIV, venue: "ملعب بي إم أو", city: "تورنتو" },
  { id: 28, stage: "group", group: "E", utc: "2026-06-20T00:00:00Z", home: T.ECU, away: T.CUW, venue: "استاد آروهيد", city: "كانساس سيتي" },
  { id: 29, stage: "group", group: "E", utc: "2026-06-26T01:00:00Z", home: T.ECU, away: T.GER, venue: "استاد ميت لايف", city: "نيويورك/نيوجيرسي" },
  { id: 30, stage: "group", group: "E", utc: "2026-06-26T01:00:00Z", home: T.CUW, away: T.CIV, venue: "استاد لينكولن فاينانشال", city: "فيلادلفيا" },

  // ========== المجموعة F ==========
  { id: 31, stage: "group", group: "F", utc: "2026-06-14T20:00:00Z", home: T.NED, away: T.JPN, venue: "استاد إيه تي آند تي", city: "دالاس" },
  { id: 32, stage: "group", group: "F", utc: "2026-06-15T02:00:00Z", home: T.SWE, away: T.TUN, venue: "استاد بي بي في إيه", city: "مونتيري" },
  { id: 33, stage: "group", group: "F", utc: "2026-06-19T17:00:00Z", home: T.NED, away: T.SWE, venue: "استاد إن آر جي", city: "هيوستن" },
  { id: 34, stage: "group", group: "F", utc: "2026-06-20T04:00:00Z", home: T.TUN, away: T.JPN, venue: "استاد بي بي في إيه", city: "مونتيري" },
  { id: 35, stage: "group", group: "F", utc: "2026-06-25T04:00:00Z", home: T.JPN, away: T.SWE, venue: "استاد إيه تي آند تي", city: "دالاس" },
  { id: 36, stage: "group", group: "F", utc: "2026-06-25T04:00:00Z", home: T.TUN, away: T.NED, venue: "استاد آروهيد", city: "كانساس سيتي" },

  // ========== المجموعة G ==========
  { id: 37, stage: "group", group: "G", utc: "2026-06-15T19:00:00Z", home: T.BEL, away: T.EGY, venue: "استاد لومن", city: "سياتل" },
  { id: 38, stage: "group", group: "G", utc: "2026-06-16T01:00:00Z", home: T.IRN, away: T.NZL, venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },
  { id: 39, stage: "group", group: "G", utc: "2026-06-21T19:00:00Z", home: T.BEL, away: T.IRN, venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },
  { id: 40, stage: "group", group: "G", utc: "2026-06-22T01:00:00Z", home: T.NZL, away: T.EGY, venue: "استاد بي سي بليس", city: "فانكوفر" },
  { id: 41, stage: "group", group: "G", utc: "2026-06-27T03:00:00Z", home: T.EGY, away: T.IRN, venue: "استاد لومن", city: "سياتل" },
  { id: 42, stage: "group", group: "G", utc: "2026-06-27T03:00:00Z", home: T.NZL, away: T.BEL, venue: "استاد بي سي بليس", city: "فانكوفر" },

  // ========== المجموعة H ==========
  { id: 43, stage: "group", group: "H", utc: "2026-06-15T17:00:00Z", home: T.ESP, away: T.CPV, venue: "ملعب مرسيدس-بنز", city: "أتلانتا" },
  { id: 44, stage: "group", group: "H", utc: "2026-06-15T22:00:00Z", home: T.KSA, away: T.URU, venue: "استاد هارد روك", city: "ميامي" },
  { id: 45, stage: "group", group: "H", utc: "2026-06-21T16:00:00Z", home: T.ESP, away: T.KSA, venue: "ملعب مرسيدس-بنز", city: "أتلانتا" },
  { id: 46, stage: "group", group: "H", utc: "2026-06-21T22:00:00Z", home: T.URU, away: T.CPV, venue: "استاد هارد روك", city: "ميامي" },
  { id: 47, stage: "group", group: "H", utc: "2026-06-27T00:00:00Z", home: T.CPV, away: T.KSA, venue: "استاد إن آر جي", city: "هيوستن" },
  { id: 48, stage: "group", group: "H", utc: "2026-06-27T00:00:00Z", home: T.URU, away: T.ESP, venue: "استاد أكرون", city: "غوادالاخارا" },

  // ========== المجموعة I ==========
  { id: 49, stage: "group", group: "I", utc: "2026-06-16T19:00:00Z", home: T.FRA, away: T.SEN, venue: "استاد ميت لايف", city: "نيويورك/نيوجيرسي" },
  { id: 50, stage: "group", group: "I", utc: "2026-06-16T22:00:00Z", home: T.IRQ, away: T.NOR, venue: "استاد جيليت", city: "بوسطن" },
  { id: 51, stage: "group", group: "I", utc: "2026-06-22T21:00:00Z", home: T.FRA, away: T.IRQ, venue: "استاد لينكولن فاينانشال", city: "فيلادلفيا" },
  { id: 52, stage: "group", group: "I", utc: "2026-06-23T00:00:00Z", home: T.NOR, away: T.SEN, venue: "استاد ميت لايف", city: "نيويورك/نيوجيرسي" },
  { id: 53, stage: "group", group: "I", utc: "2026-06-26T19:00:00Z", home: T.NOR, away: T.FRA, venue: "استاد جيليت", city: "بوسطن" },
  { id: 54, stage: "group", group: "I", utc: "2026-06-26T19:00:00Z", home: T.SEN, away: T.IRQ, venue: "ملعب بي إم أو", city: "تورنتو" },

  // ========== المجموعة J ==========
  { id: 55, stage: "group", group: "J", utc: "2026-06-17T01:00:00Z", home: T.ARG, away: T.ALG, venue: "استاد آروهيد", city: "كانساس سيتي" },
  { id: 56, stage: "group", group: "J", utc: "2026-06-17T04:00:00Z", home: T.AUT, away: T.JOR, venue: "استاد ليفايز", city: "سان فرانسيسكو" },
  { id: 57, stage: "group", group: "J", utc: "2026-06-22T17:00:00Z", home: T.ARG, away: T.AUT, venue: "استاد إيه تي آند تي", city: "دالاس" },
  { id: 58, stage: "group", group: "J", utc: "2026-06-23T03:00:00Z", home: T.JOR, away: T.ALG, venue: "استاد ليفايز", city: "سان فرانسيسكو" },
  { id: 59, stage: "group", group: "J", utc: "2026-06-28T02:00:00Z", home: T.ALG, away: T.AUT, venue: "استاد هارد روك", city: "ميامي" },
  { id: 60, stage: "group", group: "J", utc: "2026-06-28T02:00:00Z", home: T.JOR, away: T.ARG, venue: "ملعب مرسيدس-بنز", city: "أتلانتا" },

  // ========== المجموعة K ==========
  { id: 61, stage: "group", group: "K", utc: "2026-06-17T17:00:00Z", home: T.POR, away: T.COD, venue: "استاد إن آر جي", city: "هيوستن" },
  { id: 62, stage: "group", group: "K", utc: "2026-06-18T02:00:00Z", home: T.UZB, away: T.COL, venue: "استاد أزتيكا", city: "مكسيكو سيتي" },
  { id: 63, stage: "group", group: "K", utc: "2026-06-23T17:00:00Z", home: T.POR, away: T.UZB, venue: "استاد ميت لايف", city: "نيويورك/نيوجيرسي" },
  { id: 64, stage: "group", group: "K", utc: "2026-06-24T07:00:00Z", home: T.COL, away: T.COD, venue: "استاد أكرون", city: "غوادالاخارا" },
  { id: 65, stage: "group", group: "K", utc: "2026-06-27T23:30:00Z", home: T.COL, away: T.POR, venue: "استاد هارد روك", city: "ميامي" },
  { id: 66, stage: "group", group: "K", utc: "2026-06-27T23:30:00Z", home: T.UZB, away: T.COD, venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },

  // ========== المجموعة L ==========
  { id: 67, stage: "group", group: "L", utc: "2026-06-17T20:00:00Z", home: T.ENG, away: T.CRO, venue: "استاد إيه تي آند تي", city: "دالاس" },
  { id: 68, stage: "group", group: "L", utc: "2026-06-17T23:00:00Z", home: T.GHA, away: T.PAN, venue: "ملعب بي إم أو", city: "تورنتو" },
  { id: 69, stage: "group", group: "L", utc: "2026-06-23T20:00:00Z", home: T.ENG, away: T.GHA, venue: "استاد ميت لايف", city: "نيويورك/نيوجيرسي" },
  { id: 70, stage: "group", group: "L", utc: "2026-06-23T23:00:00Z", home: T.CRO, away: T.PAN, venue: "استاد جيليت", city: "بوسطن" },
  { id: 71, stage: "group", group: "L", utc: "2026-06-27T21:00:00Z", home: T.PAN, away: T.ENG, venue: "استاد ميت لايف", city: "نيويورك/نيوجيرسي" },
  { id: 72, stage: "group", group: "L", utc: "2026-06-27T21:00:00Z", home: T.CRO, away: T.GHA, venue: "ملعب مرسيدس-بنز", city: "أتلانتا" },

  // ========== دور الـ 32 ==========
  { id: 73, stage: "r32", utc: "2026-06-28T19:00:00Z", home: slot("ثاني المجموعة A"), away: slot("ثاني المجموعة B"), venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },
  { id: 74, stage: "r32", utc: "2026-06-29T17:00:00Z", home: slot("متصدر المجموعة C"), away: slot("ثاني المجموعة F"), venue: "استاد إن آر جي", city: "هيوستن" },
  { id: 75, stage: "r32", utc: "2026-06-29T20:30:00Z", home: slot("متصدر المجموعة E"), away: slot("ثالث A/B/C/D/F"), venue: "استاد جيليت", city: "بوسطن" },
  { id: 76, stage: "r32", utc: "2026-06-30T01:00:00Z", home: slot("متصدر المجموعة F"), away: slot("ثاني المجموعة C"), venue: "استاد بي بي في إيه", city: "مونتيري" },
  { id: 77, stage: "r32", utc: "2026-06-30T17:00:00Z", home: slot("ثاني المجموعة E"), away: slot("ثاني المجموعة I"), venue: "استاد إيه تي آند تي", city: "دالاس" },
  { id: 78, stage: "r32", utc: "2026-06-30T21:00:00Z", home: slot("متصدر المجموعة I"), away: slot("ثالث C/D/F/G/H"), venue: "استاد ميت لايف", city: "نيويورك/نيوجيرسي" },
  { id: 79, stage: "r32", utc: "2026-07-01T01:00:00Z", home: slot("متصدر المجموعة A"), away: slot("ثالث C/E/F/H/I"), venue: "استاد أزتيكا", city: "مكسيكو سيتي" },
  { id: 80, stage: "r32", utc: "2026-07-01T16:00:00Z", home: slot("متصدر المجموعة L"), away: slot("ثالث E/H/I/J/K"), venue: "ملعب مرسيدس-بنز", city: "أتلانتا" },
  { id: 81, stage: "r32", utc: "2026-07-01T20:00:00Z", home: slot("متصدر المجموعة G"), away: slot("ثالث A/E/H/I/J"), venue: "استاد لومن", city: "سياتل" },
  { id: 82, stage: "r32", utc: "2026-07-02T00:00:00Z", home: slot("متصدر المجموعة D"), away: slot("ثالث B/E/F/I/J"), venue: "استاد ليفايز", city: "سان فرانسيسكو" },
  { id: 83, stage: "r32", utc: "2026-07-02T19:00:00Z", home: slot("متصدر المجموعة H"), away: slot("ثاني المجموعة J"), venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },
  { id: 84, stage: "r32", utc: "2026-07-02T23:00:00Z", home: slot("ثاني المجموعة K"), away: slot("ثاني المجموعة L"), venue: "ملعب بي إم أو", city: "تورنتو" },
  { id: 85, stage: "r32", utc: "2026-07-03T03:00:00Z", home: slot("متصدر المجموعة B"), away: slot("ثالث E/F/G/I/J"), venue: "استاد بي سي بليس", city: "فانكوفر" },
  { id: 86, stage: "r32", utc: "2026-07-03T18:00:00Z", home: slot("ثاني المجموعة D"), away: slot("ثاني المجموعة G"), venue: "استاد إيه تي آند تي", city: "دالاس" },
  { id: 87, stage: "r32", utc: "2026-07-03T22:00:00Z", home: slot("متصدر المجموعة J"), away: slot("ثاني المجموعة H"), venue: "استاد هارد روك", city: "ميامي" },
  { id: 88, stage: "r32", utc: "2026-07-04T01:30:00Z", home: slot("متصدر المجموعة K"), away: slot("ثالث D/E/I/J/L"), venue: "استاد آروهيد", city: "كانساس سيتي" },

  // ========== دور الـ 16 ==========
  { id: 89, stage: "r16", utc: "2026-07-04T17:00:00Z", home: slot("فائز (دور الـ32)"), away: slot("فائز (دور الـ32)"), venue: "استاد إن آر جي", city: "هيوستن" },
  { id: 90, stage: "r16", utc: "2026-07-04T21:00:00Z", home: slot("فائز (دور الـ32)"), away: slot("فائز (دور الـ32)"), venue: "استاد لينكولن فاينانشال", city: "فيلادلفيا" },
  { id: 91, stage: "r16", utc: "2026-07-05T20:00:00Z", home: slot("فائز (دور الـ32)"), away: slot("فائز (دور الـ32)"), venue: "استاد ميت لايف", city: "نيويورك/نيوجيرسي" },
  { id: 92, stage: "r16", utc: "2026-07-06T00:00:00Z", home: slot("فائز (دور الـ32)"), away: slot("فائز (دور الـ32)"), venue: "استاد أزتيكا", city: "مكسيكو سيتي" },
  { id: 93, stage: "r16", utc: "2026-07-06T19:00:00Z", home: slot("فائز (دور الـ32)"), away: slot("فائز (دور الـ32)"), venue: "استاد إيه تي آند تي", city: "دالاس" },
  { id: 94, stage: "r16", utc: "2026-07-06T21:00:00Z", home: slot("فائز (دور الـ32)"), away: slot("فائز (دور الـ32)"), venue: "استاد لومن", city: "سياتل" },
  { id: 95, stage: "r16", utc: "2026-07-07T16:00:00Z", home: slot("فائز (دور الـ32)"), away: slot("فائز (دور الـ32)"), venue: "ملعب مرسيدس-بنز", city: "أتلانتا" },
  { id: 96, stage: "r16", utc: "2026-07-07T20:00:00Z", home: slot("فائز (دور الـ32)"), away: slot("فائز (دور الـ32)"), venue: "استاد بي سي بليس", city: "فانكوفر" },

  // ========== ربع النهائي ==========
  { id: 97,  stage: "qf", utc: "2026-07-09T20:00:00Z", home: slot("فائز (دور الـ16)"), away: slot("فائز (دور الـ16)"), venue: "استاد جيليت", city: "بوسطن" },
  { id: 98,  stage: "qf", utc: "2026-07-10T19:00:00Z", home: slot("فائز (دور الـ16)"), away: slot("فائز (دور الـ16)"), venue: "سوفاي ستاديوم", city: "لوس أنجلوس" },
  { id: 99,  stage: "qf", utc: "2026-07-11T21:00:00Z", home: slot("فائز (دور الـ16)"), away: slot("فائز (دور الـ16)"), venue: "استاد هارد روك", city: "ميامي" },
  { id: 100, stage: "qf", utc: "2026-07-12T01:00:00Z", home: slot("فائز (دور الـ16)"), away: slot("فائز (دور الـ16)"), venue: "استاد آروهيد", city: "كانساس سيتي" },

  // ========== نصف النهائي ==========
  { id: 101, stage: "sf", utc: "2026-07-14T19:00:00Z", home: slot("فائز ربع النهائي"), away: slot("فائز ربع النهائي"), venue: "استاد إيه تي آند تي", city: "دالاس" },
  { id: 102, stage: "sf", utc: "2026-07-15T19:00:00Z", home: slot("فائز ربع النهائي"), away: slot("فائز ربع النهائي"), venue: "ملعب مرسيدس-بنز", city: "أتلانتا" },

  // ========== تحديد المركز الثالث ==========
  { id: 103, stage: "third", utc: "2026-07-18T21:00:00Z", home: slot("خاسر نصف النهائي"), away: slot("خاسر نصف النهائي"), venue: "استاد هارد روك", city: "ميامي" },

  // ========== النهائي ==========
  { id: 104, stage: "final", utc: "2026-07-19T19:00:00Z", home: slot("فائز نصف النهائي"), away: slot("فائز نصف النهائي"), venue: "استاد ميت لايف", city: "نيويورك/نيوجيرسي" },
];
