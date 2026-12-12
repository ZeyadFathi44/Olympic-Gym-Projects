/**
 * Olympic Gym — Expanded Supplement & Vitamin Database
 * 
 * This module extends the main FOOD_DB with:
 * - Comprehensive vitamin database (fat-soluble & water-soluble)
 * - Mineral database (macro & trace minerals)
 * - Performance supplements (ergogenic aids)
 * - Health & recovery supplements
 * - Specialty supplements (joint, gut, cognitive, hormonal)
 * - Herbal & botanical extracts
 * - Electrolyte & hydration formulas
 * - Sleep & stress support
 * 
 * All values per standard serving unless noted.
 * cal=0 for pure supplements unless they contain fillers/calories.
 * 
 * Usage: Load after app.js, then merge: FOOD_DB.push(...SUPPLEMENT_DB)
 */

// ─── SUPPLEMENT DATABASE ────────────────────────────────────────
const SUPPLEMENT_DB = [

  // ═══════════════════════════════════════════════════════════════
  // 💊 VITAMINS — Fat-Soluble
  // ═══════════════════════════════════════════════════════════════
  {ar:'فيتامين A (ريتينول 3000 ميكروغرام)', cat:'فيتامينات', en:'Vitamin A (Retinol 3000 mcg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Fat-soluble — take with fat-containing meal'},
  {ar:'فيتامين A (بيتا كاروتين 10000 وحدة)', cat:'فيتامينات', en:'Vitamin A (Beta-Carotene 10000 IU)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Provitamin A — safer, non-toxic at high doses'},
  {ar:'فيتامين D3 (كولي كالسيفيرول 5000 وحدة)', cat:'فيتامينات', en:'Vitamin D3 (Cholecalciferol 5000 IU)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Fat-soluble — take with largest fat meal'},
  {ar:'فيتامين D3 (50000 وحدة أسبوعي)', cat:'فيتامينات', en:'Vitamin D3 (50000 IU Weekly)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'High-dose weekly — physician monitored'},
  {ar:'فيتامين D3 + K2 (مكمل مركب)', cat:'فيتامينات', en:'Vitamin D3 + K2 Complex', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Synergistic for calcium metabolism'},
  {ar:'فيتامين E (دي-ألفا توكوفيرول 400 وحدة)', cat:'فيتامينات', en:'Vitamin E (d-alpha Tocopherol 400 IU)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Fat-soluble antioxidant — mixed tocopherols preferred'},
  {ar:'فيتامين K2 (ميناكينون-7 100 ميكروغرام)', cat:'فيتامينات', en:'Vitamin K2 (MK-7 100 mcg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Directs calcium to bones, away from arteries'},
  {ar:'فيتامين K2 (ميناكينون-4 500 ميكروغرام)', cat:'فيتامينات', en:'Vitamin K2 (MK-4 500 mcg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Shorter half-life — dose 2-3x daily'},

  // ═══════════════════════════════════════════════════════════════
  // 💊 VITAMINS — Water-Soluble (B-Complex)
  // ═══════════════════════════════════════════════════════════════
  {ar:'فيتامين B1 (ثيامين 100 مغ)', cat:'فيتامينات', en:'Vitamin B1 (Thiamine 100 mg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Energy metabolism, nerve function'},
  {ar:'فيتامين B2 (ريبوفلافين 100 مغ)', cat:'فيتامينات', en:'Vitamin B2 (Riboflavin 100 mg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Energy production, antioxidant recycling'},
  {ar:'فيتامين B3 (نياسين 500 مغ)', cat:'فيتامينات', en:'Vitamin B3 (Niacin 500 mg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'May cause flushing — use nicotinamide for no-flush'},
  {ar:'فيتامين B3 (نيكوتيناميد 500 مغ)', cat:'فيتامينات', en:'Vitamin B3 (Nicotinamide 500 mg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'No-flush form — skin health, NAD+ precursor'},
  {ar:'فيتامين B5 (بانتوثينيك أسيد 500 مغ)', cat:'فيتامينات', en:'Vitamin B5 (Pantothenic Acid 500 mg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'CoA synthesis, adrenal support'},
  {ar:'فيتامين B6 (بيريدوكسين-5-فوسفات 50 مغ)', cat:'فيتامينات', en:'Vitamin B6 (P-5-P 50 mg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Active form — neurotransmitter synthesis'},
  {ar:'فيتامين B7 (بيوتين 10000 ميكروغرام)', cat:'فيتامينات', en:'Vitamin B7 (Biotin 10000 mcg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Hair, skin, nails, glucose metabolism'},
  {ar:'فيتامين B9 (ميثيل فولات 800 ميكروغرام)', cat:'فيتامينات', en:'Vitamin B9 (Methylfolate 800 mcg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Active folate — bypasses MTHFR mutation'},
  {ar:'فيتامين B9 (حمض الفوليك 800 ميكروغرام)', cat:'فيتامينات', en:'Vitamin B9 (Folic Acid 800 mcg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Synthetic — requires conversion to active form'},
  {ar:'فيتامين B12 (ميثيل كوبالامين 5000 ميكروغرام)', cat:'فيتامينات', en:'Vitamin B12 (Methylcobalamin 5000 mcg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Active B12 — sublingual preferred for absorption'},
  {ar:'فيتامين B12 (سيانوكوبالامين 1000 ميكروغرام)', cat:'فيتامينات', en:'Vitamin B12 (Cyanocobalamin 1000 mcg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Stable, cheap — requires conversion to active'},
  {ar:'مجمع فيتامين ب (B-Complex عالي القوة)', cat:'فيتامينات', en:'High-Potency B-Complex', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'All B vitamins in balanced ratios — methylated forms preferred'},

  // ═══════════════════════════════════════════════════════════════
  // 💊 VITAMINS — Vitamin C & Others
  // ═══════════════════════════════════════════════════════════════
  {ar:'فيتامين C (حمض الأسكوربيك 1000 مغ)', cat:'فيتامينات', en:'Vitamin C (Ascorbic Acid 1000 mg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Antioxidant, collagen, immune — split doses for absorption'},
  {ar:'فيتامين C (مخزن — أسكوربات الكالسيوم)', cat:'فيتامينات', en:'Vitamin C (Buffered Calcium Ascorbate)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Non-acidic — gentler on stomach'},
  {ar:'فيتامين C (ليبوسومال 1000 مغ)', cat:'فيتامينات', en:'Vitamin C (Liposomal 1000 mg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Enhanced bioavailability — IV-like absorption'},
  {ar:'كولين (بيتارترات 500 مغ)', cat:'فيتامينات', en:'Choline (Bitartrate 500 mg)', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Acetylcholine precursor, liver health, methylation'},
  {ar:'كولين (ألفا-جليسيريل فوسفوكولين 300 مغ)', cat:'فيتامينات', en:'Alpha-GPC 300 mg', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Highly bioavailable choline — cognitive, power output'},
  {ar:'إينوزيتول (2000 مغ)', cat:'فيتامينات', en:'Inositol 2000 mg', catEn:'Vitamins', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'PCOS, insulin sensitivity, anxiety, sleep'},

  // ═══════════════════════════════════════════════════════════════
  // ⚡ MINERALS — Macro Minerals
  // ═══════════════════════════════════════════════════════════════
  {ar:'مagnesium (غليسينات 400 مغ)', cat:'معادن', en:'Magnesium (Glycinate 400 mg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Highly absorbable — sleep, relaxation, cramps'},
  {ar:'مagnesium (ثريونات 200 مغ)', cat:'معادن', en:'Magnesium (L-Threonate 200 mg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Crosses blood-brain barrier — cognitive, sleep'},
  {ar:'مagnesium (مالات 400 مغ)', cat:'معادن', en:'Magnesium (Malate 400 mg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Energy production, fibromyalgia support'},
  {ar:'مagnesium (سيترات 400 مغ)', cat:'معادن', en:'Magnesium (Citrate 400 mg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Good absorption — mild laxative effect'},
  {ar:'زنك (بيكولينات 30 مغ)', cat:'معادن', en:'Zinc (Picolinate 30 mg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Highly absorbable — immune, testosterone, skin'},
  {ar:'زنك (كارنوزين 75 مغ)', cat:'معادن', en:'Zinc (Carnosine 75 mg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Gut repair — H. pylori, gastritis, leaky gut'},
  {ar:'حديد (بيسجليسينات 25 مغ)', cat:'معادن', en:'Iron (Bisglycinate 25 mg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Gentle, non-constipating — take with vitamin C'},
  {ar:'كالسيوم (سيترات 500 مغ) + D3', cat:'معادن', en:'Calcium Citrate 500 mg + D3', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Better absorbed than carbonate — split doses'},
  {ar:'كالسيوم (ميكرو كريستال هيدروكسي أباتيت)', cat:'معادن', en:'Microcrystalline Hydroxyapatite (MCHA)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Whole bone extract — superior bone building'},
  {ar:'بوتاسيوم (سيترات 99 مغ)', cat:'معادن', en:'Potassium (Citrate 99 mg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Limited to 99mg per pill by FDA — use food sources'},
  {ar:'صوديوم (ملح الهيمالايا 1غ)', cat:'معادن', en:'Sodium (Himalayan Salt 1g)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:1, note:'Trace minerals — pre/intra workout hydration'},
  {ar:'فوسفور (بوتاسيوم فوسفات)', cat:'معادن', en:'Phosphorus (Potassium Phosphate)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'ATP production, bone mineralization'},

  // ═══════════════════════════════════════════════════════════════
  // ⚡ MINERALS — Trace Minerals
  // ═══════════════════════════════════════════════════════════════
  {ar:'سيلينيوم (ميثيونين 200 ميكروغرام)', cat:'معادن', en:'Selenium (Selenomethionine 200 mcg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Antioxidant, thyroid, immune — Brazil nuts alternative'},
  {ar:'كروم (بيكولينات 500 ميكروغرام)', cat:'معادن', en:'Chromium (Picolinate 500 mcg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Insulin sensitivity, glucose metabolism'},
  {ar:'موليبدينوم (500 ميكروغرام)', cat:'معادن', en:'Molybdenum 500 mcg', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Sulfite detox, xanthine oxidase cofactor'},
  {ar:'بورون (3 مغ)', cat:'معادن', en:'Boron 3 mg', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Testosterone, vitamin D metabolism, joint health'},
  {ar:'فاناديوم (10 ميكروغرام)', cat:'معادن', en:'Vanadium 10 mcg', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Insulin mimetic — glucose disposal'},
  {ar:'نحاس (بيسجليسينات 2 مغ)', cat:'معادن', en:'Copper (Bisglycinate 2 mg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Balance with zinc — collagen, iron metabolism'},
  {ar:'منجنيز (5 مغ)', cat:'معادن', en:'Manganese 5 mg', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Antioxidant (MnSOD), bone, carb metabolism'},
  {ar:'يود (بوتاسيوم يوديد 250 ميكروغرام)', cat:'معادن', en:'Iodine (Potassium Iodide 250 mcg)', catEn:'Minerals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Thyroid hormone synthesis — do not exceed 1100 mcg'},

  // ═══════════════════════════════════════════════════════════════
  // 🏋️ PERFORMANCE SUPPLEMENTS — Ergogenic Aids
  // ═══════════════════════════════════════════════════════════════
  {ar:'كرياتين مونوهيدرات (5غ يومي)', cat:'مكملات أداء', en:'Creatine Monohydrate (5g daily)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:5, note:'Gold standard — strength, power, hypertrophy, cognitive'},
  {ar:'كرياتين HCL (2غ)', cat:'مكملات أداء', en:'Creatine HCL (2g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:2, note:'Better solubility — less water retention'},
  {ar:'بيتا ألانين (3.2غ)', cat:'مكملات أداء', en:'Beta-Alanine (3.2g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:3.2, note:'Buffers H+ — 1-4 min efforts, paresthesia at >800mg'},
  {ar:'سيترولين مالات (6-8غ)', cat:'مكملات أداء', en:'Citrulline Malate (6-8g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:7, note:'NO production — pump, endurance, recovery'},
  {ar:'L-أرجينين (5غ)', cat:'مكملات أداء', en:'L-Arginine (5g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:5, note:'NO precursor — less effective than citrulline'},
  {ar:'أكيتيل L-كارنيتين (2غ)', cat:'مكملات أداء', en:'Acetyl-L-Carnitine (ALCAR 2g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:2, note:'Crosses BBB — cognitive, fat oxidation, recovery'},
  {ar:'L-كارنيتين طرطرات (2غ)', cat:'مكملات أداء', en:'L-Carnitine L-Tartrate (2g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:2, note:'Androgen receptor upregulation, recovery'},
  {ar:'بيتاين أنهيدروس (2.5غ)', cat:'مكملات أداء', en:'Betaine Anhydrous (2.5g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:2.5, note:'Power output, homocysteine reduction, cellular hydration'},
  {ar:'تاورين (2غ)', cat:'مكملات أداء', en:'Taurine (2g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:2, note:'Cell volumization, cramp prevention, insulin sensitivity'},
  {ar:'إلكتروليتات (صوديوم/بوتاسيوم/مagnesium)', cat:'مكملات أداء', en:'Electrolyte Blend', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:5, note:'Sodium 500mg, Potassium 200mg, Mg 100mg per serving'},
  {ar:'جلوتامين (5غ)', cat:'مكملات أداء', en:'L-Glutamine (5g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:5, note:'Gut barrier, immune, recovery — conditionally essential'},
  {ar:'BCAA (2:1:1 — 10غ)', cat:'مكملات أداء', en:'BCAA 2:1:1 (10g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:10, note:'Leucine trigger — intra-workout if training fasted'},
  {ar:'إي أي أيه (EAA) كامل (10غ)', cat:'مكملات أداء', en:'Essential Amino Acids (EAA 10g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:10, note:'All 9 EAAs — superior to BCAA for MPS'},
  {ar:'HMB (3غ)', cat:'مكملات أداء', en:'HMB (Calcium HMB 3g)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Anti-catabolic — novice, elderly, calorie deficit'},
  {ar:'كافيين (200 مغ)', cat:'مكملات أداء', en:'Caffeine Anhydrous (200mg)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'3-6 mg/kg — strength, power, endurance, focus'},
  {ar:'كافيين + ثيانين (200/200 مغ)', cat:'مكملات أداء', en:'Caffeine + L-Theanine (200/200mg)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Smooth focus — removes jitters, crash'},

  // ═══════════════════════════════════════════════════════════════
  // 🔬 PERFORMANCE — Advanced/Niche Ergogenics
  // ═══════════════════════════════════════════════════════════════
  {ar:'باكوبا مونيري (300 مغ باكوسيد 50%)', cat:'مكملات أداء', en:'Bacopa Monnieri (300mg, 50% bacosides)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Memory, anxiety — chronic use 8-12 weeks'},
  {ar:'روديولا روزيا (300 مغ روزافين 3%)', cat:'مكملات أداء', en:'Rhodiola Rosea (300mg, 3% rosavins)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Adaptogen — fatigue, cortisol, endurance'},
  {ar:'أشواغاندا KSM-66 (600 مغ)', cat:'مكملات أداء', en:'Ashwagandha KSM-66 (600mg)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Cortisol ↓, testosterone ↑, strength, sleep'},
  {ar:'جينسنغ باناكس (200 مغ جينسينوسيد 10%)', cat:'مكملات أداء', en:'Panax Ginseng (200mg, 10% ginsenosides)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Energy, cognitive, erectile function'},
  {ar:'كورديسيبس (1000 مغ)', cat:'مكملات أداء', en:'Cordyceps Militaris (1000mg)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'VO2 max, ATP production, endurance'},
  {ar:'نترات البنجر (400 مغ نترات)', cat:'مكملات أداء', en:'Beetroot Extract (400mg nitrates)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'NO pathway — endurance, blood pressure'},
  {ar:'بيكولينات الكروم (1000 ميكروغرام)', cat:'مكملات أداء', en:'Chromium Picolinate (1000 mcg)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Insulin sensitivity, nutrient partitioning'},
  {ar:'بيربيرين HCL (500 مغ)', cat:'مكملات أداء', en:'Berberine HCL (500mg)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'AMPK activation — glucose disposal, lipid profile'},
  {ar:'ألفا ليبويك أسيد (600 مغ)', cat:'مكملات أداء', en:'Alpha-Lipoic Acid (600mg)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Universal antioxidant — insulin sensitivity, neuropathy'},
  {ar:'NAC (N-أسيتيل سيستين 1200 مغ)', cat:'مكملات أداء', en:'NAC (1200mg)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Glutathione precursor — liver, lung, oxidative stress'},
  {ar:'جلوتاثيون (ليبوسومال 500 مغ)', cat:'مكملات أداء', en:'Liposomal Glutathione (500mg)', catEn:'Performance', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Master antioxidant — detox, immune, aging'},

  // ═══════════════════════════════════════════════════════════════
  // 🦴 JOINT & CONNECTIVE TISSUE
  // ═══════════════════════════════════════════════════════════════
  {ar:'جلوكوزامين سلفات (1500 مغ)', cat:'مفاصل', en:'Glucosamine Sulfate (1500mg)', catEn:'Joint Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Cartilage precursor — osteoarthritis, joint space'},
  {ar:'كندرويتين سلفات (1200 مغ)', cat:'مفاصل', en:'Chondroitin Sulfate (1200mg)', catEn:'Joint Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Cartilage hydration — combine with glucosamine'},
  {ar:'إم إس إم (ميثيل سلفونيل ميثان 3غ)', cat:'مفاصل', en:'MSM (3g)', catEn:'Joint Health', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:3, note:'Sulfur donor — joint pain, recovery, hair/nails'},
  {ar:'كولاجين هيدروليزد (10غ)', cat:'مفاصل', en:'Hydrolyzed Collagen Peptides (10g)', catEn:'Joint Health', cal:35, prot:9, carb:0, fat:0, unit:'ملعقة', unitG:10, note:'Type I & III — skin, tendons, ligaments, bone'},
  {ar:'كولاجين نوع II غير مجزأ (40 مغ)', cat:'مفاصل', en:'Undenatured Type II Collagen (UC-II 40mg)', catEn:'Joint Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:0.04, note:'Oral tolerance — rheumatoid, osteoarthritis'},
  {ar:'حمض الهيالورونيك (150 مغ)', cat:'مفاصل', en:'Hyaluronic Acid (150mg)', catEn:'Joint Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Joint lubrication, skin hydration'},
  {ar:'كركم (كركومين 500 مغ + بيبيرين)', cat:'مفاصل', en:'Curcumin (500mg + Piperine)', catEn:'Joint Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Potent anti-inflammatory — joint pain, recovery'},
  {ar:'مركب بوسويليا (أكوا باين 100 مغ)', cat:'مفاصل', en:'Boswellia Serrata (AKBA 100mg)', catEn:'Joint Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'5-LOX inhibitor — osteoarthritis, IBD'},
  {ar:'زنجبيل (مستخلص 500 مغ)', cat:'مفاصل', en:'Ginger Extract (500mg)', catEn:'Joint Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'COX-2 inhibition — pain, nausea, digestion'},
  {ar:'أوميغا 3 عالي التركيز (EPA/DHA 2غ)', cat:'مفاصل', en:'High-Potency Omega-3 (EPA/DHA 2g)', catEn:'Joint Health', cal:20, prot:0, carb:0, fat:2, unit:'كبسولة', unitG:1, note:'Anti-inflammatory — joint, heart, brain, eyes'},

  // ═══════════════════════════════════════════════════════════════
  // 🧠 COGNITIVE & NOOTROPICS
  // ═══════════════════════════════════════════════════════════════
  {ar:'ألفا-جليسيريل فوسفوكولين (300 مغ)', cat:'إدراك', en:'Alpha-GPC (300mg)', catEn:'Cognitive', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Acetylcholine precursor — focus, power, memory'},
  {ar:'سيتيكولين (CDP-كولين 250 مغ)', cat:'إدراك', en:'Citicoline (CDP-Choline 250mg)', catEn:'Cognitive', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Phosphatidylcholine synthesis — focus, neuroprotection'},
  {ar:'أسيتيل-إل-كارنيتين (1غ)', cat:'إدراك', en:'Acetyl-L-Carnitine (1g)', catEn:'Cognitive', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Mitochondrial energy — cognitive, mood, neuropathy'},
  {ar:'فطر أسد الع 갈 (1غ)', cat:'إدراك', en:'Lion\'s Mane (Hericium erinaceus 1g)', catEn:'Cognitive', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'NGF stimulation — neurogenesis, memory, mood'},
  {ar:'فوسفاتيديل سيرين (300 مغ)', cat:'إدراك', en:'Phosphatidylserine (300mg)', catEn:'Cognitive', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Cell membrane fluidity — cortisol ↓, memory, ADHD'},
  {ar:'جينكو بيلوبا (120 مغ، 24% فلافونيد)', cat:'إدراك', en:'Ginkgo Biloba (120mg, 24% flavones)', catEn:'Cognitive', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Cerebral blood flow — memory, tinnitus, PAD'},
  {ar:'ماغنيسيوم ثريونات (2غ)', cat:'إدراك', en:'Magnesium L-Threonate (2g)', catEn:'Cognitive', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:2, note:'Only Mg crossing BBB — synaptic density, sleep'},
  {ar:'كراتوم (ميتاجينيان) - غير قانوني في بعض الدول', cat:'إدراك', en:'Kratom (Mitragynine) - Legal status varies', catEn:'Cognitive', cal:0, prot:0, carb:0, fat:0, unit:'غ', unitG:1, note:'Mu-opioid agonist — pain, energy, withdrawal risk'},
  {ar:'مودافينيل (200 مغ) - دواء بوصفة', cat:'إدراك', en:'Modafinil (200mg) - Prescription only', catEn:'Cognitive', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Wakefulness promoter — narcolepsy, shift work'},

  // ═══════════════════════════════════════════════════════════════
  // 😴 SLEEP & RECOVERY
  // ═══════════════════════════════════════════════════════════════
  {ar:'ميلاتونين (3 مغ)', cat:'نوم', en:'Melatonin (3mg)', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Sleep onset — 30-60 min before bed, start low'},
  {ar:'ميلاتونين ممتد الإطلاق (5 مغ)', cat:'نوم', en:'Extended-Release Melatonin (5mg)', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Sleep maintenance — release over 6-8 hours'},
  {ar:'مagnesium غليسينات (400 مغ) قبل النوم', cat:'نوم', en:'Magnesium Glycinate (400mg) at bedtime', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'GABAergic — relaxation, sleep quality'},
  {ar:'جليسين (3غ)', cat:'نوم', en:'Glycine (3g)', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:3, note:'Core body temp ↓ — sleep onset, quality, cognition'},
  {ar:'ثيانين (200-400 مغ)', cat:'نوم', en:'L-Theanine (200-400mg)', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Alpha waves — relaxation without sedation'},
  {ar:'أشواغاندا KSM-66 (600 مغ) مساءً', cat:'نوم', en:'Ashwagandha KSM-66 (600mg) evening', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Cortisol ↓ — sleep latency, quality, testosterone'},
  {ar:'روديولا روزيا (صباحاً فقط)', cat:'نوم', en:'Rhodiola Rosea (morning only)', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Adaptogen — avoid evening, can be stimulating'},
  {ar:'فاليريان روت (400 مغ)', cat:'نوم', en:'Valerian Root (400mg)', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'GABAergic — sleep onset, may cause grogginess'},
  {ar:'باسيفلورا (500 مغ)', cat:'نوم', en:'Passionflower (500mg)', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'GABA — anxiety, sleep, menopausal symptoms'},
  {ar:'5-HTP (100-200 مغ)', cat:'نوم', en:'5-HTP (100-200mg)', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Serotonin precursor — mood, sleep, appetite — avoid with SSRIs'},
  {ar:'تريبتوفان (1غ)', cat:'نوم', en:'L-Tryptophan (1g)', catEn:'Sleep', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Serotonin/melatonin precursor — safer than 5-HTP'},

  // ═══════════════════════════════════════════════════════════════
  // 🦠 GUT HEALTH & DIGESTION
  // ═══════════════════════════════════════════════════════════════
  {ar:'بروبيوتيك متعدد السلالات (50 مليار CFU)', cat:'صحة الأمعاء', en:'Multi-Strain Probiotic (50B CFU)', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Refrigerated preferred — diversity, immune, digestion'},
  {ar:'بروبيوتيك ساكرومايسز بولاردي (5 مليار)', cat:'صحة الأمعاء', en:'Saccharomyces boulardii (5B CFU)', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Yeast probiotic — antibiotic diarrhea, C. diff, travel'},
  {ar:'بريبيوتيك (إينولين/فروكتو أوليغوساكاريد 5غ)', cat:'صحة الأمعاء', en:'Prebiotic Fiber (Inulin/FOS 5g)', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:5, note:'Feeds beneficial bacteria — start low, gas initially'},
  {ar:'إنزيمات هضمية (شاملة)', cat:'صحة الأمعاء', en:'Digestive Enzymes (Full Spectrum)', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Protease, amylase, lipase, lactase — with meals'},
  {ar:'بيتين HCL (650 مغ) + بيبسين', cat:'صحة الأمعاء', en:'Betaine HCl (650mg) + Pepsin', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Low stomach acid — protein digestion, mineral absorption'},
  {ar:'L-جلوتامين (5غ) لإصلاح الأمعاء', cat:'صحة الأمعاء', en:'L-Glutamine (5g) for Gut Repair', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:5, note:'Enterocyte fuel — leaky gut, IBS, post-antibiotic'},
  {ar:'زنك كارنوزين (75 مغ)', cat:'صحة الأمعاء', en:'Zinc Carnosine (75mg)', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Gastric mucosa repair — H. pylori, gastritis, ulcers'},
  {ar:'مركب جذر عرق السوس (DGL 400 مغ)', cat:'صحة الأمعاء', en:'DGL (Deglycyrrhizinated Licorice 400mg)', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Mucosal protectant — reflux, ulcers, no BP rise'},
  {ar:'سيرابيبتاز (120,000 SPU)', cat:'صحة الأمعاء', en:'Serrapeptase (120,000 SPU)', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Proteolytic enzyme — inflammation, sinus, scar tissue'},
  {ar:'بربيرين (500 مغ) 3x يومياً', cat:'صحة الأمعاء', en:'Berberine (500mg) 3x daily', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Antimicrobial, AMPK, glucose — SIBO, dysbiosis, metabolic'},
  {ar:'أوريجانو أويل (مستخلص 150 مغ)', cat:'صحة الأمعاء', en:'Oregano Oil Extract (150mg)', catEn:'Gut Health', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Antimicrobial — Candida, SIBO, parasites, cycle use'},

  // ═══════════════════════════════════════════════════════════════
  // 🛡️ IMMUNE SUPPORT
  // ═══════════════════════════════════════════════════════════════
  {ar:'فيتامين C (1غ) + زنك (30 مغ)', cat:'مناعة', en:'Vitamin C (1g) + Zinc (30mg)', catEn:'Immune', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Synergistic — cold duration, severity, wound healing'},
  {ar:'فيتامين D3 (5000 وحدة) + K2', cat:'مناعة', en:'Vitamin D3 (5000 IU) + K2', catEn:'Immune', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Immune modulation — autoimmunity, respiratory infections'},
  {ar:' elderberry (البلسان 500 مغ)', cat:'مناعة', en:'Elderberry Extract (500mg)', catEn:'Immune', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Antiviral — influenza, cold, cytokine modulation'},
  {ar:'إشيناسيا (400 مغ)', cat:'مناعة', en:'Echinacea (400mg)', catEn:'Immune', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Immune stimulant — acute onset, not chronic use'},
  {ar:'أستراغالوس (500 مغ)', cat:'مناعة', en:'Astragalus (500mg)', catEn:'Immune', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Adaptogen — immune, telomere protection, kidney'},
  {ar:'كولوسترم (بقر 1غ)', cat:'مناعة', en:'Bovine Colostrum (1g)', catEn:'Immune', cal:5, prot:0.5, carb:0.5, fat:0.2, unit:'كبسولة', unitG:1, note:'IGF-1, antibodies, gut barrier — athletic, immune'},
  {ar:'بيتا جلوكان (250 مغ)', cat:'مناعة', en:'Beta-Glucan (250mg)', catEn:'Immune', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Macrophage/NK activation — infection, cancer adjuvant'},
  {ar:'كويرسيتين (500 مغ) + بروميلين', cat:'مناعة', en:'Quercetin (500mg) + Bromelain', catEn:'Immune', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Zinc ionophore, antiviral, anti-inflammatory, allergy'},
  {ar:'NAC (1200 مغ) + جلوتاثيون', cat:'مناعة', en:'NAC (1200mg) + Glutathione', catEn:'Immune', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Antioxidant, mucolytic, liver, lung, immune'},
  {ar:'سيلينيوم (200 ميكروغرام)', cat:'مناعة', en:'Selenium (200 mcg)', catEn:'Immune', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'GPx enzyme — viral replication, thyroid, cancer risk'},

  // ═══════════════════════════════════════════════════════════════
  // ❤️ CARDIOVASCULAR & METABOLIC
  // ═══════════════════════════════════════════════════════════════
  {ar:'كواينزيم Q10 (يوبكوينول 200 مغ)', cat:'قلب وتمثيل', en:'CoQ10 (Ubiquinol 200mg)', catEn:'Cardio/Metabolic', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Mitochondrial energy — statin users, heart failure, fertility'},
  {ar:'أوميغا 3 (EPA/DHA 3غ إجمالي)', cat:'قلب وتمثيل', en:'Omega-3 (EPA/DHA 3g total)', catEn:'Cardio/Metabolic', cal:30, prot:0, carb:0, fat:3, unit:'كبسولة', unitG:1, note:'Triglycerides ↓, inflammation ↓, heart, brain, eyes'},
  {ar:'مagnesium (400 مغ) + تاورين (2غ)', cat:'قلب وتمثيل', en:'Magnesium + Taurine', catEn:'Cardio/Metabolic', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'BP regulation, arrhythmia prevention, insulin sensitivity'},
  {ar:'بيربيرين (500 مغ) 3x يومياً', cat:'قلب وتمثيل', en:'Berberine (500mg) 3x daily', catEn:'Cardio/Metabolic', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'AMPK — glucose ↓, lipids ↓, weight, PCOS, NAFLD'},
  {ar:'ألفا ليبويك أسيد (600 مغ)', cat:'قلب وتمثيل', en:'Alpha-Lipoic Acid (600mg)', catEn:'Cardio/Metabolic', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Insulin sensitivity, neuropathy, antioxidant recycling'},
  {ar:'كروم بيكولينات (1000 ميكروغرام)', cat:'قلب وتمثيل', en:'Chromium Picolinate (1000 mcg)', catEn:'Cardio/Metabolic', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Glucose disposal, insulin sensitivity, body comp'},
  {ar:'كينوكوتين (Cinnamon Extract 500 مغ)', cat:'قلب وتمثيل', en:'Cinnamon Extract (500mg)', catEn:'Cardio/Metabolic', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Glucose ↓, insulin sensitivity, lipid profile'},
  {ar:'ريسفيراترول (250 مغ ترانس)', cat:'قلب وتمثيل', en:'Resveratrol (Trans-Resveratrol 250mg)', catEn:'Cardio/Metabolic', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'SIRT1 activation — longevity, endothelial function'},
  {ar:'ناتوكيناز (2000 FU)', cat:'قلب وتمثيل', en:'Nattokinase (2000 FU)', catEn:'Cardio/Metabolic', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Fibrinolytic — blood flow, BP, clot prevention'},
  {ar:'سيرابيبتاز (120,000 SPU)', cat:'قلب وتمثيل', en:'Serrapeptase (120,000 SPU)', catEn:'Cardio/Metabolic', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Proteolytic — inflammation, arterial plaque, sinus'},

  // ═══════════════════════════════════════════════════════════════
  // 🧬 LONGEVITY & ANTI-AGING
  // ═══════════════════════════════════════════════════════════════
  {ar:'NMN (نيكوتيناميد مونو نوكليوتيد 500 مغ)', cat:'طول العمر', en:'NMN (500mg)', catEn:'Longevity', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'NAD+ precursor — sirtuins, mitochondrial function, aging'},
  {ar:'NR (نيكوتيناميد ريبوسيد 300 مغ)', cat:'طول العمر', en:'NR (Nicotinamide Riboside 300mg)', catEn:'Longevity', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'NAD+ precursor — more stable than NMN, human trials'},
  {ar:'ريسفيراترول (500 مغ ترانس)', cat:'طول العمر', en:'Trans-Resveratrol (500mg)', catEn:'Longevity', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'SIRT1/AMPK — mitophagy, endothelial, mimetic of CR'},
  {ar:'سبيرمدين (1-5 مغ)', cat:'طول العمر', en:'Spermidine (1-5mg)', catEn:'Longevity', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Autophagy inducer — cardiovascular, cognitive, lifespan'},
  {ar:'فيسيتين (500 مغ)', cat:'طول العمر', en:'Fisetin (500mg)', catEn:'Longevity', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Senolytic — clears senescent cells, SASP reduction'},
  {ar:'كويرسيتين (500 مغ)', cat:'طول العمر', en:'Quercetin (500mg)', catEn:'Longevity', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Senolytic, antiviral, antioxidant, allergy'},
  {ar:'PQQ (بيرولوكينولين كينون 20 مغ)', cat:'طول العمر', en:'PQQ (20mg)', catEn:'Longevity', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Mitochondrial biogenesis — cognitive, energy, sleep'},
  {ar:'أكيتيل-إل-كارنيتين (1غ) + ألفا ليبويك', cat:'طول العمر', en:'ALCAR (1g) + ALA (600mg)', catEn:'Longevity', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Mitochondrial rejuvenation — energy, cognition, neuropathy'},
  {ar:'كولاجين + فيتامين C (10غ + 1غ)', cat:'طول العمر', en:'Collagen (10g) + Vitamin C (1g)', catEn:'Longevity', cal:35, prot:9, carb:0, fat:0, unit:'ملعقة', unitG:11, note:'Skin, joints, bone, gut — structural protein synthesis'},

  // ═══════════════════════════════════════════════════════════════
  // 🧪 SPECIALIZED FORMULAS — Pre-made Stacks
  // ═══════════════════════════════════════════════════════════════
  {ar:'مكمل ما قبل التمرين (Pre-Workout شامل)', cat:'تركيبات جاهزة', en:'Pre-Workout Comprehensive Stack', catEn:'Pre-made Stacks', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:15, note:'Citrulline 6g + Beta-Alanine 3.2g + Caffeine 300mg + Betaine 2.5g + Alpha-GPC 300mg'},
  {ar:'مكمل أثناء التمرين (Intra-Workout)', cat:'تركيبات جاهزة', en:'Intra-Workout Stack', catEn:'Pre-made Stacks', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:20, note:'EAAs 10g + Cluster Dextrin 25g + Electrolytes + Taurine 2g'},
  {ar:'مكمل ما بعد التمرين (Post-Workout)', cat:'تركيبات جاهزة', en:'Post-Workout Recovery Stack', catEn:'Pre-made Stacks', cal:120, prot:25, carb:30, fat:2, unit:'ملعقة', unitG:60, note:'Whey 25g + Carbs 30g + Creatine 5g + Glutamine 5g'},
  {ar:'مكمل دعم المفاصل الشامل', cat:'تركيبات جاهزة', en:'Joint Support Comprehensive', catEn:'Pre-made Stacks', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Glucosamine 1500 + Chondroitin 1200 + MSM 2000 + Curcumin 500 + UC-II 40mg + HA 150mg + Omega-3 2g'},
  {ar:'مكمل دعم النوم الشامل', cat:'تركيبات جاهزة', en:'Sleep Support Comprehensive', catEn:'Pre-made Stacks', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Glycine 3g + Mag Glycinate 400mg + Theanine 200mg + Apigenin 50mg + Melatonin 1mg'},
  {ar:'مكمل صحة الأمعاء الشامل', cat:'تركيبات جاهزة', en:'Gut Health Comprehensive', catEn:'Pre-made Stacks', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Probiotic 50B + Prebiotic 5g + L-Glutamine 5g + Zinc Carnosine 75mg + DGL 400mg'},
  {ar:'مكمل دعم المناعة الشامل', cat:'تركيبات جاهزة', en:'Immune Support Comprehensive', catEn:'Pre-made Stacks', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Vit D3 5000IU + Vit C 1g + Zinc 30mg + Elderberry 500mg + Quercetin 500mg + NAC 600mg'},
  {ar:'مكمل الإدراك والتركيز', cat:'تركيبات جاهزة', en:'Cognitive Focus Stack', catEn:'Pre-made Stacks', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Alpha-GPC 300mg + Citicoline 250mg + Bacopa 300mg + Rhodiola 300mg + Lion\'s Mane 1g + Caffeine 100mg + Theanine 200mg'},
  {ar:'مكمل مضاد للشيخوخة الشامل', cat:'تركيبات جاهزة', en:'Anti-Aging Comprehensive', catEn:'Pre-made Stacks', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'NMN 500mg + Resveratrol 500mg + Spermidine 3mg + Fisetin 500mg + PQQ 20mg + Collagen 10g + Omega-3 3g'},

  // ═══════════════════════════════════════════════════════════════
  // 🌿 HERBAL & BOTANICAL EXTRACTS
  // ══════════════════════════════════════════════════════════════
  {ar:'مستخلص الشاي الأخضر (EGCG 400 مغ)', cat:'مستخلصات نباتية', en:'Green Tea Extract (EGCG 400mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Fat oxidation, antioxidant, cardiovascular, cognitive'},
  {ar:'مستخلص الكركم (كركومين 500 مغ + بيبيرين)', cat:'مستخلصات نباتية', en:'Turmeric Extract (Curcumin 500mg + Piperine)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Anti-inflammatory, joint, depression, metabolic'},
  {ar:'مستخلص الزنجبيل (5% جينجيرول 500 مغ)', cat:'مستخلصات نباتية', en:'Ginger Extract (5% Gingerols 500mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Nausea, inflammation, digestion, thermogenesis'},
  {ar:'مستخلص البوسويليا (أكوا باين 100 مغ)', cat:'مستخلصات نباتية', en:'Boswellia (AKBA 100mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'5-LOX inhibitor — osteoarthritis, IBD, brain'},
  {ar:'مستخلص الروديولا (3% روزافين 300 مغ)', cat:'مستخلصات نباتية', en:'Rhodiola (3% Rosavins 300mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Adaptogen — fatigue, cortisol, endurance, mood'},
  {ar:'مستخلص الأشواغاندا (KSM-66 600 مغ)', cat:'مستخلصات نباتية', en:'Ashwagandha (KSM-66 600mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Cortisol ↓, testosterone ↑, strength, sleep, anxiety'},
  {ar:'مستخلص الجينسنغ (10% جينسينوسيد 200 مغ)', cat:'مستخلصات نباتية', en:'Panax Ginseng (10% Ginsenosides 200mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Energy, cognitive, erectile, immune, glucose'},
  {ar:'مستخلص الكورديسيبس (1000 مغ)', cat:'مستخلصات نباتية', en:'Cordyceps (1000mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'VO2 max, ATP, endurance, kidney, libido'},
  {ar:'مستخلص فطر الريشي (1غ)', cat:'مستخلصات نباتية', en:'Reishi Mushroom (1g)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Immune modulation, sleep, stress, liver, longevity'},
  {ar:'مستخلص فطر شيتاكي (1غ)', cat:'مستخلصات نباتية', en:'Shiitake Mushroom (1g)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Immune, cardiovascular, cholesterol, vitamin D'},
  {ar:'مستخلص فطر المايتاكي (1غ)', cat:'مستخلصات نباتية', en:'Maitake Mushroom (1g)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Immune, glucose regulation, blood pressure'},
  {ar:'مستخلص الأستازانتين (12 مغ)', cat:'مستخلصات نباتية', en:'Astaxanthin (12mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Strongest antioxidant — skin, eyes, endurance, recovery'},
  {ar:'مستخلص الرمان (بوليفينول 500 مغ)', cat:'مستخلصات نباتية', en:'Pomegranate Extract (Polyphenols 500mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Cardiovascular, prostate, exercise performance, skin'},
  {ar:'مستخلص التوت الأزرق (أنثوسيانين 200 مغ)', cat:'مستخلصات نباتية', en:'Blueberry Extract (Anthocyanins 200mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Cognitive, cardiovascular, insulin sensitivity, vision'},
  {ar:'مستخلص بذور العنب (OPC 300 مغ)', cat:'مستخلصات نباتية', en:'Grape Seed Extract (OPC 300mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Vascular, collagen, BP, oxidative stress, edema'},
  {ar:'مستخلص لحاء الصنوبر (بيكنوجينول 100 مغ)', cat:'مستخلصات نباتية', en:'Pycnogenol (100mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Endothelial, microcirculation, edema, cognitive, skin'},
  {ar:'مستخلص الماكا (1.5غ)', cat:'مستخلصات نباتية', en:'Maca Root (1.5g)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Libido, energy, mood, hormonal balance, fertility'},
  {ar:'مستخلص التريبولوس (45% سابونين 750 مغ)', cat:'مستخلصات نباتية', en:'Tribulus (45% Saponins 750mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Libido, testosterone (mixed evidence), urinary'},
  {ar:'مستخلص الحلبة (500 مغ)', cat:'مستخلصات نباتية', en:'Fenugreek Extract (500mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Testosterone, libido, glucose, lactation, strength'},
  {ar:'مستخلص تونكات علي (100:1 200 مغ)', cat:'مستخلصات نباتية', en:'Tongkat Ali (100:1 200mg)', catEn:'Botanicals', cal:0, prot:0, carb:0, fat:0, unit:'كبسولة', unitG:1, note:'Testosterone, cortisol, libido, stress, body comp'},

  // ═══════════════════════════════════════════════════════════════
  // 💧 ELECTROLYTE & HYDRATION FORMULAS
  // ═══════════════════════════════════════════════════════════════
  {ar:'مسحوق إلكتروليت (صوديوم 1000/بوتاسيوم 400/مagnesium 100 مغ)', cat:'إلكتروليتات', en:'Electrolyte Powder (Na 1000/K 400/Mg 100mg)', catEn:'Electrolytes', cal:0, prot:0, carb:0, fat:0, unit:'ملعقة', unitG:5, note:'Sweat replacement — endurance, heat, keto flu'},
  {ar:'أقراص إلكتروليت فوارة (نواترين/نكهة)', cat:'إلكتروليتات', en:'Effervescent Electrolyte Tablets (Nuun-style)', catEn:'Electrolytes', cal:5, prot:0, carb:1, fat:0, unit:'قرص', unitG:5, note:'Portable — drop in water, travel, hiking, gym'},
  {ar:'مشروب رياضي أيزوتوني (6% كربوهيدرات)', cat:'إلكتروليتات', en:'Isotonic Sports Drink (6% Carbs)', catEn:'Electrolytes', cal:60, prot:0, carb:15, fat:0, unit:'زجاجة 500مل', unitG:500, note:'Gatorade-style — >60 min intense exercise'},
  {ar:'ماء جوز الهند الطبيعي (250مل)', cat:'إلكتروليتات', en:'Natural Coconut Water (250ml)', catEn:'Electrolytes', cal:48, prot:1.8, carb:9, fat:0.5, unit:'زجاجة', unitG:250, note:'Natural K, Na, Mg — low sugar, great taste'},
  {ar:'ماء معدني عالي المagnesium (1لتر)', cat:'إلكتروليتات', en:'High-Magnesium Mineral Water (1L)', catEn:'Electrolytes', cal:0, prot:0, carb:0, fat:0, unit:'زجاجة', unitG:1000, note:'Mg 100mg/L+ — Gerolsteiner, San Pellegrino, Contrex'},

];

// Auto-merge with FOOD_DB if already loaded
if (typeof FOOD_DB !== 'undefined' && Array.isArray(FOOD_DB)) {
  FOOD_DB.push(...SUPPLEMENT_DB);
  console.log(`[SUPPLEMENT_DB] Merged ${SUPPLEMENT_DB.length} items into FOOD_DB. Total: ${FOOD_DB.length}`);
} else {
  console.log('[SUPPLEMENT_DB] FOOD_DB not yet loaded. Will auto-merge on load. Items ready:', SUPPLEMENT_DB.length);
  // Auto-merge when FOOD_DB becomes available
  const observer = new MutationObserver(() => {
    if (typeof FOOD_DB !== 'undefined' && Array.isArray(FOOD_DB)) {
      FOOD_DB.push(...SUPPLEMENT_DB);
      console.log(`[SUPPLEMENT_DB] Late-merged ${SUPPLEMENT_DB.length} items. Total: ${FOOD_DB.length}`);
      observer.disconnect();
    }
  });
  observer.observe(document, { childList: true, subtree: true });
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SUPPLEMENT_DB;
}

// Also expose globally
window.SUPPLEMENT_DB = SUPPLEMENT_DB;