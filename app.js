const WHATSAPP_NUMBER = "966546109090";
const DELIVERY_FEE = 15;

const products = [
  { id: "lemon", ar: "كيكة الليمون", en: "Lemon Cake", image: "assets/lemon-cake.jpeg" },
  {
    id: "calendar",
    ar: "كيكة ميلاد",
    en: "Birthday Cake",
    image: "assets/birthday-cake.jpeg",
    price: 140,
    arDescription: "تكفي 7 أشخاص",
    enDescription: "Serves 7 people"
  },
  {
    id: "comic-party-cake",
    ar: "كيكة كوميك حفلة",
    en: "Comic Party Cake",
    image: "assets/comic-party-cake.jpeg",
    price: 490,
    arDescription: "ثلاثة أدوار: 22 × 20 سم، 18 × 18 سم، 15 × 14 سم",
    enDescription: "Three tiers: 22 × 20 cm, 18 × 18 cm, and 15 × 14 cm"
  },
  { id: "vanilla", ar: "كيكة الفانيليا", en: "Vanilla Cake", image: "assets/vanilla-cake.jpeg" },
  { id: "red-heart", ar: "Red Heart", en: "Red Heart", image: "assets/red-heart-cake.jpeg" },
  { id: "ribbon", ar: "Ribbon Cake", en: "Ribbon Cake", image: "assets/ribbon-cake.jpeg" },
  { id: "double-cream", ar: "Double Cream", en: "Double Cream", image: "assets/double-cream-cake.jpeg" },
  { id: "red-velvet", ar: "Red Velvet", en: "Red Velvet", image: "assets/red-velvet.jpeg" },
  {
    id: "cupcake",
    ar: "كاب كيك",
    en: "Cupcakes",
    image: "assets/cupcake-box.jpeg",
    price: 30,
    arDescription: "بوكس يحتوي على 10 حبات ميني",
    enDescription: "A mini box containing 10 cupcakes"
  },
  {
    id: "lunch-box-cake",
    ar: "لإنش بوك",
    en: "Lunch Box Cake",
    image: "assets/lunch-box-cake.jpeg",
    price: 42,
    arDescription: "كيكة تكفي شخصًا واحدًا",
    enDescription: "A cake serving one person"
  },
  {
    id: "raspberry-velvet",
    ar: "Raspberry Velvet",
    en: "Raspberry Velvet",
    image: "assets/raspberry-velvet.jpeg",
    price: 165,
    arDescription: "كيكة بطعم التوت والكريم تشيز",
    enDescription: "Cake with raspberry and cream cheese"
  },
  {
    id: "queen-cake",
    ar: "كيكة ملكة",
    en: "Queen Cake",
    image: "assets/queen-cake.jpeg",
    price: 235,
    arDescription: "مقاس 18، ارتفاع 22 سم، تكفي 20–28 شخصًا",
    enDescription: "Size 18, 22 cm tall, serves 20–28 people"
  },
  {
    id: "queen-cake-2",
    ar: "كيكة ملكة",
    en: "Queen Cake",
    orderAr: "كيكة ملكة - التصميم الثاني",
    orderEn: "Queen Cake - Design 2",
    image: "assets/queen-cake-2.jpeg",
    price: 235,
    arDescription: "مقاس 18، ارتفاع 22 سم، تكفي 20–28 شخصًا",
    enDescription: "Size 18, 22 cm tall, serves 20–28 people"
  },
  {
    id: "queen-cake-3",
    ar: "كيكة ملكة",
    en: "Queen Cake",
    orderAr: "كيكة ملكة - التصميم الثالث",
    orderEn: "Queen Cake - Design 3",
    image: "assets/queen-cake-3.jpeg",
    price: 235,
    arDescription: "مقاس 18، ارتفاع 22 سم، تكفي 20–28 شخصًا",
    enDescription: "Size 18, 22 cm tall, serves 20–28 people"
  },
  {
    id: "comic-cake",
    ar: "Comic Cake",
    en: "Comic Cake",
    image: "assets/comic-cake.jpeg",
    price: 55,
    arDescription: "قطر 12 سم، تكفي شخصين، حشوة روشيه",
    enDescription: "12 cm diameter, serves 2 people, Rocher filling"
  },
  {
    id: "cartoon-cake",
    ar: "Cartoon Cake",
    en: "Cartoon Cake",
    image: "assets/cartoon-cake.jpeg",
    price: 55,
    arDescription: "قطر 12 سم، تكفي شخصين، حشوة روشيه",
    enDescription: "12 cm diameter, serves 2 people, Rocher filling"
  },
  {
    id: "xo-cake",
    ar: "كيكة تحديد X أو O",
    en: "X or O Cake",
    image: "assets/xo-cake.jpeg",
    price: 220,
    arDescription: "مقاس 25 × 18 سم، تكفي 27 شخصًا",
    enDescription: "25 × 18 cm, serves 27 people"
  },
  {
    id: "chosen-cake",
    ar: "اخترنا لك",
    en: "We Chose for You",
    image: "assets/chosen-cake.jpeg",
    price: 190,
    arDescription: "مقاس 15، ارتفاع 22 سم، تكفي 20 شخصًا",
    enDescription: "Size 15, 22 cm tall, serves 20 people"
  },
  {
    id: "diamond-cake",
    ar: "كيكة الألماس",
    en: "Diamond Cake",
    image: "assets/diamond-cake.jpeg",
    price: 165,
    arDescription: "قطر 18 سم، ارتفاع 16 سم، تكفي 16 شخصًا",
    enDescription: "18 cm diameter, 16 cm tall, serves 16 people"
  },
  {
    id: "tiger-cake",
    ar: "Tiger Cake",
    en: "Tiger Cake",
    image: "assets/tiger-cake.jpeg",
    price: 75,
    arDescription: "النقش طباعة",
    enDescription: "The pattern is printed"
  },
  {
    id: "occasion-cake",
    ar: "كيكة مناسبة",
    en: "Occasion Cake",
    image: "assets/occasion-cake.jpeg",
    price: 220,
    arDescription: "مقاس 18، ارتفاع 20 سم، تكفي 18–25 شخصًا",
    enDescription: "Size 18, 20 cm tall, serves 18–25 people"
  },
  {
    id: "custom-design-2",
    ar: "كيكة تصميم",
    en: "Custom Design Cake",
    orderAr: "كيكة تصميم - الكيكة الورقية",
    orderEn: "Custom Design Cake - Paper Decoration",
    image: "assets/custom-design-cake-2.jpeg",
    price: 125,
    arDescription: "تصميم خاص حسب الطلب، تكفي من 5 إلى 7 أشخاص",
    enDescription: "Custom design made to order, serves 5–7 people"
  },
  {
    id: "cake-and-flowers",
    ar: "بوكس كيك وورد",
    en: "Cake & Flowers Box",
    image: "assets/cake-and-flowers-box.jpeg",
    price: 175,
    arDescription: "اختر حشوة الكيكة، ويتم تحديد الورد عبر محادثة واتساب",
    enDescription: "Choose the cake filling; select the flowers in the WhatsApp chat"
  },
  {
    id: "public-security-promotion",
    ar: "كيكة ترقية الامن العام",
    en: "Public Security Promotion Cake",
    image: "assets/public-security-promotion-cake.jpeg",
    price: 180,
    arDescription: "مقاس 18، ارتفاع 20 سم، تكفي 16–23 شخصًا. الطباعة غير صالحة للأكل ومكلفة 20 ريال",
    enDescription: "Size 18, 20 cm tall, serves 16–23 people. Non-edible printing costs SAR 20"
  },
  {
    id: "mermaid-cake",
    ar: "كيكة حوريات البحر",
    en: "Mermaid Cake",
    image: "assets/mermaid-cake.jpeg",
    price: 195,
    arDescription: "مقاس 18، تكفي 16–23 شخصًا",
    enDescription: "Size 18, serves 16–23 people"
  },
  {
    id: "your-creativity",
    ar: "إبداعك",
    en: "Your Creativity",
    image: "assets/your-creativity-cake.jpeg",
    price: 99,
    arDescription: "مقاس 18 بسعر 130 ريال أو مقاس 15 بسعر 99 ريال، يشمل 5 ألوان رسم يختارها الزبون",
    enDescription: "Size 18 for SAR 130 or size 15 for SAR 99, including 5 customer-selected drawing colors"
  },
  {
    id: "photo-printer-cake",
    ar: "كيكة طابعة الصور",
    en: "Photo Printer Cake",
    image: "assets/photo-printer-cake.jpeg",
    price: 110,
    arDescription: "حجم وسط، تكفي 4 أشخاص",
    enDescription: "Medium size, serves 4 people"
  }
];

const fillings = [
  { id: "rocher", ar: "روشيه", en: "Rocher" },
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "chocolate", ar: "الشوكولاتة", en: "Chocolate" }
];

const cupcakeFillings = [
  { id: "vanilla", ar: "فانيليا", en: "Vanilla" },
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" }
];

const lunchBoxFillings = [
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "rocher", ar: "روشيه", en: "Rocher" },
  { id: "red-velvet", ar: "رد فلفت", en: "Red Velvet" },
  { id: "vanilla", ar: "فانيليا", en: "Vanilla" },
  { id: "lemon", ar: "ليمون", en: "Lemon" }
];

const cakeAndFlowersFillings = [
  { id: "rocher", ar: "روشيه", en: "Rocher" },
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "kinder", ar: "كيندر", en: "Kinder" }
];

const publicSecurityPromotionFillings = [
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "rocher", ar: "روشيه", en: "Rocher" }
];

const mermaidCakeFillings = [
  { id: "rocher", ar: "روشيه", en: "Rocher" },
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "kinder", ar: "كيندر", en: "Kinder" }
];

const yourCreativityFillings = [
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "rocher", ar: "روشيه", en: "Rocher" }
];

const raspberryFillings = [
  { id: "raspberry", ar: "توت", en: "Raspberry" },
  { id: "cream-cheese", ar: "كريم تشيز", en: "Cream cheese" }
];

const queenFillings = [
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "rocher", ar: "روشيه", en: "Rocher" },
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "red-velvet", ar: "رد فيلفت", en: "Red Velvet" },
  { id: "vanilla", ar: "فانيليا", en: "Vanilla" },
  { id: "lemon", ar: "ليمون", en: "Lemon" }
];

const xoFillings = [
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "vanilla", ar: "فانيليا", en: "Vanilla" },
  { id: "lemon", ar: "ليمون", en: "Lemon" }
];

const chosenFillings = [
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "rocher", ar: "روشيه", en: "Rocher" },
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "vanilla", ar: "فانيليا", en: "Vanilla" },
  { id: "red-velvet", ar: "رد فلفت", en: "Red Velvet" }
];

const diamondFillings = [
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "lemon", ar: "ليمون", en: "Lemon" },
  { id: "rocher", ar: "روشيه", en: "Rocher" }
];

const tigerFillings = [
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "rocher", ar: "روشيه", en: "Rocher" },
  { id: "lemon", ar: "ليمون", en: "Lemon" },
  { id: "vanilla", ar: "فانيليا", en: "Vanilla" },
  { id: "red-velvet", ar: "رد فلفت", en: "Red Velvet" }
];

const occasionFillings = [
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "chocolate", ar: "شوكولاتة", en: "Chocolate" },
  { id: "vanilla", ar: "فانيليا", en: "Vanilla" },
  { id: "lemon", ar: "ليمون", en: "Lemon" },
  { id: "rocher", ar: "روشيه", en: "Rocher" }
];

const fillingProducts = new Set(
  products
    .filter((product) => !["lemon", "vanilla", "comic-cake", "cartoon-cake"].includes(product.id))
    .map((product) => product.id)
);

const sizes = [
  { id: "mini", ar: "ميني - 10 حبات", en: "Mini - 10 pieces", min: 30, max: 30 },
  { id: "lunch-box-single", ar: "تكفي شخصًا واحدًا", en: "Serves one person", min: 42, max: 42 },
  { id: "raspberry-18", ar: "مقاس 18 - يكفي 15 شخص", en: "Size 18 - serves 15", min: 165, max: 165 },
  { id: "raspberry-30", ar: "مقاس 30 - يكفي 25 شخص وأكثر", en: "Size 30 - serves 25+", min: 225, max: 225 },
  { id: "raspberry-55", ar: "مقاس 55 - يكفي 40 شخص وأكثر", en: "Size 55 - serves 40+", min: 435, max: 435 },
  { id: "queen-18", ar: "مقاس 18، ارتفاع 22 سم - يكفي 20–28 شخص", en: "Size 18, 22 cm tall - serves 20–28", min: 235, max: 235 },
  { id: "comic-12", ar: "قطر 12 سم - يكفي شخصين", en: "12 cm diameter - serves 2", min: 55, max: 55 },
  { id: "cartoon-12", ar: "قطر 12 سم - يكفي شخصين", en: "12 cm diameter - serves 2", min: 55, max: 55 },
  { id: "xo-25x18", ar: "25 × 18 سم - تكفي 27 شخصًا", en: "25 × 18 cm - serves 27 people", min: 220, max: 220 },
  { id: "chosen-15", ar: "مقاس 15، ارتفاع 22 سم - تكفي 20 شخصًا", en: "Size 15, 22 cm tall - serves 20 people", min: 190, max: 190 },
  { id: "diamond-18", ar: "قطر 18 سم، ارتفاع 16 سم - تكفي 16 شخصًا", en: "18 cm diameter, 16 cm tall - serves 16 people", min: 165, max: 165 },
  { id: "tiger-12", ar: "مقاس 12 - يكفي شخصين", en: "Size 12 - serves 2 people", min: 75, max: 75 },
  { id: "tiger-15", ar: "مقاس 15 - يكفي 6 أشخاص", en: "Size 15 - serves 6 people", min: 137, max: 137 },
  { id: "occasion-18", ar: "مقاس 18، ارتفاع 20 سم - تكفي 18–25 شخصًا", en: "Size 18, 20 cm tall - serves 18–25 people", min: 220, max: 220 },
  { id: "custom-design-2", ar: "تصميم خاص - تكفي 5 إلى 7 أشخاص", en: "Custom design - serves 5–7 people", min: 125, max: 125 },
  { id: "cake-and-flowers", ar: "بوكس كيك وورد", en: "Cake & Flowers Box", min: 175, max: 175 },
  { id: "public-security-promotion", ar: "مقاس 18، ارتفاع 20 سم - تكفي 16 إلى 23 شخصًا", en: "Size 18, 20 cm tall - serves 16–23 people", min: 180, max: 180 },
  { id: "mermaid-cake", ar: "مقاس 18 - تكفي 16 إلى 23 شخصًا", en: "Size 18 - serves 16–23 people", min: 195, max: 195 },
  { id: "your-creativity-18", ar: "مقاس 18 - يكفي 17 إلى 23 شخصًا", en: "Size 18 - serves 17–23 people", min: 130, max: 130 },
  { id: "your-creativity-15", ar: "مقاس 15 - يكفي 5 إلى 7 أشخاص", en: "Size 15 - serves 5–7 people", min: 99, max: 99 },
  { id: "photo-printer-medium", ar: "وسط - يكفي 4 أشخاص", en: "Medium - serves 4 people", min: 110, max: 110 },
  { id: "birthday-seven", ar: "تكفي 7 أشخاص", en: "Serves 7 people", min: 140, max: 140 },
  { id: "comic-party-three-tier", ar: "ثلاثة أدوار: 22 × 20، 18 × 18، 15 × 14 سم", en: "Three tiers: 22 × 20, 18 × 18, 15 × 14 cm", min: 490, max: 490 },
  { id: "small", ar: "صغير - شخصين", en: "Small - serves 2", min: 59, max: 59 },
  { id: "medium", ar: "وسط - 4 أشخاص", en: "Medium - serves 4", min: 89, max: 89 },
  { id: "large", ar: "كبير - 18 شخص", en: "Large - serves 18", min: 120, max: 145 }
];

const translations = {
  ar: {
    announcement: "توصيل لجميع أنحاء بريدة بـ 15 ريال | اطلب قبلها بيوم",
    navCakes: "الكيكات", navCustom: "صمّم كيكك", navDelivery: "التوصيل", orderNow: "اطلب الآن",
    heroEyebrow: "مخبوزة بحب في بريدة", heroTitle: "لحظاتك الحلوة<br><span>تستاهل كيكة مميزة</span>",
    heroDescription: "اختار من كيكاتنا الجاهزة أو صمّم كيكتك على ذوقك، ونوصلها لبابك.",
    browseCakes: "تصفّح الكيكات", designCake: "صمّم كيكتك <span aria-hidden=\"true\">↗</span>",
    heroNote: "كل كيكة تُحضّر طازجة حسب طلبك", badgeTop: "مصنوعة", badgeBottom: "بكل حب",
    benefitFreshTitle: "طازجة على طلبك", benefitFresh: "نبدأ التحضير بعد تأكيد طلبك.",
    benefitDeliveryTitle: "توصيل داخل بريدة", benefitDelivery: "رسوم توصيل ثابتة 15 ريال.",
    benefitPhotoTitle: "شوفها قبل التوصيل", benefitPhoto: "نرسل لك صورة الكيكة على واتساب.",
    menuEyebrow: "اختياراتنا الحلوة", menuTitle: "كيكاتنا",
    menuDescription: "اختار كيكتك وحجمها، ونرتب التفاصيل معك عبر واتساب.",
    customEyebrow: "فكرتك تصير كيكة", customTitle: "كيكة على ذوقك،<br>لمناسبتك أنت",
    customDescription: "أرسل فكرتك أو صورة الإلهام والعبارة التي تريدها، وفريقنا يساعدك في التفاصيل والسعر النهائي.",
    startDesign: "ابدأ تصميمك", stepsEyebrow: "بكل بساطة", stepsTitle: "من اختيارك لبابك",
    stepOneTitle: "اختار الكيكة", stepOneText: "حدد النوع والحجم والموعد.",
    stepTwoTitle: "أكد طلبك", stepTwoText: "أرسل التفاصيل لفريقنا على واتساب.",
    stepThreeTitle: "نجهزها ونوصلها", stepThreeText: "نشاركك صورة قبل خروجها للتوصيل.",
    footerText: "كيكات مصنوعة بحب في بريدة.", dialogEyebrow: "خلّينا نجهز طلبك",
    dialogTitle: "تفاصيل الطلب", labelProduct: "الكيكة", labelSize: "الحجم", labelDate: "موعد التوصيل",
    labelName: "الاسم", labelPhone: "رقم جوالك", labelAddress: "عنوان التوصيل داخل بريدة",
    labelPayment: "طريقة الدفع", paymentTransfer: "تحويل بنكي", paymentCod: "الدفع عند الاستلام",
    labelInscription: "عبارة على الكيكة (اختياري)", labelReference: "صورة التصميم (اختياري)",
    uploadNote: "إذا أرفقت صورة، أرسلها في محادثة واتساب بعد فتحها؛ لا تُرسل تلقائيًا.",
    labelNotes: "ملاحظات إضافية (اختياري)", estimatedTotal: "المجموع التقديري شامل التوصيل",
    priceNote: "سعر الحجم الكبير النهائي (120–145 ريال) يتأكد بعد الاتفاق على التزيين.",
    sendOrder: "أرسل الطلب عبر واتساب", chooseProduct: "كيكة مخصصة حسب الطلب",
    orderButton: "اطلب هذه الكيكة", from: "يبدأ من", sar: "ر.س",
    tomorrowError: "الرجاء اختيار موعد بعد يوم على الأقل.",
    orderMessage: "مرحبًا Point Cake، أود طلب كيكة:",
    flowerSelectionReminder: "سيتم تحديد الورد عبر محادثة واتساب.",
    product: "الكيكة", size: "الحجم", date: "موعد التوصيل", customer: "الاسم",
    phone: "رقم الجوال", address: "العنوان", payment: "الدفع", transfer: "تحويل بنكي",
    cod: "الدفع عند الاستلام", inscription: "العبارة", notes: "ملاحظات",
    photoReminder: "لدي صورة تصميم سأرفقها هنا في المحادثة.",
    nonEdiblePrint: "طباعة غير صالحة للأكل: 20 ر.س",
    priceSmall: "59 ر.س", priceMedium: "89 ر.س", priceLarge: "120–145 ر.س",
    labelFilling: "الحشوة", filling: "الحشوة",
    labelSpongeColor: "لون الإسفنج",
    spongePink: "وردي",
    spongeBlue: "أزرق",
    labelDrawingColors: "ألوان الرسم (حتى 5 ألوان)",
    drawingColorsPlaceholder: "اكتب الألوان الخمس التي تريدها",
    reviewsEyebrow: "آراء العملاء", reviewsTitle: "تقييم المنتج",
    rateProduct: "أضف تقييمًا", reviewsCount: "التقييمات",
    noReviews: "لا توجد تقييمات منشورة لهذا المنتج بعد.",
    reviewRatingLabel: "التقييم", reviewRatingChoose: "اختر التقييم",
    reviewNameLabel: "اسم العرض (اختياري)", reviewCommentLabel: "اكتب تقييمك",
    reviewPurchaseConfirm: "أؤكد أنني اشتريت هذا المنتج.",
    submitReview: "إرسال التقييم للمراجعة",
    reviewLoading: "جارٍ تحميل التقييمات...",
    reviewSetupNeeded: "تعذر تحميل التقييمات. تأكد من تنفيذ ملف supabase/reviews-schema.sql في Supabase.",
    reviewLoadFailed: "تعذر تحميل التقييمات الآن. حاول مرة أخرى لاحقًا.",
    reviewSubmitSuccess: "وصل تقييمك، وسيظهر بعد مراجعته.",
    reviewSubmitFailed: "تعذر إرسال التقييم. حاول مرة أخرى لاحقًا.",
    reviewAnonymous: "عميل"
  },
  en: {
    announcement: "Delivery across Buraydah for SAR 15 | Order at least one day ahead",
    navCakes: "Cakes", navCustom: "Design yours", navDelivery: "Delivery", orderNow: "Order now",
    heroEyebrow: "Baked with love in Buraydah", heroTitle: "Sweet moments<br><span>deserve a special cake</span>",
    heroDescription: "Choose from our ready-made cakes or design one your way. We deliver to your door.",
    browseCakes: "Browse cakes", designCake: "Design your cake <span aria-hidden=\"true\">↗</span>",
    heroNote: "Every cake is freshly prepared to order", badgeTop: "Made", badgeBottom: "with love",
    benefitFreshTitle: "Fresh to order", benefitFresh: "We start preparing after your order is confirmed.",
    benefitDeliveryTitle: "Delivery in Buraydah", benefitDelivery: "A flat SAR 15 delivery fee.",
    benefitPhotoTitle: "See it before delivery", benefitPhoto: "We send you a cake photo on WhatsApp.",
    menuEyebrow: "Our sweet selection", menuTitle: "Our cakes",
    menuDescription: "Choose your cake and size. We will confirm the details with you on WhatsApp.",
    customEyebrow: "Your idea, made into cake", customTitle: "A cake your way,<br>for your occasion",
    customDescription: "Share your idea, inspiration photo and cake message. Our team will confirm the details and final price.",
    startDesign: "Start designing", stepsEyebrow: "It is simple", stepsTitle: "From your choice to your door",
    stepOneTitle: "Choose your cake", stepOneText: "Select the type, size and delivery date.",
    stepTwoTitle: "Confirm your order", stepTwoText: "Send the details to our team on WhatsApp.",
    stepThreeTitle: "We bake and deliver", stepThreeText: "We share a photo before it goes out for delivery.",
    footerText: "Cakes made with love in Buraydah.", dialogEyebrow: "Let's prepare your order",
    dialogTitle: "Order details", labelProduct: "Cake", labelSize: "Size", labelDate: "Delivery date",
    labelName: "Name", labelPhone: "Phone number", labelAddress: "Delivery address in Buraydah",
    labelPayment: "Payment method", paymentTransfer: "Bank transfer", paymentCod: "Cash on delivery",
    labelInscription: "Cake message (optional)", labelReference: "Design reference photo (optional)",
    uploadNote: "If you choose a photo, attach it in the WhatsApp chat after it opens; it is not sent automatically.",
    labelNotes: "Additional notes (optional)", estimatedTotal: "Estimated total including delivery",
    priceNote: "Final large-cake price (SAR 120–145) is confirmed after discussing the decoration.",
    sendOrder: "Send order via WhatsApp", chooseProduct: "Custom cake",
    orderButton: "Order this cake", from: "From", sar: "SAR",
    tomorrowError: "Please choose a date at least one day from today.",
    orderMessage: "Hello Point Cake, I would like to order:",
    flowerSelectionReminder: "I will choose the flowers in the WhatsApp chat.",
    product: "Cake", size: "Size", date: "Delivery date", customer: "Name",
    phone: "Phone", address: "Address", payment: "Payment", transfer: "Bank transfer",
    cod: "Cash on delivery", inscription: "Cake message", notes: "Notes",
    photoReminder: "I have a design reference photo to attach in this chat.",
    nonEdiblePrint: "Non-edible printing: SAR 20",
    priceSmall: "SAR 59", priceMedium: "SAR 89", priceLarge: "SAR 120–145",
    labelFilling: "Filling", filling: "Filling",
    labelSpongeColor: "Sponge color",
    spongePink: "Pink",
    spongeBlue: "Blue",
    labelDrawingColors: "Drawing colors (up to 5)",
    drawingColorsPlaceholder: "Enter the five colors you want",
    reviewsEyebrow: "Customer reviews", reviewsTitle: "Product reviews",
    rateProduct: "Add a review", reviewsCount: "Reviews",
    noReviews: "No published reviews for this product yet.",
    reviewRatingLabel: "Rating", reviewRatingChoose: "Choose a rating",
    reviewNameLabel: "Display name (optional)", reviewCommentLabel: "Write your review",
    reviewPurchaseConfirm: "I confirm that I purchased this product.",
    submitReview: "Submit review for moderation",
    reviewLoading: "Loading reviews...",
    reviewSetupNeeded: "Unable to load reviews. Make sure supabase/reviews-schema.sql has been run in Supabase.",
    reviewLoadFailed: "Unable to load reviews right now. Please try again later.",
    reviewSubmitSuccess: "Your review was received and will appear after moderation.",
    reviewSubmitFailed: "Unable to submit your review. Please try again later.",
    reviewAnonymous: "Customer"
  }
};

let language = "ar";
const productGrid = document.querySelector("#product-grid");
const productSelect = document.querySelector("#product-select");
const sizeSelect = document.querySelector("#size-select");
const dialog = document.querySelector("#order-dialog");
const orderForm = document.querySelector("#order-form");
const dateInput = document.querySelector("#delivery-date");
const imageInput = document.querySelector("#reference-image");
const fillingField = document.querySelector("#filling-field");
const fillingSelect = document.querySelector("#filling-select");
const spongeColorField = document.querySelector("#sponge-color-field");
const spongeColorSelect = document.querySelector("#sponge-color-select");
const drawingColorsField = document.querySelector("#drawing-colors-field");
const drawingColorsInput = document.querySelector("#drawing-colors");
const reviewDialog = document.querySelector("#review-dialog");
const reviewProductName = document.querySelector("#review-product-name");
const productReviews = document.querySelector("#product-reviews");
const reviewForm = document.querySelector("#review-form");
const reviewFormStatus = document.querySelector("#review-form-status");
const reviewsStatus = document.querySelector("#reviews-status");
let approvedReviews = [];
let currentReviewProduct = null;

function text(key) {
  return translations[language][key];
}

function productName(product) {
  return product[language];
}

function productOrderName(product) {
  return product[language === "ar" ? "orderAr" : "orderEn"] || productName(product);
}

function sizeName(size) {
  return size[language];
}

function reviewText(review) {
  const item = document.createElement("article");
  item.className = "review-item";
  const heading = document.createElement("div");
  heading.className = "review-item-heading";
  const name = document.createElement("strong");
  name.textContent = review.display_name;
  const stars = document.createElement("span");
  stars.className = "review-stars";
  stars.textContent = `${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;
  stars.setAttribute("aria-label", `${review.rating} / 5`);
  heading.append(name, stars);
  const comment = document.createElement("p");
  comment.textContent = review.comment;
  item.append(heading, comment);
  return item;
}

async function requestReviews(path, options = {}) {
  const config = window.POINT_CAKE_SUPABASE;
  if (!config?.url || !config?.publishableKey) {
    throw new Error("Supabase configuration is missing.");
  }
  const response = await fetch(`${config.url.replace(/\/+$/, "")}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: config.publishableKey,
      Authorization: `Bearer ${config.publishableKey}`,
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers
    }
  });
  if (!response.ok) {
    throw new Error(`Supabase request failed (${response.status}).`);
  }
  if (options.method === "POST") return null;
  if (response.status === 204 || response.headers.get("content-length") === "0") return null;
  return response.json();
}

function renderReviewSummary() {
  productGrid.querySelectorAll(".product-card").forEach((card) => {
    card.querySelector(".review-summary")?.remove();
    const productId = card.querySelector("[data-product]")?.dataset.product;
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    const reviews = approvedReviews.filter((review) => review.product_id === productId);
    const average = reviews.length
      ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
      : null;
    const summary = document.createElement("div");
    summary.className = "review-summary";
    const rating = document.createElement("strong");
    rating.textContent = average ? `★ ${average} (${reviews.length})` : "☆☆☆☆☆";
    const button = document.createElement("button");
    button.className = "review-open";
    button.type = "button";
    button.dataset.reviewProduct = productId;
    button.textContent = `${text("reviewsCount")} · ${text("rateProduct")}`;
    summary.append(rating, button);
    card.querySelector(".product-content").insertBefore(summary, card.querySelector(".product-order"));
  });
}

async function loadApprovedReviews() {
  reviewsStatus.hidden = false;
  reviewsStatus.textContent = text("reviewLoading");
  try {
    const result = await requestReviews("product_reviews?select=product_id,rating,display_name,comment,created_at&status=eq.approved&order=created_at.desc&limit=1000");
    if (!Array.isArray(result)) throw new Error("Unexpected review response.");
    approvedReviews = result;
    reviewsStatus.hidden = true;
    renderReviewSummary();
  } catch (error) {
    reviewsStatus.hidden = false;
    reviewsStatus.textContent = error.message.includes("(404)") || error.message.includes("(400)")
      ? text("reviewSetupNeeded")
      : text("reviewLoadFailed");
    console.error("Could not load product reviews:", error);
  }
}

function renderProductReviews(productId) {
  productReviews.replaceChildren();
  const reviews = approvedReviews.filter((review) => review.product_id === productId);
  if (!reviews.length) {
    const empty = document.createElement("p");
    empty.className = "review-empty";
    empty.textContent = text("noReviews");
    productReviews.append(empty);
    return;
  }
  reviews.forEach((review) => productReviews.append(reviewText(review)));
}

function renderProducts() {
  productGrid.innerHTML = products.map((product) => {
    const image = product.image
      ? `<img src="${product.image}" alt="${productName(product)}" loading="lazy">`
      : `<div class="product-placeholder" role="img" aria-label="${productName(product)}"><span class="placeholder-mark">POINT<br>CAKE</span></div>`;
    const description = product.id === "cupcake" || product.id === "lunch-box-cake"
      ? `<p class="product-description">${language === "ar" ? product.arDescription : product.enDescription}</p>`
      : product.id === "calendar" || product.id === "comic-party-cake" || product.id === "raspberry-velvet" || product.id.startsWith("queen-cake") || ["comic-cake", "cartoon-cake", "xo-cake", "chosen-cake", "diamond-cake", "tiger-cake", "occasion-cake", "custom-design-2", "cake-and-flowers", "public-security-promotion", "mermaid-cake", "your-creativity", "photo-printer-cake"].includes(product.id)
        ? `<p class="product-description">${language === "ar" ? product.arDescription : product.enDescription}</p>`
        : "";
    const price = product.price ? `${product.price} ${text("sar")}` : text("priceSmall");
    const sizePills = product.id === "cupcake"
      ? `<span class="size-pill">${language === "ar" ? "ميني - 10 حبات" : "Mini - 10 pieces"} · ${price}</span>`
      : product.id === "lunch-box-cake"
        ? `<span class="size-pill">${language === "ar" ? "تكفي شخصًا واحدًا" : "Serves one person"} · ${price}</span>`
      : product.id.startsWith("queen-cake")
        ? `<span class="size-pill">${language === "ar" ? "18 × 22 سم · يكفي 20–28 شخصًا" : "18 × 22 cm · serves 20–28"} · ${price}</span>`
      : ["comic-cake", "cartoon-cake"].includes(product.id)
        ? `<span class="size-pill">${language === "ar" ? "قطر 12 سم · يكفي شخصين" : "12 cm diameter · serves 2"} · ${price}</span>`
      : product.id === "xo-cake"
        ? `<span class="size-pill">${language === "ar" ? "25 × 18 سم · تكفي 27 شخصًا" : "25 × 18 cm · serves 27 people"} · ${price}</span>`
      : product.id === "chosen-cake"
        ? `<span class="size-pill">${language === "ar" ? "مقاس 15 · ارتفاع 22 سم · تكفي 20 شخصًا" : "Size 15 · 22 cm tall · serves 20 people"} · ${price}</span>`
      : product.id === "diamond-cake"
        ? `<span class="size-pill">${language === "ar" ? "قطر 18 سم · ارتفاع 16 سم · تكفي 16 شخصًا" : "18 cm diameter · 16 cm tall · serves 16 people"} · ${price}</span>`
      : product.id === "tiger-cake"
        ? `
            <span class="size-pill">${language === "ar" ? "مقاس 12 · شخصان" : "Size 12 · 2 people"} · 75 ${text("sar")}</span>
            <span class="size-pill">${language === "ar" ? "مقاس 15 · 6 أشخاص" : "Size 15 · 6 people"} · 137 ${text("sar")}</span>`
      : product.id === "occasion-cake"
        ? `<span class="size-pill">${language === "ar" ? "مقاس 18 · ارتفاع 20 سم · تكفي 18–25 شخصًا" : "Size 18 · 20 cm tall · serves 18–25 people"} · ${price}</span>`
      : product.id === "custom-design-2"
        ? `<span class="size-pill">${language === "ar" ? "تصميم خاص · تكفي 5–7 أشخاص" : "Custom design · serves 5–7 people"} · ${price}</span>`
      : product.id === "cake-and-flowers"
        ? `<span class="size-pill">${language === "ar" ? "اختيار الورد عبر واتساب" : "Flower selection via WhatsApp"} · ${price}</span>`
      : product.id === "public-security-promotion"
        ? `<span class="size-pill">${language === "ar" ? "مقاس 18 · ارتفاع 20 سم · تكفي 16–23 شخصًا" : "Size 18 · 20 cm tall · serves 16–23 people"} · ${price}</span>`
      : product.id === "mermaid-cake"
        ? `<span class="size-pill">${language === "ar" ? "مقاس 18 · تكفي 16–23 شخصًا" : "Size 18 · serves 16–23 people"} · ${price}</span>`
      : product.id === "your-creativity"
        ? `
            <span class="size-pill">${language === "ar" ? "مقاس 18 · يكفي 17–23 شخصًا" : "Size 18 · serves 17–23 people"} · 130 ${text("sar")}</span>
            <span class="size-pill">${language === "ar" ? "مقاس 15 · يكفي 5–7 أشخاص" : "Size 15 · serves 5–7 people"} · 99 ${text("sar")}</span>`
      : product.id === "photo-printer-cake"
        ? `<span class="size-pill">${language === "ar" ? "وسط · تكفي 4 أشخاص" : "Medium · serves 4 people"} · ${price}</span>`
      : product.id === "calendar"
        ? `<span class="size-pill">${language === "ar" ? "تكفي 7 أشخاص" : "Serves 7 people"} · ${price}</span>`
      : product.id === "comic-party-cake"
        ? `<span class="size-pill">${language === "ar" ? "ثلاثة أدوار · 22 × 20، 18 × 18، 15 × 14 سم" : "Three tiers · 22 × 20, 18 × 18, 15 × 14 cm"} · ${price}</span>`
      : product.id === "raspberry-velvet"
        ? `
            <span class="size-pill">${language === "ar" ? "18 - 15 شخص" : "18 - 15 people"} · 165 ${text("sar")}</span>
            <span class="size-pill">${language === "ar" ? "30 - 25 شخص+" : "30 - 25+ people"} · 225 ${text("sar")}</span>
            <span class="size-pill">${language === "ar" ? "55 - 40 شخص+" : "55 - 40+ people"} · 435 ${text("sar")}</span>`
        : `
            <span class="size-pill">${text("priceSmall")}</span>
            <span class="size-pill">${text("priceMedium")}</span>
            <span class="size-pill">${text("priceLarge")}</span>`;
    return `
      <article class="product-card">
        <div class="product-image">${image}</div>
        <div class="product-content">
          <h3>${productName(product)}</h3>
          ${description}
          <div class="product-price"><span>${text("from")}</span><strong>${price}</strong></div>
          <div class="size-pills">
            ${sizePills}
          </div>
          <button class="button product-order" type="button" data-product="${product.id}">${text("orderButton")}</button>
        </div>
      </article>`;
  }).join("");
  renderReviewSummary();
}

function renderOptions() {
  const selectedProduct = productSelect.value;
  const selectedSize = sizeSelect.value;
  const selectedFilling = fillingSelect.value;
  productSelect.innerHTML = `<option value="custom">${text("chooseProduct")}</option>` +
    products.map((product) => `<option value="${product.id}">${productOrderName(product)}</option>`).join("");
  if ([...productSelect.options].some((option) => option.value === selectedProduct)) {
    productSelect.value = selectedProduct;
  }
  let availableSizes;
  if (productSelect.value === "lunch-box-cake") {
    availableSizes = sizes.filter((size) => size.id === "lunch-box-single");
  } else if (productSelect.value === "calendar") {
    availableSizes = sizes.filter((size) => size.id === "birthday-seven");
  } else if (productSelect.value === "comic-party-cake") {
    availableSizes = sizes.filter((size) => size.id === "comic-party-three-tier");
  } else if (productSelect.value === "cupcake") {
    availableSizes = sizes.filter((size) => size.id === "mini");
  } else if (productSelect.value === "raspberry-velvet") {
    availableSizes = sizes.filter((size) => size.id.startsWith("raspberry-"));
  } else if (productSelect.value.startsWith("queen-cake")) {
    availableSizes = sizes.filter((size) => size.id === "queen-18");
  } else if (productSelect.value === "comic-cake") {
    availableSizes = sizes.filter((size) => size.id === "comic-12");
  } else if (productSelect.value === "cartoon-cake") {
    availableSizes = sizes.filter((size) => size.id === "cartoon-12");
  } else if (productSelect.value === "xo-cake") {
    availableSizes = sizes.filter((size) => size.id === "xo-25x18");
  } else if (productSelect.value === "chosen-cake") {
    availableSizes = sizes.filter((size) => size.id === "chosen-15");
  } else if (productSelect.value === "diamond-cake") {
    availableSizes = sizes.filter((size) => size.id === "diamond-18");
  } else if (productSelect.value === "tiger-cake") {
    availableSizes = sizes.filter((size) => size.id.startsWith("tiger-"));
  } else if (productSelect.value === "occasion-cake") {
    availableSizes = sizes.filter((size) => size.id === "occasion-18");
  } else if (productSelect.value === "custom-design-2") {
    availableSizes = sizes.filter((size) => size.id === "custom-design-2");
  } else if (productSelect.value === "cake-and-flowers") {
    availableSizes = sizes.filter((size) => size.id === "cake-and-flowers");
  } else if (productSelect.value === "public-security-promotion") {
    availableSizes = sizes.filter((size) => size.id === "public-security-promotion");
  } else if (productSelect.value === "mermaid-cake") {
    availableSizes = sizes.filter((size) => size.id === "mermaid-cake");
  } else if (productSelect.value === "your-creativity") {
    availableSizes = sizes.filter((size) => size.id.startsWith("your-creativity-"));
  } else if (productSelect.value === "photo-printer-cake") {
    availableSizes = sizes.filter((size) => size.id === "photo-printer-medium");
  } else {
    availableSizes = sizes.filter((size) =>
      !["mini", "raspberry-18", "raspberry-30", "raspberry-55", "queen-18", "comic-12", "cartoon-12", "xo-25x18", "chosen-15", "diamond-18", "tiger-12", "tiger-15", "occasion-18"].includes(size.id)
    );
  }
  sizeSelect.innerHTML = availableSizes.map((size) =>
    `<option value="${size.id}">${sizeName(size)} · ${size.min === size.max ? size.min : `${size.min}–${size.max}`} ${text("sar")}</option>`
  ).join("");
  if ([...sizeSelect.options].some((option) => option.value === selectedSize)) sizeSelect.value = selectedSize;
  let availableFillings = fillings;
  if (productSelect.value === "cupcake") availableFillings = cupcakeFillings;
  if (productSelect.value === "lunch-box-cake") availableFillings = lunchBoxFillings;
  if (productSelect.value === "cake-and-flowers") availableFillings = cakeAndFlowersFillings;
  if (productSelect.value === "public-security-promotion") availableFillings = publicSecurityPromotionFillings;
  if (productSelect.value === "mermaid-cake") availableFillings = mermaidCakeFillings;
  if (productSelect.value === "your-creativity") availableFillings = yourCreativityFillings;
  if (productSelect.value === "raspberry-velvet") availableFillings = raspberryFillings;
  if (productSelect.value.startsWith("queen-cake")) availableFillings = queenFillings;
  if (productSelect.value === "xo-cake") availableFillings = xoFillings;
  if (productSelect.value === "chosen-cake") availableFillings = chosenFillings;
  if (productSelect.value === "diamond-cake") availableFillings = diamondFillings;
  if (productSelect.value === "tiger-cake") availableFillings = tigerFillings;
  if (productSelect.value === "occasion-cake") availableFillings = occasionFillings;
  fillingSelect.innerHTML = availableFillings.map((filling) =>
    `<option value="${filling.id}">${filling[language]}</option>`
  ).join("");
  if ([...fillingSelect.options].some((option) => option.value === selectedFilling)) {
    fillingSelect.value = selectedFilling;
  }
  updateFillingVisibility();
  updateSpongeColorVisibility();
  updateDrawingColorsVisibility();
  updateTotal();
}

function updateFillingVisibility() {
  const visible = fillingProducts.has(productSelect.value);
  fillingField.hidden = !visible;
  fillingSelect.required = visible;
  fillingSelect.disabled = !visible;
}

function updateSpongeColorVisibility() {
  const visible = productSelect.value === "xo-cake";
  spongeColorField.hidden = !visible;
  spongeColorSelect.required = visible;
  spongeColorSelect.disabled = !visible;
}

function updateDrawingColorsVisibility() {
  const visible = productSelect.value === "your-creativity";
  drawingColorsField.hidden = !visible;
  drawingColorsInput.required = visible;
  drawingColorsInput.disabled = !visible;
  drawingColorsInput.placeholder = text("drawingColorsPlaceholder");
}

function updateTotal() {
  const size = sizes.find((item) => item.id === sizeSelect.value) || sizes[0];
  const price = size.min === size.max ? `${size.min + DELIVERY_FEE}` : `${size.min + DELIVERY_FEE}–${size.max + DELIVERY_FEE}`;
  document.querySelector("#total-price").textContent = `${price} ${text("sar")}`;
}

function setDateMinimum() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const localDate = new Date(tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000);
  dateInput.min = localDate.toISOString().slice(0, 10);
}

function openOrder(productId = "custom") {
  productSelect.value = products.some((product) => product.id === productId) ? productId : "custom";
  renderOptions();
  updateFillingVisibility();
  updateSpongeColorVisibility();
  updateDrawingColorsVisibility();
  setDateMinimum();
  updateTotal();
  dialog.showModal();
}

document.querySelector("#language-toggle").addEventListener("click", () => {
  language = language === "ar" ? "en" : "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelector("#language-toggle").textContent = language === "ar" ? "EN" : "ع";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = text(element.dataset.i18n);
    if (translation !== undefined) element.innerHTML = translation;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const translation = text(element.dataset.i18nPlaceholder);
    if (translation !== undefined) element.placeholder = translation;
  });
  renderProducts();
  renderOptions();
  if (currentReviewProduct) {
    reviewProductName.textContent = productName(currentReviewProduct);
    renderProductReviews(currentReviewProduct.id);
  }
});

productGrid.addEventListener("click", (event) => {
  const reviewButton = event.target.closest("[data-review-product]");
  if (reviewButton) {
    currentReviewProduct = products.find((item) => item.id === reviewButton.dataset.reviewProduct);
    if (!currentReviewProduct) return;
    reviewProductName.textContent = productName(currentReviewProduct);
    reviewForm.reset();
    reviewFormStatus.hidden = true;
    renderProductReviews(currentReviewProduct.id);
    reviewDialog.showModal();
    return;
  }
  const button = event.target.closest("[data-product]");
  if (button) openOrder(button.dataset.product);
});

document.querySelector("#close-review-dialog").addEventListener("click", () => reviewDialog.close());
reviewDialog.addEventListener("click", (event) => {
  if (event.target === reviewDialog) reviewDialog.close();
});

reviewForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!currentReviewProduct) return;
  const form = new FormData(reviewForm);
  if (form.get("website")) {
    reviewFormStatus.hidden = false;
    reviewFormStatus.textContent = text("reviewSubmitFailed");
    return;
  }
  const payload = {
    product_id: currentReviewProduct.id,
    rating: Number(form.get("rating")),
    display_name: String(form.get("displayName")).trim() || text("reviewAnonymous"),
    comment: String(form.get("comment")).trim(),
    purchase_confirmed: form.get("purchaseConfirmed") === "on",
    status: "pending"
  };
  const submitButton = reviewForm.querySelector("[type='submit']");
  submitButton.disabled = true;
  reviewFormStatus.hidden = true;
  try {
    await requestReviews("product_reviews", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify(payload)
    });
    reviewForm.reset();
    reviewFormStatus.hidden = false;
    reviewFormStatus.textContent = text("reviewSubmitSuccess");
  } catch (error) {
    reviewFormStatus.hidden = false;
    reviewFormStatus.textContent = error.message.includes("(404)") || error.message.includes("(400)")
      ? text("reviewSetupNeeded")
      : text("reviewSubmitFailed");
    console.error("Could not submit product review:", error);
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#custom-order").addEventListener("click", () => openOrder());
document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
sizeSelect.addEventListener("change", updateTotal);
productSelect.addEventListener("change", () => {
  const isCustom = productSelect.value === "custom";
  renderOptions();
  document.querySelector("#reference-image").required = false;
  document.querySelector("#order-form [name='inscription']").required = false;
  if (isCustom) document.querySelector("#order-form [name='notes']").placeholder = language === "ar"
    ? "صف فكرتك أو ألوان وتصميم الكيكة" : "Describe your cake idea, colors or design";
  else document.querySelector("#order-form [name='notes']").placeholder = "";
});
imageInput.addEventListener("change", () => {
  const file = imageInput.files?.[0];
  if (file && !file.type.startsWith("image/")) imageInput.value = "";
});

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!dateInput.value || dateInput.value < dateInput.min) {
    dateInput.setCustomValidity(text("tomorrowError"));
    dateInput.reportValidity();
    dateInput.setCustomValidity("");
    return;
  }

  const form = new FormData(orderForm);
  const product = products.find((item) => item.id === form.get("product"));
  const size = sizes.find((item) => item.id === form.get("size"));
  const total = size.min === size.max
    ? `${size.min + DELIVERY_FEE}`
    : `${size.min + DELIVERY_FEE}–${size.max + DELIVERY_FEE}`;
  const paymentText = form.get("payment") === "transfer" ? text("transfer") : text("cod");
  let availableFillings = fillings;
  if (form.get("product") === "cupcake") availableFillings = cupcakeFillings;
  if (form.get("product") === "lunch-box-cake") availableFillings = lunchBoxFillings;
  if (form.get("product") === "cake-and-flowers") availableFillings = cakeAndFlowersFillings;
  if (form.get("product") === "public-security-promotion") availableFillings = publicSecurityPromotionFillings;
  if (form.get("product") === "mermaid-cake") availableFillings = mermaidCakeFillings;
  if (form.get("product") === "your-creativity") availableFillings = yourCreativityFillings;
  if (form.get("product") === "raspberry-velvet") availableFillings = raspberryFillings;
  if (form.get("product").startsWith("queen-cake")) availableFillings = queenFillings;
  if (form.get("product") === "xo-cake") availableFillings = xoFillings;
  if (form.get("product") === "chosen-cake") availableFillings = chosenFillings;
  if (form.get("product") === "diamond-cake") availableFillings = diamondFillings;
  if (form.get("product") === "tiger-cake") availableFillings = tigerFillings;
  if (form.get("product") === "occasion-cake") availableFillings = occasionFillings;
  const filling = availableFillings.find((item) => item.id === form.get("filling"));
  const fixedFilling = form.get("product") === "lemon"
    ? (language === "ar" ? "ليمون" : "Lemon")
    : form.get("product") === "vanilla"
      ? (language === "ar" ? "فانيليا" : "Vanilla")
      : form.get("product") === "comic-cake"
        ? (language === "ar" ? "روشيه" : "Rocher")
      : form.get("product") === "cartoon-cake"
        ? (language === "ar" ? "روشيه" : "Rocher")
        : "";
  const lines = [
    text("orderMessage"),
    `${text("product")}: ${product ? productOrderName(product) : text("chooseProduct")}`,
    `${text("size")}: ${sizeName(size)}`,
    `${text("estimatedTotal")}: ${total} ${text("sar")}`,
    filling && fillingProducts.has(form.get("product"))
      ? `${text("filling")}: ${filling[language]}`
      : "",
    fixedFilling ? `${text("filling")}: ${fixedFilling}` : "",
    form.get("product") === "cake-and-flowers" ? text("flowerSelectionReminder") : "",
    form.get("product") === "public-security-promotion" ? text("nonEdiblePrint") : "",
    form.get("product") === "your-creativity" && form.get("drawingColors")
      ? `${text("labelDrawingColors")}: ${form.get("drawingColors")}`
      : "",
    form.get("product") === "tiger-cake"
      ? `${text("notes")}: ${language === "ar" ? "النقش طباعة" : "The pattern is printed"}`
      : "",
    form.get("spongeColor")
      ? `${text("labelSpongeColor")}: ${form.get("spongeColor") === "pink" ? text("spongePink") : text("spongeBlue")}`
      : "",
    `${text("date")}: ${form.get("date")}`,
    `${text("customer")}: ${form.get("customer")}`,
    `${text("phone")}: ${form.get("phone")}`,
    `${text("address")}: ${form.get("address")}`,
    `${text("payment")}: ${paymentText}`,
    form.get("inscription") ? `${text("inscription")}: ${form.get("inscription")}` : "",
    form.get("notes") ? `${text("notes")}: ${form.get("notes")}` : "",
    imageInput.files.length ? text("photoReminder") : ""
  ].filter(Boolean);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
renderOptions();
setDateMinimum();
loadApprovedReviews();
