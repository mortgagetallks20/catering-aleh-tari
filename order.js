/* =========================================================
   בריוש – עמוד הזמנה
   שני מסלולים: מגשי אירוח לאירועים (ברירת מחדל) והזמנה אישית.
   קטגוריות ומנות, סל הזמנה משותף ושליחה בוואטסאפ.
   [להחלפה] מחירים (price) ותמונות (image) לכל מנה.
   ========================================================= */

const CONFIG = {
  whatsappNumber: "972500000000",   // [להחלפה] אותו מספר כמו ב-script.js
  phoneDisplay: "050-000-0000",     // [להחלפה]
  phoneHref: "+972500000000",       // [להחלפה]
  storageKey: "brioche.order.v1",
};

// סוגי לחם לכריכים
const BASES = [
  { id: "bagel",      label: "בייגל" },
  { id: "croissant",  label: "קרואסון חמאה" },
  { id: "sourdough",  label: "מחמצת" },
  { id: "spelt",      label: "כוסמין" },
  { id: "rye",        label: "שיפון" },
  { id: "wholewheat", label: "חיטה מלאה" },
];

// סוגי גבינת שמנת (לבחירה בכריך גבינת שמנת)
const CREAMS = ["טבעית", "כמהין", "פסטו", "שום שמיר", "סלמון קצוץ"];

// שני מסלולי הזמנה: מגשי אירוח לאירועים (ברירת מחדל) והזמנה אישית
const MODES = {
  events:   { label: "מגשי אירוח לאירועים", hint: "מגשים גדולים להגשה באירועים" },
  personal: { label: "הזמנה אישית",          hint: "כריכים וסלטים בודדים" },
};

// סדר הקטגוריות בבר (לכל מסלול). items ריק = יוצג "בקרוב"
const CATS = [
  // --- מגשי אירוח לאירועים ---
  { id: "deli",     mode: "events", label: "מגשי מעדנייה",   title: "מגשי מעדנייה" },
  { id: "bagels",   mode: "events", label: "כריכונים",       title: "מגשי כריכונים" },
  { id: "bowls",    mode: "events", label: "סלטים",          title: "סלטים גדולים להגשה" },
  // subs: בר קטגוריות-משנה (נגלל לצדדים) במקום הכותרת. כל מנה בקטגוריה מקבלת sub
  { id: "sweets",   mode: "events", label: "קינוחים", title: "קינוחים", subs: ["מאפים", "עוגות בחושות", "טארטים", "עוגות שמרים", "פירות"] },
  { id: "hot",      mode: "events", label: "משקאות", title: "משקאות" },
  // --- הזמנה אישית ---
  { id: "sandwiches", mode: "personal", label: "כריכים",          title: "כריכים", sub: "כל כריך לבחירה על בייגל או לחם: מחמצת, כוסמין, שיפון או חיטה מלאה. סלמון מעושן וגבינת שמנת גם על קרואסון חמאה" },
  { id: "salads",     mode: "personal", label: "סלטים וממרחים",   title: "סלטים וממרחים", },
  { id: "fruit",      mode: "personal", label: "פירות וירקות",    title: "מגשי פירות וירקות" },
  { id: "cakes",      mode: "personal", label: "עוגות ועוגיות",   title: "עוגות ועוגיות" },
  { id: "drinks",     mode: "personal", label: "שתייה",           title: "שתייה" },
];

const C = "images/catering/";
const EVENT_ITEMS = [
  // מגשי מעדנייה
  { id: "d-salads", cat: "deli", emoji: "🥣", bg: "#f3ecdf", image: C + "spreads-b.jpg", more: [C + "spreads-a.jpg"], name: "פלטת סלטים וממרחים",
    desc: "ביצים, אבוקדו, 2 סלטי טונה, פלפלים קלויים, פסטו, סלט בולגרית, גבינת שמנת וזיתים מתובלים." },
  { id: "d-soft", cat: "deli", emoji: "🧀", bg: "#f3ecdf", image: C + "soft-cheese.jpg", name: "פלטת גבינות רכות", desc: "9 סוגים של גבינות שמנת." },
  { id: "d-hard", cat: "deli", emoji: "🧀", bg: "#fff4d6", image: C + "hard-cheese-a.jpg", more: [C + "hard-cheese-b.jpg"], name: "פלטת גבינות קשות",
    desc: "צהובה, בולגרית, כדורי מוצרלה ומגוון גבינות קשות מובחרות, בליווי פירות העונה." },
  { id: "d-veg", cat: "deli", emoji: "🥕", bg: "#e3f0d9", image: C + "veg-platter.jpg", more: [C + "veg-platters-many.jpg"], name: "פלטת ירקות", desc: "מגוון ירקות טריים חתוכים ומטבל ויניגרט." },
  { id: "d-antipasti", cat: "deli", emoji: "🫑", bg: "#fbeee4", image: C + "antipasti-2.jpg", name: "פלטת אנטיפסטי", desc: "ירקות קלויים בתחמיץ שמן זית ושום." },
  { id: "d-salmon", cat: "deli", emoji: "🍣", bg: "#fde9e4", image: C + "salmon.jpg", name: "פלטת סלמון", desc: "סלמון מעושן בליווי בצל סגול ולימון." },
  { id: "d-mixed", cat: "deli", emoji: "🥯", bg: "#f3ecdf", image: C + "mixed.jpg", name: "פלטה מעורבת", desc: "10 בייגל, סלט טונה, סלט ביצים, אבוקדו, גבינת שמנת וירקות פרוסים." },
  { id: "d-sabich", cat: "deli", emoji: "🍆", bg: "#efe6f3", image: C + "sabich-platter-2.jpg", more: [C + "sabich-platter.jpg"], name: "פלטת סביח", desc: "10 בייגל, פרוסות חציל, ביצים קשות, עגבנייה, בצל סגול, מלפפון חמוץ וטחינה." },
  { id: "d-tortilla", cat: "deli", emoji: "🌯", bg: "#e8f4e0", image: C + "tortilla-rolls.jpg", name: "פלטת רול טורטיות", size: "24 יח'",
    desc: "טורטיות מגולגלות במבחר טעמים: טונה, סלט ביצים, אבוקדו וגבינת שמנת. אפשר להוסיף סלמון." },
  { id: "d-quiche", cat: "deli", emoji: "🥧", bg: "#fff4d6", image: C + "quiches.jpg", name: "פלטת קישים", size: "20 יח'", desc: "קישים לבחירה: פטריות, בצל, בטטה, ברוקולי גבינות." },
  { id: "d-muffins", cat: "deli", emoji: "🧁", bg: "#e3f0d9", name: "פלטת מאפינס מלוחים", size: "20 יח'", desc: "מאפינס ברוקולי ובטטה." },
  { id: "d-fillas", cat: "deli", emoji: "🥖", bg: "#fff4d6", image: C + "cheese-fillas.jpg", name: "פלטת פילאס גבינה", size: "36 יח'", desc: "מקלות פילאס גבינה מלוחים." },

  // כריכונים
  { id: "b-bagel", cat: "bagels", emoji: "🥯", bg: "#f3ecdf", image: C + "bagel-platter-a.jpg", more: [C + "bagel-platter-b.jpg"], name: "פלטת כריכי בייגל", size: "12 יח'",
    desc: "חצאי בייגל במילוי סלט טונה, סלט ביצים, סלט אבוקדו וגבינת שמנת." },
  { id: "b-croissant", cat: "bagels", emoji: "🥐", bg: "#fff4d6", image: C + "croissant-sandwiches.jpg", name: "פלטת כריכוני קרואסון", size: "16 יח'",
    desc: "קרואסוני חמאה במגוון מילויים: גבינת שמנת וחסה, גבינת שמנת ורוקט, סלט ביצים, וגבינת שמנת עם סלמון מעושן ובצל סגול." },

  // סלטים גדולים
  { id: "w-green", cat: "bowls", emoji: "🥗", bg: "#e3f0d9", image: C + "salad-green.jpg", name: "סלט ירוק",
    desc: "חסה, עגבניות שרי, גזר, מלפפון ובצל סגול, רוטב ויניגרט בצד." },
  { id: "w-greek", cat: "bowls", emoji: "🫒", bg: "#e8f4e0", image: C + "salad-greek.jpg", name: "סלט יווני",
    desc: "עגבניות שרי, מלפפון, חסה, בצל סגול, פלפלים, זיתי קלמטה, גבינה בולגרית, פסטו וזעתר, ברוטב שמן זית ולימון." },
  { id: "w-batata", cat: "bowls", emoji: "🍠", bg: "#fbeee4", image: C + "salad-batata.jpg", name: "סלט קראנץ' בטטה",
    desc: "חסה, עגבנייה, מלפפון, שעועית ירוקה, תערובת גרעינים, קרוטונים, גבינת פטה ובטטה אפויה, ברוטב שמן זית ולימון." },
  { id: "w-quinoa", cat: "bowls", emoji: "🌾", bg: "#f3ecdf", image: C + "salad-quinoa.jpg", name: "סלט קינואה",
    desc: "קינואה על מצע של חסה, בטטה אפויה, מלפפון, בצל ירוק, תערובת גרעינים ועשבי תיבול, ברוטב סירופ בלסמי מצומצם ושמן זית ולימון." },
  { id: "w-sabich", cat: "bowls", emoji: "🍆", bg: "#efe6f3", image: C + "salad-sabich.jpg", name: "סלט סביח ישראלי",
    desc: "חסה, עגבנייה, מלפפון, חומוס ובצל סגול בשמן זית ולימון, עם חציל קלוי, פרוסות ביצה, טחינה ופטרוזיליה." },
  { id: "w-caesar", cat: "bowls", emoji: "🥬", bg: "#f2f5df", image: C + "salad-caesar.jpg", name: "סלט קיסר",
    desc: "תערובת של חסות, שקדים, בצל סגול, קרוטונים ופרמזן, ברוטב קיסר." },
  { id: "w-pasta", cat: "bowls", emoji: "🍝", bg: "#fff4d6", image: C + "salad-pasta.jpg", name: "סלט פסטה קר",
    desc: "פסטה, פסטו, זיתים, בולגרית, פלפל קלוי ועגבניות שרי, ברוטב שמן זית ולימון." },

  // קינוחים ופירות
  { id: "k-muffins", cat: "sweets", sub: "מאפים", emoji: "🧁", bg: "#fde9e4", name: "פלטת מאפינס מתוקים", size: "20 יח'", desc: "מגוון מאפינס מתוקים." },
  { id: "k-pie", cat: "sweets", sub: "טארטים", emoji: "🥧", bg: "#fbeee4", image: C + "pie-mix.jpg", name: "פלטת עוגות פאי", size: "20 יח'", desc: "מגוון עוגות פאי אישיות." },
  { id: "k-rugelach", cat: "sweets", sub: "מאפים", emoji: "🥐", bg: "#f3ecdf", name: "מיני רוגעלך שוקולד", size: "36 יח'", desc: "מיני רוגעלך במילוי שוקולד." },
  { id: "k-cookies", cat: "sweets", sub: "מאפים", emoji: "🍪", bg: "#fff4d6", name: "פלטת מיקס עוגיות", size: "כ-48 יח'", desc: "מגוון עוגיות." },
  { id: "k-cornetto", cat: "sweets", sub: "מאפים", emoji: "🥐", bg: "#fff4d6", image: C + "cornetto.jpg", name: "פלטת קורנטו", size: "16 יח'",
    desc: "קרואסוני חמאה בקרם שוקולד, פיסטוק ורושרס." },
  { id: "k-fruit", cat: "sweets", sub: "פירות", emoji: "🍇", bg: "#e3f0d9", image: C + "fruit-a.jpg", more: [C + "fruit-b.jpg", C + "fruit-c.jpg"], name: "פלטת פירות", desc: "מגוון פירות העונה." },

  // משקאות
  { id: "h-coffee", cat: "hot", emoji: "☕", bg: "#f3ecdf", name: "ערכת קפה", size: "ל-30 סועדים", desc: "ערכת קפה מלאה, כולל 4 קרטוני חלב לבחירה." },
  { id: "h-soda", cat: "hot", emoji: "🥤", bg: "#e8f1fb", name: "שתייה קלה", size: "בקבוק 1.5 ליטר",
    opts: { label: "סוג", list: ["קוקה קולה", "קוקה קולה זירו", "ספרייט", "פנטה", "נסטי אפרסק", "סודה", "מים מינרליים"] },
    desc: "בקבוקי שתייה קלה גדולים, 1.5 ליטר. בוחרים סוג ומוסיפים כמה שצריך." },
  { id: "h-juice", cat: "hot", emoji: "🍊", bg: "#fff4d6", name: "מיץ בקנקן", size: "קנקן גדול",
    opts: { label: "סוג", list: ["תפוזים", "לימונדה", "לימונענע", "גזר"] }, desc: "קנקן גדול של מיץ טבעי: תפוזים, לימונדה, לימונענע או גזר." },
];

// image: "images/menu/xxx.jpg" – כשיש תמונה אמיתית. price: מספר בש"ח, או null עד שיעודכן.
const PERSONAL_ITEMS = [
  // סלטים
  { id: "s-multigreen", cat: "salads", emoji: "🥗", bg: "#e3f0d9", vegan: true, image: "images/products/multigreen-1.jpg", more: ["images/products/multigreen-2.jpg"],
    name: "מולטי גרין",
    desc: "חסה, רוקט, מלפפון, זוקיני צלוי, ארטישוק, בורגול, כוסברה ואבוקדו טרי, ברוטב שמן זית ולימון." },
  { id: "s-batata", cat: "salads", emoji: "🍠", bg: "#fbeee4", image: "images/products/batata-1.jpg", more: ["images/products/batata-2.jpg"],
    name: "קראנץ' בטטה",
    desc: "חסה, עגבנייה, מלפפון, שעועית ירוקה, קרוטונים, תערובת גרעינים, בטטה אפויה וגבינת פטה, ברוטב שמן זית ולימון." },
  { id: "s-caesar", cat: "salads", emoji: "🥬", bg: "#f2f5df", image: "images/products/caesar-1.jpg", more: ["images/products/caesar-2.jpg"],
    name: "קיסר",
    desc: "תערובת חסות, שקדים, בצל סגול, קרוטונים ופרמזן, ברוטב קיסר." },
  { id: "s-sabich", cat: "salads", emoji: "🍆", bg: "#efe6f3", image: "images/products/sabich-salad-1.jpg", more: ["images/products/sabich-salad-2.jpg"],
    name: "סביח ישראלי",
    desc: "חסה, מלפפון, עגבנייה, גרגירי חומוס, בצל סגול, ביצה קשה, חציל אפוי וכוסברה, ברוטב טחינה." },
  { id: "s-greek", cat: "salads", emoji: "🫒", bg: "#e8f4e0", image: "images/products/greek-1b.jpg", more: ["images/products/greek-2b.jpg"],
    name: "יווני",
    desc: "עגבניות שרי, מלפפון, חסה, בצל סגול, פלפל, זיתי קלמטה וגבינה בולגרית, ברוטב פסטו, שמן זית ולימון." },
  { id: "s-custom", cat: "salads", emoji: "🥙", bg: "#fff4d6",
    name: "סלט בהרכבה אישית",
    desc: "בוחרים עד 10 רכיבים וירקות ורוטב לבחירה. את ההרכב כותבים בהערות להזמנה." },

  // ממרחים (באותה לשונית של הסלטים)
  { id: "m-cream", cat: "salads", group: "ממרחים", emoji: "🧀", bg: "#f3ecdf", image: C + "cream-cheese-5.jpg", name: "ממרח גבינת שמנת",
    desc: "ממרח גבינת שמנת בטעם לבחירה: טבעית, כמהין, פסטו, שום שמיר או סלמון קצוץ.", opts: { label: "טעם", list: CREAMS } },

  // כריכים
  { id: "c-avocado", cat: "sandwiches", emoji: "🥑", bg: "#e3f0d9", image: "images/products/avocado-special.jpg",
    name: "אבוקדו ספיישל",
    desc: "גבינת שמנת, אבוקדו טרי, כוסברה, ביצה קשה ובצל סגול." },
  { id: "c-tuna", cat: "sandwiches", emoji: "🐟", bg: "#e8f1fb", image: "images/products/tuna-celery.jpg",
    name: "טונה סלרי",
    desc: "סלט טונה וסלרי, רוקט, עגבניות ובצל סגול ברוטב קיסר." },
  { id: "c-tuna-veg", cat: "sandwiches", emoji: "🐟", bg: "#e8f4e0", image: "images/products/tuna-veg.jpg",
    name: "טונה ירקות",
    desc: "סלט טונה עם גמבה ומלפפון חמוץ." },
  { id: "c-salmon", cat: "sandwiches", emoji: "🍣", bg: "#fde9e4", image: "images/products/salmon.jpg",
    name: "סלמון מעושן",
    desc: "גבינת שמנת, סלמון מעושן, בצל סגול וירקות לבחירה." },
  { id: "c-sabich", cat: "sandwiches", emoji: "🍆", bg: "#efe6f3", image: "images/products/sabich.jpg",
    name: "סביח",
    desc: "חציל קלוי, עגבנייה, בצל, כוסברה, ביצה קשה וטחינה." },
  { id: "c-portobello", cat: "sandwiches", emoji: "🍄", bg: "#f3ecdf", image: "images/products/portobello.jpg",
    name: "פורטובלו",
    desc: "גבינת שמנת כמהין, פטריות פורטובלו צלויות, ריבת בצל, פסטו, רוקט, שמן זית ומלח ים." },
  { id: "c-caprese", cat: "sandwiches", emoji: "🍅", bg: "#fde9e4", image: "images/products/caprese-bagel.jpg", imgBy: { sourdough: "images/products/caprese-sourdough.jpg" },
    name: "קפרזה",
    desc: "גבינת שמנת פסטו, עגבניות שרי, מוצרלה, סירופ בלסמי, שמן זית ומלח ים." },
  { id: "c-fresco", cat: "sandwiches", emoji: "🌿", bg: "#e8f4e0", image: "images/products/fresco.jpg",
    name: "פרסקו",
    desc: "גבינת שמנת כמהין, ריבת בצל, רוקט, ביבי מוצרלה, סירופ בלסמי, שמן זית ומלח ים." },
  { id: "c-balkan", cat: "sandwiches", emoji: "🫑", bg: "#fbeee4", image: "images/products/balkan.jpg",
    name: "בלקני",
    desc: "פסטו, גבינה בולגרית, פלפלים קלויים, זיתי קלמטה, רוקט ובצל סגול." },
  { id: "c-egg", cat: "sandwiches", emoji: "🥚", bg: "#fff4d6", image: "images/products/egg-salad.jpg",
    name: "סלט ביצים",
    desc: "סלט ביצים, רוקט ופלפל קלוי." },
  { id: "c-cream", cat: "sandwiches", emoji: "🧀", bg: "#f3ecdf", image: "images/products/cream-cheese.jpg",
    name: "גבינת שמנת",
    desc: "גבינת שמנת לבחירה, עגבנייה, שמן זית וזעתר.",
    opts: { label: "סוג השמנת", list: CREAMS } },
];

const ITEMS = [...EVENT_ITEMS, ...PERSONAL_ITEMS];
const CAT_MODE = Object.fromEntries(CATS.map((c) => [c.id, c.mode]));

/* ---------- עזרים ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
const BASE_LABEL = Object.fromEntries(BASES.map((b) => [b.id, b.label]));
const isSandwich = (it) => it.cat === "sandwiches";
const CROISSANT_OK = ["c-salmon", "c-cream"];   // קרואסון חמאה רק לכריכים האלה
const basesFor = (it) => BASES.filter((b) => b.id !== "croissant" || CROISSANT_OK.includes(it.id));
const price = (it) => (it.price ? `₪${it.price}` : "מחיר יעודכן");

/* ---------- מצב: בחירת לחם לכל כריך + סל ---------- */
const chosenBase = {};               // { itemId: baseId }
const chosenOpt = {};                // { itemId: index } – למנות עם בחירה נוספת (למשל סוג שמנת)
const cart = {
  lines: {},                         // { "itemId|baseId": qty }
  load() {
    try {
      const d = JSON.parse(localStorage.getItem(CONFIG.storageKey) || "{}");
      this.lines = Object.fromEntries(Object.entries(d.lines || {}).filter(([k, q]) => { const [id, b] = k.split("|"); return BY_ID[id] && (!b || basesFor(BY_ID[id]).some((x) => x.id === b)) && (!BY_ID[id].opts || k.split("|").length === 3) && q > 0; }));
      $("[data-notes]").value = d.notes || "";
    } catch { /* ignore */ }
  },
  save() {
    try { localStorage.setItem(CONFIG.storageKey, JSON.stringify({ lines: this.lines, notes: $("[data-notes]").value })); } catch { /* ignore */ }
  },
  key(id) {
    const it = BY_ID[id];
    const k = isSandwich(it) ? `${id}|${chosenBase[id] || "bagel"}` : `${id}|`;
    return it.opts ? `${k}|${chosenOpt[id] || 0}` : k;
  },
  qty(key) { return this.lines[key] || 0; },
  set(key, q) {
    if (q <= 0) delete this.lines[key]; else this.lines[key] = Math.min(q, 99);
    this.save(); render();
  },
  count() { return Object.values(this.lines).reduce((a, b) => a + b, 0); },
};
const lineName = (key) => {
  const [id, base, opt] = key.split("|");
  const it = BY_ID[id];
  const parts = [];
  if (it.opts && opt !== undefined) parts.push(it.opts.list[+opt]);
  if (base) parts.push(BASE_LABEL[base]);
  return it.name + (parts.length ? ` (${parts.join(", ")})` : "");
};

/* ---------- תפריט ---------- */
// תמונה לפי סוג הלחם שנבחר (imgBy: { sourdough: "...", croissant: "..." }), אחרת התמונה הרגילה
function imgFor(it) {
  return (it.imgBy && it.imgBy[chosenBase[it.id] || "bagel"]) || it.image;
}
// בכרטיס: תמונות המגשים (images/catering/) מגיעות בגרסה חתוכה צמוד למגש מתוך t/
function cardSrc(it) {
  const src = imgFor(it);
  return src && src.startsWith(C) ? C + "t/" + src.slice(C.length) : src;
}
function thumb(it) {
  return it.image
    ? `<img src="${esc(cardSrc(it))}" alt="${esc(it.name)}" loading="lazy" data-img-for="${it.id}">`
    : `<span class="o-ph" style="background:${it.bg}" aria-hidden="true"><span>${it.emoji}</span><small>תמונה בקרוב</small></span>`;
}

function picker(it, kind, label, list, cur) {
  return {
    btn: `<button type="button" class="o-pick-btn" data-pick="${it.id}-${kind}" aria-expanded="false">${esc(label)}: <b data-pick-label="${it.id}-${kind}">${esc(cur)}</b> <span aria-hidden="true">▾</span></button>`,
    panel: `<div class="o-bases" data-pick-panel="${it.id}-${kind}" role="radiogroup" aria-label="${esc(label)}" hidden>${list}</div>`,
  };
}

// כמה תמונות בכרטיס – מחליקים הצידה או לוחצים על החצים
function gallery(it) {
  const pics = [it.image, ...it.more];
  return `<div class="o-thumb o-gallery" data-gallery="${it.id}">
      <div class="o-slides" data-slides>${pics.map((src, i) =>
        `<button type="button" class="o-slide" data-view="${it.id}" data-start="${i}" aria-label="הגדלת תמונה ${i + 1}: ${esc(it.name)}"><img src="${esc(src)}" alt="${esc(it.name)}" loading="lazy"></button>`).join("")}</div>
      <button type="button" class="o-gal-arrow o-gal-prev" data-gal-step="-1" aria-label="התמונה הקודמת">›</button>
      <button type="button" class="o-gal-arrow o-gal-next" data-gal-step="1" aria-label="התמונה הבאה">‹</button>
      <div class="o-dots" aria-hidden="true">${pics.map((_, i) => `<span${i === 0 ? ' class="on"' : ""}></span>`).join("")}</div>
      <span class="o-zoom" aria-hidden="true">⤢</span>
    </div>`;
}
function initGalleries() {
  $$("[data-gallery]").forEach((g) => {
    const track = g.querySelector("[data-slides]");
    const dots = [...g.querySelectorAll(".o-dots span")];
    const idx = () => Math.round(Math.abs(track.scrollLeft) / track.clientWidth);
    const upd = () => { const i = idx(); dots.forEach((d, k) => d.classList.toggle("on", k === i)); g.dataset.idx = i; };
    track.addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true });
  });
}

function itemRow(it) {
  const picks = [];
  if (it.opts) picks.push(picker(it, "opt", it.opts.label, it.opts.list.map((o, i) =>
    `<button type="button" role="radio" data-opt="${i}" data-for="${it.id}" aria-checked="${(chosenOpt[it.id] || 0) === i}">${esc(o)}</button>`).join(""),
    it.opts.list[chosenOpt[it.id] || 0]));
  if (isSandwich(it)) picks.push(picker(it, "base", "סוג לחם", basesFor(it).map((b) =>
    `<button type="button" role="radio" data-base="${b.id}" data-for="${it.id}" aria-checked="${(chosenBase[it.id] || "bagel") === b.id}">${b.label}</button>`).join(""),
    BASE_LABEL[chosenBase[it.id] || "bagel"]));
  const pkg = !!it.list;
  const media = it.more && it.more.length ? gallery(it)
    : (pkg && !it.image) ? ""   // חבילה בלי תמונה: כרטיס טקסט נקי
    : `<button type="button" class="o-thumb${it.image ? "" : " o-thumb-ph"}" data-view="${it.id}" aria-label="הגדלת תמונה: ${esc(it.name)}">${thumb(it)}<span class="o-zoom" aria-hidden="true">⤢</span></button>`;
  return `<article class="o-item${pkg ? " o-pkg" : ""}" data-item="${it.id}">
    <h3>${esc(it.name)}${it.vegan ? ' <span class="o-tag">טבעוני</span>' : ""}${it.size ? ` <span class="o-size">${esc(it.size)}</span>` : ""}</h3>
    ${media}
    ${it.desc ? `<p>${esc(it.desc)}</p>` : ""}
    ${pkg ? `<ul class="o-contents">${it.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${it.fit ? `<p class="o-fit"><b>מתאים ל:</b> ${esc(it.fit)}</p>` : ""}
    <div class="o-actions">
      <div class="o-picks">${picks.map((x) => x.btn).join("")}</div>
      <div class="o-ctrl" data-ctrl="${it.id}"></div>
    </div>
    ${picks.map((x) => x.panel).join("")}
  </article>`;
}

let mode = new URLSearchParams(location.search).get("type") === "personal" ? "personal" : "events";

// תמונה מוקטנת וחתוכה צמוד למגש (images/catering/t/) כדי שכל המגשים ייראו באותו גודל ברשת
function tileImg(it) {
  if (!it.image || !it.image.startsWith(C)) return thumb(it);
  return `<img src="${esc(C + "t/" + it.image.slice(C.length))}" alt="${esc(it.name)}" loading="lazy">`;
}

// כרטיס קטן לרשת (מגשי אירוח): תמונה, שם, גודל וכפתור + . לחיצה פותחת חלון גדול עם הכל
function itemTile(it) {
  return `<article class="o-tile" data-item="${it.id}"${it.sub ? ` data-sub="${esc(it.sub)}"` : ""}>
    <button type="button" class="o-tile-media" data-view="${it.id}" aria-label="פרטים: ${esc(it.name)}">${tileImg(it)}</button>
    <div class="o-tile-body">
      <button type="button" class="o-tile-name" data-view="${it.id}">${esc(it.name)}</button>
      <div class="o-tile-row">
        ${it.size ? `<span class="o-tile-size">${esc(it.size)}</span>` : "<span></span>"}
        <div class="o-ctrl" data-ctrl="${it.id}" data-compact></div>
      </div>
    </div>
  </article>`;
}

function renderSections() {
  renderSectionsInner();
  applySubs();
}
function renderSectionsInner() {
  const cats = CATS.filter((c) => c.mode === mode);
  $$("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  $("[data-cats]").innerHTML = cats.map((c, i) =>
    `<a href="#cat-${c.id}" data-cat-link="${c.id}"${i === 0 ? ' class="active"' : ""}>${c.label}</a>`).join("");
  $("[data-sections]").innerHTML = cats.map((c) => {
    const items = ITEMS.filter((i) => i.cat === c.id);
    const body = items.length
      ? items.map((it, i) => (it.group && it.group !== (items[i - 1] || {}).group ? `<h3 class="o-group">${esc(it.group)}</h3>` : "") + (c.mode === "events" ? itemTile(it) : itemRow(it))).join("")
      : `<div class="o-soon"><span aria-hidden="true">🥐</span><p>המנות בקטגוריה הזו יעלו בקרוב.<br>רוצים כבר עכשיו? כתבו לנו בהערות להזמנה או בוואטסאפ.</p></div>`;
    if (c.subs) {
      const cur = subChoice[c.id] || subsOf(c)[0];
      const soon = subsOf(c).filter((sb) => !items.some((it) => it.sub === sb)).map((sb) =>
        `<div class="o-soon" data-sub="${esc(sb)}"><span aria-hidden="true">🥐</span><p>המנות כאן יעלו בקרוב.<br>רוצים כבר עכשיו? כתבו לנו בהערות להזמנה או בוואטסאפ.</p></div>`).join("");
      return `<section class="o-section o-has-subs" id="cat-${c.id}" data-section="${c.id}">
      <h2 class="o-vh">${c.title}</h2>
      <nav class="o-subcats" aria-label="סוגי ${esc(c.title)}"><div class="o-subcats-track">${subsOf(c).map((sb) =>
        `<button type="button" data-subcat="${esc(sb)}" data-subcat-for="${c.id}" aria-pressed="${sb === cur}">${esc(sb)}</button>`).join("")}</div></nav>
      <div class="o-list o-grid" data-sub-list="${c.id}">${body}${soon}</div>
    </section>`;
    }
    return `<section class="o-section" id="cat-${c.id}" data-section="${c.id}">
      <h2>${c.title}</h2>${c.sub ? `<p class="o-sub">${c.sub}</p>` : ""}
      ${c.banner ? `<img class="o-banner" src="${esc(c.banner)}" alt="" loading="lazy">` : ""}
      <div class="o-list${c.mode === "events" ? " o-grid" : ""}">${body}</div>
    </section>`;
  }).join("");
}

// קטגוריות-משנה (למשל בקינוחים): מציגים רק את המנות של הכפתור שנבחר
const subChoice = {};
// כלל של שימי: "פירות" תמיד אחרון בבר, גם כשמוסיפים קטגוריות חדשות
const LAST_SUB = "פירות";
const subsOf = (c) => [...c.subs.filter((x) => x !== LAST_SUB), ...(c.subs.includes(LAST_SUB) ? [LAST_SUB] : [])];
function applySubs() {
  $$("[data-sub-list]").forEach((list) => {
    const cid = list.dataset.subList;
    const c = CATS.find((x) => x.id === cid);
    const cur = subChoice[cid] || subsOf(c)[0];
    list.querySelectorAll("[data-sub]").forEach((el) => { el.hidden = el.dataset.sub !== cur; });
    $$(`[data-subcat-for="${cid}"]`).forEach((b) => b.setAttribute("aria-pressed", b.dataset.subcat === cur));
  });
}
// גובה הבר העליון – כדי שבר הקינוחים יידבק בדיוק מתחתיו
function setHeaderVar() {
  const h = $(".o-header");
  if (h) document.documentElement.style.setProperty("--o-hdr", `${Math.round(h.getBoundingClientRect().height)}px`);
}

// מעבר בין "מגשי אירוח לאירועים" ל"הזמנה אישית" (הסל משותף לשניהם)
function setMode(m) {
  if (!MODES[m] || m === mode) return;
  mode = m;
  renderSections();
  initGalleries();
  renderControls();
  history.replaceState(null, "", m === "personal" ? "?type=personal" : location.pathname);
  window.scrollTo({ top: 0, behavior: "auto" });
  spyReset();
}

function renderControls() {
  $$("[data-ctrl]").forEach((el) => {
    const key = cart.key(el.dataset.ctrl);
    const q = cart.qty(key);
    const it = BY_ID[el.dataset.ctrl];
    if (el.hasAttribute("data-compact")) {
      // מנה עם בחירה (למשל רוטב) – ה+ פותח את החלון כדי לבחור קודם
      el.innerHTML = it.opts
        ? `<button type="button" class="o-plus" data-view="${it.id}" aria-label="בחירה והוספה: ${esc(it.name)}">+</button>`
        : q
          ? `<div class="qty-ctrl o-qty o-qty-sm"><button type="button" data-dec="${key}" aria-label="הפחתה">−</button><span>${q}</span><button type="button" data-inc="${key}" aria-label="הוספה">+</button></div>`
          : `<button type="button" class="o-plus" data-add="${key}" aria-label="הוספה לסל: ${esc(it.name)}">+</button>`;
      return;
    }
    el.innerHTML = q
      ? `<div class="qty-ctrl o-qty"><button type="button" data-dec="${key}" aria-label="הפחתה">−</button><span>${q}</span><button type="button" data-inc="${key}" aria-label="הוספה">+</button></div>`
      : `<button type="button" class="o-add" data-add="${key}">הוספה</button>`;
  });
  $$("[data-base]").forEach((b) => b.setAttribute("aria-checked", (chosenBase[b.dataset.for] || "bagel") === b.dataset.base));
  $$("[data-opt]").forEach((b) => b.setAttribute("aria-checked", (chosenOpt[b.dataset.for] || 0) === +b.dataset.opt));
  $$("[data-img-for]").forEach((img) => { const src = cardSrc(BY_ID[img.dataset.imgFor]); if (img.getAttribute("src") !== src) img.src = src; });
  $$("[data-pick-label]").forEach((el) => {
    const [id, kind] = el.dataset.pickLabel.split(/-(?=base$|opt$)/);
    el.textContent = kind === "base" ? BASE_LABEL[chosenBase[id] || "bagel"] : BY_ID[id].opts.list[chosenOpt[id] || 0];
  });
}

function renderCart() {
  const entries = Object.entries(cart.lines);
  $("[data-cart-body]").innerHTML = entries.length
    ? entries.map(([key, q]) => {
        const it = BY_ID[key.split("|")[0]];
        return `<div class="cart-item">
          <div class="cart-item-emoji" style="background:${it.bg}" aria-hidden="true">${it.emoji}</div>
          <div class="cart-item-info"><strong>${esc(lineName(key))}</strong>${it.size ? `<small>${esc(it.size)}</small>` : ""}</div>
          <div class="qty-ctrl"><button type="button" data-dec="${key}" aria-label="הפחתה">−</button><span>${q}</span><button type="button" data-inc="${key}" aria-label="הוספה">+</button></div>
        </div>`;
      }).join("")
    : `<div class="cart-empty"><span class="big">🥐</span><p>הסל עדיין ריק.<br>בחרו מגשים ומנות מהתפריט.</p></div>`;
  $$("[data-send-wa], [data-clear]").forEach((b) => { b.disabled = !entries.length; b.style.opacity = entries.length ? 1 : .5; });
}

function render() {
  renderControls();
  renderCart();
  const n = cart.count();
  $("[data-count]").textContent = n;
  $("[data-cartbar-text]").textContent = n ? `${n} פריטים בסל` : "סל ההזמנה ריק";
  document.body.classList.toggle("has-items", n > 0);
}

/* ---------- סל: פתיחה / סגירה ---------- */
function openCart() {
  $("[data-cart-overlay]").hidden = false;
  $("[data-cart-drawer]").classList.add("open");
  $("[data-cart-drawer]").setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}
function closeCart() {
  $("[data-cart-overlay]").hidden = true;
  $("[data-cart-drawer]").classList.remove("open");
  $("[data-cart-drawer]").setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

let toastTimer;
function toast(msg) {
  const el = $("[data-toast]");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
}

/* ---------- תצוגת מוצר בגדול ---------- */
let viewerPics = [], viewerIdx = 0;
function showViewerPic(i) {
  if (!viewerPics.length) return;
  viewerIdx = (i + viewerPics.length) % viewerPics.length;
  const img = $("[data-viewer-img]");
  if (img) img.src = viewerPics[viewerIdx];
  $$("[data-viewer-pic]").forEach((b, k) => b.toggleAttribute("aria-current", k === viewerIdx));
}
function openViewer(id, start = 0) {
  const it = ITEMS.find((x) => x.id === id);
  if (!it) return;
  const v = $("[data-viewer]");
  const pics = it.image ? [...new Set([imgFor(it), it.image, ...Object.values(it.imgBy || {}), ...(it.more || [])])] : [];
  $("[data-viewer-media]").innerHTML = pics.length
    ? `<img src="${esc(pics[start] || pics[0])}" alt="${esc(it.name)}" data-viewer-img>` +
      (pics.length > 1 ? `<div class="o-viewer-pics">${pics.map((src, i) =>
        `<button type="button" data-viewer-pic="${esc(src)}" aria-label="תמונה ${i + 1}"${i === (pics[start] ? start : 0) ? ' aria-current="true"' : ""}><img src="${esc(src)}" alt=""></button>`).join("")}</div>` : "")
    : `<span class="o-ph big" style="background:${it.bg}" aria-hidden="true"><span>${it.emoji}</span><small>תמונה בקרוב</small></span>`;
  $("[data-viewer-name]").textContent = it.name;
  $("[data-viewer-desc]").textContent = it.desc || "";
  const vs = $("[data-viewer-size]");
  vs.textContent = it.size || ""; vs.hidden = !it.size;
  const vo = $("[data-viewer-opts]");
  vo.hidden = !it.opts;
  vo.innerHTML = it.opts ? `<span class="o-opts-label">${esc(it.opts.label)}:</span>` + it.opts.list.map((o, i) =>
    `<button type="button" role="radio" data-opt="${i}" data-for="${it.id}" aria-checked="${(chosenOpt[it.id] || 0) === i}">${esc(o)}</button>`).join("") : "";
  viewerPics = pics; viewerIdx = Math.max(0, pics.indexOf(pics[start] || pics[0]));
  $("[data-viewer-price]").textContent = price(it).replace(/<[^>]*>/g, "");
  $("[data-viewer-add]").dataset.id = it.id;
  v.hidden = false;
  requestAnimationFrame(() => v.classList.add("open"));
  document.body.classList.add("no-scroll");
}
function closeViewer() {
  const v = $("[data-viewer]");
  if (!v || v.hidden) return;
  v.classList.remove("open");
  document.body.classList.remove("no-scroll");
  setTimeout(() => { v.hidden = true; }, 200);
}

/* ---------- סימון הקטגוריה הפעילה בבר + גלילה מדויקת ---------- */
let spyReset = () => {};
function initScrollSpy() {
  const links = () => Object.fromEntries($$("[data-cat-link]").map((a) => [a.dataset.catLink, a]));
  const header = $(".o-header");
  const headerH = () => (header ? header.getBoundingClientRect().height : 0);
  let current = null;
  let lockUntil = 0;

  const setActive = (id) => {
    const L = links();
    if (!L[id] || id === current) return;
    current = id;
    Object.values(L).forEach((a) => a.classList.toggle("active", a === L[id]));
    // מרכזים את הכפתור בבר אופקית בלבד (בלי לגעת בגלילת העמוד)
    const a = L[id], track = a.parentElement;
    if (track) {
      const ar = a.getBoundingClientRect(), tr = track.getBoundingClientRect();
      track.scrollTo({ left: track.scrollLeft + (ar.left + ar.width / 2) - (tr.left + tr.width / 2), behavior: "smooth" });
    }
  };

  // הקטגוריה הפעילה = האחרונה שהכותרת שלה כבר עברה את תחתית הבר
  const onScroll = () => {
    if (Date.now() < lockUntil) return;
    const sections = $$("[data-section]");
    if (!sections.length) return;
    const line = headerH() + 90;
    let id = sections[0].dataset.section;
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) id = s.dataset.section; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      id = sections[sections.length - 1].dataset.section;
    }
    setActive(id);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  spyReset = () => { current = null; lockUntil = 0; onScroll(); };

  // לחיצה על קטגוריה: מסמנים מיד וגוללים כך שהכותרת שלה תתחיל בדיוק מתחת לבר
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-cat-link]");
    if (!a) return;
    const id = a.dataset.catLink;
    const sec = document.getElementById(`cat-${id}`);
    if (!sec) return;
    e.preventDefault();
    setActive(id);
    lockUntil = Date.now() + 1500;
    const head = sec.querySelector("h2, h3") || sec;
    const target = () => Math.max(0, head.getBoundingClientRect().top + window.scrollY - headerH() - 16);
    window.scrollTo({ top: target(), behavior: "smooth" });
    // בדיקת ביטחון: אם הגלילה החלקה נעצרה באמצע (קורה בחלק מהטלפונים) – משלימים אותה
    [700, 1300].forEach((ms) => setTimeout(() => {
      const t = target();
      if (Math.abs(window.scrollY - t) > 6) window.scrollTo({ top: t, behavior: "auto" });
    }, ms));
  });
  onScroll();
}

/* ---------- אתחול ---------- */
function init() {
  setHeaderVar();
  window.addEventListener("resize", setHeaderVar);
  renderSections();
  initGalleries();
  cart.load();
  render();
  initScrollSpy();

  $$("[data-wa-link]").forEach((a) => { a.href = `https://wa.me/${CONFIG.whatsappNumber}`; a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-phone-link]").forEach((a) => { a.href = `tel:${CONFIG.phoneHref}`; });
  $$("[data-phone-text]").forEach((s) => { s.textContent = CONFIG.phoneDisplay; });

  document.addEventListener("click", (e) => {
    const sc = e.target.closest("[data-subcat]");
    if (sc) {
      subChoice[sc.dataset.subcatFor] = sc.dataset.subcat;
      applySubs();
      // מרכזים את הכפתור בבר, ואם גללנו מתחת לתחילת הקטגוריה – חוזרים לראש המנות
      const tr = sc.parentElement, ar = sc.getBoundingClientRect(), trr = tr.getBoundingClientRect();
      tr.scrollTo({ left: tr.scrollLeft + (ar.left + ar.width / 2) - (trr.left + trr.width / 2), behavior: "smooth" });
      const sec = sc.closest("[data-section]");
      const top = sec.getBoundingClientRect().top + window.scrollY - $(".o-header").getBoundingClientRect().height - 8;
      if (Math.abs(window.scrollY - top) > 4) window.scrollTo({ top, behavior: "smooth" });
      return;
    }
    const md = e.target.closest("[data-mode]");
    if (md) { setMode(md.dataset.mode); return; }
    const view = e.target.closest("[data-view]");
    const step = e.target.closest("[data-gal-step]");
    if (step) {
      const track = step.closest("[data-gallery]").querySelector("[data-slides]");
      const n = track.children.length, w = track.clientWidth;
      const i = (Math.round(Math.abs(track.scrollLeft) / w) + +step.dataset.galStep + n) % n;
      track.scrollTo({ left: -i * w, behavior: "smooth" });   // RTL: גלילה לשמאל = ערך שלילי
      return;
    }
    if (view) { openViewer(view.dataset.view, +(view.dataset.start || 0)); return; }
    const pic = e.target.closest("[data-viewer-pic]");
    if (pic) { showViewerPic($$("[data-viewer-pic]").indexOf(pic)); return; }
    if (e.target.closest("[data-viewer-close]") || e.target.matches("[data-viewer]")) { closeViewer(); return; }
    if (e.target.closest("[data-viewer-add]")) { const key = cart.key(e.target.closest("[data-viewer-add]").dataset.id); cart.set(key, cart.qty(key) + 1); toast(`נוסף לסל: ${lineName(key)}`); closeViewer(); return; }
    const pk = e.target.closest("[data-pick]");
    if (pk) {
      const panel = $(`[data-pick-panel="${pk.dataset.pick}"]`);
      const open = panel.hidden;
      panel.hidden = !open; pk.setAttribute("aria-expanded", open);
      return;
    }
    const closePick = (btn) => { const panel = btn.closest("[data-pick-panel]"); if (panel) { panel.hidden = true; $(`[data-pick="${panel.dataset.pickPanel}"]`).setAttribute("aria-expanded", "false"); } };
    const base = e.target.closest("[data-base]");
    if (base) { chosenBase[base.dataset.for] = base.dataset.base; closePick(base); renderControls(); return; }
    const opt = e.target.closest("[data-opt]");
    if (opt) { chosenOpt[opt.dataset.for] = +opt.dataset.opt; closePick(opt); renderControls(); return; }
    const add = e.target.closest("[data-add]");
    if (add) { cart.set(add.dataset.add, 1); toast(`נוסף לסל: ${lineName(add.dataset.add)}`); return; }
    const inc = e.target.closest("[data-inc]");
    if (inc) { cart.set(inc.dataset.inc, cart.qty(inc.dataset.inc) + 1); return; }
    const dec = e.target.closest("[data-dec]");
    if (dec) { cart.set(dec.dataset.dec, cart.qty(dec.dataset.dec) - 1); return; }
    if (e.target.closest("[data-open-cart]")) { openCart(); return; }
    if (e.target.closest("[data-close-cart], [data-cart-overlay]")) { closeCart(); return; }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeViewer(); closeCart(); } });

  // החלקה בין התמונות בחלון הגדול
  let tx = null;
  $("[data-viewer-media]").addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  $("[data-viewer-media]").addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 40) showViewerPic(viewerIdx + (dx > 0 ? 1 : -1));   // RTL: החלקה ימינה = הבאה
  });

  $("[data-notes]").addEventListener("input", () => cart.save());
  $("[data-clear]").addEventListener("click", () => { cart.lines = {}; cart.save(); render(); });
  $("[data-send-wa]").addEventListener("click", () => {
    let text = "שלום בריוש! אשמח להזמין:\n" +
      Object.entries(cart.lines).map(([k, q]) => `• ${lineName(k)} × ${q}`).join("\n");
    const notes = $("[data-notes]").value.trim();
    if (notes) text += `\n\nהערות: ${notes}`;
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
}

document.addEventListener("DOMContentLoaded", init);
