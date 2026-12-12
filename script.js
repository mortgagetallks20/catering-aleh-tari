/* =========================================================
   בריוש – לוגיקת האתר
   ---------------------------------------------------------
   1. CONFIG       – פרטים להחלפה (טלפון, וואטסאפ, שליחת טופס)
   2. נתוני תפריט  – קטגוריות ומנות
   3. מדידה        – track() לחיבור Google Analytics / Ads / Meta Pixel
   4. ממשק         – ניווט, סינון תפריט, רשימת הצעת מחיר, טופס
   ========================================================= */

/* ---------- 1. CONFIG – [להחלפה] ---------- */
const CONFIG = {
  whatsappNumber: "972500000000",   // [להחלפה] מספר וואטסאפ בפורמט בינלאומי ללא + וללא 0 מוביל
  phoneDisplay: "050-000-0000",     // [להחלפה] טלפון לתצוגה
  phoneHref: "+972500000000",       // [להחלפה] טלפון לחיוג
  instagramUrl: "",                 // [להחלפה] קישור לעמוד האינסטגרם
  tiktokUrl: "",                    // [להחלפה] קישור לעמוד הטיקטוק
  // [להחלפה] כתובת לשליחת הטופס (Formspree / Make / Zapier / שרת פנימי).
  // כל עוד ריק – הטופס מציג הודעת הצלחה בלבד ומדפיס את הפנייה לקונסול.
  formEndpoint: "",
  storageKey: "brioche.quote.v1",
};

/* ---------- 2. נתוני תפריט ---------- */
const CATEGORIES = [
  { id: "all",        label: "הכול" },
  { id: "salads",     label: "סלטים טריים" },
  { id: "sandwiches", label: "כריכים ולחמים" },
  { id: "fish",       label: "סלמון, דגים וגבינות" },
  { id: "pastries",   label: "מאפים, קישים ופיצות" },
  { id: "packages",   label: "חבילות פאס בוקר / בראנץ'" },
];

// תגיות: dairy=חלבי, veg=צמחוני, vegan=טבעוני, gf=אופציה ללא גלוטן, fish=דגים
const TAGS = {
  dairy: { label: "חלבי",               cls: "tag-dairy" },
  veg:   { label: "צמחוני",             cls: "tag-veg" },
  vegan: { label: "טבעוני",             cls: "tag-vegan" },
  gf:    { label: "אופציה ללא גלוטן",    cls: "tag-gf" },
  fish:  { label: "דגים",               cls: "tag-fish" },
};

// [להחלפה] בכל מנה אפשר להוסיף image: "images/xxx.jpg" – אז תוצג תמונה במקום האימוג'י
const MENU_ITEMS = [
  // סלטים
  { id: "salad-greek", cat: "salads", emoji: "🥗", bg: "#e3f0d9",
    name: "סלט יווני של השוק",
    desc: "עגבניות שרי בשלות, מלפפון, פלפל צבעוני, זיתי קלמטה ובצל סגול, עם קוביות פטה כבשים ושמן זית כתית.",
    serves: "מגש גדול · 8–10 סועדים", tags: ["dairy", "veg", "gf"] },
  { id: "salad-quinoa", cat: "salads", emoji: "🍠", bg: "#fbeee4",
    name: "קינואה, בטטה צלויה ורימונים",
    desc: "קינואה שלושה צבעים עם בטטה צלויה בסילאן, עלי בייבי, אגוזי פקאן מסוכרים ופרחי רימון.",
    serves: "מגש גדול · 8–10 סועדים", tags: ["vegan", "gf"] },
  { id: "salad-fattoush", cat: "salads", emoji: "🌿", bg: "#e8f4e0",
    name: "פטוש ירוק עם סומק",
    desc: "חסה רומית, צנוניות, עשבי תיבול מהגינה ופיתות קלויות בזעתר, ברוטב לימון וסומק.",
    serves: "מגש גדול · 8–10 סועדים", tags: ["vegan"] },
  { id: "salad-beet", cat: "salads", emoji: "🫐", bg: "#f6e3ea",
    name: "סלק, עדשים שחורות וגבינת עיזים",
    desc: "סלק אפוי, עדשי בלוגה, תפוח ירוק, רוקט וגבינת עיזים רכה מתפוררת בוויניגרט הדרים.",
    serves: "מגש גדול · 8–10 סועדים", tags: ["dairy", "veg", "gf"] },
  { id: "salad-caesar", cat: "salads", emoji: "🥬", bg: "#f2f5df",
    name: "קיסר צמחוני עם פרמזן",
    desc: "חסה לבבות, קרוטונים ממחמצת, שבבי פרמזן ורוטב קיסר ביתי צמחוני – בלי עוף, עם הרבה טעם.",
    serves: "מגש גדול · 8–10 סועדים", tags: ["dairy", "veg"] },

  // כריכים ולחמים
  { id: "sand-goat", cat: "sandwiches", emoji: "🥪", bg: "#f3ecdf",
    name: "מגש כריכי מחמצת – עיזים ופסטו",
    desc: "פרוסות מחמצת כפרית עם גבינת עיזים, פסטו בזיליקום, עגבניות צלויות ורוקט.",
    serves: "20 חצאי כריכים · 10–12 סועדים", tags: ["dairy", "veg", "gf"] },
  { id: "sand-bagel", cat: "sandwiches", emoji: "🥯", bg: "#fbeee4",
    name: "מיני בייגלס סלמון וגבינת שמנת",
    desc: "בייגלס שומשום רכים עם סלמון מעושן, גבינת שמנת שמיר-לימון, בצל סגול וצלפים.",
    serves: "24 יחידות · 12 סועדים", tags: ["dairy", "fish"] },
  { id: "sand-ciabatta", cat: "sandwiches", emoji: "🍅", bg: "#fde9e4",
    name: "צ'יאבטות קפרזה",
    desc: "צ'יאבטה איטלקית עם מוצרלה טרייה, עגבניות שרי, בזיליקום ורדוקציית בלסמי.",
    serves: "16 חצאים · 8–10 סועדים", tags: ["dairy", "veg"] },
  { id: "sand-omelet", cat: "sandwiches", emoji: "🍳", bg: "#fff4d6",
    name: "כריכוני חביתת ירק ולבנה",
    desc: "לחמניות בריוש קטנות עם חביתת עשבי תיבול, לבנה עם זעתר ומלפפון חמוץ – טעם של בוקר ישראלי.",
    serves: "24 יחידות · 12 סועדים", tags: ["dairy", "veg"] },
  { id: "sand-breads", cat: "sandwiches", emoji: "🥖", bg: "#efe3cf",
    name: "סלסלת לחמים מיוחדים וממרחים",
    desc: "מחמצת, כוסמין מלא ולחם זיתים, לצד חמאת עשבים, לבנה, סלט חצילים ופסטו עגבניות מיובשות.",
    serves: "סלסלה · 10–15 סועדים", tags: ["dairy", "veg", "gf"] },

  // סלמון, דגים וגבינות
  { id: "fish-salmon", cat: "fish", emoji: "🐟", bg: "#fde9e4",
    name: "מגש סלמון מעושן מפואר",
    desc: "פרוסות סלמון נורווגי מעושן, גבינת שמנת, בצל סגול, צלפים, לימון ושמיר – לצד קרקרים ולחם שיפון.",
    serves: "מגש · 10–12 סועדים", tags: ["dairy", "fish", "gf"] },
  { id: "fish-cheese", cat: "fish", emoji: "🧀", bg: "#fff4d6",
    name: "מגש גבינות בוטיק",
    desc: "מבחר גבינות ממחלבות בוטיק: ברי, עיזים מיושנת, צפתית וקשקבל, עם ענבים, אגוזים, ריבת תאנים וקרקרים.",
    serves: "מגש · 10–15 סועדים", tags: ["dairy", "veg", "gf"] },
  { id: "fish-baked", cat: "fish", emoji: "🍋", bg: "#f2f5df",
    name: "פילה סלמון אפוי בעשבי תיבול",
    desc: "נתחי סלמון אפויים בקראסט עשבים ולימון, מוגשים בטמפרטורת החדר על מצע ירוקים.",
    serves: "מגש · 10 מנות", tags: ["fish", "gf"] },
  { id: "fish-tuna", cat: "fish", emoji: "🥒", bg: "#e8f1fb",
    name: "סלט טונה אדומה ביתי בקערות אישיות",
    desc: "טונה בשמן זית עם תפוחי אדמה קטנים, ביצה רכה, שעועית ירוקה וזיתים – ניסואז בגרסה של בריוש.",
    serves: "10 קערות אישיות", tags: ["fish", "gf"] },
  { id: "fish-labane", cat: "fish", emoji: "🫒", bg: "#eef6e6",
    name: "מגש לבנה, ממרחים וירקות",
    desc: "לבנה עם שמן זית וזעתר, סלט ביצים, מטבוחה, טחינה ירוקה וירקות חתוכים לטבילה.",
    serves: "מגש · 10–12 סועדים", tags: ["dairy", "veg", "gf"] },

  // מאפים, קישים ופיצות
  { id: "past-quiche-sweet", cat: "pastries", emoji: "🥧", bg: "#fbeee4",
    name: "קיש בטטה ובצל מקורמל",
    desc: "בצק פריך חמאתי במילוי בטטה, בצל מקורמל ארוכות וגבינת עיזים.",
    serves: "תבנית 28 ס\"מ · 10–12 פרוסות", tags: ["dairy", "veg", "gf"] },
  { id: "past-quiche-spinach", cat: "pastries", emoji: "🥬", bg: "#e3f0d9",
    name: "קיש תרד ופטה",
    desc: "תרד טרי, פטה מלוחה, ביצים ושמנת על בצק פריך – קלאסיקה שתמיד נגמרת ראשונה.",
    serves: "תבנית 28 ס\"מ · 10–12 פרוסות", tags: ["dairy", "veg", "gf"] },
  { id: "past-focaccia", cat: "pastries", emoji: "🫓", bg: "#f3ecdf",
    name: "פוקאצ'ה רוזמרין ועגבניות שרי",
    desc: "פוקאצ'ה אוורירית מהתנור עם שמן זית, רוזמרין, מלח גס ועגבניות שרי צלויות.",
    serves: "תבנית · 12 ריבועים", tags: ["vegan"] },
  { id: "past-pizza", cat: "pastries", emoji: "🍕", bg: "#fde9e4",
    name: "מיני פיצות מרגריטה ופטריות",
    desc: "פיצות קטנות על בצק דק בעבודת יד, ברוטב עגבניות ביתי, מוצרלה ופטריות יער.",
    serves: "24 יחידות · 12 סועדים", tags: ["dairy", "veg"] },
  { id: "past-burekas", cat: "pastries", emoji: "🥐", bg: "#fff4d6",
    name: "מאפי בוקר מעורבים",
    desc: "בורקיטס גבינה, קרואסונים חמאה קטנים ושבלולי תרד – אפויים טריים בבוקר האירוע.",
    serves: "30 יחידות · 12–15 סועדים", tags: ["dairy", "veg"] },

  // חבילות פאס בוקר / בראנץ'
  { id: "pkg-office", cat: "packages", emoji: "☕", bg: "#efe3cf",
    name: "חבילת פאס בוקר למשרד",
    desc: "מגש כריכונים מעורב, סלט ירוק עם פירות העונה, גבינות וממרחים עם לחמים, ומאפי בוקר טריים.",
    serves: "מתאים ל-10–25 משתתפים", tags: ["dairy", "veg"] },
  { id: "pkg-brunch", cat: "packages", emoji: "🥂", bg: "#fbeee4",
    name: "חבילת בראנץ' חגיגי",
    desc: "שני סלטים גדולים, סלמון מעושן ולבנה, קישים ופוקאצ'ות, כריכי מחמצת ומגש פירות חתוכים.",
    serves: "מתאים ל-20–60 משתתפים", tags: ["dairy", "fish", "gf"] },
  { id: "pkg-studio", cat: "packages", emoji: "🧘", bg: "#e3f0d9",
    name: "חבילת בוקר בריא לסטודיו",
    desc: "קערות יוגורט, גרנולה ופירות, כריכונים מכוסמין, שייקים ירוקים וחטיפי אנרגיה ביתיים.",
    serves: "מתאים ל-15–40 מתאמנים", tags: ["dairy", "veg", "gf"] },
  { id: "pkg-fruit", cat: "packages", emoji: "🍉", bg: "#fde9e4",
    name: "מגש פירות העונה",
    desc: "פירות העונה חתוכים ומסודרים בצבעוניות, עם נענע טרייה – תוספת מושלמת לכל חבילה.",
    serves: "מגש · 10–15 סועדים", tags: ["vegan", "gf"] },
];

const ITEMS_BY_ID = Object.fromEntries(MENU_ITEMS.map((i) => [i.id, i]));
const INQUIRY_LABELS = {
  private: "אירוע פרטי",
  company: "אירוע עסקי",
  gym: "שיתוף פעולה – חדר כושר / סטודיו",
  trays: "הזמנת מגשים",
};

/* ---------- 3. מדידה ---------- */
/**
 * שליחת אירוע לכלי המדידה שהוטמעו ב-<head>.
 * עובד אוטומטית עם GTM (dataLayer), GA4 (gtag) ו-Meta Pixel (fbq) – אם הם קיימים.
 * [להשלמה] לאירוע generate_lead מומלץ להוסיף גם המרה של Google Ads (send_to: 'AW-XXXX/YYYY').
 */
function track(event, params = {}) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (typeof window.gtag === "function") window.gtag("event", event, params);
  if (typeof window.fbq === "function") {
    const fbMap = { generate_lead: "Lead", add_to_quote: "AddToCart", click_whatsapp: "Contact", click_phone: "Contact" };
    if (fbMap[event]) window.fbq("track", fbMap[event], params);
    else window.fbq("trackCustom", event, params);
  }
}

/* ---------- 4. ממשק ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ----- רשימת הצעת מחיר (state) ----- */
const quote = {
  items: {}, // { id: qty }
  guests: "",
  load() {
    try {
      const data = JSON.parse(localStorage.getItem(CONFIG.storageKey) || "{}");
      this.items = Object.fromEntries(Object.entries(data.items || {}).filter(([id, q]) => ITEMS_BY_ID[id] && q > 0));
      this.guests = data.guests || "";
    } catch { /* ignore */ }
  },
  save() {
    try { localStorage.setItem(CONFIG.storageKey, JSON.stringify({ items: this.items, guests: this.guests })); } catch { /* ignore */ }
  },
  qty(id) { return this.items[id] || 0; },
  set(id, q) {
    if (q <= 0) delete this.items[id]; else this.items[id] = Math.min(q, 99);
    this.save();
    renderAll();
  },
  add(id) {
    const wasEmpty = !this.qty(id);
    this.set(id, this.qty(id) + 1);
    if (wasEmpty) {
      toast(`נוסף לרשימה: ${ITEMS_BY_ID[id].name}`);
      track("add_to_quote", { item_id: id, item_name: ITEMS_BY_ID[id].name });
    }
    bumpCount();
  },
  count() { return Object.values(this.items).reduce((a, b) => a + b, 0); },
  clear() { this.items = {}; this.save(); renderAll(); },
  toText() {
    return Object.entries(this.items)
      .map(([id, q]) => `• ${ITEMS_BY_ID[id].name} × ${q} (${ITEMS_BY_ID[id].serves})`)
      .join("\n");
  },
};

/* ----- תפריט וסינון ----- */
let activeCat = "all";

function renderFilters() {
  const wrap = $("[data-filters]");
  if (!wrap) return;
  wrap.innerHTML = CATEGORIES.map((c) =>
    `<button type="button" class="filter-btn" role="tab" data-cat="${c.id}" aria-selected="${c.id === activeCat}">${esc(c.label)}</button>`
  ).join("");
  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCat = btn.dataset.cat;
    $$("[data-cat]", wrap).forEach((b) => b.setAttribute("aria-selected", b === btn));
    renderMenu();
    track("menu_filter", { category: activeCat });
  });
}

function addControl(id) {
  const q = quote.qty(id);
  if (!q) return `<button type="button" class="btn btn-outline add-btn" data-add="${id}">+ הוספה להצעת מחיר</button>`;
  return `<div class="qty-ctrl" aria-label="כמות ברשימה">
      <button type="button" data-dec="${id}" aria-label="הפחתה">−</button>
      <span>${q} ברשימה ✓</span>
      <button type="button" data-inc="${id}" aria-label="הוספה">+</button>
    </div>`;
}

function renderMenu() {
  const grid = $("[data-menu-grid]");
  if (!grid) return;
  const list = activeCat === "all" ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.cat === activeCat);
  grid.innerHTML = list.map((item, idx) => `
    <article class="menu-card" style="animation-delay:${Math.min(idx, 8) * 40}ms">
      <div class="menu-img" style="background:${item.bg}">
        ${item.image
          ? `<img src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`
          : `<span role="img" aria-label="${esc(item.name)}">${item.emoji}</span><span class="ph-label">[תמונה להחלפה]</span>`}
      </div>
      <div class="menu-body">
        <h3>${esc(item.name)}</h3>
        <p class="menu-desc">${esc(item.desc)}</p>
        <p class="menu-serves">👥 ${esc(item.serves)}</p>
        <div class="tags">${item.tags.map((t) => `<span class="tag ${TAGS[t].cls}">${TAGS[t].label}</span>`).join("")}</div>
        <div data-control="${item.id}">${addControl(item.id)}</div>
      </div>
    </article>`).join("");
}

function refreshMenuControls() {
  $$("[data-control]").forEach((el) => { el.innerHTML = addControl(el.dataset.control); });
}

/* ----- מגירת הרשימה ----- */
const drawer = $("[data-cart-drawer]");
const overlay = $("[data-cart-overlay]");
let lastFocus = null;

function openCart() {
  lastFocus = document.activeElement;
  overlay.hidden = false;
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  $("[data-close-cart]").focus();
  track("open_quote_list", { items: quote.count() });
}
function closeCart() {
  overlay.hidden = true;
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  if (lastFocus) lastFocus.focus();
}

function renderCart() {
  const body = $("[data-cart-body]");
  const entries = Object.entries(quote.items);
  if (!entries.length) {
    body.innerHTML = `<div class="cart-empty"><span class="big">🥐</span>
      <p>הרשימה עדיין ריקה.<br>סמנו מנות ומגשים מהתפריט ונכין לכם הצעת מחיר מהירה.</p>
      <a href="order.html" class="btn btn-outline btn-sm">למעבר לתפריט</a></div>`;
  } else {
    body.innerHTML = entries.map(([id, q]) => {
      const it = ITEMS_BY_ID[id];
      return `<div class="cart-item">
        <div class="cart-item-emoji" style="background:${it.bg}" aria-hidden="true">${it.emoji}</div>
        <div class="cart-item-info"><strong>${esc(it.name)}</strong><small>${esc(it.serves)}</small></div>
        <div class="qty-ctrl">
          <button type="button" data-dec="${id}" aria-label="הפחתה">−</button>
          <span>${q}</span>
          <button type="button" data-inc="${id}" aria-label="הוספה">+</button>
        </div>
      </div>`;
    }).join("");
  }
  const empty = !entries.length;
  $$("[data-cart-to-form], [data-cart-whatsapp], [data-cart-clear]").forEach((b) => { b.disabled = empty; b.style.opacity = empty ? .5 : 1; });
}

function renderCounts() {
  const n = quote.count();
  $$("[data-cart-count]").forEach((el) => { el.textContent = n; });
  $("[data-cart-bar]").hidden = n === 0;
}
function bumpCount() {
  $$(".cart-count").forEach((el) => { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); });
}

function renderAll() {
  refreshMenuControls();
  renderCart();
  renderCounts();
}

/* ----- וואטסאפ ----- */
function waUrl(text) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
function openWhatsApp(text, source) {
  track("click_whatsapp", { source });
  window.open(waUrl(text), "_blank", "noopener");
}

/* ----- טופס ----- */
const form = $("#quote-form");

function fillFormFromQuote() {
  const items = quote.toText();
  const ta = $("#f-items");
  if (items) {
    const header = "המנות שבחרתי:\n";
    // מחליף רשימה קודמת שנוצרה אוטומטית, שומר הערות שהמשתמש הוסיף אחריה
    const notes = ta.value.includes(header) ? ta.value.split("\n\n").slice(1).join("\n\n") : ta.value;
    ta.value = header + items + (notes.trim() ? "\n\n" + notes.trim() : "");
  }
}

function formData() {
  return {
    name: $("#f-name").value.trim(),
    phone: $("#f-phone").value.trim(),
    email: $("#f-email").value.trim(),
    type: (form.querySelector("input[name=type]:checked") || {}).value || "private",
    guests: quote.guests || "",
    items: $("#f-items").value.trim(),
  };
}

function validateForm() {
  const errors = [];
  $$(".invalid", form).forEach((el) => el.classList.remove("invalid"));
  const d = formData();
  if (!d.name) { errors.push("שם מלא"); $("#f-name").classList.add("invalid"); }
  if (!/^0\d{8,9}$/.test(d.phone.replace(/\D/g, ""))) {
    errors.push("טלפון תקין"); $("#f-phone").classList.add("invalid");
  }
  const box = $("[data-form-error]");
  if (errors.length) {
    box.textContent = `נא למלא: ${errors.join(", ")}`;
    box.hidden = false;
    form.querySelector(".invalid").focus();
    return false;
  }
  box.hidden = true;
  return true;
}

function formToText(d) {
  const lines = [
    "שלום בריוש! אשמח לקבל הצעת מחיר 🥐",
    `שם: ${d.name}`,
    d.phone && `נייד: ${d.phone}`,
    d.email && `אימייל: ${d.email}`,
    d.type && `סוג האירוע: ${INQUIRY_LABELS[d.type]}`,
    d.guests && `כמות משתתפים: ${d.guests}`,
    d.items && `\n${d.items}`,
  ];
  return lines.filter(Boolean).join("\n");
}

async function submitForm(e) {
  e.preventDefault();
  if (!validateForm()) return;
  const d = formData();
  const btn = form.querySelector("[type=submit]");
  btn.disabled = true;
  btn.textContent = "שולחים...";
  try {
    if (CONFIG.formEndpoint) {
      const res = await fetch(CONFIG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, typeLabel: INQUIRY_LABELS[d.type], source: location.href }),
      });
      if (!res.ok) throw new Error(res.status);
    } else {
      console.info("[בריוש] פנייה חדשה (formEndpoint לא הוגדר):", d);
    }
    track("generate_lead", { inquiry_type: d.type, guests: Number(d.guests) || undefined, items: quote.count() });
    $("[data-form-success]").hidden = false;
    form.reset();
    quote.clear();
  } catch (err) {
    const box = $("[data-form-error]");
    box.textContent = "משהו השתבש בשליחה. נסו שוב או שלחו לנו וואטסאפ 🙏";
    box.hidden = false;
  } finally {
    btn.disabled = false;
    btn.textContent = "שליחת בקשה להצעת מחיר";
  }
}

/* ----- הודעת toast ----- */
let toastTimer;
function toast(msg) {
  const el = $("[data-toast]");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

/* ----- אתחול ----- */
function initHeroVideo() {
  const v = document.querySelector(".hero video");
  if (!v) return;
  if (window.matchMedia("(max-width: 639px)").matches) v.poster = "images/hero-poster-mobile.jpg";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[autoplay]").forEach((el) => { el.removeAttribute("autoplay"); el.pause(); });
  }
}

function init() {
  initHeroVideo();
  // הגעה מעמוד שיתופי הפעולה (?type=company) – סימון "אירוע עסקי" בטופס
  if (new URLSearchParams(location.search).get("type") === "company") {
    const r = form && form.querySelector('input[name=type][value="company"]');
    if (r) r.checked = true;
  }
  quote.load();
  renderFilters();
  renderMenu();
  renderAll();

  // פרטי קשר מתוך CONFIG
  $$("[data-config-phone]").forEach((a) => { a.textContent = CONFIG.phoneDisplay; a.href = `tel:${CONFIG.phoneHref}`; });
  $$("[data-social]").forEach((a) => {
    const url = a.dataset.social === "instagram" ? CONFIG.instagramUrl : CONFIG.tiktokUrl;
    if (url) a.href = url;
  });
  $$("[data-config-phone-href]").forEach((a) => { a.href = `tel:${CONFIG.phoneHref}`; });
  $$("[data-whatsapp-link]").forEach((a) => {
    a.href = waUrl("שלום בריוש! אשמח לשמוע פרטים על קייטרינג ומאפים 🥐");
    a.target = "_blank"; a.rel = "noopener";
  });
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  // ניווט מובייל
  const navToggle = $(".nav-toggle");
  const nav = $("#main-nav");
  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") !== "true";
    navToggle.setAttribute("aria-expanded", open);
    navToggle.setAttribute("aria-label", open ? "סגירת תפריט ניווט" : "פתיחת תפריט ניווט");
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) { nav.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false"); }
  });

  // הצללת header בגלילה
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // האצלת אירועים: הוספה / כמויות / פתיחה וסגירה של הרשימה
  document.addEventListener("click", (e) => {
    const t = e.target;
    const add = t.closest("[data-add]");
    if (add) { quote.add(add.dataset.add); return; }
    const inc = t.closest("[data-inc]");
    if (inc) { quote.set(inc.dataset.inc, quote.qty(inc.dataset.inc) + 1); return; }
    const dec = t.closest("[data-dec]");
    if (dec) { quote.set(dec.dataset.dec, quote.qty(dec.dataset.dec) - 1); return; }
    if (t.closest("[data-open-cart]")) { openCart(); return; }
    if (t.closest("[data-close-cart]") || t === overlay) { closeCart(); return; }

    const goto = t.closest("[data-goto-cat]");
    if (goto) {
      const btn = document.querySelector(`[data-filters] [data-cat="${goto.dataset.gotoCat}"]`);
      if (btn) btn.click();
    }

    const inquiry = t.closest("[data-inquiry]");
    if (inquiry) {
      const v = inquiry.dataset.inquiry === "private" ? "private" : "company";
      const radio = form.querySelector(`input[name=type][value="${v}"]`);
      if (radio) radio.checked = true;
    }

    const tracked = t.closest("[data-track]");
    if (tracked) track(tracked.dataset.track, { source: tracked.dataset.track });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("open")) closeCart(); });

  // פעולות במגירה
  const guestsInput = $("[data-cart-guests]");
  guestsInput.value = quote.guests;
  guestsInput.addEventListener("input", () => { quote.guests = guestsInput.value; quote.save(); });

  $("[data-cart-to-form]").addEventListener("click", () => {
    fillFormFromQuote();
    closeCart();
    $("#contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#f-name").focus({ preventScroll: true }), 600);
    track("quote_to_form", { items: quote.count() });
  });
  $("[data-cart-whatsapp]").addEventListener("click", () => {
    let text = "שלום בריוש! אשמח לקבל הצעת מחיר עבור:\n" + quote.toText();
    if (quote.guests) text += `\n\nכמות משתתפים משוערת: ${quote.guests}`;
    openWhatsApp(text, "quote_list");
  });
  $("[data-cart-clear]").addEventListener("click", () => {
    if (confirm("לנקות את כל הרשימה?")) quote.clear();
  });

  // טופס
  form.addEventListener("submit", submitForm);
  $("[data-form-whatsapp]").addEventListener("click", () => {
    if (!validateForm()) return;
    openWhatsApp(formToText(formData()), "contact_form");
    track("generate_lead", { inquiry_type: formData().type, method: "whatsapp" });
  });
  // כשהגולש מגיע לטופס – משלימים אוטומטית את המנות שסימן
  const contactObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && quote.count() && !$("#f-items").value.trim()) fillFormFromQuote();
  }, { threshold: .2 });
  contactObserver.observe($("#contact"));
}

document.addEventListener("DOMContentLoaded", init);
