// Starter samples for the dashboard and the four working tools.
// Calculator numbers are illustrative only; they are not farm recommendations.
window.KISAN_SATHI_DATA = {
  features: [
    { id: "seeding", icon: "🌱", en: "Seeding", hi: "बीज की मात्रा", enHint: "Beej ki matra", hiHint: "Seeding" },
    { id: "fertilizer", icon: "🪴", en: "Fertilizer", hi: "खाद कैलकुलेटर", enHint: "Khaad calculator", hiHint: "Fertilizer" },
    { id: "irrigation", icon: "💧", en: "Irrigation", hi: "पानी कब दें", enHint: "Paani kab dein", hiHint: "Irrigation" },
    { id: "crop-advisor", icon: "🌾", en: "Crop Advisor", hi: "कौन-सी फसल लगाएँ", enHint: "Konsi fasal lagayein", hiHint: "Crop Advisor" },
    { id: "disease-doctor", icon: "🩺", en: "Disease Doctor", hi: "बीमारी की पहचान", enHint: "Bimari ki pehchan", hiHint: "Disease Doctor" },
    { id: "shops-kvk", icon: "📍", en: "Shops & KVK", hi: "दुकान का पता", enHint: "Dukan ka address", hiHint: "Shops & KVK" },
    { id: "mandi-rates", icon: "📊", en: "Mandi Rates", hi: "मंडी के भाव", enHint: "Mandi ke bhav", hiHint: "Mandi Rates" },
    { id: "govt-schemes", icon: "🏛️", en: "Govt Schemes", hi: "योजनाओं की जानकारी", enHint: "Yojanaon ki jaankari", hiHint: "Govt Schemes" },
    { id: "power-cut", icon: "⚡", en: "Power Cut", hi: "बिजली कटौती", enHint: "Bijli katouti", hiHint: "Power Cut" },
    { id: "weather", icon: "🌦️", en: "Weather", hi: "मौसम की जानकारी", enHint: "Mausam ki jaankari", hiHint: "Weather" }
  ],
  diseaseSymptoms: [
    { id: "yellowing", en: "Yellowing leaves", hi: "पत्ते पीले पड़ना" },
    { id: "spots", en: "Spots / rust on leaves", hi: "पत्ते पर धब्बे या रस्ट" },
    { id: "powder", en: "White powder coating", hi: "सफेद पाउडर जैसा जमाव" },
    { id: "chewing", en: "Holes / chewed leaves / insects", hi: "छेद या कीड़ों का नुकसान" },
    { id: "wilting", en: "Wilting / drying plant", hi: "पौधा मुरझाना या सूखना" },
    { id: "rot", en: "Root / stem rot", hi: "जड़ या तना गलना" }
  ],
  // These are broad learning references, not crop diagnoses or treatment prescriptions.
  diseaseGuidance: [
    {
      symptom: "yellowing",
      crops: ["wheat", "maize", "gram", "soybean"],
      possibleIssues: {
        en: ["Nutrient imbalance, water stress, or normal leaf aging can cause yellowing."],
        hi: ["पोषक तत्वों का असंतुलन, पानी की कमी-ज्यादती या पुराने पत्तों का पीला होना कारण हो सकता है।"]
      },
      urgency: "medium",
      care: {
        en: ["Check whether yellowing affects a few older leaves or many plants.", "Check soil moisture and drainage; avoid changing fertilizer until the cause is clearer.", "Take a clear photo and ask a local agriculture expert if it spreads."],
        hi: ["देखें कि पीलापन कुछ पुराने पत्तों में है या कई पौधों में।", "मिट्टी की नमी और जल निकासी जाँचें; कारण समझे बिना खाद न बदलें।", "समस्या फैलने पर साफ़ फोटो लेकर स्थानीय कृषि विशेषज्ञ से पूछें।"]
      }
    },
    {
      symptom: "spots",
      crops: ["wheat", "maize", "gram", "soybean"],
      possibleIssues: {
        en: ["Leaf spot or rust-like disease is possible; weather, nutrient, or other damage can look similar."],
        hi: ["पत्ती के धब्बे या रस्ट जैसी बीमारी संभव है; मौसम, पोषण या दूसरी क्षति भी ऐसी दिख सकती है।"]
      },
      urgency: "medium",
      care: {
        en: ["Look at both sides of leaves and note how quickly new spots appear.", "Avoid handling plants when leaves are wet and clean tools after use.", "If spots spread, show affected leaves to a KVK or agriculture expert."],
        hi: ["पत्तों के दोनों तरफ़ देखें और ध्यान दें कि नए धब्बे कितनी तेज़ी से बनते हैं।", "गीले पौधों को छूने से बचें और औज़ार इस्तेमाल के बाद साफ़ करें।", "धब्बे फैलें तो प्रभावित पत्ते KVK या कृषि विशेषज्ञ को दिखाएँ।"]
      }
    },
    {
      symptom: "powder",
      crops: ["wheat", "maize", "gram", "soybean"],
      possibleIssues: {
        en: ["A powdery mildew-like growth is one possibility; confirm that the coating is not dust or residue."],
        hi: ["पाउडरी मिल्ड्यू जैसा जमाव एक संभावना है; पहले जाँचें कि यह धूल या कोई अवशेष तो नहीं।"]
      },
      urgency: "medium",
      care: {
        en: ["Check whether the coating can be seen on new leaves and on both leaf surfaces.", "Keep the crop well ventilated and avoid unnecessary wetting of leaves.", "Ask a local expert to confirm the cause before choosing any treatment."],
        hi: ["देखें कि जमाव नई पत्तियों और पत्ते की दोनों सतहों पर है या नहीं।", "हवा का आवागमन बना रहने दें और पत्तों को बिना ज़रूरत गीला न करें।", "कोई उपचार चुनने से पहले स्थानीय विशेषज्ञ से कारण पक्का करें।"]
      }
    },
    {
      symptom: "chewing",
      crops: ["wheat", "maize", "gram", "soybean"],
      possibleIssues: {
        en: ["Chewing insects or caterpillars may be present; hail or other physical damage can also make holes."],
        hi: ["पत्तियाँ खाने वाले कीड़े या इल्ली हो सकती है; ओले या दूसरी भौतिक क्षति से भी छेद हो सकते हैं।"]
      },
      urgency: "low",
      care: {
        en: ["Inspect leaf undersides and nearby plants in the early morning for insects or eggs.", "For a small affected area, remove visible insects by hand if safe to do so.", "Track whether fresh damage is increasing and ask an expert if it spreads."],
        hi: ["सुबह पत्तों के नीचे और आसपास के पौधों पर कीड़े या अंडे देखें।", "कम प्रभावित हिस्से में सुरक्षित हो तो दिख रहे कीड़ों को हाथ से हटाएँ।", "नई क्षति बढ़ रही है या नहीं देखें और फैलने पर विशेषज्ञ से पूछें।"]
      }
    },
    {
      symptom: "wilting",
      crops: ["wheat", "maize", "gram", "soybean"],
      possibleIssues: {
        en: ["Heat or water stress, root injury, or a plant health problem may cause wilting."],
        hi: ["गर्मी या पानी का तनाव, जड़ की चोट या पौधे की बीमारी से मुरझाना हो सकता है।"]
      },
      urgency: "high",
      care: {
        en: ["Check soil moisture before watering; avoid both dry soil and waterlogging.", "Inspect a plant carefully for root or stem damage without disturbing the whole field.", "If many plants wilt suddenly, contact a KVK or agriculture expert promptly."],
        hi: ["पानी देने से पहले मिट्टी की नमी जाँचें; सूखी मिट्टी और जलभराव दोनों से बचें।", "पूरे खेत को छेड़े बिना एक पौधे की जड़ या तने की क्षति ध्यान से देखें।", "कई पौधे अचानक मुरझाएँ तो जल्दी KVK या कृषि विशेषज्ञ से संपर्क करें।"]
      }
    },
    {
      symptom: "rot",
      crops: ["wheat", "maize", "gram", "soybean"],
      possibleIssues: {
        en: ["Root or stem rot is possible, especially with excess moisture; other injuries can look similar."],
        hi: ["खासकर अधिक नमी में जड़ या तना गलना संभव है; दूसरी चोटें भी ऐसी दिख सकती हैं।"]
      },
      urgency: "high",
      care: {
        en: ["Check whether water is standing and improve drainage where practical.", "Avoid moving wet soil or plant debris from affected spots to healthy areas.", "Get a local expert to inspect affected plants before taking treatment steps."],
        hi: ["देखें कि कहीं पानी खड़ा तो नहीं है; जहाँ संभव हो जल निकासी सुधारें।", "प्रभावित जगह की गीली मिट्टी या पौधों का मलबा स्वस्थ हिस्से में न ले जाएँ।", "उपचार से पहले प्रभावित पौधे स्थानीय विशेषज्ञ को दिखाएँ।"]
      }
    }
  ],
  marketCrops: [
    { id: "wheat", en: "Wheat", hi: "गेहूं" },
    { id: "maize", en: "Maize", hi: "मक्का" },
    { id: "gram", en: "Gram", hi: "चना" },
    { id: "soybean", en: "Soybean", hi: "सोयाबीन" }
  ],
  // Prices and dates below are sample records, not today's live mandi prices.
  mandiRates: [
    { stateId: "rajasthan", stateEn: "Rajasthan", stateHi: "राजस्थान", districtId: "jaipur", districtEn: "Jaipur", districtHi: "जयपुर", mandiEn: "Dausa Mandi", mandiHi: "दौसा मंडी", cropId: "wheat", min: 2250, max: 2580, modal: 2440, sampleDate: "2025-12-12" },
    { stateId: "rajasthan", stateEn: "Rajasthan", stateHi: "राजस्थान", districtId: "jaipur", districtEn: "Jaipur", districtHi: "जयपुर", mandiEn: "Dausa Mandi", mandiHi: "दौसा मंडी", cropId: "gram", min: 5100, max: 5650, modal: 5380, sampleDate: "2025-12-12" },
    { stateId: "rajasthan", stateEn: "Rajasthan", stateHi: "राजस्थान", districtId: "kota", districtEn: "Kota", districtHi: "कोटा", mandiEn: "Kota Grain Market", mandiHi: "कोटा अनाज मंडी", cropId: "soybean", min: 3900, max: 4450, modal: 4200, sampleDate: "2025-12-10" },
    { stateId: "uttar-pradesh", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", districtId: "kanpur", districtEn: "Kanpur Dehat", districtHi: "कानपुर देहात", mandiEn: "Pukhrayan Mandi", mandiHi: "पुखरायां मंडी", cropId: "wheat", min: 2300, max: 2660, modal: 2510, sampleDate: "2025-12-11" },
    { stateId: "uttar-pradesh", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", districtId: "kanpur", districtEn: "Kanpur Dehat", districtHi: "कानपुर देहात", mandiEn: "Pukhrayan Mandi", mandiHi: "पुखरायां मंडी", cropId: "maize", min: 1850, max: 2200, modal: 2020, sampleDate: "2025-12-11" },
    { stateId: "uttar-pradesh", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", districtId: "agra", districtEn: "Agra", districtHi: "आगरा", mandiEn: "Agra Mandi", mandiHi: "आगरा मंडी", cropId: "gram", min: 5000, max: 5520, modal: 5260, sampleDate: "2025-12-09" },
    { stateId: "maharashtra", stateEn: "Maharashtra", stateHi: "महाराष्ट्र", districtId: "pune", districtEn: "Pune", districtHi: "पुणे", mandiEn: "Baramati APMC", mandiHi: "बारामती एपीएमसी", cropId: "soybean", min: 4000, max: 4580, modal: 4320, sampleDate: "2025-12-10" },
    { stateId: "maharashtra", stateEn: "Maharashtra", stateHi: "महाराष्ट्र", districtId: "pune", districtEn: "Pune", districtHi: "पुणे", mandiEn: "Baramati APMC", mandiHi: "बारामती एपीएमसी", cropId: "maize", min: 1900, max: 2280, modal: 2100, sampleDate: "2025-12-10" },
    { stateId: "maharashtra", stateEn: "Maharashtra", stateHi: "महाराष्ट्र", districtId: "nashik", districtEn: "Nashik", districtHi: "नासिक", mandiEn: "Lasalgaon Market", mandiHi: "लासलगाँव मंडी", cropId: "wheat", min: 2350, max: 2710, modal: 2550, sampleDate: "2025-12-08" },
    { stateId: "bihar", stateEn: "Bihar", stateHi: "बिहार", districtId: "patna", districtEn: "Patna", districtHi: "पटना", mandiEn: "Bihta Mandi", mandiHi: "बिहटा मंडी", cropId: "maize", min: 1950, max: 2320, modal: 2140, sampleDate: "2025-12-09" },
    { stateId: "bihar", stateEn: "Bihar", stateHi: "बिहार", districtId: "patna", districtEn: "Patna", districtHi: "पटना", mandiEn: "Bihta Mandi", mandiHi: "बिहटा मंडी", cropId: "wheat", min: 2280, max: 2630, modal: 2470, sampleDate: "2025-12-09" }
  ],
  schemeCategories: [
    { id: "all", en: "All schemes", hi: "सभी योजनाएँ" },
    { id: "income", en: "Income support", hi: "आर्थिक सहायता" },
    { id: "insurance", en: "Insurance", hi: "बीमा" },
    { id: "credit", en: "Credit", hi: "ऋण" },
    { id: "soil", en: "Soil health", hi: "मिट्टी की सेहत" }
  ],
  // Short summaries are only a starting point; scheme rules can change.
  schemes: [
    {
      id: "pm-kisan", category: "income",
      name: { en: "PM-KISAN", hi: "पीएम-किसान" },
      summary: { en: "Income support for eligible landholding farmer families, paid in installments under current rules.", hi: "वर्तमान नियमों के अनुसार पात्र भूमिधारक किसान परिवारों को किस्तों में आर्थिक सहायता।" },
      eligibility: { en: "Farmer families that meet the scheme rules; exclusions apply.", hi: "योजना के नियमों को पूरा करने वाले किसान परिवार; कुछ अपात्रता नियम लागू होते हैं।" },
      documents: { en: "Aadhaar, bank account details, land records, and a linked mobile number.", hi: "आधार, बैंक खाते का विवरण, भूमि रिकॉर्ड और जुड़ा हुआ मोबाइल नंबर।" }
    },
    {
      id: "pmfby", category: "insurance",
      name: { en: "Pradhan Mantri Fasal Bima Yojana (PMFBY)", hi: "प्रधानमंत्री फसल बीमा योजना (पीएमएफबीवाई)" },
      summary: { en: "Crop insurance support for notified crops and areas during eligible seasons.", hi: "अधिसूचित फसलों और क्षेत्रों के लिए पात्र मौसम में फसल बीमा सहायता।" },
      eligibility: { en: "Farmers growing a notified crop in a notified area, subject to current enrollment rules.", hi: "अधिसूचित क्षेत्र में अधिसूचित फसल उगाने वाले किसान, मौजूदा नामांकन नियमों के अधीन।" },
      documents: { en: "Aadhaar, bank details, land/tenancy proof, and sowing or crop details.", hi: "आधार, बैंक विवरण, भूमि/किरायेदारी का प्रमाण और बुवाई या फसल का विवरण।" }
    },
    {
      id: "kcc", category: "credit",
      name: { en: "Kisan Credit Card (KCC)", hi: "किसान क्रेडिट कार्ड (केसीसी)" },
      summary: { en: "Bank credit facility for eligible farmers' crop and allied activity needs.", hi: "पात्र किसानों की फसल और संबंधित गतिविधियों की ज़रूरतों के लिए बैंक ऋण सुविधा।" },
      eligibility: { en: "Farmers and eligible tenant/sharecroppers, as assessed by the lending bank.", hi: "किसान और पात्र किरायेदार/साझा किसान; अंतिम पात्रता बैंक तय करता है।" },
      documents: { en: "Identity/address proof, photographs, land or cultivation proof, and bank forms.", hi: "पहचान/पते का प्रमाण, फोटो, भूमि या खेती का प्रमाण और बैंक के फ़ॉर्म।" }
    },
    {
      id: "soil-health", category: "soil",
      name: { en: "Soil Health Card", hi: "मृदा स्वास्थ्य कार्ड" },
      summary: { en: "Soil test information and nutrient guidance to help plan balanced fertilizer use.", hi: "संतुलित खाद उपयोग की योजना के लिए मिट्टी जाँच और पोषक तत्वों की जानकारी।" },
      eligibility: { en: "Farmers can ask about soil sampling and card availability through local agriculture offices.", hi: "किसान स्थानीय कृषि कार्यालय से मिट्टी नमूने और कार्ड की उपलब्धता पूछ सकते हैं।" },
      documents: { en: "Farm or plot details and contact information; local requirements may vary.", hi: "खेत या प्लॉट का विवरण और संपर्क जानकारी; स्थानीय ज़रूरतें अलग हो सकती हैं।" }
    }
  ],
  crops: [
    { id: "wheat", en: "Wheat", hi: "गेहूं" },
    { id: "maize", en: "Maize", hi: "मक्का" },
    { id: "gram", en: "Gram", hi: "चना" },
    { id: "soybean", en: "Soybean", hi: "सोयाबीन" }
  ],
  units: [
    { id: "acre", en: "Acre", hi: "एकड़" },
    { id: "hectare", en: "Hectare", hi: "हेक्टेयर" },
    { id: "bigha", en: "Bigha", hi: "बीघा" }
  ],
  soils: [
    { id: "sandy", en: "Sandy", hi: "बलुई" },
    { id: "loam", en: "Loam", hi: "दोमट" },
    { id: "clay", en: "Clay", hi: "चिकनी" }
  ],
  // A bigha varies by region. This default is editable in the form.
  defaultBighaSquareFeet: 27225,
  squareFeetToHectares: 0.000009290304,
  seedRatesKgPerHectare: {
    wheat: { line: 100, broadcast: 125 },
    maize: { line: 20, broadcast: 25 },
    gram: { line: 80, broadcast: 100 },
    soybean: { line: 75, broadcast: 100 }
  },
  // Illustrative product amounts per hectare by crop and application stage.
  fertilizerRatesKgPerHectare: {
    wheat: {
      sowing: { urea: 50, dap: 125, npk: 0, mop: 0 },
      topDressing: { urea: 125, dap: 0, npk: 0, mop: 0 }
    },
    maize: {
      sowing: { urea: 65, dap: 125, npk: 0, mop: 0 },
      topDressing: { urea: 65, dap: 0, npk: 0, mop: 0 }
    },
    gram: {
      sowing: { urea: 20, dap: 100, npk: 0, mop: 0 },
      topDressing: { urea: 10, dap: 0, npk: 0, mop: 0 }
    },
    soybean: {
      sowing: { urea: 15, dap: 100, npk: 0, mop: 50 },
      topDressing: { urea: 0, dap: 0, npk: 0, mop: 0 }
    }
  },
  soilFertilizerFactors: { sandy: 1.05, loam: 1, clay: 0.95 },
  fertilizerProducts: [
    { id: "urea", en: "Urea", hi: "यूरिया", bagKg: 45 },
    { id: "dap", en: "DAP", hi: "डीएपी", bagKg: 50 },
    { id: "npk", en: "NPK", hi: "एनपीके", bagKg: 50 },
    { id: "mop", en: "MOP", hi: "एमओपी", bagKg: 50 }
  ],
  irrigationStages: {
    wheat: [
      { en: "Crown root initiation", hi: "जड़ बनने की शुरुआत", days: 21 },
      { en: "Tillering", hi: "फूटाव", days: 45 },
      { en: "Flowering", hi: "फूल आना", days: 70 },
      { en: "Grain filling", hi: "दाना भरना", days: 100 }
    ],
    maize: [
      { en: "Early growth", hi: "शुरुआती बढ़त", days: 20 },
      { en: "Tasseling", hi: "नर मंजरी आना", days: 50 },
      { en: "Grain filling", hi: "दाना भरना", days: 75 }
    ],
    gram: [
      { en: "Branching", hi: "शाखाएँ निकलना", days: 30 },
      { en: "Flowering and pod setting", hi: "फूल और फलियाँ बनना", days: 60 }
    ],
    soybean: [
      { en: "Vegetative growth", hi: "शाकीय बढ़त", days: 20 },
      { en: "Flowering", hi: "फूल आना", days: 45 },
      { en: "Pod filling", hi: "फलियों में दाना भरना", days: 75 }
    ]
  },
  soilIrrigationDayAdjustment: { sandy: -2, loam: 0, clay: 3 },
  advisorOptions: {
    seasons: [
      { id: "kharif", en: "Kharif", hi: "खरीफ" },
      { id: "rabi", en: "Rabi", hi: "रबी" },
      { id: "zaid", en: "Zaid", hi: "जायद" }
    ],
    water: [
      { id: "low", en: "Low", hi: "कम" },
      { id: "medium", en: "Medium", hi: "मध्यम" },
      { id: "high", en: "High", hi: "अधिक" }
    ]
  },
  advisorCrops: [
    { id: "rice", en: "Rice", hi: "धान", seasons: ["kharif"], soils: ["clay", "loam"], water: ["high"], reason: { en: "A common Kharif crop where water is available.", hi: "पानी उपलब्ध हो तो खरीफ की आम फसल।" } },
    { id: "millet", en: "Pearl millet", hi: "बाजरा", seasons: ["kharif"], soils: ["sandy"], water: ["low"], reason: { en: "Often considered for Kharif and lower-water conditions.", hi: "खरीफ और कम पानी की स्थिति में एक विकल्प।" } },
    { id: "soybean-advisor", en: "Soybean", hi: "सोयाबीन", seasons: ["kharif"], soils: ["loam", "sandy"], water: ["medium"], reason: { en: "A Kharif option for medium water availability.", hi: "मध्यम पानी उपलब्धता में खरीफ का एक विकल्प।" } },
    { id: "wheat-advisor", en: "Wheat", hi: "गेहूं", seasons: ["rabi"], soils: ["loam", "clay"], water: ["medium", "high"], reason: { en: "A common Rabi crop for loam or clay soils.", hi: "दोमट या चिकनी मिट्टी में रबी की आम फसल।" } },
    { id: "mustard", en: "Mustard", hi: "सरसों", seasons: ["rabi"], soils: ["sandy", "loam"], water: ["low", "medium"], reason: { en: "A Rabi option that can suit lower water availability.", hi: "कम पानी उपलब्धता में रबी का एक विकल्प।" } },
    { id: "chickpea", en: "Chickpea", hi: "काबुली चना", seasons: ["rabi"], soils: ["sandy", "loam"], water: ["low"], reason: { en: "A Rabi pulse option for lower-water conditions.", hi: "कम पानी की स्थिति में रबी की एक दलहनी फसल।" } },
    { id: "green-gram", en: "Green gram", hi: "मूंग", seasons: ["zaid", "kharif"], soils: ["sandy", "loam"], water: ["low", "medium"], reason: { en: "A short-season option for Zaid or Kharif.", hi: "जायद या खरीफ के लिए कम अवधि का एक विकल्प।" } },
    { id: "maize-advisor", en: "Maize", hi: "मक्का", seasons: ["kharif", "zaid"], soils: ["loam"], water: ["medium", "high"], reason: { en: "A seasonal option where medium water is available.", hi: "मध्यम पानी उपलब्ध हो तो मौसमी विकल्प।" } },
    { id: "sesame", en: "Sesame", hi: "तिल", seasons: ["zaid"], soils: ["sandy"], water: ["low"], reason: { en: "A Zaid option often suited to lower-water conditions.", hi: "कम पानी की स्थिति में जायद का एक विकल्प।" } }
  ],
  copy: {
    en: {
      eyebrow: "YOUR FARMING COMPANION",
      greeting: "Namaste, Kisan!",
      welcome: "What can we help you with today?",
      toolsLabel: "Farming tools",
      back: "Back to Home",
      sectionEyebrow: "COMING UP",
      sectionPlaceholder: "Helpful information for this feature will be available here soon.",
      footer: "Growing together, one season at a time.",
      languageButton: "हिंदी",
      languageLabel: "Switch language to Hindi"
    },
    hi: {
      eyebrow: "आपका खेती का साथी",
      greeting: "नमस्ते, किसान!",
      welcome: "आज हम आपकी कैसे मदद कर सकते हैं?",
      toolsLabel: "खेती के उपकरण",
      back: "होम पर वापस जाएँ",
      sectionEyebrow: "जल्द आ रहा है",
      sectionPlaceholder: "इस सुविधा की उपयोगी जानकारी जल्द यहाँ उपलब्ध होगी।",
      footer: "हर मौसम में, साथ-साथ आगे बढ़ें।",
      languageButton: "English",
      languageLabel: "Switch language to English"
    }
  },
  ui: {
    en: {
      seedingTitle: "Seeding Calculator",
      fertilizerTitle: "Fertilizer Calculator",
      irrigationTitle: "Irrigation Planner",
      advisorTitle: "Crop Advisor",
      calculatorEyebrow: "FARMING TOOL",
      crop: "Crop",
      area: "Land area",
      unit: "Unit",
      bighaSizeInput: "Bigha size in sq ft",
      sowingMethod: "Sowing method",
      line: "Line / seed drill",
      broadcast: "Broadcasting",
      soil: "Soil type",
      stage: "Application stage",
      sowing: "Sowing",
      topDressing: "Top-dressing",
      sowingDate: "Sowing date",
      season: "Season",
      water: "Water availability",
      low: "Low",
      medium: "Medium",
      high: "High",
      calculate: "Calculate",
      result: "Result",
      product: "Product",
      estimatedSeed: "Estimated seed needed",
      calculation: "Calculation breakdown",
      hectares: "Area in hectares",
      bighaSize: "Bigha size",
      rate: "Sample seed rate",
      method: "Sowing method",
      quantity: "Quantity",
      approxBags: "Approx. bags",
      saveResult: "Save Result",
      savedResults: "Saved Results",
      noSavedResults: "No fertilizer results saved yet.",
      deleteResult: "Delete",
      clearAllResults: "Clear All",
      dateTime: "Date & time",
      timing: "Timing",
      kg: "kg",
      bags: "bags",
      fertilizerSaveError: "Could not save this result in this browser.",
      fertilizerDeleteError: "Could not delete this result.",
      fertilizerClearError: "Could not clear saved results.",
      irrigationStage: "Critical watering stage",
      daysAfterSowing: "Days after sowing",
      estimatedDate: "Estimated watering date",
      matches: "Top 3 matching crops",
      note: "Demo data — please confirm actual seed, fertilizer, and irrigation amounts with your nearest KVK, Soil Health Card, or agricultural expert.",
      errorArea: "Please enter a land area greater than zero.",
      errorBigha: "Please enter a Bigha size greater than zero.",
      errorDate: "Please choose a sowing date.",
      unitAcre: "acres",
      unitHectare: "hectares",
      unitBigha: "bighas",
      perHectare: "kg / hectare",
      shopsTitle: "Shops & KVK",
      mandiTitle: "Mandi Rates",
      schemesTitle: "Government Schemes",
      powerTitle: "Power Cut Tracker",
      weatherTitle: "Weather",
      diseaseTitle: "Disease Doctor",
      toolEyebrow: "FARMING INFORMATION",
      diseaseCrop: "Crop",
      photoUpload: "Optional crop / leaf photo",
      photoNote: "The photo stays on this device until you select Ask AI. It is resized for a smaller secure upload.",
      photoPreviewAlt: "Local crop or leaf photo preview",
      removePhoto: "Remove Photo",
      chooseSymptoms: "Choose one or more symptoms",
      checkSymptoms: "Check Symptoms",
      askAi: "Ask AI",
      askingAi: "Asking AI...",
      aiResult: "AI-assisted possibilities",
      aiUnavailable: "AI guidance is unavailable. The offline symptom checklist is still available.",
      photoCompressionError: "Could not prepare the photo. Try another image.",
      resetDisease: "Reset",
      errorSymptoms: "Please choose at least one symptom.",
      errorPhoto: "Please choose an image file.",
      diseasePossibilities: "Sample possibilities — not a confirmed diagnosis",
      urgency: "Urgency",
      urgencyLow: "Low check",
      urgencyMedium: "Medium check",
      urgencyHigh: "High check",
      possibleIssues: "Possible common issues",
      safeCare: "Safe general field care",
      noDiseaseGuidance: "No sample guidance matched. Please ask a local agriculture expert.",
      diseaseWarning: "Demo guide — before spraying any pesticide, confirm with your nearest Krishi Vigyan Kendra (KVK), Kisan Call Center, or local agriculture expert.",
      shopLocation: "Village, district, or pincode",
      shopLocationPlaceholder: "e.g. Rampur, Sitapur or 261001",
      mapKrishiSeva: "Krishi Seva Kendra near",
      mapSeedShop: "Seed and Fertilizer shop near",
      mapKvk: "Krishi Vigyan Kendra near",
      loadNearbyShops: "Load Nearby Shops",
      loadingNearbyShops: "Loading nearby shops...",
      nearbyShops: "Nearby Shops & KVK",
      noNearbyShops: "No nearby places found.",
      openInMaps: "Open in Maps",
      rating: "Rating",
      nearbyShopsError: "Nearby shop results could not be loaded.",
      errorLocation: "Please enter a village, district, or pincode first.",
      sampleBadge: "Sample Data - Verify Live",
      state: "State",
      district: "District",
      marketCrop: "Crop",
      minRate: "Min (Rs/quintal)",
      maxRate: "Max (Rs/quintal)",
      modalRate: "Modal (Rs/quintal)",
      sampleDate: "Sample date",
      noMarketRates: "No sample rates match these filters.",
      searchSchemes: "Search schemes",
      schemeSearchPlaceholder: "Search by scheme name or topic",
      schemeCategory: "Scheme type",
      schemeSummary: "About",
      schemeEligibility: "Basic eligibility",
      schemeDocuments: "Common documents",
      officialPortalNote: "Rules can change. Check the latest details and apply only through official .gov.in portals.",
      noSchemes: "No schemes match your search.",
      powerLocation: "Village or feeder name",
      powerLocationPlaceholder: "Enter village or feeder",
      powerOn: "Light Aayi / Power ON",
      powerOff: "Light Gayi / Power OFF",
      powerHistory: "Recent history",
      clearHistory: "Clear History",
      emptyPowerHistory: "No power updates saved yet.",
      powerDemoNote: "Demo mode: these reports are saved only in this phone/laptop browser; other farmers cannot see them live.",
      powerStorageError: "Could not read saved power history in this browser.",
      powerSaveError: "Could not save this update in this browser. Check browser storage settings and try again.",
      powerClearError: "Could not clear saved history in this browser.",
      weatherLocation: "City, district, or village",
      weatherLocationPlaceholder: "Enter a place name",
      weatherEmptyLocation: "Please enter a city, district, or village name first.",
      checkWeather: "Check Weather",
      weatherLoading: "Checking weather…",
      temperature: "Temperature",
      rainProbability: "Highest rain chance today",
      currentPrecipitation: "Current precipitation",
      windSpeed: "Wind speed",
      sprayAlert: "Spray Alert",
      avoidSpray: "Avoid Spray — rain chance or wind is high.",
      generallySuitable: "Generally Suitable — verify field conditions.",
      sprayConditionNote: "This simple alert uses forecast values only. Check local field conditions before spraying.",
      weatherNotFound: "We could not find that place. Try a nearby town, district, or a more specific name.",
      weatherUnavailable: "Weather could not be loaded. Check your internet connection and try again.",
      weatherNoData: "Weather data is not available for this place right now."
    },
    hi: {
      seedingTitle: "बीज की मात्रा का कैलकुलेटर",
      fertilizerTitle: "खाद कैलकुलेटर",
      irrigationTitle: "सिंचाई की योजना",
      advisorTitle: "फसल सलाहकार",
      calculatorEyebrow: "खेती का उपयोगी टूल",
      crop: "फसल",
      area: "ज़मीन का क्षेत्रफल",
      unit: "इकाई",
      bighaSizeInput: "एक बीघा का क्षेत्रफल (वर्ग फुट)",
      sowingMethod: "बुवाई का तरीका",
      line: "कतार / सीड ड्रिल",
      broadcast: "छिटकवाँ बुवाई",
      soil: "मिट्टी का प्रकार",
      stage: "खाद डालने का समय",
      sowing: "बुवाई",
      topDressing: "टॉप ड्रेसिंग",
      sowingDate: "बुवाई की तारीख",
      season: "मौसम",
      water: "पानी की उपलब्धता",
      low: "कम",
      medium: "मध्यम",
      high: "अधिक",
      calculate: "गणना करें",
      result: "नतीजा",
      product: "खाद",
      estimatedSeed: "अनुमानित बीज की मात्रा",
      calculation: "गणना का विवरण",
      hectares: "हेक्टेयर में क्षेत्रफल",
      bighaSize: "एक बीघा का क्षेत्रफल",
      rate: "नमूना बीज दर",
      method: "बुवाई का तरीका",
      quantity: "मात्रा",
      approxBags: "लगभग बोरी",
      saveResult: "नतीजा सेव करें",
      savedResults: "सेव किए नतीजे",
      noSavedResults: "अभी कोई खाद कैलकुलेटर नतीजा सेव नहीं है।",
      deleteResult: "हटाएँ",
      clearAllResults: "सभी हटाएँ",
      dateTime: "तारीख और समय",
      timing: "खाद डालने का समय",
      kg: "किग्रा",
      bags: "बोरियाँ",
      fertilizerSaveError: "यह नतीजा इस ब्राउज़र में सेव नहीं हो सका।",
      fertilizerDeleteError: "यह नतीजा हटाया नहीं जा सका।",
      fertilizerClearError: "सेव किए नतीजे हटाए नहीं जा सके।",
      irrigationStage: "सिंचाई की अहम अवस्था",
      daysAfterSowing: "बुवाई के बाद दिन",
      estimatedDate: "अनुमानित सिंचाई तारीख",
      matches: "सबसे मिलती-जुलती 3 फसलें",
      note: "Demo data — asli seed, khaad aur sinchai ki matra apne nazdeeki KVK, Soil Health Card ya krishi expert se confirm karein.",
      errorArea: "कृपया ज़मीन का क्षेत्रफल शून्य से अधिक दर्ज करें।",
      errorBigha: "कृपया बीघा का क्षेत्रफल शून्य से अधिक दर्ज करें।",
      errorDate: "कृपया बुवाई की तारीख चुनें।",
      unitAcre: "एकड़",
      unitHectare: "हेक्टेयर",
      unitBigha: "बीघा",
      perHectare: "किलो / हेक्टेयर",
      shopsTitle: "दुकान और KVK",
      mandiTitle: "मंडी के भाव",
      schemesTitle: "सरकारी योजनाएँ",
      powerTitle: "बिजली कटौती ट्रैकर",
      weatherTitle: "मौसम",
      diseaseTitle: "बीमारी की पहचान",
      toolEyebrow: "खेती की जानकारी",
      diseaseCrop: "फसल",
      photoUpload: "फसल / पत्ते की वैकल्पिक फोटो",
      photoNote: "फोटो Ask AI चुनने तक इस डिवाइस पर रहती है। छोटे सुरक्षित अपलोड के लिए इसका आकार बदला जाता है।",
      photoPreviewAlt: "फसल या पत्ते की स्थानीय फोटो का प्रीव्यू",
      removePhoto: "फोटो हटाएँ",
      chooseSymptoms: "एक या अधिक लक्षण चुनें",
      checkSymptoms: "लक्षण जाँचें",
      askAi: "AI से पूछें",
      askingAi: "AI से जवाब लिया जा रहा है...",
      aiResult: "AI सहायता से संभावनाएँ",
      aiUnavailable: "AI जानकारी उपलब्ध नहीं है। ऑफ़लाइन लक्षण जाँच अभी भी उपयोग की जा सकती है।",
      photoCompressionError: "फोटो तैयार नहीं हो सकी। कोई दूसरी इमेज चुनें।",
      resetDisease: "रीसेट करें",
      errorSymptoms: "कृपया कम से कम एक लक्षण चुनें।",
      errorPhoto: "कृपया इमेज फ़ाइल चुनें।",
      diseasePossibilities: "नमूना संभावनाएँ — पक्की पहचान नहीं",
      urgency: "तत्काल ध्यान",
      urgencyLow: "कम जाँच",
      urgencyMedium: "मध्यम जाँच",
      urgencyHigh: "जल्दी जाँच",
      possibleIssues: "संभावित आम समस्याएँ",
      safeCare: "खेत की सुरक्षित सामान्य देखभाल",
      noDiseaseGuidance: "मिलती-जुलती नमूना जानकारी नहीं मिली। स्थानीय कृषि विशेषज्ञ से पूछें।",
      diseaseWarning: "Demo guide — dawai chhidakne se pehle nazdeeki Krishi Vigyan Kendra (KVK), Kisan Call Center, ya local krishi visheshagya se zaroor confirm karein.",
      shopLocation: "गाँव, ज़िला या पिनकोड",
      shopLocationPlaceholder: "जैसे रामपुर, सीतापुर या 261001",
      mapKrishiSeva: "कृषि सेवा केंद्र — आसपास",
      mapSeedShop: "बीज और खाद की दुकान — आसपास",
      mapKvk: "कृषि विज्ञान केंद्र — आसपास",
      loadNearbyShops: "आस-पास की दुकानें लोड करें",
      loadingNearbyShops: "आस-पास की दुकानें लोड हो रही हैं...",
      nearbyShops: "आस-पास की दुकानें और KVK",
      noNearbyShops: "आस-पास कोई जगह नहीं मिली।",
      openInMaps: "Maps में खोलें",
      rating: "रेटिंग",
      nearbyShopsError: "आस-पास की दुकानों की जानकारी लोड नहीं हो सकी।",
      errorLocation: "पहले गाँव, ज़िला या पिनकोड दर्ज करें।",
      sampleBadge: "नमूना भाव - लाइव भाव जाँचें",
      state: "राज्य",
      district: "ज़िला",
      marketCrop: "फसल",
      minRate: "न्यूनतम (रु./क्विंटल)",
      maxRate: "अधिकतम (रु./क्विंटल)",
      modalRate: "मॉडल (रु./क्विंटल)",
      sampleDate: "नमूना तारीख",
      noMarketRates: "इन फ़िल्टर के लिए नमूना भाव उपलब्ध नहीं हैं।",
      searchSchemes: "योजनाएँ खोजें",
      schemeSearchPlaceholder: "योजना के नाम या विषय से खोजें",
      schemeCategory: "योजना का प्रकार",
      schemeSummary: "जानकारी",
      schemeEligibility: "मूल पात्रता",
      schemeDocuments: "आमतौर पर ज़रूरी दस्तावेज़",
      officialPortalNote: "नियम बदल सकते हैं। नई जानकारी जाँचें और केवल आधिकारिक .gov.in पोर्टल से आवेदन करें।",
      noSchemes: "आपकी खोज से मिलती कोई योजना नहीं मिली।",
      powerLocation: "गाँव या फीडर का नाम",
      powerLocationPlaceholder: "गाँव या फीडर दर्ज करें",
      powerOn: "बिजली आई / चालू",
      powerOff: "बिजली गई / बंद",
      powerHistory: "हाल की जानकारी",
      clearHistory: "इतिहास मिटाएँ",
      emptyPowerHistory: "अभी तक बिजली की कोई जानकारी सेव नहीं है।",
      powerDemoNote: "Demo mode: yeh report abhi sirf is phone/laptop browser mein save hoti hai, doosre kisanon ko live nahi dikhti.",
      powerStorageError: "इस ब्राउज़र में सेव बिजली इतिहास पढ़ा नहीं जा सका।",
      powerSaveError: "इस ब्राउज़र में जानकारी सेव नहीं हुई। ब्राउज़र स्टोरेज सेटिंग जाँचकर फिर कोशिश करें।",
      powerClearError: "इस ब्राउज़र में सेव इतिहास मिटाया नहीं जा सका।",
      weatherLocation: "शहर, ज़िला या गाँव",
      weatherLocationPlaceholder: "जगह का नाम दर्ज करें",
      weatherEmptyLocation: "पहले शहर, ज़िले या गाँव का नाम दर्ज करें।",
      checkWeather: "मौसम देखें",
      weatherLoading: "मौसम देखा जा रहा है…",
      temperature: "तापमान",
      rainProbability: "आज बारिश की सबसे अधिक संभावना",
      currentPrecipitation: "अभी वर्षा",
      windSpeed: "हवा की गति",
      sprayAlert: "दवा छिड़काव चेतावनी",
      avoidSpray: "छिड़काव से बचें — बारिश की संभावना या हवा तेज़ है।",
      generallySuitable: "आम तौर पर ठीक — खेत की स्थिति ज़रूर जाँचें।",
      sprayConditionNote: "यह साधारण चेतावनी केवल मौसम पूर्वानुमान पर आधारित है। छिड़काव से पहले खेत की स्थिति जाँचें।",
      weatherNotFound: "यह जगह नहीं मिली। पास के शहर, ज़िले या थोड़ा विस्तृत नाम से कोशिश करें।",
      weatherUnavailable: "मौसम की जानकारी नहीं मिली। इंटरनेट कनेक्शन जाँचकर फिर कोशिश करें।",
      weatherNoData: "इस जगह के लिए अभी मौसम की जानकारी उपलब्ध नहीं है।"
    }
  }
};
