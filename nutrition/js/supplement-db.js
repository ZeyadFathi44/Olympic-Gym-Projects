/**
 * Olympic Gym — Supplement Catalog Extension
 * ---------------------------------------------------------------
 * Extra supplements, vitamins and minerals for the Supplement
 * Catalog on the Supplements page. Load this file before app.js;
 * app.js merges the list into SUPP_DB (no duplicates, matched by
 * English name).
 *
 * Item shape (same as SUPP_DB in app.js):
 *   i : icon (emoji, one per category)
 *   g : group → perf | health | recov | fat | cog
 *   ar: Arabic name        en: English name
 *   d : dose per serving   t : timing (must match a timing word the
 *                              Day Timeline understands)
 *   n : short coach note (shown in the card tooltip)
 *
 * Values are standard servings. Supplements with no calories are
 * kept at 0; protein powders keep their real macros.
 */

const SUPPLEMENT_DB = [

  // ═══════════════════════════════════════════════════════════
  // 💊 VITAMINS
  // ═══════════════════════════════════════════════════════════
  {i:'💊', g:'health', ar:'فيتامين A (ريتينول 3000 ميكروغرام)', en:'Vitamin A (Retinol 3000 mcg)', d:'1 capsule', t:'With lunch', n:'Fat-soluble — take with a meal that contains fat'},
  {i:'💊', g:'health', ar:'فيتامين A (بيتا كاروتين 10000 وحدة)', en:'Vitamin A (Beta-Carotene 10000 IU)', d:'1 capsule', t:'With lunch', n:'Provitamin A — safer at high doses than retinol'},
  {i:'💊', g:'health', ar:'فيتامين B1 (ثيامين 100 مغ)', en:'Vitamin B1 (Thiamine 100mg)', d:'1 tablet', t:'With breakfast', n:'Energy metabolism and nerve function'},
  {i:'💊', g:'health', ar:'فيتامين B2 (ريبوفلافين 100 مغ)', en:'Vitamin B2 (Riboflavin 100mg)', d:'1 tablet', t:'With breakfast', n:'Energy production, antioxidant recycling'},
  {i:'💊', g:'health', ar:'فيتامين B3 (نيكوتيناميد 500 مغ)', en:'Vitamin B3 (Nicotinamide 500mg)', d:'1 capsule', t:'With breakfast', n:'No-flush form — skin health, NAD+ precursor'},
  {i:'💊', g:'health', ar:'فيتامين B5 (بانتوثينيك أسيد 500 مغ)', en:'Vitamin B5 (Pantothenic Acid 500mg)', d:'1 capsule', t:'With breakfast', n:'Coenzyme A synthesis, adrenal support'},
  {i:'💊', g:'health', ar:'فيتامين B6 (P-5-P 50 مغ)', en:'Vitamin B6 (P-5-P 50mg)', d:'1 capsule', t:'With breakfast', n:'Active form — neurotransmitter synthesis'},
  {i:'💊', g:'health', ar:'بيوتين (10000 ميكروغرام)', en:'Biotin (10000 mcg)', d:'1 capsule', t:'With breakfast', n:'Hair, skin and nails; stop 3 days before blood tests'},
  {i:'💊', g:'health', ar:'ميثيل فولات (800 ميكروغرام)', en:'Methylfolate (800 mcg)', d:'1 capsule', t:'With breakfast', n:'Active folate — works with the MTHFR variant'},
  {i:'💊', g:'health', ar:'فيتامين C (أسكوربات الكالسيوم 1000 مغ)', en:'Buffered Vitamin C (Calcium Ascorbate 1000mg)', d:'1 capsule', t:'With breakfast', n:'Non-acidic form — gentler on the stomach'},
  {i:'💊', g:'health', ar:'فيتامين C (ليبوسومال 1000 مغ)', en:'Liposomal Vitamin C (1000mg)', d:'1 sachet', t:'Morning', n:'Higher absorption — good for immune support'},
  {i:'💊', g:'health', ar:'فيتامين K2 (MK-7 100 ميكروغرام)', en:'Vitamin K2 (MK-7 100mcg)', d:'1 capsule', t:'With lunch', n:'Sends calcium to bone, not to arteries'},
  {i:'💊', g:'health', ar:'كولين (بيتارترات 500 مغ)', en:'Choline Bitartrate (500mg)', d:'1 capsule', t:'With breakfast', n:'Acetylcholine precursor — liver and brain'},
  {i:'💊', g:'health', ar:'إينوزيتول (2000 مغ)', en:'Inositol (2000mg)', d:'1 scoop', t:'Morning', n:'Insulin sensitivity, PCOS, calm mood'},

  // ═══════════════════════════════════════════════════════════
  // ⚡ MINERALS
  // ═══════════════════════════════════════════════════════════
  {i:'💊', g:'health', ar:'مغنيسيوم جليسينات (400 مغ)', en:'Magnesium Glycinate (400mg)', d:'1 capsule', t:'Before bed', n:'Well absorbed — sleep, cramps, relaxation'},
  {i:'💊', g:'health', ar:'مغنيسيوم ثريونات (200 مغ)', en:'Magnesium L-Threonate (200mg)', d:'1 capsule', t:'Before bed', n:'Crosses into the brain — memory and sleep'},
  {i:'💊', g:'health', ar:'مغنيسيوم سيترات (400 مغ)', en:'Magnesium Citrate (400mg)', d:'1 capsule', t:'Before bed', n:'Cheap and well absorbed — mild laxative effect'},
  {i:'💊', g:'health', ar:'زنك بيكولينات (30 مغ)', en:'Zinc Picolinate (30mg)', d:'1 capsule', t:'Before bed', n:'Immune, testosterone, skin — do not stack with high iron'},
  {i:'💊', g:'health', ar:'زنك كارنوزين (75 مغ)', en:'Zinc Carnosine (75mg)', d:'1 capsule', t:'Between meals', n:'Gut lining repair — gastritis, ulcers'},
  {i:'💊', g:'health', ar:'حديد بيسجليسينات (25 مغ)', en:'Iron Bisglycinate (25mg)', d:'1 capsule', t:'Morning', n:'Gentle on the stomach — take with vitamin C'},
  {i:'💊', g:'health', ar:'كالسيوم سيترات (500 مغ)', en:'Calcium Citrate (500mg)', d:'1 tablet', t:'With dinner', n:'Split doses — max 500mg absorbed at one time'},
  {i:'💊', g:'health', ar:'بوتاسيوم سيترات (99 مغ)', en:'Potassium Citrate (99mg)', d:'1 capsule', t:'With lunch', n:'Capped at 99mg per pill — get the rest from food'},
  {i:'💊', g:'health', ar:'يود (بوتاسيوم يوديد 250 ميكروغرام)', en:'Iodine (Potassium Iodide 250mcg)', d:'1 tablet', t:'With breakfast', n:'Thyroid hormone building block — do not exceed 1100mcg'},
  {i:'💊', g:'health', ar:'نحاس (بيسجليسينات 2 مغ)', en:'Copper Bisglycinate (2mg)', d:'1 capsule', t:'With breakfast', n:'Keep zinc:copper near 10:1'},
  {i:'💊', g:'health', ar:'بورون (3 مغ)', en:'Boron (3mg)', d:'1 capsule', t:'With breakfast', n:'Free testosterone and vitamin D metabolism'},
  {i:'💊', g:'health', ar:'موليبدينوم (500 ميكروغرام)', en:'Molybdenum (500mcg)', d:'1 capsule', t:'With breakfast', n:'Handles sulfites from food and supplements'},

  // ═══════════════════════════════════════════════════════════
  // 🦠 GUT & DIGESTION
  // ═══════════════════════════════════════════════════════════
  {i:'🦠', g:'health', ar:'بروبيوتيك متعدد السلالات (50 مليار)', en:'Multi-Strain Probiotic (50B CFU)', d:'1 capsule', t:'With breakfast', n:'Take on an empty stomach; keep it cool'},
  {i:'🦠', g:'health', ar:'ساكرومايسز بولاردي (5 مليار)', en:'Saccharomyces Boulardii (5B CFU)', d:'1 capsule', t:'Morning', n:'Good during and after antibiotics'},
  {i:'🦠', g:'health', ar:'بريبيوتيك إنولين (5غ)', en:'Prebiotic Inulin (5g)', d:'1 scoop', t:'With breakfast', n:'Start low — gas is normal for the first week'},
  {i:'🦠', g:'health', ar:'بيتين HCl + بيبسين (650 مغ)', en:'Betaine HCl + Pepsin (650mg)', d:'1 capsule', t:'With lunch', n:'For low stomach acid — never with an ulcer'},
  {i:'🦠', g:'health', ar:'أوريجانو أويل (150 مغ)', en:'Oregano Oil Extract (150mg)', d:'1 capsule', t:'With lunch', n:'Antimicrobial — use in cycles, not all year'},
  {i:'🦠', g:'health', ar:'سيرابيبتاز (120000 SPU)', en:'Serrapeptase (120000 SPU)', d:'1 capsule', t:'Before bed', n:'On an empty stomach — inflammation, sinuses'},
  {i:'🦠', g:'health', ar:'جذر عرق السوس منزوع الجليسيريزين (DGL 400 مغ)', en:'DGL Licorice Root (400mg)', d:'1 tablet', t:'Between meals', n:'Coats the stomach — no blood pressure rise'},

  // ═══════════════════════════════════════════════════════════
  // 🛡️ IMMUNE
  // ═══════════════════════════════════════════════════════════
  {i:'🛡️', g:'health', ar:'إيلدربيري (500 مغ)', en:'Elderberry Extract (500mg)', d:'1 capsule', t:'With breakfast', n:'Shortens colds — use at onset'},
  {i:'🛡️', g:'health', ar:'إشيناسيا (400 مغ)', en:'Echinacea (400mg)', d:'1 capsule', t:'With breakfast', n:'Only for the first days of a cold'},
  {i:'🛡️', g:'health', ar:'كيرسيتين (500 مغ)', en:'Quercetin (500mg)', d:'1 capsule', t:'With breakfast', n:'Helps zinc enter cells — allergy and immune'},
  {i:'🛡️', g:'health', ar:'NAC (1200 مغ)', en:'NAC (N-Acetyl Cysteine 1200mg)', d:'1 capsule', t:'Morning', n:'Builds glutathione — lungs, liver, thick mucus'},
  {i:'🛡️', g:'health', ar:'كولوسترم بقري (1غ)', en:'Bovine Colostrum (1g)', d:'1 scoop', t:'Morning', n:'Antibodies and IGF-1 — gut and immune'},
  {i:'🛡️', g:'health', ar:'بيتا جلوكان (250 مغ)', en:'Beta-Glucan (250mg)', d:'1 capsule', t:'With breakfast', n:'Activates macrophages and NK cells'},
  {i:'🛡️', g:'health', ar:'أستازانتين (12 مغ)', en:'Astaxanthin (12mg)', d:'1 capsule', t:'With lunch', n:'Strong antioxidant — skin, eyes, recovery'},
  {i:'🛡️', g:'health', ar:'لوتين + زياكسانثين (20 مغ)', en:'Lutein + Zeaxanthin (20mg)', d:'1 capsule', t:'With lunch', n:'Macula pigment — eye protection'},

  // ═══════════════════════════════════════════════════════════
  // ❤️ HEART & METABOLIC
  // ═══════════════════════════════════════════════════════════
  {i:'❤️', g:'health', ar:'أوميجا 3 (EPA/DHA 2000 مغ)', en:'Omega-3 EPA/DHA (2000mg)', d:'2 capsules', t:'With lunch', n:'Triglycerides and inflammation — check the EPA+DHA number'},
  {i:'❤️', g:'health', ar:'كو Q10 يوبيكوينول (200 مغ)', en:'CoQ10 Ubiquinol (200mg)', d:'1 capsule', t:'With breakfast', n:'Needed more by anyone on a statin'},
  {i:'❤️', g:'health', ar:'ناتوكيناز (2000 FU)', en:'Nattokinase (2000 FU)', d:'1 capsule', t:'Before bed', n:'Blood flow — stop 2 weeks before surgery'},
  {i:'❤️', g:'health', ar:'بربرين (500 مغ)', en:'Berberine HCl (500mg)', d:'1 capsule', t:'With lunch', n:'Lowers glucose — do not combine with metformin without a doctor'},
  {i:'❤️', g:'health', ar:'ألفا ليبويك أسيد (600 مغ)', en:'Alpha-Lipoic Acid (600mg)', d:'1 capsule', t:'Morning', n:'Recycles antioxidants — insulin sensitivity'},
  {i:'❤️', g:'health', ar:'ريسفيراترول (250 مغ)', en:'Trans-Resveratrol (250mg)', d:'1 capsule', t:'Morning', n:'SIRT1 activator — take with food containing fat'},
  {i:'❤️', g:'health', ar:'NMN (500 مغ)', en:'NMN (Nicotinamide Mononucleotide 500mg)', d:'1 capsule', t:'Morning', n:'NAD+ precursor — best taken in the morning'},

  // ═══════════════════════════════════════════════════════════
  // 🦴 JOINT, SKIN & CONNECTIVE TISSUE
  // ═══════════════════════════════════════════════════════════
  {i:'🦴', g:'recov', ar:'MSM (3غ)', en:'MSM (Methylsulfonylmethane 3g)', d:'1 scoop', t:'With breakfast', n:'Sulfur donor — joint pain and recovery'},
  {i:'🦴', g:'recov', ar:'كولاجين نوع II غير مجزأ (40 مغ)', en:'UC-II Undenatured Collagen (40mg)', d:'1 capsule', t:'Before bed', n:'Very small dose — knee cartilage'},
  {i:'🦴', g:'recov', ar:'حمض الهيالورونيك (150 مغ)', en:'Hyaluronic Acid (150mg)', d:'1 capsule', t:'With breakfast', n:'Joint fluid and skin hydration'},
  {i:'🦴', g:'recov', ar:'بوسويليا سيراتا (100 مغ)', en:'Boswellia Serrata (100mg)', d:'1 capsule', t:'With lunch', n:'Joint pain without stomach irritation'},
  {i:'🦴', g:'recov', ar:'كركومين (500 مغ)', en:'Curcumin (500mg)', d:'1 capsule', t:'With lunch', n:'Needs piperine or a phytosome form for absorption'},
  {i:'🦴', g:'recov', ar:'زنجبيل مستخلص (500 مغ)', en:'Ginger Extract (500mg)', d:'1 capsule', t:'With lunch', n:'Pain and nausea — mild blood thinner'},
  {i:'🦴', g:'recov', ar:'كولاجين بودرة + فيتامين C (10غ)', en:'Collagen Peptides + Vitamin C (10g)', d:'1 scoop', t:'Morning', n:'Vitamin C is required to build new collagen'},

  // ═══════════════════════════════════════════════════════════
  // 💪 PERFORMANCE
  // ═══════════════════════════════════════════════════════════
  {i:'💪', g:'perf', ar:'تاورين (2غ)', en:'Taurine (2g)', d:'1 scoop', t:'Pre-workout', n:'Cell swelling, cramps, endurance'},
  {i:'💪', g:'perf', ar:'بيتين أنهيدروس (2.5غ)', en:'Betaine Anhydrous (2.5g)', d:'1 scoop', t:'Pre-workout', n:'Power output and hydration inside the cell'},
  {i:'💪', g:'perf', ar:'HMB (3غ)', en:'HMB (Calcium HMB 3g)', d:'1 scoop', t:'Post-workout', n:'Mainly for a calorie deficit or a beginner'},
  {i:'💪', g:'perf', ar:'نترات البنجر (400 مغ)', en:'Beetroot Nitrate Extract (400mg)', d:'1 capsule', t:'Pre-workout', n:'Widens blood vessels — endurance and pump'},
  {i:'💪', g:'perf', ar:'كورديسيبس (1000 مغ)', en:'Cordyceps Militaris (1000mg)', d:'1 capsule', t:'Morning', n:'Oxygen use and endurance — take daily'},
  {i:'💪', g:'perf', ar:'جينسنغ باناكس (200 مغ)', en:'Panax Ginseng (200mg)', d:'1 capsule', t:'Morning', n:'Energy and focus — not near bedtime'},
  {i:'💪', g:'perf', ar:'بياض بيض مجفف (30غ)', en:'Dried Egg White Powder (30g)', d:'1 scoop', t:'Post-workout', n:'Very high protein, no fat, no lactose'},
  {i:'💪', g:'perf', ar:'مالتوديكسترين (30غ)', en:'Maltodextrin (30g)', d:'1 scoop', t:'Post-workout', n:'Fast carbs — use only around hard training'},
  {i:'💪', g:'perf', ar:'وجبة بديلة (كولونة 400 سعرة)', en:'Meal Replacement Shake (400 kcal)', d:'1 serving', t:'Between meals', n:'For a missed meal, not for every meal'},
  {i:'💪', g:'perf', ar:'ماء جوز الهند (250مل)', en:'Coconut Water (250ml)', d:'1 bottle', t:'During workout', n:'Natural potassium — light and easy to drink'},
  {i:'💪', g:'perf', ar:'ملح الهيمالايا (1غ)', en:'Himalayan Salt (1g)', d:'1 pinch', t:'Pre-workout', n:'Sodium for heavy sweaters — add to your water'},
  {i:'💪', g:'perf', ar:'كرياتين مونوهيدرات (جرعة تحميل 20غ)', en:'Creatine Loading (20g per day)', d:'4 x 5g', t:'Daily', n:'Optional 5-day phase — then 5g daily'},

  // ═══════════════════════════════════════════════════════════
  // 🌙 SLEEP & RELAXATION
  // ═══════════════════════════════════════════════════════════
  {i:'🌙', g:'recov', ar:'ميلاتونين ممتد الإطلاق (5 مغ)', en:'Extended-Release Melatonin (5mg)', d:'1 tablet', t:'Before bed', n:'For waking at night — releases over 6-8 hours'},
  {i:'🌙', g:'recov', ar:'جليسين (3غ)', en:'Glycine (3g)', d:'1 scoop', t:'Before bed', n:'Lowers core temperature — deeper sleep'},
  {i:'🌙', g:'recov', ar:'إل-ثيانين (200 مغ)', en:'L-Theanine (200mg)', d:'1 capsule', t:'Before bed', n:'Calm without sedation — also pairs with caffeine'},
  {i:'🌙', g:'recov', ar:'فاليريان روت (400 مغ)', en:'Valerian Root (400mg)', d:'1 capsule', t:'Before bed', n:'May leave morning grogginess — test it first'},
  {i:'🌙', g:'recov', ar:'باسيفلورا (500 مغ)', en:'Passionflower (500mg)', d:'1 capsule', t:'Before bed', n:'Gentle relaxant for anxiety and sleep'},
  {i:'🌙', g:'recov', ar:'بابونج مستخلص (400 مغ)', en:'Chamomile Extract (400mg)', d:'1 capsule', t:'Before bed', n:'Mild and safe — good with magnesium'},
  {i:'🌙', g:'recov', ar:'5-HTP (100 مغ)', en:'5-HTP (100mg)', d:'1 capsule', t:'Before bed', n:'Never combine with SSRI or SNRI medicine'},
  {i:'🌙', g:'recov', ar:'إل-تريبتوفان (1غ)', en:'L-Tryptophan (1g)', d:'1 capsule', t:'Before bed', n:'Safer than 5-HTP — serotonin and melatonin'},

  // ═══════════════════════════════════════════════════════════
  // 🧠 COGNITIVE & FOCUS
  // ═══════════════════════════════════════════════════════════
  {i:'🧠', g:'cog', ar:'ألفا-GPC (300 مغ)', en:'Alpha-GPC (300mg)', d:'1 capsule', t:'Pre-workout', n:'Choline for focus and power output'},
  {i:'🧠', g:'cog', ar:'سيتيكولين (250 مغ)', en:'Citicoline (CDP-Choline 250mg)', d:'1 capsule', t:'Morning', n:'Focus and memory — protects the brain'},
  {i:'🧠', g:'cog', ar:'فطر عرف الأسد (1000 مغ)', en:'Lions Mane Mushroom (1000mg)', d:'1 capsule', t:'Morning', n:'Supports nerve growth factor — 8 weeks or more'},
  {i:'🧠', g:'cog', ar:'فوسفاتيديل سيرين (300 مغ)', en:'Phosphatidylserine (300mg)', d:'1 capsule', t:'Morning', n:'Lowers cortisol after training, helps memory'},
  {i:'🧠', g:'cog', ar:'جينكو بيلوبا (120 مغ)', en:'Ginkgo Biloba (120mg)', d:'1 capsule', t:'Morning', n:'Blood flow to the brain — mild blood thinner'},
  {i:'🧠', g:'cog', ar:'باكوبا مونيري (300 مغ)', en:'Bacopa Monnieri (300mg)', d:'1 capsule', t:'With lunch', n:'Memory — needs 8-12 weeks of daily use'},
  {i:'🧠', g:'cog', ar:'أسيتيل-L-كارنيتين (1غ)', en:'Acetyl-L-Carnitine (1g)', d:'1 capsule', t:'Morning', n:'Brain energy and mood'},
  {i:'🧠', g:'cog', ar:'PQQ (20 مغ)', en:'PQQ (Pyrroloquinoline Quinone 20mg)', d:'1 capsule', t:'Morning', n:'Builds new mitochondria'},

  // ═══════════════════════════════════════════════════════════
  // 🔥 FAT LOSS
  // ═══════════════════════════════════════════════════════════
  {i:'🔥', g:'fat', ar:'فوكوكسانثين (500 مغ)', en:'Fucoxanthin (500mg)', d:'1 capsule', t:'With breakfast', n:'Small effect — only with a calorie deficit'},
  {i:'🔥', g:'fat', ar:'مستخلص الفلفل الحار (كابسايسين)', en:'Cayenne Extract (Capsaicin)', d:'1 capsule', t:'With breakfast', n:'Raises calorie burn a little — can upset the stomach'},
  {i:'🔥', g:'fat', ar:'إل-كارنيتين (2غ)', en:'L-Carnitine L-Tartrate (2g)', d:'1 scoop', t:'Pre-workout', n:'Works better when carbs are in the diet'},
  {i:'🔥', g:'fat', ar:'سيليوم هاسك (5غ)', en:'Psyllium Husk (5g)', d:'1 scoop', t:'Before bed', n:'Fiber for appetite control — drink more water'},
  {i:'🔥', g:'fat', ar:'كافيين 200 مغ + ثيانين 400 مغ', en:'Caffeine 200mg + Theanine 400mg', d:'1 capsule', t:'Morning', n:'Focus without the crash — no late doses'},

];
