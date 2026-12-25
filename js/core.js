"use strict";
/* Taro BD core: data + pure logic. Works in browser (window.TaroCore) and Node (module.exports). */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.TaroCore = api;
})(typeof self !== "undefined" ? self : this, function () {

  const FACTS = [
    { id: "identity", icon: "🌿",
      en: { t: "One plant, many kachus", b: "Taro is Colocasia esculenta (family Araceae), called kachu/kochu in Bangla. Bangladeshi farmers grow seven types — man, pani, mura, lati, shak, ol-type and mukhi kachu — and mukhi (cormel type) plus pani (stolon type) are the two big commercial ones." },
      bn: { t: "এক গাছ, নানা কচু", b: "কচু হলো Colocasia esculenta (Araceae পরিবার)। বাংলাদেশে সাত ধরনের কচু চাষ হয় — মান, পানি, মুরা, লতি, শাক, ওল-ধরনের ও মুখী কচু। এর মধ্যে মুখী (কন্দের গুচ্ছ) ও পানি (লতির) কচুই বাণিজ্যিকভাবে সবচেয়ে বড়।" },
      src: "IJSES 5(5), 2021 (Latiraj kachu, Joypurhat)" },
    { id: "national", icon: "📊",
      en: { t: "Mukhi kachu in national numbers", b: "BBS Yearbook of Agricultural Statistics 2025 (Table 2.1.1): mukhi kachu covered about 25 thousand acres in 2024-25, yielding 5,360 kg per acre for 134 thousand tonnes — up slightly from 132 thousand tonnes in 2022-23. That is roughly 13.2 tonnes per hectare as a national average." },
      bn: { t: "জাতীয় হিসেবে মুখী কচু", b: "বিবিএস কৃষি পরিসংখ্যান বর্ষপঞ্জি ২০২৫ (সারণি ২.১.১): ২০২৪-২৫ সালে মুখী কচু ছিল প্রায় ২৫ হাজার একরে, ফলন একরপ্রতি ৫,৩৬০ কেজি, মোট ১ লাখ ৩৪ হাজার টন — ২০২২-২৩ সালের ১ লাখ ৩২ হাজার টন থেকে সামান্য বেশি। জাতীয় গড়ে এটি হেক্টরপ্রতি প্রায় ১৩.২ টন।" },
      src: "BBS Yearbook 2025 via Agro News Today" },
    { id: "latiraj", icon: "💧",
      en: { t: "Latiraj: the flood-season earner", b: "Latiraj is BARI Panikachu-1, an improved pani kachu grown for its stolons (loti). It grows on plain wet land and seasonally flooded land and survives a period under water, so it earns during the flood months when other vegetables fail. BARI reports stolon yields around 23-24 t/ha; a Joypurhat farmer study averaged 20 t/ha of stolon." },
      bn: { t: "লতিরাজ: বন্যার মৌসুমের আয়", b: "লতিরাজ হলো বারি পানিকচু-১, লতির জন্য উন্নত পানি কচু। এটি ভেজা সমতল ও মৌসুমি প্লাবিত জমিতে জন্মে এবং কিছুদিন পানির নিচে বাঁচে, তাই বন্যার মাসে অন্য সবজি না হলেও এটি আয় দেয়। বারির হিসাবে লতির ফলন হেক্টরপ্রতি প্রায় ২৩-২৪ টন; জয়পুরহাটের কৃষক-গবেষণায় গড়ে ২০ টন পাওয়া গেছে।" },
      src: "FAO TECA technology 5750; IJSES 2021" },
    { id: "season", icon: "🗓️",
      en: { t: "Kharif crop, lean-season hero", b: "Mukhi kachu is a kharif crop: BARI trials at Joydebpur, Jamalpur and Ishurdi planted seed cormels between 11-30 March and harvested from late August to December. It matters most in August-October, when other vegetables are scarce in the market. Hill growers in Khagrachhari plant with the mid-April rain and start lifting in early September." },
      bn: { t: "খরিফ ফসল, অফ-সিজনের ভরসা", b: "মুখী কচু খরিফ মৌসুমের ফসল: জয়দেবপুর, জামালপুর ও ঈশ্বরদীতে বারির পরীক্ষায় ১১-৩০ মার্চ বীজ-কন্দ লাগিয়ে আগস্টের শেষ থেকে ডিসেম্বর পর্যন্ত তোলা হয়েছে। আগস্ট-অক্টোবরে বাজারে অন্য সবজি কম থাকলে এর কদর সবচেয়ে বেশি। খাগড়াছড়ির পাহাড়ি চাষিরা এপ্রিলের মাঝামাঝি বৃষ্টিতে লাগিয়ে সেপ্টেম্বরের শুরুতে তোলা শুরু করেন।" },
      src: "Bangladesh J. Agril. Res. 2016 via Agro News Today" },
    { id: "varieties", icon: "🧬",
      en: { t: "Named varieties to ask for", b: "For mukhi kachu the BARC Fertilizer Recommendation Guide 2024 names Bilasi, BARI Mukhikachu-2 and BARI Mukhikachu-3; BAMIS also lists BARI Mukhikachu-1. Bilashi dates to 1988 and BARI Mukhikachu-2 to 2013 on the BSMRAU release list. Buy seed cormels from a source your Upazila Agriculture Office can vouch for." },
      bn: { t: "নাম জানা জাতগুলো", b: "মুখী কচুর জন্য বার্কের সার সুপারিশ গাইড ২০২৪-এ আছে বিলাসী, বারি মুখীকচু-২ ও বারি মুখীকচু-৩; বামিসে বারি মুখীকচু-১-ও আছে। বশেমুরকৃবির তালিকায় বিলাশী ১৯৮৮ ও বারি মুখীকচু-২ ২০১৩ সালের। বীজ-কন্দ কিনুন উপজেলা কৃষি অফিসের ভরসা করা উৎস থেকে।" },
      src: "BARC FRG 2024; BAMIS; BSMRAU list via Agro News Today" },
    { id: "planting", icon: "🌱",
      en: { t: "How latiraj is planted", b: "FAO's Bangladesh practice note: silty or clay loam, land tilled 3-4 times, early crop sown in October in lines 36 cm apart with 5 cm between plants — about 38,000 planting pieces per hectare. Cow dung around 2,500 kg per bigha (1,330 m²) goes in at sowing, with urea, TSP and MoP as the note lists." },
      bn: { t: "লতিরাজ লাগানোর নিয়ম", b: "বাংলাদেশের জন্য FAO-র অনুশীলন-নোট: পলি বা এঁটেল দোআঁশ মাটি, জমি ৩-৪ বার চাষ, আগাম ফসল অক্টোবরে সারিতে — সারি ৩৬ সেমি দূরে, গাছ ৫ সেমি দূরে — হেক্টরপ্রতি প্রায় ৩৮,০০০টি বীজ-খণ্ড। লাগানোর সময় বিঘাপ্রতি (১,৩৩০ বর্গমিটার) প্রায় ২,৫০০ কেজি গোবর সার, সঙ্গে নোটে বলা ইউরিয়া, টিএসপি ও এমওপি।" },
      src: "FAO TECA technology 5750 (rev. Dec 2020)" },
    { id: "itch", icon: "⚠️",
      en: { t: "Why raw kachu itches — never eat it raw", b: "All parts of taro carry needle-shaped calcium oxalate crystals (raphides). Raw or undercooked corm, leaf or stolon burns and itches the mouth and throat, and the sap itches bare hands. Peel with gloves or oiled hands, soak cut pieces, and boil or steam until completely tender all the way through — leaves need even longer than corms." },
      bn: { t: "কাঁচা কচুতে চুলকানি কেন — কাঁচা খাবেন না", b: "কচুর সব অংশে সূচের মতো ক্যালসিয়াম অক্সালেট স্ফটিক (র্যাফাইড) থাকে। কাঁচা বা আধা-সেদ্ধ কন্দ, পাতা বা লতি মুখ-গলা জ্বালা ও চুলকানি করে, রসে খালি হাতও চুলকায়। গ্লাভস বা তেল-মাখা হাতে খোসা ছাড়ান, কাটা টুকরো ভিজিয়ে রাখুন, আর ভেতর পর্যন্ত পুরো নরম হওয়া পর্যন্ত সেদ্ধ বা ভাপ দিন — পাতায় কন্দের চেয়েও বেশি সময় লাগে।" },
      src: "USDA-based nutrition/safety guides (FDC 169308)" },
    { id: "nutrition", icon: "🥗",
      en: { t: "What is in 100 g of corm", b: "USDA FoodData Central (raw taro, FDC 169308): 112 kcal, 26.5 g carbohydrate, 4.1 g fibre, 1.5 g protein and 591 mg potassium per 100 g — potassium is the standout for a root vegetable. Cooked records run 141-142 kcal per 100 g. Cooked taro still holds some oxalate, so people prone to calcium-oxalate kidney stones should take care." },
      bn: { t: "১০০ গ্রাম কন্দে যা আছে", b: "USDA FoodData Central (কাঁচা কচু, FDC 169308): ১০০ গ্রামে ১১২ কিলোক্যালরি, ২৬.৫ গ্রাম শর্করা, ৪.১ গ্রাম আঁশ, ১.৫ গ্রাম প্রোটিন ও ৫৯১ মিগ্রা পটাশিয়াম — মূলজ সবজি হিসেবে পটাশিয়ামই এর বিশেষত্ব। রান্না করা কচুতে ১০০ গ্রামে ১৪১-১৪২ কিলোক্যালরি। রান্নার পরও কিছু অক্সালেট থাকে, তাই ক্যালসিয়াম-অক্সালেট কিডনি পাথরের প্রবণতা থাকলে সাবধান থাকুন।" },
      src: "USDA FoodData Central FDC 169308 / 170543" }
  ];

  const TYPES = [
    { id: "mukhi", group: "corm", en: { n: "Mukhi kachu", d: "Cormel type: a small central corm ringed by many small tubers (chhara). The chhara are kept as next season's seed. Kharif crop, lifted when leaves yellow and dry." }, bn: { n: "মুখী কচু", d: "গুচ্ছ-কন্দের ধরন: মাঝের ছোট কন্দ ঘিরে অনেক ছোট কন্দ (ছড়া)। ছড়াই পরের মৌসুমের বীজ হিসেবে রাখা হয়। খরিফ ফসল, পাতা হলুদ হয়ে শুকালে তোলা হয়।" }, tags: ["mukhi", "cormel", "chhara", "gura", "binni", "duli"] },
    { id: "latiraj", group: "stolon", en: { n: "Latiraj (BARI Panikachu-1)", d: "Improved pani kachu bred for long edible stolons (loti). Grows on wet and seasonally flooded land; the flood-season income crop of the north and centre." }, bn: { n: "লতিরাজ (বারি পানিকচু-১)", d: "লম্বা খাওয়ার লতির জন্য উন্নত পানি কচু। ভেজা ও মৌসুমি প্লাবিত জমিতে জন্মে; উত্তর ও মধ্যাঞ্চলের বন্যা-মৌসুমের আয়ের ফসল।" }, tags: ["latiraj", "pani", "loti", "stolon", "flood"] },
    { id: "pani", group: "stolon", en: { n: "Pani kachu (local)", d: "Local water taro of pondsides and ditches. Leaf, petiole, stolon and corm are all eaten after thorough cooking; stolon yield below latiraj." }, bn: { n: "পানি কচু (স্থানীয়)", d: "পুকুরপাড় ও খালের স্থানীয় পানি কচু। ভালোভাবে রান্না করে পাতা, ডাঁটা, লতি ও কন্দ সবই খাওয়া হয়; লতির ফলন লতিরাজের চেয়ে কম।" }, tags: ["pani", "water", "pond"] },
    { id: "man", group: "leaf", en: { n: "Man kachu", d: "Giant taro type grown mainly for its thick petioles and leaves, cooked as shak and in curries with fish or shrimp. Very acrid raw — cook long." }, bn: { n: "মান কচু", d: "মোটা ডাঁটা ও পাতার জন্য চাষ করা বড় কচু, শাক ও মাছ-চিংড়ির তরকারিতে রান্না হয়। কাঁচায় খুব ঝাঁঝালো — অনেকক্ষণ রান্না করুন।" }, tags: ["man", "giant", "petiole", "shak"] },
    { id: "shak", group: "leaf", en: { n: "Shak kachu", d: "Leaf type: tender leaves and petioles are the harvest, picked repeatedly. Leaves carry more oxalate than corms, so they need the longest cooking." }, bn: { n: "শাক কচু", d: "পাতার ধরন: নরম পাতা ও ডাঁটাই ফসল, বারবার তোলা যায়। পাতায় কন্দের চেয়ে অক্সালেট বেশি, তাই সবচেয়ে বেশি সময় রান্না দরকার।" }, tags: ["shak", "leaf", "greens"] },
    { id: "mura", group: "corm", en: { n: "Mura kachu", d: "A local corm type kept in homesteads; the main corm (mura) is the eaten part. One of the seven traditional types farmers still maintain." }, bn: { n: "মুরা কচু", d: "বাড়ির আঙিনায় রাখা স্থানীয় কন্দ-ধরন; মূল কন্দটাই (মুরা) খাওয়া হয়। কৃষকদের ধরে রাখা সাতটি ঐতিহ্যবাহী ধরনের একটি।" }, tags: ["mura", "corm", "homestead"] },
    { id: "ol", group: "lookalike", en: { n: "Ol kachu (look-alike)", d: "Elephant foot yam (Amorphophallus paeoniifolius) — a different aroid, not Colocasia. One huge corm, umbrella-like single leaf. Also acrid raw; also never eaten uncooked." }, bn: { n: "ওল কচু (দেখতে মিল)", d: "ওল (Amorphophallus paeoniifolius) — আলাদা অ্যারয়েড, Colocasia নয়। একটি বিশাল কন্দ, ছাতার মতো একটাই পাতা। কাঁচায় এটাও ঝাঁঝালো; কাঁচা খাওয়া যাবে না।" }, tags: ["ol", "elephant", "yam", "amorphophallus"] }
  ];

  const QUALITY = [
    { id: "firm", en: { t: "Firm, heavy cormels", b: "Good mukhi cormels feel firm and heavy for their size with dry, papery skin. Soft, spongy or sour-smelling pieces are rotting inside — reject them." }, bn: { t: "শক্ত, ভারী কন্দ", b: "ভালো মুখী কন্দ আকারের তুলনায় শক্ত ও ভারী হয়, খোসা শুকনো। নরম, স্পঞ্জের মতো বা টক গন্ধের টুকরো ভেতরে পচা — নেবেন না।" } },
    { id: "loti", en: { t: "Fresh loti snaps clean", b: "Fresh stolons are plump, pale and snap crisply; limp, dark or slimy loti is old. Cook loti the same day if you can — it wilts fast." }, bn: { t: "তাজা লতি মচমচে ভাঙে", b: "তাজা লতি মোটা, ফ্যাকাশে ও মচমচে ভাঙে; নেতানো, কালো বা পিচ্ছিল লতি পুরনো। পারলে লতি সেদিনই রান্না করুন — দ্রুত নেতিয়ে যায়।" } },
    { id: "itchtest", en: { t: "The itch is a cooking signal", b: "If a cooked piece still tingles on the tongue, it is undercooked — back into the pot. Fully cooked kachu never itches. A squeeze of lemon or tamarind in the curry is the traditional cook's insurance." }, bn: { t: "চুলকানি মানেই আধা-রান্না", b: "রান্না করা টুকরো জিভে শিরশির করলে বুঝবেন আধা-সেদ্ধ — আবার চুলায় দিন। পুরো রান্না কচু কখনো চুলকায় না। তরকারিতে লেবু বা তেঁতুলের রস ঐতিহ্যবাহী রাঁধুনির ভরসা।" } },
    { id: "store", en: { t: "Store dry and airy", b: "Keep unpeeled cormels in a dry, ventilated basket away from sun; moisture starts rot. Peeled taro browns and spoils quickly — cook it right away or freeze it." }, bn: { t: "শুকনো, হাওয়া চলাচলে রাখুন", b: "খোসাসহ কন্দ শুকনো, হাওয়া চলাচল করে এমন ঝুড়িতে রোদ থেকে দূরে রাখুন; ভেজা ভাবেই পচন ধরে। খোসা ছাড়ানো কচু দ্রুত কালো ও নষ্ট হয় — সঙ্গে সঙ্গে রান্না করুন বা ফ্রিজে জমিয়ে রাখুন।" } },
    { id: "blight", en: { t: "Leaf blight in wet weather", b: "Taro leaf blight (Phytophthora colocasiae) is the wet-season threat: water-soaked spots spread fast in rain. Remove badly infected leaves, avoid waterlogging the cormel beds, and ask the Upazila Agriculture Office before spraying anything." }, bn: { t: "ভেজা আবহাওয়ায় পাতা-পচা রোগ", b: "কচুর পাতা-পচা (Phytophthora colocasiae) বর্ষার হুমকি: পানিভেজা দাগ বৃষ্টিতে দ্রুত ছড়ায়। মারাত্মক আক্রান্ত পাতা সরিয়ে ফেলুন, কন্দের বেডে পানি জমতে দেবেন না, আর কিছু ছিটানোর আগে উপজেলা কৃষি অফিসে জিজ্ঞেস করুন।" } },
    { id: "seed", en: { t: "Save healthy chhara as seed", b: "Hill and plain growers alike keep the small side cormels (chhara) from healthy, high-yielding plants as next season's seed, stored dry until planting rains." }, bn: { t: "সুস্থ ছড়া বীজ হিসেবে রাখুন", b: "পাহাড় ও সমতলের চাষি দুজনেই সুস্থ, বেশি ফলন দেওয়া গাছের ছোট পাশের কন্দ (ছড়া) পরের মৌসুমের বীজ হিসেবে শুকনো করে রাখেন লাগানোর বৃষ্টি পর্যন্ত।" } }
  ];

  const QUIZ = [
    { q: { en: "What is the scientific name of taro (kachu)?", bn: "কচুর বৈজ্ঞানিক নাম কী?" },
      opts: [{ en: "Colocasia esculenta", bn: "Colocasia esculenta" }, { en: "Amorphophallus paeoniifolius", bn: "Amorphophallus paeoniifolius" }, { en: "Ipomoea batatas", bn: "Ipomoea batatas" }, { en: "Manihot esculenta", bn: "Manihot esculenta" }], a: 0,
      why: { en: "Taro is Colocasia esculenta; Amorphophallus is ol, the look-alike.", bn: "কচু হলো Colocasia esculenta; Amorphophallus হলো ওল, দেখতে মিল থাকা গাছ।" } },
    { q: { en: "Latiraj is which released variety?", bn: "লতিরাজ কোন ছাড়া জাত?" },
      opts: [{ en: "BARI Mukhikachu-2", bn: "বারি মুখীকচু-২" }, { en: "BARI Panikachu-1", bn: "বারি পানিকচু-১" }, { en: "Bilasi", bn: "বিলাসী" }, { en: "BARI Mukhikachu-3", bn: "বারি মুখীকচু-৩" }], a: 1,
      why: { en: "Latiraj = BARI Panikachu-1, bred for stolons (loti).", bn: "লতিরাজ = বারি পানিকচু-১, লতির জন্য তৈরি।" } },
    { q: { en: "Why must kachu never be eaten raw?", bn: "কচু কাঁচা খাওয়া যাবে না কেন?" },
      opts: [{ en: "It is too bitter", bn: "খুব তিতা বলে" }, { en: "Calcium oxalate needle crystals itch and burn", bn: "ক্যালসিয়াম অক্সালেটের সূচ-স্ফটিক চুলকানি ও জ্বালা করে" }, { en: "It has too much sugar", bn: "চিনি বেশি বলে" }, { en: "It is a protected species", bn: "সংরক্ষিত প্রজাতি বলে" }], a: 1,
      why: { en: "Raphides of calcium oxalate pierce soft tissue; thorough cooking neutralises them.", bn: "ক্যালসিয়াম অক্সালেটের র্যাফাইড নরম টিস্যুতে বিঁধে; ভালোভাবে রান্নায় তা নিষ্ক্রিয় হয়।" } },
    { q: { en: "BBS 2024-25 mukhi kachu production was about…", bn: "বিবিএস ২০২৪-২৫-এ মুখী কচুর উৎপাদন ছিল প্রায়…" },
      opts: [{ en: "13 thousand tonnes", bn: "১৩ হাজার টন" }, { en: "134 thousand tonnes", bn: "১ লাখ ৩৪ হাজার টন" }, { en: "1.34 million tonnes", bn: "১৩ লাখ ৪০ হাজার টন" }, { en: "25 thousand tonnes", bn: "২৫ হাজার টন" }], a: 1,
      why: { en: "134 thousand tonnes on ~25 thousand acres (5,360 kg/acre).", bn: "প্রায় ২৫ হাজার একরে ১ লাখ ৩৪ হাজার টন (একরে ৫,৩৬০ কেজি)।" } },
    { q: { en: "Mukhi kachu is mainly which season's crop?", bn: "মুখী কচু মূলত কোন মৌসুমের ফসল?" },
      opts: [{ en: "Rabi (winter)", bn: "রবি (শীত)" }, { en: "Kharif (planted Feb-Apr)", bn: "খরিফ (ফেব্রুয়ারি-এপ্রিলে লাগানো)" }, { en: "Year-round greenhouse", bn: "সারা বছর গ্রিনহাউস" }, { en: "Only in December", bn: "শুধু ডিসেম্বরে" }], a: 1,
      why: { en: "Planted Feb-Apr, harvested Aug-Dec; scarce-season hero Aug-Oct.", bn: "ফেব্রুয়ারি-এপ্রিলে লাগানো, আগস্ট-ডিসেম্বরে তোলা; আগস্ট-অক্টোবরে অফ-সিজনের ভরসা।" } },
    { q: { en: "The small side cormels kept as seed are called…", bn: "বীজ হিসেবে রাখা ছোট পাশের কন্দকে বলে…" },
      opts: [{ en: "Loti", bn: "লতি" }, { en: "Chhara", bn: "ছড়া" }, { en: "Mura", bn: "মুরা" }, { en: "Kel", bn: "কেল" }], a: 1,
      why: { en: "Chhara are saved as next season's planting material.", bn: "ছড়াই পরের মৌসুমের বীজ হিসেবে রাখা হয়।" } },
    { q: { en: "Per USDA, raw taro's standout nutrient per 100 g is…", bn: "USDA অনুযায়ী ১০০ গ্রাম কাঁচা কচুর বিশেষ পুষ্টি উপাদান…" },
      opts: [{ en: "Vitamin D", bn: "ভিটামিন ডি" }, { en: "Potassium, 591 mg", bn: "পটাশিয়াম, ৫৯১ মিগ্রা" }, { en: "Iron, 20 mg", bn: "লোহা, ২০ মিগ্রা" }, { en: "Protein, 15 g", bn: "প্রোটিন, ১৫ গ্রাম" }], a: 1,
      why: { en: "591 mg potassium per 100 g raw (FDC 169308); protein is only 1.5 g.", bn: "১০০ গ্রাম কাঁচায় ৫৯১ মিগ্রা পটাশিয়াম (FDC 169308); প্রোটিন মাত্র ১.৫ গ্রাম।" } },
    { q: { en: "Latiraj earns especially well because it…", bn: "লতিরাজ বিশেষ লাভজনক কারণ এটি…" },
      opts: [{ en: "Needs no water", bn: "পানি লাগে না" }, { en: "Grows on seasonally flooded land in flood months", bn: "বন্যার মাসে মৌসুমি প্লাবিত জমিতে জন্মে" }, { en: "Is exported frozen", bn: "হিমায়িত রপ্তানি হয়" }, { en: "Ripens in 30 days", bn: "৩০ দিনে পাকে" }], a: 1,
      why: { en: "It survives a period under water and yields stolons when other vegetables fail.", bn: "কিছুদিন পানির নিচে বাঁচে এবং অন্য সবজি না হলে লতি দেয়।" } }
  ];

  const DISHES = [
    { id: "cormel-curry", gramsPerServing: 120, en: "Mukhi cormel curry", bn: "মুখী কচুর তরকারি" },
    { id: "loti", gramsPerServing: 100, en: "Loti (stolon) bhaji/curry", bn: "লতির ভাজি/তরকারি" },
    { id: "shak", gramsPerServing: 80, en: "Kachu shak (leaf & petiole)", bn: "কচু শাক (পাতা ও ডাঁটা)" },
    { id: "bhorta", gramsPerServing: 100, en: "Kachu bhorta (mash)", bn: "কচুর ভর্তা" }
  ];

  /* Planner constants, each tied to a cited source above. */
  const PLAN = {
    decimalToHa: 0.00404686,            // 1 decimal = 40.4686 m2
    mukhiYieldTHa: { low: 10, mid: 13.2, high: 16 },   // mid = BBS 2024-25 national avg (5360 kg/acre)
    lotiYieldTHa: { low: 9.9, mid: 20, high: 24 },     // sole-crop trial 9.85; Joypurhat avg 20; BARI 23-24
    latirajPiecesPerHa: 38000            // FAO TECA practice note
  };

  function planField(decimal, kind, pricePerKg) {
    if (!Number.isFinite(decimal) || decimal <= 0 || decimal > 100000) return { error: "area" };
    if (kind !== "mukhi" && kind !== "loti") return { error: "kind" };
    if (pricePerKg !== null && pricePerKg !== undefined &&
        (!Number.isFinite(pricePerKg) || pricePerKg < 0 || pricePerKg > 100000)) return { error: "price" };
    const ha = decimal * PLAN.decimalToHa;
    const band = kind === "mukhi" ? PLAN.mukhiYieldTHa : PLAN.lotiYieldTHa;
    const kg = { low: band.low * 1000 * ha, mid: band.mid * 1000 * ha, high: band.high * 1000 * ha };
    const out = { ha, kg, kind };
    if (kind === "loti") out.pieces = Math.round(PLAN.latirajPiecesPerHa * ha);
    if (pricePerKg) out.value = { low: kg.low * pricePerKg, mid: kg.mid * pricePerKg, high: kg.high * pricePerKg };
    return out;
  }

  function planKitchen(dishId, servings) {
    const dish = DISHES.find(d => d.id === dishId);
    if (!dish) return { error: "dish" };
    if (!Number.isInteger(servings) || servings < 1 || servings > 500) return { error: "servings" };
    return { dish, servings, grams: dish.gramsPerServing * servings };
  }

  const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  function toBnDigits(s) { return String(s).replace(/[0-9]/g, d => BN_DIGITS[+d]); }
  function fmt(n, lang, digits) {
    const v = Number(n).toLocaleString("en-IN", { maximumFractionDigits: digits == null ? 0 : digits, minimumFractionDigits: 0 });
    return lang === "bn" ? toBnDigits(v) : v;
  }

  function validateLogEntry(e, todayISO) {
    if (!e || typeof e !== "object") return "shape";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) return "date";
    if (todayISO && e.date > todayISO) return "future";
    if (!["mukhi", "loti", "shak", "other"].includes(e.kind)) return "kind";
    if (!Number.isFinite(e.kg) || e.kg <= 0 || e.kg > 100000) return "kg";
    if (e.note != null && (typeof e.note !== "string" || e.note.length > 200)) return "note";
    return null;
  }

  function validateImport(obj) {
    if (!obj || typeof obj !== "object" || obj.app !== "taro-bd" || !Array.isArray(obj.log)) return "shape";
    if (obj.log.length > 5000) return "size";
    for (const e of obj.log) { const err = validateLogEntry(e, null); if (err) return err; }
    if (obj.favs != null && (!Array.isArray(obj.favs) || obj.favs.some(f => typeof f !== "string"))) return "favs";
    return null;
  }

  function quizScore(answers) {
    let score = 0;
    QUIZ.forEach((q, i) => { if (answers && answers[i] === q.a) score++; });
    return { score, total: QUIZ.length };
  }

  function searchTypes(query, group) {
    const q = String(query || "").trim().toLowerCase();
    return TYPES.filter(t =>
      (!group || group === "all" || t.group === group) &&
      (!q || t.en.n.toLowerCase().includes(q) || t.bn.n.includes(q) ||
       t.tags.some(tag => tag.includes(q))));
  }

  return { FACTS, TYPES, QUALITY, QUIZ, DISHES, PLAN,
           planField, planKitchen, toBnDigits, fmt,
           validateLogEntry, validateImport, quizScore, searchTypes };
});
