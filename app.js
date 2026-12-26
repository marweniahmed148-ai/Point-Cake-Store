const WHATSAPP_NUMBER = "966546109090";
const DELIVERY_FEE = 15;

const products = [
  { id: "lemon", ar: "كيكة الليمون", en: "Lemon Cake", image: "assets/lemon-cake.jpeg" },
  { id: "calendar", ar: "كيكة التقويم", en: "Calendar Cake", image: "assets/calendar-cake.jpeg" },
  { id: "vanilla", ar: "كيكة الفانيليا", en: "Vanilla Cake", image: "assets/vanilla-cake.jpeg" },
  { id: "red-heart", ar: "Red Heart", en: "Red Heart", image: "assets/red-heart-cake.jpeg" },
  { id: "ribbon", ar: "Ribbon Cake", en: "Ribbon Cake", image: "assets/ribbon-cake.jpeg" },
  { id: "double-cream", ar: "Double Cream", en: "Double Cream", image: "assets/double-cream-cake.jpeg" },
  { id: "red-velvet", ar: "Red Velvet", en: "Red Velvet", image: "assets/red-velvet.jpeg" }
];

const fillings = [
  { id: "rocher", ar: "روشيه", en: "Rocher" },
  { id: "kinder", ar: "كيندر", en: "Kinder" },
  { id: "chocolate", ar: "الشوكولاتة", en: "Chocolate" }
];

const fillingProducts = new Set(
  products
    .filter((product) => !["lemon", "vanilla"].includes(product.id))
    .map((product) => product.id)
);

const sizes = [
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
    product: "الكيكة", size: "الحجم", date: "موعد التوصيل", customer: "الاسم",
    phone: "رقم الجوال", address: "العنوان", payment: "الدفع", transfer: "تحويل بنكي",
    cod: "الدفع عند الاستلام", inscription: "العبارة", notes: "ملاحظات",
    photoReminder: "لدي صورة تصميم سأرفقها هنا في المحادثة.",
    priceSmall: "59 ر.س", priceMedium: "89 ر.س", priceLarge: "120–145 ر.س",
    labelFilling: "الحشوة", filling: "الحشوة"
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
    product: "Cake", size: "Size", date: "Delivery date", customer: "Name",
    phone: "Phone", address: "Address", payment: "Payment", transfer: "Bank transfer",
    cod: "Cash on delivery", inscription: "Cake message", notes: "Notes",
    photoReminder: "I have a design reference photo to attach in this chat.",
    priceSmall: "SAR 59", priceMedium: "SAR 89", priceLarge: "SAR 120–145",
    labelFilling: "Filling", filling: "Filling"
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

function text(key) {
  return translations[language][key];
}

function productName(product) {
  return product[language];
}

function sizeName(size) {
  return size[language];
}

function renderProducts() {
  productGrid.innerHTML = products.map((product) => {
    const image = product.image
      ? `<img src="${product.image}" alt="${productName(product)}" loading="lazy">`
      : `<div class="product-placeholder" role="img" aria-label="${productName(product)}"><span class="placeholder-mark">POINT<br>CAKE</span></div>`;
    return `
      <article class="product-card">
        <div class="product-image">${image}</div>
        <div class="product-content">
          <h3>${productName(product)}</h3>
          <div class="product-price"><span>${text("from")}</span><strong>${text("priceSmall")}</strong></div>
          <div class="size-pills">
            <span class="size-pill">${text("priceSmall")}</span>
            <span class="size-pill">${text("priceMedium")}</span>
            <span class="size-pill">${text("priceLarge")}</span>
          </div>
          <button class="button product-order" type="button" data-product="${product.id}">${text("orderButton")}</button>
        </div>
      </article>`;
  }).join("");
}

function renderOptions() {
  const selectedProduct = productSelect.value;
  const selectedSize = sizeSelect.value;
  const selectedFilling = fillingSelect.value;
  productSelect.innerHTML = `<option value="custom">${text("chooseProduct")}</option>` +
    products.map((product) => `<option value="${product.id}">${productName(product)}</option>`).join("");
  if ([...productSelect.options].some((option) => option.value === selectedProduct)) {
    productSelect.value = selectedProduct;
  }
  sizeSelect.innerHTML = sizes.map((size) =>
    `<option value="${size.id}">${sizeName(size)} · ${size.min === size.max ? size.min : `${size.min}–${size.max}`} ${text("sar")}</option>`
  ).join("");
  if ([...sizeSelect.options].some((option) => option.value === selectedSize)) sizeSelect.value = selectedSize;
  fillingSelect.innerHTML = fillings.map((filling) =>
    `<option value="${filling.id}">${filling[language]}</option>`
  ).join("");
  if ([...fillingSelect.options].some((option) => option.value === selectedFilling)) {
    fillingSelect.value = selectedFilling;
  }
  updateFillingVisibility();
  updateTotal();
}

function updateFillingVisibility() {
  const visible = fillingProducts.has(productSelect.value);
  fillingField.hidden = !visible;
  fillingSelect.required = visible;
  fillingSelect.disabled = !visible;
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
  updateFillingVisibility();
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
  renderProducts();
  renderOptions();
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (button) openOrder(button.dataset.product);
});

document.querySelector("#custom-order").addEventListener("click", () => openOrder());
document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
sizeSelect.addEventListener("change", updateTotal);
productSelect.addEventListener("change", () => {
  const isCustom = productSelect.value === "custom";
  updateFillingVisibility();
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
  const filling = fillings.find((item) => item.id === form.get("filling"));
  const lines = [
    text("orderMessage"),
    `${text("product")}: ${product ? productName(product) : text("chooseProduct")}`,
    `${text("size")}: ${sizeName(size)}`,
    `${text("estimatedTotal")}: ${total} ${text("sar")}`,
    filling && fillingProducts.has(form.get("product"))
      ? `${text("filling")}: ${filling[language]}`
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
