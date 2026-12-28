/* قاعدة بيانات أسئلة التذوق الأدبي
 * بنوك السنوات السابقة (2021 - 2025): 280 سؤالاً (149 اختر + 131 صح وخطأ)
 * ملف أسئلة السنة دي: 67 سؤالاً (40 مدمجاً بدون تكرار عبر isThisYear: true + 27 سؤالاً جديداً)
 * الإجمالي الفريد: 307 أسئلة (154 اختر + 153 صح وخطأ)
 */

const PARTS = [
  { id: 1, shortTitle: "مفهوم التذوق", title: "مفهوم التذوق ونشأته" },
  { id: 2, shortTitle: "عناصر الذوق", title: "عناصر الذوق وأنواعه" },
  { id: 3, shortTitle: "العوامل المؤثرة", title: "العوامل المؤثرة في التذوق وتنميته" },
  { id: 4, shortTitle: "معلقة زهير", title: "معلقة زهير بن أبي سلمى" },
  { id: 5, shortTitle: "مقومات التذوق", title: "مقومات التذوق" },
  { id: 6, shortTitle: "نص الفرزدق", title: "نص الفرزدق" },
  { id: 7, shortTitle: "المضمون والوحدة", title: "المضمون والعنوان والمطلع ووحدة النص" },
  { id: 8, shortTitle: "الخواتيم والصورة", title: "الخواتيم والدلالة والصورة" },
  { id: 9, shortTitle: "موسيقى الأدب", title: "موسيقى الأدب والتصوير" }
];

const QUESTIONS = [
  // =========================================================
  // الجزء 1: مفهوم التذوق ونشأته (19 اختر + 13 صح وخطأ + 1 جديد السنة دي)
  // =========================================================
  {
    id: "p1-m1",
    part: 1,
    type: "mcq",
    question: "تعددت التعريفات الاصطلاحية لمصطلح التذوق، ودارت حول معانٍ:",
    options: ["مختلفة", "متقاربة", "متقابلة", "متضادة"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m2",
    part: 1,
    type: "mcq",
    question: "كانت بدايات التذوق في الأدب العربي متزامنة مع ظهور الأدب لأنها كانت تحمل معنى:",
    options: ["الطابع الخاص", "الطابع العام", "النقد والتقييم", "لا شيء مما سبق"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m3",
    part: 1,
    type: "mcq",
    question: "الذوق في معناه الحسي الأول يعني علاج الأشياء:",
    options: ["باللسان", "بالعقل", "بالقلب", "باليد"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m4",
    part: 1,
    type: "mcq",
    question: "تدل كلمة الذوق في دائرة الفنون الجميلة على الملكة التي ندرك بها:",
    options: ["اختلاط الأشياء", "زيادة الأشياء", "نقص الأشياء", "كمال الأشياء وجمالها"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m5",
    part: 1,
    type: "mcq",
    question: "عرّف ابن خلدون الذوق بأنه:",
    options: ["حصول ملكة البلاغة للسان", "حفظ الشعر", "حفظ النثر", "معرفة الأوزان"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m6",
    part: 1,
    type: "mcq",
    question: "استُعمل مصطلح الذوق في مجال الأدب:",
    options: ["لعلاج الأشياء باللسان", "لعلاج الأشياء باليد", "لإدراك حسن التعبير اللغوي أو قصوره", "لمعرفة خواص الأشياء"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m7",
    part: 1,
    type: "mcq",
    question: "ملكة الذوق في الأدب ندرك من خلالها:",
    options: ["حسن التعبير اللغوي", "قصور التعبير اللغوي", "تمهيد لحكم سديد على العمل الأدبي", "كل ما سبق صحيح"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m8",
    part: 1,
    type: "mcq",
    question: "التذوق ملكة نستطيع من خلالها:",
    options: ["تقدير الجمال في العمل الأدبي", "الاستمتاع بالعمل الأدبي", "محاكاة العمل الأدبي", "كل ما سبق صحيح"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m9",
    part: 1,
    type: "mcq",
    question: "اعتمد التذوق الأدبي في العصر الجاهلي على:",
    options: ["كثرة القراءة", "الذوق العام والخاص", "المعايير النقدية", "المحسنات المعنوية"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m10",
    part: 1,
    type: "mcq",
    question: "العنصر الأساسي في تكوين الذوق الأدبي في العصر الجاهلي:",
    options: ["الثقافة العامة", "الفطرة الطبيعية", "التعليم", "البيئة الاجتماعية"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m11",
    part: 1,
    type: "mcq",
    question: "اعتمد تذوق النص الأدبي على الانطباعات الأولية في العصر:",
    options: ["الجاهلي", "الحديث", "العباسي الأول", "العباسي الثاني"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m12",
    part: 1,
    type: "mcq",
    question: "مال التذوق الأدبي في القرون الأولى إلى:",
    options: ["الأحكام الموضوعية", "الأحكام الانطباعية", "المعايير العلمية", "المناهج الحديثة"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m13",
    part: 1,
    type: "mcq",
    question: "عاب النابغة الذبياني على حسان بن ثابت في قوله: «لنا الجفنات الغرّ يلمعن بالضحى ... وأسيافنا يقطرن من نجدة دما»:",
    options: ["استعمال جمع الكثرة", "استعمال جمع القلة", "استعمال المفرد", "استعمال المثنى"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m14",
    part: 1,
    type: "mcq",
    question: "أشار النابغة على حسان أن يقول «يبرقن بالدجى» بدلًا من:",
    options: ["لنا الجفنات", "يلمعن بالضحى", "أسيافنا", "يقطرن"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m15",
    part: 1,
    type: "mcq",
    question: "عاب طرفة بن العبد على المتلمس الضبعي قوله: «وقد أتناسى الهمّ عند احتضاره ... بناجٍ عليه الصيعرية مكدم» في:",
    options: ["وصف الناقة بصفة الجمل", "وصف الفرس بصفة الجمل", "وصف الجمل بصفة الناقة", "وصف الذئب بصفة الناقة"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m16",
    part: 1,
    type: "mcq",
    question: "موضع العيب في بيت المتلمس السابق هو كلمة:",
    options: ["أتناسى", "الهمّ", "بناجٍ", "الصيعرية"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m17",
    part: 1,
    type: "mcq",
    question: "قائلة البيت: «قذى بعينك أم بالعين عوّار ... أم ذرّفت إذ خلت من أهلها الدار»:",
    options: ["النابغة الذبياني", "الخنساء", "حسان بن ثابت", "الأعشى"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m18",
    part: 1,
    type: "mcq",
    question: "يسهم التذوق الصحيح للأدب في:",
    options: ["تسفيه النفوس", "تغليظ الشعور", "تنقية النفوس وتهذيب الشعور", "لا شيء مما سبق"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-m19",
    part: 1,
    type: "mcq",
    question: "تذوق المتلقي للنص الأدبي يجعله:",
    options: ["يدرك الغاية من النص", "يحسن فهم النص", "أول المتذوقين للنص", "كل ما سبق صحيح"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t1",
    part: 1,
    type: "tf",
    question: "الذوق في معناه الحسي الأول يشير إلى علاج الأشياء باللسان للتعرف على طعمها.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t2",
    part: 1,
    type: "tf",
    question: "مصطلح الذوق في دائرة الفنون الجميلة يشير إلى علاج الأشياء باليد.",
    answer: false,
    correction: "يشير إلى الملكة التي ندرك بها كمال الأشياء وجمالها.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t3",
    part: 1,
    type: "tf",
    question: "التذوق في اصطلاح أهل النقد ملكة يتمتع بها أصحاب الفطرة السليمة.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t4",
    part: 1,
    type: "tf",
    question: "الذوق ملكة مكتسبة فقط وليست موهوبة.",
    answer: false,
    correction: "الذوق ملكة موهوبة تنميها الثقافة والتعليم.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t5",
    part: 1,
    type: "tf",
    question: "الذوق ملكة تدرك النقص في الأعمال الفنية ولا تدرك الكمال.",
    answer: false,
    correction: "تدرك الكمال والجمال كما تدرك النقص.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t6",
    part: 1,
    type: "tf",
    question: "التذوق استجابة وجدانية تُحسن الحكم على النص الأدبي دون فهمه.",
    answer: false,
    correction: "التذوق يقوم على الفهم والإدراك.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t7",
    part: 1,
    type: "tf",
    question: "اعتمد التذوق في العصر الجاهلي على الفطرة السليمة والذوق الخاص.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t8",
    part: 1,
    type: "tf",
    question: "عُرفت المعايير النقدية في الأدب العربي في بداياته الأولى.",
    answer: false,
    correction: "كان التذوق في بداياته انطباعيًّا بلا معايير نقدية.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t9",
    part: 1,
    type: "tf",
    question: "استحسن النابغة الذبياني قول الخنساء: «قذى بعينك أم بالعين عوّار».",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t10",
    part: 1,
    type: "tf",
    question: "يُعد الذوق الرفيع عنوانًا للرقي والتقدم.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t11",
    part: 1,
    type: "tf",
    question: "التعليم ينمي الذوق ويهذبه لكنه لا يسمو بصاحبه.",
    answer: false,
    correction: "التعليم ينمي الذوق ويهذبه ويسمو بصاحبه.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t12",
    part: 1,
    type: "tf",
    question: "تنمية الذوق هي الغاية الأولى من تدريس الأدب.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-t13",
    part: 1,
    type: "tf",
    question: "من مصادر التذوق الأدبي هبة الطبيعة.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p1-ty3",
    part: 1,
    type: "tf",
    question: "مال تذوّق الشعر إلى الأحكام الانطباعية طوال القرون القديمة.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 3
  },

  // =========================================================
  // الجزء 2: عناصر الذوق وأنواعه (13 اختر + 10 صح وخطأ)
  // =========================================================
  {
    id: "p2-m1",
    part: 2,
    type: "mcq",
    question: "أهم عناصر الذوق الأدبي وأوسعها سلطانًا:",
    options: ["الحس", "العقل", "المعرفة", "العاطفة"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m2",
    part: 2,
    type: "mcq",
    question: "من غلب عليه عنصر الفكر آثر شعراء:",
    options: ["المعاني", "النسيب", "الفخر", "الحماسة"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m3",
    part: 2,
    type: "mcq",
    question: "من غلبت عليه عاطفته فُتن بشعراء:",
    options: ["المعاني", "الفخر", "النسيب", "الهجاء"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m4",
    part: 2,
    type: "mcq",
    question: "يُفتن بشعراء الحماسة والنسيب من غلبت عليه:",
    options: ["أفكاره", "عاطفته", "أحلامه", "آراؤه"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m5",
    part: 2,
    type: "mcq",
    question: "من كان شديد الحس فإنه يفضّل شعر:",
    options: ["أبي تمام", "البحتري", "ابن الرومي", "أبي العلاء المعري"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m6",
    part: 2,
    type: "mcq",
    question: "الذين يفضلون الشعر الغنائي المطبوع يفضلون (يؤثرون) الشاعر:",
    options: ["البحتري", "ابن الرومي", "المتنبي", "بشار بن برد"],
    answer: 0,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 5
  },
  {
    id: "p2-m7",
    part: 2,
    type: "mcq",
    question: "نوع من الذوق يدرك صاحبه جمال النص ويستطيع أن يميز بين الجيد والرديء:",
    options: ["السلبي", "الإيجابي", "السقيم", "العام"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m8",
    part: 2,
    type: "mcq",
    question: "نوع من الذوق يدرك صاحبه الجمال لكنه يعجز عن تفسيره:",
    options: ["الإيجابي", "السليم", "العام", "السلبي"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m9",
    part: 2,
    type: "mcq",
    question: "نوع من الذوق يتسم صاحبه بصدق الأحكام والدقة في التمييز بين الأدب العالي والمتكلف السخيف:",
    options: ["الإيجابي", "السلبي", "السليم", "السقيم"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m10",
    part: 2,
    type: "mcq",
    question: "من لا يحسن التفرقة بين أنواع الأدب هو صاحب الذوق:",
    options: ["السليم", "الإيجابي", "السلبي", "السقيم"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m11",
    part: 2,
    type: "mcq",
    question: "الذوق العام يشترك فيه:",
    options: ["أبناء الجيل الواحد في بيئات متعددة", "أبناء الأجيال المختلفة في البيئة الواحدة", "أبناء الجيل الواحد في البيئة الواحدة", "جماعة خاصة من الناس"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m12",
    part: 2,
    type: "mcq",
    question: "مصطلح الذوق الخاص يُطلق على:",
    options: ["جماعة خاصة من الناس لخصوصية البيئة", "جماعات عامة في بيئات خاصة", "جماعة خاصة في بيئة عامة", "أبناء الجيل الواحد"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-m13",
    part: 2,
    type: "mcq",
    question: "العنصر الذي يسهم في تعزيز الذوق السليم:",
    options: ["التحيز الثقافي", "الفطرة السليمة والتعليم", "الذوق السقيم", "العوامل الاقتصادية"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-t1",
    part: 2,
    type: "tf",
    question: "تُعد العاطفة أهم عنصر من عناصر التذوق الأدبي وأكثرها تأثيرًا.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-t2",
    part: 2,
    type: "tf",
    question: "أصحاب الذوق الذين تستهويهم الحكمة يفضلون شعر المتنبي.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 4
  },
  {
    id: "p2-t3",
    part: 2,
    type: "tf",
    question: "الذين لا يحبون الاسترسال والتطويل يروق لهم شعر ابن الرومي.",
    answer: false,
    correction: "ابن الرومي مشهور بالاسترسال والتطويل، فلا يروق لهم.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-t4",
    part: 2,
    type: "tf",
    question: "صاحب الذوق السليم يحسن التفرقة بين أنواع الأدب جميعًا.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-t5",
    part: 2,
    type: "tf",
    question: "لا يحسن صاحب الذوق السقيم التفرقة بين أنواع الأدب.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-t6",
    part: 2,
    type: "tf",
    question: "يشير مصطلح الذوق السليم إلى أن صاحبه صادق في أحكامه النقدية.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-t7",
    part: 2,
    type: "tf",
    question: "صاحب الذوق الإيجابي يدرك جمال النصوص ولا يعبر عن ذلك.",
    answer: false,
    correction: "هذا صاحب الذوق السلبي؛ أما الإيجابي فيدرك الجمال ويعبر عنه ويميز.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-t8",
    part: 2,
    type: "tf",
    question: "صاحب الذوق السلبي يظفر بالمتعة الأدبية ويقنع بها لكنه لا يستطيع أن يفسرها.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-t9",
    part: 2,
    type: "tf",
    question: "صاحب الذوق السلبي عاجز عن تفسير ما يدرك من جمال في النصوص الأدبية.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p2-t10",
    part: 2,
    type: "tf",
    question: "الذوق الخاص تتصف به جماعة من الناس لخصوصية البيئة الثقافية.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },

  // =========================================================
  // الجزء 3: العوامل المؤثرة في التذوق وتنميته (20 اختر + 12 صح وخطأ)
  // =========================================================
  {
    id: "p3-m1",
    part: 3,
    type: "mcq",
    question: "مصطلح يشير إلى العوامل الطبيعية والاجتماعية التي تمثل حيّزًا جغرافيًّا معينًا وتؤثر في الذوق:",
    options: ["البيئة", "الزمان", "الطبع", "الجنس"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m2",
    part: 3,
    type: "mcq",
    question: "مجموعة العوامل المستحدثة التي تطرأ على حياة شعب من الشعوب أو فرد من الأفراد:",
    options: ["البيئة", "الزمان", "التربية", "الجنس"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m3",
    part: 3,
    type: "mcq",
    question: "جملة المبادئ والقيم التي تؤمن بها مجموعة من البشر وتتخذ منها منهجًا تلتزم بتنفيذه:",
    options: ["البيئة", "التربية", "الذوق", "الجنس"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m4",
    part: 3,
    type: "mcq",
    question: "يشير قول الشاعر: «أنت كالكلب في حفاظك للودّ ... وكالتيس في قراع الخطوب» إلى أثر:",
    options: ["الزمان", "البيئة", "التربية", "المزاج"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m5",
    part: 3,
    type: "mcq",
    question: "أدرك الخليفة المتوكل عند سماعه قول علي بن الجهم «أنت كالكلب في حفاظك للود»:",
    options: ["بلاغة الشاعر", "نبل مقصده وأثر بيئته", "خشونة لفظه فقط", "سوء أدبه"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m6",
    part: 3,
    type: "mcq",
    question: "يشير قول الشاعر: «أنت كالدلو لا عدمناك دلوًا ... من كبار الدلا عظيم الذنوب» إلى أثر:",
    options: ["الزمان", "البيئة", "التربية", "المزاج"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m7",
    part: 3,
    type: "mcq",
    question: "يشير قول الشاعر: «عيون المها بين الرصافة والجسر ... جلبن الهوى من حيث أدري ولا أدري» إلى أثر:",
    options: ["البيئة", "التربية", "الزمان", "المزاج"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m8",
    part: 3,
    type: "mcq",
    question: "يشير قول البحتري: «أتاك الربيع الطلق يختال ضاحكًا ... من الحسن حتى كاد أن يتكلما» إلى أثر:",
    options: ["البيئة", "التربية", "الزمان", "الفروق الفردية"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m9",
    part: 3,
    type: "mcq",
    question: "للطبيعة دور في صياغة التصورات الشعرية لدى الأدباء يتمثل في:",
    options: ["تجنب وصفها", "وصفها بما يناسب البيئات", "التقليل من أهميتها", "التركيز على موضوعات غير طبيعية"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m10",
    part: 3,
    type: "mcq",
    question: "يشير قول أبي نواس: «صفة الطلول بلاغة القِدَم ... فاجعل صفاتك لابنة الكرم» إلى أثر:",
    options: ["البيئة", "التربية", "الزمان", "الجنس"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m11",
    part: 3,
    type: "mcq",
    question: "يمثل قول الشاعر: «قل لمن يبكي على رسمٍ درس ... واقفًا ما ضرّ لو كان جلس»:",
    options: ["بيانًا لأثر البيئة", "تأييدًا لمن يقف على الأطلال", "سخرية ممن يقفون على الأطلال", "مدحًا للأطلال"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m12",
    part: 3,
    type: "mcq",
    question: "يمثل قول الشاعر: «اترك الربع وسلمى جانبًا ... واصطبح كرخيّةً مثل القبس»:",
    options: ["سخرية من الوقوف على الطلل", "مدح المحبوبة", "ذم ذكر الخمر في المقدمة", "مدح الوقوف على الأطلال"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m13",
    part: 3,
    type: "mcq",
    question: "يشير قول الشاعر: «فالشمس طالعة من ذا وقد أفلت ... والشمس واجبة من ذا ولم تجب» إلى أثر:",
    options: ["البيئة", "الجنس", "الزمان", "المزاج"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m14",
    part: 3,
    type: "mcq",
    question: "استشهد النقاد بقول المتنبي: «وضاقت الأرض حتى كان هاربهم ... إذا رأى غير شيء ظنه رجلا» على أثر:",
    options: ["البيئة", "الجنس", "الزمان", "المزاج"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m15",
    part: 3,
    type: "mcq",
    question: "يشير قول ابن المعتز في وصف الهلال: «فانظر إليه كزورق من فضة ... قد أثقلته حمولة من عنبر» إلى أثر:",
    options: ["البيئة", "التربية", "الزمان", "الجنس"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m16",
    part: 3,
    type: "mcq",
    question: "ظهر الذوق الفارسي في شعر:",
    options: ["بشار بن برد", "أبي نواس", "ابن المقفع", "كل ما سبق"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m17",
    part: 3,
    type: "mcq",
    question: "ظهر الذوق الرومي في شعر:",
    options: ["بشار بن برد", "المتنبي", "ابن الرومي", "أبي فراس الحمداني"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m18",
    part: 3,
    type: "mcq",
    question: "كان للأدب الفارسي دور في التأثير على الذوق العربي في العصر العباسي إذ:",
    options: ["لم يترك بصمة", "أدخل عناصر جديدة على البلاغة", "ركز على الجوانب الدينية", "أضعف الذوق الأدبي العربي"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-m19",
    part: 3,
    type: "mcq",
    question: "يشير قول الشاعر: «لا تقل بشرى ولكن بشريان ... غرة الداعي ويوم المهرجان» إلى:",
    options: ["اختيار ما يلائم حال المتلقي", "عدم اختيار ما يلائم حال المتلقي", "اختيار ما يلائم أفكار المتلقي", "عدم اختيار ما يلائم أفكار المتلقي"],
    answer: 1,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 1
  },
  {
    id: "p3-m20",
    part: 3,
    type: "mcq",
    question: "قول الشاعر: «إنما الحيزبون والدردبيس ... والطخا والنقاخ والعطلبيس» إشارة إلى:",
    options: ["الإيجاز", "انصراف الشعراء إلى وحشي الكلام مع عدم مراعاة المتلقين", "أثر البيئة", "حسن اختيار الألفاظ"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-t1",
    part: 3,
    type: "tf",
    question: "كان للأجناس الكثيرة التي تناولت الأدب العربي دور في تقويم التذوق الأدبي العام.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-t2",
    part: 3,
    type: "tf",
    question: "التربية من العناصر التي لا صلة لها بالتذوق الأدبي.",
    answer: false,
    correction: "التربية من العوامل المؤثرة في التذوق.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-t3",
    part: 3,
    type: "tf",
    question: "يعد المزاج الإنساني من العوامل المؤثرة في تذوق الأدب.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-t4",
    part: 3,
    type: "tf",
    question: "تعتبر الفروق الفردية من أهم العوامل المؤثرة في التذوق الأدبي.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-t5",
    part: 3,
    type: "tf",
    question: "يشير مصطلح البيئة في مجال التذوق إلى مجموعة العوامل غير الطبيعية التي تمثل حيّزًا عن غيره.",
    answer: false,
    correction: "العوامل الطبيعية والاجتماعية.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-t6",
    part: 3,
    type: "tf",
    question: "لا يُشترط أن تترك الطبيعة أثرها على أذواقنا الأدبية.",
    answer: false,
    correction: "الطبيعة تترك أثرها على أذواقنا.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-t7",
    part: 3,
    type: "tf",
    question: "من العوامل التي تساعد على تنمية الذوق الأدبي اختيار ما يلائم الحالة الشعورية للمتلقي.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 2
  },
  {
    id: "p3-t8",
    part: 3,
    type: "tf",
    question: "مبدأ التذوق الشعري يتيح للمتلقي أن يقرأ ويسمع لمن يجد في شعره مبتغاه.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 6
  },
  {
    id: "p3-t9",
    part: 3,
    type: "tf",
    question: "مبدأ التذوق الشعري لا يتيح للمتلقي أن يقرأ لمن يجد في شعره مبتغاه.",
    answer: false,
    correction: "بل يتيح له ذلك.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-t10",
    part: 3,
    type: "tf",
    question: "من شروط التذوق الأدبي أن ينتقي المتلقي ما يلائم وعي الشاعر.",
    answer: false,
    correction: "ينتقي المتلقي ما يلائم وعيه هو وحالته.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p3-t11",
    part: 3,
    type: "tf",
    question: "الأساس في التذوق الجمالي للشعر أن يرتبط (يتربّص) المتلقي بالجمال البياني الحقيقي أيًّا كان عصره.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 8
  },
  {
    id: "p3-t12",
    part: 3,
    type: "tf",
    question: "الانفصام الجمالي في تذوق النصوص يعني الانقطاع عن المعاصرة والانغماس في التراث القديم فقط.",
    answer: false,
    correction: "قد ينقطع المتلقي أيضًا عن التراث وينغمس في المعاصرة وحدها، والتذوق السليم لا يقتضي الانقطاع عن المعاصرة ولا عن التراث.",
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 7
  },

  // =========================================================
  // الجزء 4: معلقة زهير بن أبي سلمى (15 اختر + 13 صح وخطأ)
  // =========================================================
  {
    id: "p4-m1",
    part: 4,
    type: "mcq",
    question: "يُعد زهير بن أبي سلمى من شعراء الطبقة:",
    options: ["الأولى", "الثانية", "الثالثة", "الرابعة"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m2",
    part: 4,
    type: "mcq",
    question: "من الظواهر البارزة في شعر زهير بن أبي سلمى:",
    options: ["الالتفات", "التجنيس", "رد الأعجاز على الصدور", "التسميط"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m3",
    part: 4,
    type: "mcq",
    question: "قول زهير: «فأقسمت بالبيت الذي طاف حوله ... رجال بنوه من قريش وجرهم» إشارة إلى:",
    options: ["عقيدة الشاعر التوحيدية", "قبيلة الشاعر", "الحرب", "الكرم"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m4",
    part: 4,
    type: "mcq",
    question: "كلمة «جرهم» في البيت السابق إشارة إلى:",
    options: ["اسم صنم", "اسم قبيلة يمنية", "اسم جبل", "اسم شاعر"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m5",
    part: 4,
    type: "mcq",
    question: "«منشم» في قول زهير «ودقوا بينهم عطر منشم»:",
    options: ["اسم امرأة يُضرب بها المثل في الشؤم", "اسم عطر فاخر", "اسم قبيلة", "اسم مكان"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m6",
    part: 4,
    type: "mcq",
    question: "قول زهير: «دقوا بينهم عطر منشم»:",
    options: ["كناية عن الحرب المدمرة", "كناية عن الصلح", "تشبيه", "استعارة تصريحية"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m7",
    part: 4,
    type: "mcq",
    question: "العبارة التي تشير إلى الحرب المدمرة في قول زهير: «تداركتما عبسًا وذبيان بعدما ... تفانوا ودقوا بينهم عطر منشم»:",
    options: ["تداركتما", "دقوا بينهم عطر منشم", "بعدما تفانوا", "عبسًا وذبيان"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m8",
    part: 4,
    type: "mcq",
    question: "«سحيل ومبرم» في قول زهير: «يمينًا لنعم السيدان وجدتما ... على كل حال من سحيل ومبرم»:",
    options: ["كناية عن الحرب الشديدة", "كناية عن حالتي الرخاء والشدة", "كناية عن الصحة والمرض", "كناية عن الإيجاب والسلب"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m9",
    part: 4,
    type: "mcq",
    question: "حرف الاستفهام «هل» في قول زهير: «فهل أقسمتم كل مقسم» بمعنى:",
    options: ["بل", "لا", "قد", "ألا"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m10",
    part: 4,
    type: "mcq",
    question: "استخدم الشاعر في قوله: «وما الحرب إلا ما علمتم وذقتم ... وما هو عنها بالحديث المرجّم» أسلوب:",
    options: ["النفي", "النهي", "القصر", "الاستغاثة"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m11",
    part: 4,
    type: "mcq",
    question: "تحقق القصر في البيت السابق باستعمال:",
    options: ["إنما", "النفي والاستثناء", "التقديم", "العطف"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m12",
    part: 4,
    type: "mcq",
    question: "كلمة «ذقتم» في البيت السابق فيها:",
    options: ["تشبيه", "استعارة تصريحية", "استعارة مكنية", "تورية"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m13",
    part: 4,
    type: "mcq",
    question: "استعمال الفعل «تعرككم» في قوله: «فتعرككم عرك الرحى بثفالها» يدل على:",
    options: ["ضعف الحرب", "قوة الحرب وشدتها", "انتهاء الحرب", "الصلح"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m14",
    part: 4,
    type: "mcq",
    question: "استعمل زهير في معلقته بحر:",
    options: ["الطويل ليتناسب مع طول الحرب", "الكامل", "البسيط", "الوافر"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-m15",
    part: 4,
    type: "mcq",
    question: "كلمة «معالم» في قول النبي صلى الله عليه وسلم: «أيها الناس إن لكم معالم» جمع مفرده:",
    options: ["علم", "معلم", "معلومة", "عالم"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t1",
    part: 4,
    type: "tf",
    question: "يعد زهير بن أبي سلمى من شعراء الطبقة الثانية في الشعر الجاهلي.",
    answer: false,
    correction: "من شعراء الطبقة الأولى.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t2",
    part: 4,
    type: "tf",
    question: "يعد زهير بن أبي سلمى من شعراء الطبقة الأولى في العصر الأموي.",
    answer: false,
    correction: "هو شاعر جاهلي.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t3",
    part: 4,
    type: "tf",
    question: "امتاز شعر زهير بمتانة الألفاظ وسهولة العبارات والإيجاز.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t4",
    part: 4,
    type: "tf",
    question: "اتسم شعر زهير بن أبي سلمى بالإطالة والألفاظ الغريبة.",
    answer: false,
    correction: "اتسم بالمتانة والسهولة والإيجاز.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t5",
    part: 4,
    type: "tf",
    question: "كان عمر بن الخطاب يكره سماع شعر زهير ويؤخره عن غيره من الشعراء.",
    answer: false,
    correction: "كان يُعجب بشعره ويقدّمه.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t6",
    part: 4,
    type: "tf",
    question: "ظاهرة الالتفات في الضمائر من الظواهر التي ميّزت شعر زهير.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t7",
    part: 4,
    type: "tf",
    question: "ظاهرة الالتفات في الضمائر أُزيلت تمامًا من شعر زهير.",
    answer: false,
    correction: "هي من الظواهر البارزة في شعره.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t8",
    part: 4,
    type: "tf",
    question: "أنشد زهير معلقته بسبب الحرب التي دارت رحاها بين تميم والحجاز.",
    answer: false,
    correction: "بسبب الحرب بين عبس وذبيان (داحس والغبراء).",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t9",
    part: 4,
    type: "tf",
    question: "نشأ شعر الحماسة عند العرب قديمًا في ظل الحروب بين القبائل.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t10",
    part: 4,
    type: "tf",
    question: "أسلوب زهير في «وما الحرب إلا ما علمتم وذقتم» نفي فقط.",
    answer: false,
    correction: "هو أسلوب قصر بالنفي والاستثناء.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t11",
    part: 4,
    type: "tf",
    question: "استعمال الفعل «ذقتم» يشير إلى عمق الإحساس بسلبيات الحرب.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t12",
    part: 4,
    type: "tf",
    question: "قول الشاعر: «فتعرككم عرك الرحى بثفالها» فيه تشبيه بليغ.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p4-t13",
    part: 4,
    type: "tf",
    question: "استعمل زهير بحر الطويل ليشير إلى خسائر الحرب بين الطرفين.",
    answer: false,
    correction: "ليتناسب مع طول الحرب بين القبيلتين.",
    isPastYears: true,
    isThisYear: false
  },

  // =========================================================
  // الجزء 5: مقومات التذوق (19 اختر + 15 صح وخطأ + 4 جديدة السنة دي)
  // =========================================================
  {
    id: "p5-m1",
    part: 5,
    type: "mcq",
    question: "تشير المقومات الفكرية في النصوص الأدبية إلى العنصر:",
    options: ["العقلي", "المعنوي", "الانفعالي", "الخيالي"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m2",
    part: 5,
    type: "mcq",
    question: "تذوق الأفكار في النص الأدبي يكون:",
    options: ["بتحديد الأفكار المحورية والجزئية", "بالوقوف على المعاني الضمنية", "بالبحث عن تأثير الفكرة في المتلقي", "كل ما سبق صحيح"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m3",
    part: 5,
    type: "mcq",
    question: "من مقاييس جمال الأفكار في العمل الأدبي:",
    options: ["أن تكون الفكرة مستقلة عن غيرها", "أن تتصف الفكرة بالعمق والترابط", "أن تكون سطحية", "أن تكون غامضة"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m4",
    part: 5,
    type: "mcq",
    question: "صدق الأفكار في الأعمال الأدبية يُقصد به:",
    options: ["الصدق الواقعي", "الصدق الفني الأدبي", "الصدق التاريخي", "الصدق العلمي"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m5",
    part: 5,
    type: "mcq",
    question: "تشير المقومات العاطفية في النصوص الأدبية إلى:",
    options: ["الانفعالات المجتمعة نحو عدة أشياء", "الانفعالات المجتمعة نحو شيء واحد", "الانفعالات المتفرقة لأشياء متعددة", "الانفعالات المجتمعة فقط"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m6",
    part: 5,
    type: "mcq",
    question: "من مقومات العاطفة في العمل الأدبي:",
    options: ["صدق العاطفة وصحتها", "كثرة الألفاظ", "الغموض", "طول النص"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m7",
    part: 5,
    type: "mcq",
    question: "نوع الخيال الذي يؤلف صاحبه صورًا حسية جديدة:",
    options: ["التفسيري", "التأليفي", "البياني", "الابتكاري"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m8",
    part: 5,
    type: "mcq",
    question: "نوع الخيال الذي يربط بين الأشياء المتشابهة إذا ضمها إطار عاطفي واحد:",
    options: ["التفسيري", "التأليفي", "الابتكاري", "الواقعي"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m9",
    part: 5,
    type: "mcq",
    question: "نوع الخيال الذي لا يهتم بوصف الأشياء الخارجية بل بتفسيرها:",
    options: ["البياني (التفسيري)", "التأليفي", "الابتكاري", "الواقعي"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m10",
    part: 5,
    type: "mcq",
    question: "يُقصد بالمقومات الفنية في تذوق النصوص الأدبية:",
    options: ["القالب الذي لا يحوي أفكارًا", "الجانب المعنوي", "الجانب المادي للنص", "كل ما سبق"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m11",
    part: 5,
    type: "mcq",
    question: "الألفاظ أساس بنية النص الأدبي، وتكمن قيمتها في:",
    options: ["قوتها", "تذوقها", "دلالتها", "كل ما سبق صحيح"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m12",
    part: 5,
    type: "mcq",
    question: "يشير مصطلح التراكيب كمقوم من مقومات النص الأدبي إلى:",
    options: ["اجتماع الألفاظ دون المعاني", "اجتماع الألفاظ لإفادة المعاني", "رموز المعاني ومدى التصوير", "لا شيء مما سبق"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m13",
    part: 5,
    type: "mcq",
    question: "تتمثل الأساليب اللغوية كمقوم فني في:",
    options: ["اجتماع الألفاظ لإفادة المعاني", "رموز المعاني ومادة التصوير", "المذهب (الطريقة) الذي يُعبَّر به عن المعنى", "الأفكار المحورية"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m14",
    part: 5,
    type: "mcq",
    question: "يشير مصطلح المحسنات المعنوية في النصوص الأدبية إلى:",
    options: ["التحسين الذي يعود إلى المعنى", "التحسين الذي يعود إلى اللفظ", "تميز اللغة الشعرية بالإيقاع", "وحدة القافية"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m15",
    part: 5,
    type: "mcq",
    question: "من أمثلة المحسنات اللفظية:",
    options: ["الجناس", "الطباق", "المقابلة", "التورية"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m16",
    part: 5,
    type: "mcq",
    question: "من أمثلة المحسنات المعنوية:",
    options: ["السجع", "الجناس", "رد الأعجاز على الصدور", "المقابلة"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m17",
    part: 5,
    type: "mcq",
    question: "من المحسنات البديعية في النصوص الأدبية:",
    options: ["التجنيس", "الترصيع", "حسن التقسيم", "كل ما سبق صحيح"],
    answer: 3,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 43
  },
  {
    id: "p5-m18",
    part: 5,
    type: "mcq",
    question: "الموسيقى في الشعر:",
    options: ["لا تنفصم عن المعنى", "لا قيمة لها في التذوق", "تقتصر على القافية", "تنفصل عن الكلمات"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-m19",
    part: 5,
    type: "mcq",
    question: "خلع المعاني الإنسانية على ما لا يعقل يسمى عند النقاد:",
    options: ["تشخيصًا", "تورية", "كناية", "استعارة"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t1",
    part: 5,
    type: "tf",
    question: "يعد المقوم الفكري أساسًا في جميع الآثار الأدبية ذات القيمة الفنية.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t2",
    part: 5,
    type: "tf",
    question: "لا تتفاوت أهمية الفكرة بين الأجناس الأدبية شعرًا كانت أو نثرًا.",
    answer: false,
    correction: "تتفاوت أهمية الفكرة بين الأجناس الأدبية.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t3",
    part: 5,
    type: "tf",
    question: "يشير مصطلح المكونات الفكرية إلى العنصر العقلي في النص الأدبي.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t4",
    part: 5,
    type: "tf",
    question: "من العوامل المساعدة لتذوق أفكار النص تحديد الفكرة المحورية والأفكار الجزئية.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t5",
    part: 5,
    type: "tf",
    question: "من مقاييس جمال الأفكار أن تكون الفكرة مستقلة عن غيرها.",
    answer: false,
    correction: "أن تتصف بالعمق والترابط.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t6",
    part: 5,
    type: "tf",
    question: "تمثل المقومات الفكرية في العمل الأدبي جملة من الانفعالات نحو شيء واحد.",
    answer: false,
    correction: "هذا تعريف المقومات العاطفية.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t7",
    part: 5,
    type: "tf",
    question: "الخيال الابتكاري يؤلف صاحبه صورًا حسية جديدة عناصرها موجودة في ذاكرة الأديب.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t8",
    part: 5,
    type: "tf",
    question: "الخيال الابتكاري يربط بين الأشياء إذا جمعها إطار عاطفي واحد.",
    answer: false,
    correction: "هذا الخيال التأليفي.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t9",
    part: 5,
    type: "tf",
    question: "الخيال التأليفي يربط بين الأشياء المختلفة إذا ضمها إطار عاطفي واحد.",
    answer: false,
    correction: "يربط بين الأشياء المتشابهة.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t10",
    part: 5,
    type: "tf",
    question: "يُعنى الخيال البياني بوصف الأشياء الخارجية.",
    answer: false,
    correction: "لا يهتم بوصفها، بل بتفسيرها.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t11",
    part: 5,
    type: "tf",
    question: "المحسنات المعنوية يكون التحسين فيها راجعًا إلى اللفظ أولًا ثم المعنى.",
    answer: false,
    correction: "التحسين فيها راجع إلى المعنى أولًا ثم يتبعه اللفظ.",
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 45
  },
  {
    id: "p5-t12",
    part: 5,
    type: "tf",
    question: "القافية أساس التوازن في لغة الشعر ولها قيمتها في تذوق النص الشعري.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t13",
    part: 5,
    type: "tf",
    question: "يشير مصطلح الإيقاع في النصوص الأدبية إلى القافية فقط.",
    answer: false,
    correction: "يشير إلى الوزن والقافية معًا.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t14",
    part: 5,
    type: "tf",
    question: "يختلف بناء النص الأدبي من فن إلى آخر.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-t15",
    part: 5,
    type: "tf",
    question: "يحتاج فن الخطابة إلى المواءمة بين العقل والعاطفة.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p5-ty46",
    part: 5,
    type: "tf",
    question: "الإيقاع الموسيقي شرط أساسي لتذوّق الشعر.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 46
  },
  {
    id: "p5-ty48",
    part: 5,
    type: "tf",
    question: "يشير مصطلح «التشخيص» في الأدب إلى خلع المعاني الإنسانية على مَن يعقل.",
    answer: false,
    correction: "التشخيص هو خلع المعاني الإنسانية على ما لا يعقل.",
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 48
  },
  {
    id: "p5-ty49",
    part: 5,
    type: "tf",
    question: "لا يهتم صاحب الخيال البياني بوصف الأشياء، وإنما يهتم بتفسيرها.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 49
  },
  {
    id: "p5-ty50",
    part: 5,
    type: "tf",
    question: "من مقاييس جمال الأفكار في الأعمال الأدبية، شعرية كانت أو نثرية، أن تتصف بالعمق والترابط.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 50
  },

  // =========================================================
  // الجزء 6: نص الفرزدق: ذئب على مائدة الفرزدق (14 اختر + 7 صح وخطأ)
  // =========================================================
  {
    id: "p6-m1",
    part: 6,
    type: "mcq",
    question: "يمثل نص الفرزدق الأدب في العصر:",
    options: ["الجاهلي", "الإسلامي", "الأموي", "العباسي"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m2",
    part: 6,
    type: "mcq",
    question: "خلع الصفات البشرية على الحيوان في الشعر يسميه النقاد:",
    options: ["التمثيل", "التشبيه", "التشخيص", "التجنيس"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m3",
    part: 6,
    type: "mcq",
    question: "قول الشاعر: «وما كان صاحبًا» كناية عن:",
    options: ["خطورة الذئب", "سواد الليل", "كثرة الزاد", "حسن المعاشرة"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m4",
    part: 6,
    type: "mcq",
    question: "قول الفرزدق: «فبتّ أقدّ الزاد بيني وبينه ... على ضوء نار مرة ودخان» كناية عن:",
    options: ["خوفه من الذئب", "سواد الليل", "كثرة الزاد", "حسن المعاشرة"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m5",
    part: 6,
    type: "mcq",
    question: "قول الشاعر: «وقائم سيفي من يدي بمكان» كناية عن:",
    options: ["حذر الشاعر", "اطمئنانه", "حسن الشاعر", "الاطمئنان لجوار الذئب"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m6",
    part: 6,
    type: "mcq",
    question: "استعمال الشاعر للفظ «تكشّر» في قوله: «فقلت له لما تكشّر ضاحكًا» يوحي بـ:",
    options: ["الأمن", "الرهبة والخوف", "الجشع", "الشجاعة"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m7",
    part: 6,
    type: "mcq",
    question: "تكرار الفعل «قلت» في قصيدة الفرزدق يشير إلى أن النص قائم على:",
    options: ["الإنشاء", "الحوار", "الاستفسار", "الإنكار"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m8",
    part: 6,
    type: "mcq",
    question: "تأثر الفرزدق في نصه بالشاعر:",
    options: ["زهير بن أبي سلمى", "امرئ القيس", "عنترة بن شداد", "لبيد بن ربيعة"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m9",
    part: 6,
    type: "mcq",
    question: "عبارة «كنتما أُخيّين» في قول الفرزدق: «وأنت امرؤ يا ذئب والغدر كنتما ... أُخيّين كانا أُرضعا بلبان»:",
    options: ["استعارة تصريحية", "تشبيه بليغ", "مجاز مرسل", "استعارة مكنية"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m10",
    part: 6,
    type: "mcq",
    question: "استعمال لفظ «امرؤ» في قوله: «وأنت امرؤ يا ذئب» فيه:",
    options: ["تشخيص", "وصف", "تحليل", "تصنيف"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m11",
    part: 6,
    type: "mcq",
    question: "استعمال كلمة «امرؤ» في البيت السابق يوحي بـ:",
    options: ["الضعف", "رباطة الجأش", "الأمن", "الفزع"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m12",
    part: 6,
    type: "mcq",
    question: "استعمال صيغة التصغير في «أُخيّين» يوحي بـ:",
    options: ["تأصل صفة الوفاء في الذئب", "ضعف الشاعر", "تأصل صفة الغدر في الذئب", "شجاعة الشاعر"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m13",
    part: 6,
    type: "mcq",
    question: "استعمال الشاعر عبارة «ولو غيرنا نبّهت تلتمس القرى» يسميه النقاد أسلوب:",
    options: ["المزاوجة", "الممازحة", "الموازنة", "المغالطة"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-m14",
    part: 6,
    type: "mcq",
    question: "استعمال الضمير المثنى «هما» في قوله: «وإن هما تعاطى القنا» يوحي بتركيز الشاعر على:",
    options: ["وفاء الذئب", "غدر الذئب", "البعد عن مصاحبة الذئب", "صحبة الرفيقين"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-t1",
    part: 6,
    type: "tf",
    question: "نص الفرزدق نص وصفي يقوم على التصوير القصصي الحواري.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-t2",
    part: 6,
    type: "tf",
    question: "ذكر الحيوان في الشعر العربي كان نادرًا.",
    answer: false,
    correction: "كان شائعًا كثيرًا.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-t3",
    part: 6,
    type: "tf",
    question: "خلع الصفات البشرية على الحيوان يسميه النقاد التشخيص.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-t4",
    part: 6,
    type: "tf",
    question: "قول الفرزدق «ضاحكًا» بعد «تكشّر» يُظهر عدم خوفه من الذئب.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-t5",
    part: 6,
    type: "tf",
    question: "تأثر الفرزدق في شعره عن الذئب بشعر البحتري.",
    answer: false,
    correction: "تأثر بامرئ القيس.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-t6",
    part: 6,
    type: "tf",
    question: "قول الشاعر «فبت أقد الزاد» كناية عن حسن المعاشرة.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p6-t7",
    part: 6,
    type: "tf",
    question: "ظهرت في نص الفرزدق بعض العادات الاجتماعية عند العرب.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },

  // =========================================================
  // الجزء 7: المضمون والعنوان والمطلع ووحدة النص (24 اختر + 25 صح وخطأ + 7 جديدة السنة دي)
  // =========================================================
  {
    id: "p7-m1",
    part: 7,
    type: "mcq",
    question: "يشير مصطلح المضمون إلى:",
    options: ["الموضوعات والرؤى في النص", "الأفكار الجزئية فقط", "الأفكار العامة فقط", "المحسنات البديعية"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m2",
    part: 7,
    type: "mcq",
    question: "المضامين التي تكشف عن موضوعات العمل الأدبي يناسبها وصف:",
    options: ["الاتجاه", "الغرض", "البناء", "الإيقاع"],
    answer: 1,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 10
  },
  {
    id: "p7-m3",
    part: 7,
    type: "mcq",
    question: "المضامين التي تكشف عن رؤية الشاعر وفكره يناسبها وصف:",
    options: ["الغرض", "الاتجاه", "الفكرة المحورية", "الفكرة الجزئية"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m4",
    part: 7,
    type: "mcq",
    question: "معظم الشعر القديم يناسبه وصف:",
    options: ["الاتجاه", "الغرض", "البناء", "الإيقاع"],
    answer: 1,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 11
  },
  {
    id: "p7-m5",
    part: 7,
    type: "mcq",
    question: "معظم الشعر الحديث والمعاصر يناسبه وصف:",
    options: ["الاتجاه", "الغرض", "البناء", "الإيقاع"],
    answer: 0,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 12
  },
  {
    id: "p7-m6",
    part: 7,
    type: "mcq",
    question: "لتحليل مضمون النص لا بد من دراسة:",
    options: ["الأفكار العامة (المحورية)", "الأفكار الجزئية", "الأفكار العامة والجزئية معًا", "المحسنات فقط"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m7",
    part: 7,
    type: "mcq",
    question: "عنونة الدواوين والقصائد الشعرية صارت مطلبًا من مطالب:",
    options: ["العصر الجاهلي", "عصر النهضة", "العصر العباسي", "العصر الأموي"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m8",
    part: 7,
    type: "mcq",
    question: "يشير مصطلح العنوان المضمون إلى العنوان الذي:",
    options: ["يحمل إيحاءً", "يتصل بمعنى النص", "يحمل تضمينًا", "يحمل تفسيرًا"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m9",
    part: 7,
    type: "mcq",
    question: "العنوان الإبداع:",
    options: ["أكثر اتصالًا بمعنى النص", "يلمح مباشرة لمعنى النص", "يخضع للإيحاء والتأويل", "يكشف عن مسار النص"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m10",
    part: 7,
    type: "mcq",
    question: "حوّل المجددون من الشعراء جماليات الابتداء (المطلع) إلى:",
    options: ["وسط القصيدة", "نهايتها", "العنوان", "الأفكار الجزئية"],
    answer: 2,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 31
  },
  {
    id: "p7-m11",
    part: 7,
    type: "mcq",
    question: "جزء النص الذي يشير إلى مصطلح «المفتاح» للقصيدة هو:",
    options: ["العنوان", "المطلع", "الخاتمة", "الوسط"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m12",
    part: 7,
    type: "mcq",
    question: "جزء النص الذي يشير إلى مصطلح «القفل» للقصيدة هو:",
    options: ["العنوان", "المطلع", "الخاتمة", "الوسط"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m13",
    part: 7,
    type: "mcq",
    question: "نوع من المطالع يدخل صاحبه على المضمون مباشرة:",
    options: ["المباغت", "التمهيدي", "القصصي", "الروائي"],
    answer: 0,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 22
  },
  {
    id: "p7-m14",
    part: 7,
    type: "mcq",
    question: "نوع من المطالع يمهد صاحبه للنص بطرائق مختلفة:",
    options: ["المباغت", "القصصي", "التمهيدي", "الروائي"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m15",
    part: 7,
    type: "mcq",
    question: "يمثل قول الشاعر: «عامان مرّا عليها يا مقبّلتي ... وعطرها لم يزل يجري على شفتي» المطلع:",
    options: ["المباغت", "التمهيدي", "القصصي", "الروائي"],
    answer: 0,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 21
  },
  {
    id: "p7-m16",
    part: 7,
    type: "mcq",
    question: "يمثل قول الشاعر: «سحب تلوح ورعدها يتكلم ... والأرض تسمع ما يقال وتفهم» المطلع:",
    options: ["المباغت", "التمهيدي", "القصصي", "المبدئي"],
    answer: 1,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 20
  },
  {
    id: "p7-m17",
    part: 7,
    type: "mcq",
    question: "يقصد بمصطلح «توالد النص»:",
    options: ["أفكار النص", "حجم النص", "موسيقى النص", "معاني النص"],
    answer: 1,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 24
  },
  {
    id: "p7-m18",
    part: 7,
    type: "mcq",
    question: "يقصد بمصطلح الوحدة الموضوعية (وحدة الموضوع) أن القصيدة:",
    options: ["تدور حول فكرة واحدة", "تدور حول موضوع واحد", "تدور حول عدة موضوعات", "تتداخل فيها الموضوعات"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m19",
    part: 7,
    type: "mcq",
    question: "الوحدة التي تشير إلى تلاحم أجزاء النص تلاحمًا أسلوبيًّا ومعنويًّا هي الوحدة:",
    options: ["الموضوعية", "الجزئية", "العضوية", "الكلية"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m20",
    part: 7,
    type: "mcq",
    question: "يقصد بمصطلح وحدة الجو النفسي:",
    options: ["وحدة الشعور والإحساس", "وحدة الموضوعات", "وحدة الأفكار", "وحدة الأساليب اللغوية"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m21",
    part: 7,
    type: "mcq",
    question: "إذا عالج النص موضوعًا واحدًا فإن وحدته تكون:",
    options: ["موضوعية", "عضوية", "فنية", "لا شيء مما سبق"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m22",
    part: 7,
    type: "mcq",
    question: "تعدد الموضوعات داخل القصيدة الواحدة كان مطلبًا عند شعراء:",
    options: ["العصر الحديث", "العصور الوسطى", "العصر القديم", "عصر النهضة"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-m23",
    part: 7,
    type: "mcq",
    question: "المصطلح الذي يشير إلى وجود علاقة بين نص ونص آخر هو:",
    options: ["التبادل اللفظي", "المطلع اللفظي", "التعالق النصي (التناص)", "الوحدة العضوية"],
    answer: 2,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 29
  },
  {
    id: "p7-m24",
    part: 7,
    type: "mcq",
    question: "من وجوه التعالق النصي (التناص) عند نقاد الأدب:",
    options: ["المناقضات", "السرقات", "الاقتباس", "كل ما سبق"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-ty23",
    part: 7,
    type: "mcq",
    question: "ما نوع المطلع الذي يستفيد صاحبه من آليات الافتتاح القصصي؟",
    options: ["المباغت", "التمهيد", "الروائي", "القصصي"],
    answer: 3,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 23
  },
  {
    id: "p7-ty25",
    part: 7,
    type: "mcq",
    question: "كان طول النص وكثرة عدد الأبيات من مقاييس الجودة عند أيّ الشعراء؟",
    options: ["المُحدَثين", "المجدّدين", "الرومانسيين", "القدماء"],
    answer: 3,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 25
  },
  {
    id: "p7-t1",
    part: 7,
    type: "tf",
    question: "يشير مصطلح المضمون إلى ما اشتمل عليه النص من موضوعات ورؤى.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 9
  },
  {
    id: "p7-t2",
    part: 7,
    type: "tf",
    question: "يشير مصطلح الاتجاه إلى رؤية النص بصورة عامة.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 13
  },
  {
    id: "p7-t3",
    part: 7,
    type: "tf",
    question: "الأفكار الجزئية هي التي يمكن تتبعها من خلال مقاطع العمل الأدبي.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t4",
    part: 7,
    type: "tf",
    question: "الأفكار الجزئية هي التي يعالج فيها الشاعر أجزاء محددة.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t5",
    part: 7,
    type: "tf",
    question: "الأفكار الجزئية في النص هي التي يدور فيها مضمون النص كله.",
    answer: false,
    correction: "الأفكار العامة (المحورية) هي التي يدور حولها المضمون.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t6",
    part: 7,
    type: "tf",
    question: "عنونة النصوص الشعرية كانت مطلبًا فنيًّا في العصور المتقدمة.",
    answer: false,
    correction: "صارت مطلبًا من مطالب عصر النهضة.",
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 15
  },
  {
    id: "p7-t7",
    part: 7,
    type: "tf",
    question: "العنوان الإبداع يحمل قدرًا من الإبهام قد يتعذر معه التحقق من مسار النص ودلالته.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t8",
    part: 7,
    type: "tf",
    question: "يهدف العنوان الإبداع إلى إيجاد جو من الإغراء والتشويق.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t9",
    part: 7,
    type: "tf",
    question: "العنوان الإبداع في عرف النقاد يخضع للإيحاء دون التأويل.",
    answer: false,
    correction: "يخضع للإيحاء والتأويل معًا.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t10",
    part: 7,
    type: "tf",
    question: "تخلو ابتداءات الشعراء المجددين من معالم التمهيد المتبعة في المطالع.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t11",
    part: 7,
    type: "tf",
    question: "ابتداءات الشعراء المجددين تتجه صوب المضمون مباشرة.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 19
  },
  {
    id: "p7-t12",
    part: 7,
    type: "tf",
    question: "لا يُشترط في مطلع القصائد عند الشعراء المجددين أن يكون مصرّعًا.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t13",
    part: 7,
    type: "tf",
    question: "يمثل قول الشاعر: «سحب تلوح ورعد يتكلم» المطلع القصصي.",
    answer: false,
    correction: "يمثل المطلع التمهيدي.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t14",
    part: 7,
    type: "tf",
    question: "المطلع القصصي أسلوب يمهد لمضمون النص بطرائق مختلفة.",
    answer: false,
    correction: "هذا المطلع التمهيدي.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t15",
    part: 7,
    type: "tf",
    question: "يقصد بالتوالد النصي استيفاؤه للأفكار العامة والجزئية.",
    answer: false,
    correction: "يقصد به حجم النص.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t16",
    part: 7,
    type: "tf",
    question: "طول القصائد في العصر الحديث يمنح قائلها وسام طبع وقدرة.",
    answer: false,
    correction: "لم يعد طول القصيدة في العصر الحديث يمنح قائلها ذلك.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t17",
    part: 7,
    type: "tf",
    question: "استعاض كثير من شعراء العصر القديم عن آليات التطويل بآليات إبداعية أخرى كالإيجاز.",
    answer: false,
    correction: "ذلك عند شعراء العصر الحديث.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t18",
    part: 7,
    type: "tf",
    question: "يقصد بوحدة الموضوع (الوحدة الموضوعية) أن تشتمل القصيدة على موضوع واحد يكون محورها.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 26
  },
  {
    id: "p7-t19",
    part: 7,
    type: "tf",
    question: "يشير مصطلح الوحدة العضوية إلى أن النص يتناول موضوعًا واحدًا لا يتعداه.",
    answer: false,
    correction: "هذا مصطلح الوحدة الموضوعية.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t20",
    part: 7,
    type: "tf",
    question: "يشير مصطلح الوحدة العضوية إلى تلاحم أجزاء النص تلاحمًا أسلوبيًّا ومعنويًّا.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t21",
    part: 7,
    type: "tf",
    question: "يقصد بالوحدة الموضوعية تلاحم الأجزاء تلاحمًا أسلوبيًّا ومعنويًّا.",
    answer: false,
    correction: "هذا تعريف الوحدة العضوية.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t22",
    part: 7,
    type: "tf",
    question: "عاب النقاد على الشاعر في العصر الحديث الجمع بين الموضوعات في القصيدة الواحدة.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t23",
    part: 7,
    type: "tf",
    question: "يعتبر تعدد الموضوعات داخل القصيدة الواحدة مطلبًا من مطالب شعراء العصر القديم.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-t24",
    part: 7,
    type: "tf",
    question: "من صور التعالق النصي عند النقاد المعاصرين الاقتباس والتضمين.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 28
  },
  {
    id: "p7-t25",
    part: 7,
    type: "tf",
    question: "المصطلح الذي يشير إلى وجود علاقة بين نص وآخر هو وحدة النصوص الأدبية.",
    answer: false,
    correction: "هو التعالق النصي (التناص).",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p7-ty14",
    part: 7,
    type: "tf",
    question: "الأفكار العامة هي تلك الأفكار المحورية التي يدور فيها مضمون النص.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 14
  },
  {
    id: "p7-ty16",
    part: 7,
    type: "tf",
    question: "عنونة النصوص الشعرية كانت مطلبًا من مطالب عصر النهضة.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 16
  },
  {
    id: "p7-ty17",
    part: 7,
    type: "tf",
    question: "يمكن الكشف عن مسار النص من خلال العنوان المضمون.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 17
  },
  {
    id: "p7-ty18",
    part: 7,
    type: "tf",
    question: "يُعدّ المطلع الواجهة التي تعطي التصوّر الأول عن القصيدة.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 18
  },
  {
    id: "p7-ty27",
    part: 7,
    type: "tf",
    question: "كانت الوحدة الموضوعية مطلبًا أساسيًّا عند الشعراء في العصر القديم.",
    answer: false,
    correction: "كانت القصيدة القديمة قد تجمع أكثر من غرض.",
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 27
  },

  // =========================================================
  // الجزء 8: الخواتيم والدلالة والصورة (12 اختر + 19 صح وخطأ + 4 جديدة السنة دي)
  // =========================================================
  {
    id: "p8-m1",
    part: 8,
    type: "mcq",
    question: "الخاتمة التي لا تظهر معها ملامح واضحة لنهاية النص هي الخاتمة:",
    options: ["المفتوحة", "الحكمة", "الآلية", "الخلاصة"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-m2",
    part: 8,
    type: "mcq",
    question: "الخاتمة التي يُغلق فيها الشاعر نصه على رؤية تأملية أو تساؤلية هي الخاتمة:",
    options: ["المفتوحة", "الخلاصة", "الحكمة", "الآلية"],
    answer: 2,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 37
  },
  {
    id: "p8-m3",
    part: 8,
    type: "mcq",
    question: "نوع من الخواتيم يوظف صاحبه الألفاظ والتراكيب لإشعار المتلقي بنهاية القصيدة:",
    options: ["المفتوحة", "الحكمة", "الخلاصة", "الآلية"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-m4",
    part: 8,
    type: "mcq",
    question: "يشير قول الشاعر: «مجروحةٌ أحيا بهم دائمًا لي ... خافقٌ أجبرته أن يكتما» إلى الخاتمة:",
    options: ["المفتوحة", "الحكمة", "الآلية", "الخلاصة"],
    answer: 0,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 38
  },
  {
    id: "p8-m5",
    part: 8,
    type: "mcq",
    question: "يشير قول الشاعر: «لا حاضر يقوى بغير جذوره ... أيشاد من غير الأساس بناء؟» إلى الخاتمة:",
    options: ["المفتوحة", "الحكمة", "الآلية", "الخلاصة"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-m6",
    part: 8,
    type: "mcq",
    question: "يشير قول الشاعر: «فلتبق يا وطني للحب سنبلة ... على ثراها غرسنا أجمل الصور» إلى الخاتمة:",
    options: ["المفتوحة", "الحكمة", "الآلية", "الخلاصة"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-m7",
    part: 8,
    type: "mcq",
    question: "يشير قول الشاعر: «هذي الحياة صلاحها بالأم أو ... فعليكم يا قوم ألف سلام» إلى الخاتمة:",
    options: ["المفتوحة", "الحكمة", "الآلية", "الخلاصة"],
    answer: 3,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 35
  },
  {
    id: "p8-m8",
    part: 8,
    type: "mcq",
    question: "نوع من الدلالة يرتكز على الترميز داخل النص الأدبي:",
    options: ["العميقة", "القريبة", "الغامضة", "السطحية"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-m9",
    part: 8,
    type: "mcq",
    question: "استشهد النقاد بقول الشاعر: «رحلت والحزن في عيني خارطة ... لمحت فيها خطوط الوهم خطين» على الدلالة:",
    options: ["القريبة", "العميقة", "الغامضة", "المفتوحة"],
    answer: 2,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 42
  },
  {
    id: "p8-m10",
    part: 8,
    type: "mcq",
    question: "الصورة التي تتوالد في مقطع شعري هي الصورة:",
    options: ["المركبة", "المفردة", "المتداخلة", "الجزئية"],
    answer: 0,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 34
  },
  {
    id: "p8-m11",
    part: 8,
    type: "mcq",
    question: "تتسم الصورة المفردة في العمل الأدبي بـ:",
    options: ["وضوح الأجزاء", "غموض الأجزاء", "التوالد في مقطع", "الارتباط بغيرها من الصور"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-m12",
    part: 8,
    type: "mcq",
    question: "الصورة التي تتسم باعتدال الدلالة ووفرة النماذج في النص الواحد هي الصورة:",
    options: ["المركبة", "المستقلة", "الجزئية", "المفردة"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-ty39",
    part: 8,
    type: "mcq",
    question: "أيّ مما يأتي من أساليب النظم الشعري التي نستخدمها في تحليل النصوص الشعرية؟",
    options: ["الفصل", "الوصل", "التقديم", "كل ما سبق صحيح"],
    answer: 3,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 39
  },
  {
    id: "p8-ty41",
    part: 8,
    type: "mcq",
    question: "ما نوع الدلالة التي تفصح عنها معاجم اللغة؟",
    options: ["الدلالة البعيدة", "الدلالة القريبة", "الدلالة الغامضة", "الدلالة العميقة"],
    answer: 1,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 41
  },
  {
    id: "p8-t1",
    part: 8,
    type: "tf",
    question: "لم يهتم الشعراء القدماء برسم نهايات محددة لقصائدهم.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 30
  },
  {
    id: "p8-t2",
    part: 8,
    type: "tf",
    question: "اعتنى الشعراء القدماء برسم نهايات محددة لقصائدهم.",
    answer: false,
    correction: "لم يهتموا برسم نهايات محددة.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t3",
    part: 8,
    type: "tf",
    question: "خواتيم القصائد على تنوعها لا يجمع بينها إلا الدلالة على النهاية.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t4",
    part: 8,
    type: "tf",
    question: "خواتيم العمل الأدبي على تنوعها لا يجمع بينها إلا الدلالة على بداية الموضوع.",
    answer: false,
    correction: "الدلالة على النهاية.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t5",
    part: 8,
    type: "tf",
    question: "الخاتمة الحكمة يغلق فيها الشاعر النص على رؤية تأملية أو تساؤلية.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t6",
    part: 8,
    type: "tf",
    question: "الخاتمة التي يغلق فيها الشاعر نصه على رؤية تأملية هي الخاتمة الخلاصة.",
    answer: false,
    correction: "هي الخاتمة الحكمة.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t7",
    part: 8,
    type: "tf",
    question: "الخاتمة الحكمة لا تظهر معها ملامح واضحة لنهاية النص.",
    answer: false,
    correction: "هذه الخاتمة المفتوحة.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t8",
    part: 8,
    type: "tf",
    question: "الخاتمة التي لا تظهر معها ملامح واضحة للنهاية هي الخاتمة الآلية.",
    answer: false,
    correction: "هي الخاتمة المفتوحة.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t9",
    part: 8,
    type: "tf",
    question: "الخاتمة الخلاصة توجز رؤية الشاعر في القصيدة.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t10",
    part: 8,
    type: "tf",
    question: "يقتصر المستوى الدلالي في تحليل النصوص على مخرجات المعاجم اللغوية فقط.",
    answer: false,
    correction: "لا يقتصر عليها؛ فهناك الدلالة العميقة والغامضة وما يوحي به السياق من معانٍ.",
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 40
  },
  {
    id: "p8-t11",
    part: 8,
    type: "tf",
    question: "الدلالة القريبة هي التي تفصح عنها المعاجم بعد جهد من التأويل والتفسير.",
    answer: false,
    correction: "تفصح عنها المعاجم دون جهد في التأويل.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t12",
    part: 8,
    type: "tf",
    question: "الدلالة العميقة يمكن التوصل إليها عن طريق المعاجم اللغوية.",
    answer: false,
    correction: "ترتكز على الترميز ولا تكفي فيها المعاجم.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t13",
    part: 8,
    type: "tf",
    question: "الدلالة الغامضة لا يقترب منها المتلقي المتميز.",
    answer: false,
    correction: "يقترب منها المتلقي المتميز.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t14",
    part: 8,
    type: "tf",
    question: "قد يرد الشاعر الدلالة الغامضة رغبةً في التمويه على المتلقي.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 52
  },
  {
    id: "p8-t15",
    part: 8,
    type: "tf",
    question: "استُشهد بقول الشاعر: «يا من تحديت في حبي له مدنًا بحالها وسأمضي في تحديها» على الدلالة الغامضة.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t16",
    part: 8,
    type: "tf",
    question: "تكتسب الصورة المفردة مقوماتها البيانية بشكل منفرد.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t17",
    part: 8,
    type: "tf",
    question: "تكتسب الصورة المركبة مقوماتها البيانية بشكل منفرد.",
    answer: false,
    correction: "هذه الصورة المفردة؛ أما المركبة فتتوالد في مقطع.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-t18",
    part: 8,
    type: "tf",
    question: "الصورة المركبة تتوالد في مقطع شعري من خلال مشهد جزئي متكامل.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 53
  },
  {
    id: "p8-t19",
    part: 8,
    type: "tf",
    question: "تتسم الصورة المفردة بقلة النماذج.",
    answer: false,
    correction: "تتسم بوضوح الأجزاء ووفرة النماذج.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p8-ty44",
    part: 8,
    type: "tf",
    question: "تتسم الصورة المفردة في العمل الأدبي، شعرًا كان أو نثرًا، بوضوح الأجزاء.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 44
  },
  {
    id: "p8-ty51",
    part: 8,
    type: "tf",
    question: "الدلالة الغامضة في النصوص الشعرية لا يقترب منها إلا المتلقي المتميز.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 51
  },

  // =========================================================
  // الجزء 9: موسيقى الأدب والتصوير (13 اختر + 17 صح وخطأ + 11 جديدة السنة دي)
  // =========================================================
  {
    id: "p9-m1",
    part: 9,
    type: "mcq",
    question: "اللون الموسيقي الذي تتساوى فيه فقرتان في الوزن والتقفية يسمى:",
    options: ["السجع المرصع", "التسميط", "التصريع", "الجناس"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-m2",
    part: 9,
    type: "mcq",
    question: "يشير قول امرئ القيس: «الماء منهمر والشد منحدر ... والقصب مضطمر والمتن ملحوب» إلى:",
    options: ["التجنيس", "التصريع", "السجع المرصع", "التسميط"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-m3",
    part: 9,
    type: "mcq",
    question: "يشير قول الحريري: «فهو يطبع الأسجاع بجواهر لفظه، ويقرع الأسماع بزواجر وعظه» إلى:",
    options: ["التجنيس", "التصريع", "التسميط", "السجع المرصع"],
    answer: 3,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-m4",
    part: 9,
    type: "mcq",
    question: "يشير مصطلح التسميط إلى وجود قافية في البيت الشعري تتكرر:",
    options: ["في الشطر الأول", "في الشطر الثاني", "عدة مرات في البيت", "مرة واحدة"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-m5",
    part: 9,
    type: "mcq",
    question: "يشير قول الشاعر: «هم القوم إن قالوا أصابوا وإن دعوا ... أجابوا وإن أعطوا أطابوا وأجزلوا» إلى:",
    options: ["التسميط", "التجنيس", "التصريع", "السجع المرصع"],
    answer: 0,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 57
  },
  {
    id: "p9-m6",
    part: 9,
    type: "mcq",
    question: "يشير قول الشاعر: «وحربٍ وردتُ وثغرٍ سددتُ ... وعلجٍ شددتُ عليه الحبالا» إلى:",
    options: ["التجنيس", "التسميط", "التصريع", "السجع المرصع"],
    answer: 1,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 58
  },
  {
    id: "p9-m7",
    part: 9,
    type: "mcq",
    question: "يشير قول الشاعر: «حدق الآجال آجال ... والهوى للمرء قتّال» إلى:",
    options: ["الجناس التام", "الجناس الناقص", "التصريع", "التسميط"],
    answer: 0,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 59
  },
  {
    id: "p9-m8",
    part: 9,
    type: "mcq",
    question: "استشهد النقاد بقول الشاعر: «ما مات من كرم الزمان فإنه ... يحيا لدى يحيى بن عبد الله» على:",
    options: ["الجناس التام", "الجناس الناقص", "التصريع", "الموازنة"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-m9",
    part: 9,
    type: "mcq",
    question: "استشهد النقاد بقول الشاعر: «فلم تضع الأعادي قدر شاني ... ولا قالوا فلان قد رشاني» على:",
    options: ["التصريع", "التسميط", "الموازنة", "الجناس التام"],
    answer: 3,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 36
  },
  {
    id: "p9-m10",
    part: 9,
    type: "mcq",
    question: "يشير قول الشاعر: «إن البكاء هو الشفاء ... من الجوى بين الجوانح» إلى:",
    options: ["التصريع", "التسميط", "الجناس التام", "الجناس المذيّل"],
    answer: 3,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 32
  },
  {
    id: "p9-m11",
    part: 9,
    type: "mcq",
    question: "استشهد النقاد بقول الشاعر: «يمدّون من أيدٍ عواصٍ عواصمٍ ... تصول بأسيافٍ قواضٍ قواضب» على:",
    options: ["الجناس التام", "الجناس المذيّل", "التصريع", "الموازنة"],
    answer: 1,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-m12",
    part: 9,
    type: "mcq",
    question: "يشير قول الشاعر: «أزورهم وسواد الليل يشفع لي ... وأنثني وبياض الصبح يغري بي» إلى:",
    options: ["التجنيس", "التصريع", "الموازنة", "التسميط"],
    answer: 2,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-m13",
    part: 9,
    type: "mcq",
    question: "يشير قول أبي تمام: «فأحجم لمّا لم يجد فيك مطمعًا ... وأقدم لمّا لم يجد عنك مهربا» إلى:",
    options: ["الموازنة", "التصريع", "التسميط", "الجناس المذيّل"],
    answer: 0,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-ty33",
    part: 9,
    type: "mcq",
    question: "إلام يشير مفهوم «ردّ الأعجاز على الصدور»؟",
    options: ["تكرار الكلمة فقط", "تكرار المعنى فقط", "تكرار الكلمة بما يقرب من معناها", "تكرار الحروف في الكلمات"],
    answer: 2,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 33
  },
  {
    id: "p9-t1",
    part: 9,
    type: "tf",
    question: "الموسيقى في الأدب مصاحبة للكلمات ولا تنفك عنها.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t2",
    part: 9,
    type: "tf",
    question: "الموسيقى في الإبداع الأدبي لها صورة واحدة لا تنفك عنها.",
    answer: false,
    correction: "لها صور متعددة.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t3",
    part: 9,
    type: "tf",
    question: "السجع المرصع كثير الانتشار في الإبداع الأدبي مقارنة بالصور السجعية الأخرى.",
    answer: false,
    correction: "هو قليل الانتشار.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t4",
    part: 9,
    type: "tf",
    question: "يشير مصطلح التسميط إلى وجود قافية ترد في البيت مرة واحدة.",
    answer: false,
    correction: "قافية تتكرر في البيت عدة مرات.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t5",
    part: 9,
    type: "tf",
    question: "يشير مصطلح التسميط إلى قافية تتكرر في الشطر الأول من البيت فقط.",
    answer: false,
    correction: "تتكرر عدة مرات في البيت.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t6",
    part: 9,
    type: "tf",
    question: "استشهد النقاد بقول الشاعر: «هم القوم إن قالوا أصابوا...» على التصريع.",
    answer: false,
    correction: "استشهدوا به على التسميط.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t7",
    part: 9,
    type: "tf",
    question: "استشهد النقاد بقول الشاعر: «إن البكاء هو الشفاء من الجوى بين الجوانح» على الجناس التام.",
    answer: false,
    correction: "على الجناس المذيّل.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t8",
    part: 9,
    type: "tf",
    question: "استشهد النقاد بقول الشاعر: «فأحجم لما لم يجد فيك مطمعًا...» على التصريع.",
    answer: false,
    correction: "على الموازنة.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t9",
    part: 9,
    type: "tf",
    question: "استشهد النقاد بقول الشاعر: «فأحجم لما لم يجد فيك مطمعًا ... وأقدم لما لم يجد عنك مهربًا» على الموازنة.",
    answer: true,
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 62
  },
  {
    id: "p9-t10",
    part: 9,
    type: "tf",
    question: "استشهد النقاد بقول الشاعر: «أزورهم وسواد الليل يشفع لي...» على التسميط.",
    answer: false,
    correction: "على الموازنة.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t11",
    part: 9,
    type: "tf",
    question: "يمكن للأديب أن يقدم المشهد الواحد بأكثر من عين.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t12",
    part: 9,
    type: "tf",
    question: "يستطيع الأديب أن ينقل المشاهد التي يريدها باللونين الأبيض والأسود فقط.",
    answer: false,
    correction: "ينقلها بكل الألوان التي يريدها.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t13",
    part: 9,
    type: "tf",
    question: "تعجز الكلمات عن وصف الأشياء ذات الحجوم الكبيرة وصفًا مجسمًا.",
    answer: false,
    correction: "الكلمات قادرة على وصف الأشياء ذات الحجوم وصفًا دقيقًا.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t14",
    part: 9,
    type: "tf",
    question: "يكتفي الأديب في عرضه للأشياء بتصويرها كما هي في الواقع.",
    answer: false,
    correction: "يضيف إليها من خياله وإحساسه ورؤيته ومشاعره.",
    isPastYears: true,
    isThisYear: true,
    thisYearOrder: 63
  },
  {
    id: "p9-t15",
    part: 9,
    type: "tf",
    question: "القصيدة الجيدة عند العقاد ينبغي أن تكون كالبناء المقسم الذي ينبئك النظر إليه عن هندسته ومزاياه.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t16",
    part: 9,
    type: "tf",
    question: "تحولت القصيدة العربية الحديثة عن اتباع البحور الخليلية إلى الاكتفاء بتكرار تفعيلة واحدة.",
    answer: true,
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-t17",
    part: 9,
    type: "tf",
    question: "شعر التفعيلة لون قديم من ألوان الشعر العربي.",
    answer: false,
    correction: "هو لون حديث.",
    isPastYears: true,
    isThisYear: false
  },
  {
    id: "p9-ty47",
    part: 9,
    type: "tf",
    question: "باستطاعة أي فنان أن يصوّر لنا بريشته الأحداث المتتالية مهما استغرقت من زمن.",
    answer: false,
    correction: "تعرض اللوحة لحظة محدّدة، ويستطيع الأدب تتبّع الأحداث عبر الزمن.",
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 47
  },
  {
    id: "p9-ty54",
    part: 9,
    type: "tf",
    question: "يشير مصطلح «الوزن» في النصوص الشعرية إلى مدى التزام الشاعر بضوابط البحر العروضي.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 54
  },
  {
    id: "p9-ty55",
    part: 9,
    type: "tf",
    question: "يشير مصطلح «التصريع» إلى قافية أخرى في الأبيات الشعرية تتكرر قبل انتهاء الشطرات الثواني من البيت الشعري.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 55
  },
  {
    id: "p9-ty56",
    part: 9,
    type: "tf",
    question: "يشير مصطلح «التصميط» إلى وجود قافية تتكرر في البيت عدة مرات.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 56
  },
  {
    id: "p9-ty60",
    part: 9,
    type: "tf",
    question: "يشير قول الشاعر «ما مات من كرم الزمان فإنّه ... يَحْيا لدى يَحيى بن عبد الله» إلى نوع من الموسيقى في البيت الشعري يُسمّى التجنيس التام.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 60
  },
  {
    id: "p9-ty61",
    part: 9,
    type: "tf",
    question: "يشير قول الشاعر «فلم تَضَعِ الأعادي قَدْرَ شاني ... ولا قالوا فلانٌ قد رشاني» إلى نوع من الموسيقى هو الجناس التام.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 61
  },
  {
    id: "p9-ty64",
    part: 9,
    type: "tf",
    question: "الكلمات في الأعمال الأدبية قادرة على وصف الأشياء ذات الحجوم وصفًا دقيقًا.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 64
  },
  {
    id: "p9-ty65",
    part: 9,
    type: "tf",
    question: "يستطيع فن التصوير أن يقدّم لنا الأشخاص والأماكن كما هو الحال مع الأديب.",
    answer: false,
    correction: "تختلف طريقة عرض الأشخاص والأماكن في اللوحة عنها في النص.",
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 65
  },
  {
    id: "p9-ty66",
    part: 9,
    type: "tf",
    question: "لا تقف في طريق الأدب أيّة عقبة تمنعه من نقل المشهد بألوانه الطبيعية.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 66
  },
  {
    id: "p9-ty67",
    part: 9,
    type: "tf",
    question: "فن التصوير فن مكاني، في حين أن الأدب فن زماني.",
    answer: true,
    isPastYears: false,
    isThisYear: true,
    thisYearOrder: 67
  }
];
