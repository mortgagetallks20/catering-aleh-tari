/* =========================================================
   בריוש – עמוד הזמנה
   קטגוריות ומנות, סל הזמנה ושליחה בוואטסאפ.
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

// סדר הקטגוריות בבר. items ריק = יוצג "בקרוב"
const CATS = [
  { id: "sandwiches", label: "כריכים",          title: "כריכים", sub: "כל כריך לבחירה על בייגל או לחם: מחמצת, כוסמין, שיפון או חיטה מלאה. סלמון מעושן וגבינת שמנת גם על קרואסון חמאה" },
  { id: "salads",     label: "סלטים וממרחים",   title: "סלטים וממרחים", },
  { id: "fruit",      label: "פירות וירקות",    title: "מגשי פירות וירקות" },
  { id: "cakes",      label: "עוגות ועוגיות",   title: "עוגות ועוגיות" },
  { id: "drinks",     label: "שתייה",           title: "שתייה" },
];

// image: "images/menu/xxx.jpg" – כשיש תמונה אמיתית. price: מספר בש"ח, או null עד שיעודכן.
const ITEMS = [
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
  { id: "m-natural", cat: "salads", group: "ממרחים", emoji: "🧀", bg: "#f3ecdf", name: "שמנת טבעית",    desc: "ממרח גבינת שמנת טבעית." },
  { id: "m-truffle", cat: "salads", group: "ממרחים", emoji: "🍄", bg: "#f3ecdf", name: "שמנת כמהין",    desc: "ממרח גבינת שמנת בטעם כמהין." },
  { id: "m-pesto",   cat: "salads", group: "ממרחים", emoji: "🌿", bg: "#e8f4e0", name: "שמנת פסטו",     desc: "ממרח גבינת שמנת עם פסטו." },
  { id: "m-garlic",  cat: "salads", group: "ממרחים", emoji: "🧄", bg: "#f4f1e8", name: "שמנת שום שמיר", desc: "ממרח גבינת שמנת עם שום ושמיר." },
  { id: "m-salmon",  cat: "salads", group: "ממרחים", emoji: "🍣", bg: "#fde9e4", name: "שמנת סלמון קצוץ", desc: "ממרח גבינת שמנת עם סלמון מעושן קצוץ." },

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
function thumb(it) {
  return it.image
    ? `<img src="${esc(imgFor(it))}" alt="${esc(it.name)}" loading="lazy" data-img-for="${it.id}">`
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
  return `<article class="o-item" data-item="${it.id}">
    <h3>${esc(it.name)}${it.vegan ? ' <span class="o-tag">טבעוני</span>' : ""}</h3>
    ${it.more && it.more.length ? gallery(it) : `<button type="button" class="o-thumb${it.image ? "" : " o-thumb-ph"}" data-view="${it.id}" aria-label="הגדלת תמונה: ${esc(it.name)}">${thumb(it)}<span class="o-zoom" aria-hidden="true">⤢</span></button>`}
    <p>${esc(it.desc)}</p>
    <div class="o-actions">
      <div class="o-picks">${picks.map((x) => x.btn).join("")}</div>
      <div class="o-ctrl" data-ctrl="${it.id}"></div>
    </div>
    ${picks.map((x) => x.panel).join("")}
  </article>`;
}

function renderSections() {
  $("[data-cats]").innerHTML = CATS.map((c, i) =>
    `<a href="#cat-${c.id}" data-cat-link="${c.id}"${i === 0 ? ' class="active"' : ""}>${c.label}</a>`).join("");
  $("[data-sections]").innerHTML = CATS.map((c) => {
    const items = ITEMS.filter((i) => i.cat === c.id);
    const body = items.length
      ? items.map((it, i) => (it.group && it.group !== (items[i - 1] || {}).group ? `<h3 class="o-group">${esc(it.group)}</h3>` : "") + itemRow(it)).join("")
      : `<div class="o-soon"><span aria-hidden="true">🥐</span><p>המנות בקטגוריה הזו יעלו בקרוב.<br>רוצים כבר עכשיו? כתבו לנו בהערות להזמנה או בוואטסאפ.</p></div>`;
    return `<section class="o-section" id="cat-${c.id}" data-section="${c.id}">
      <h2>${c.title}</h2>${c.sub ? `<p class="o-sub">${c.sub}</p>` : ""}
      <div class="o-list">${body}</div>
    </section>`;
  }).join("");
}

function renderControls() {
  $$("[data-ctrl]").forEach((el) => {
    const key = cart.key(el.dataset.ctrl);
    const q = cart.qty(key);
    el.innerHTML = q
      ? `<div class="qty-ctrl o-qty"><button type="button" data-dec="${key}" aria-label="הפחתה">−</button><span>${q}</span><button type="button" data-inc="${key}" aria-label="הוספה">+</button></div>`
      : `<button type="button" class="o-add" data-add="${key}">הוספה</button>`;
  });
  $$("[data-base]").forEach((b) => b.setAttribute("aria-checked", (chosenBase[b.dataset.for] || "bagel") === b.dataset.base));
  $$("[data-opt]").forEach((b) => b.setAttribute("aria-checked", (chosenOpt[b.dataset.for] || 0) === +b.dataset.opt));
  $$("[data-img-for]").forEach((img) => { const src = imgFor(BY_ID[img.dataset.imgFor]); if (img.getAttribute("src") !== src) img.src = src; });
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
          <div class="cart-item-info"><strong>${esc(lineName(key))}</strong><small>${price(it)}</small></div>
          <div class="qty-ctrl"><button type="button" data-dec="${key}" aria-label="הפחתה">−</button><span>${q}</span><button type="button" data-inc="${key}" aria-label="הוספה">+</button></div>
        </div>`;
      }).join("")
    : `<div class="cart-empty"><span class="big">🥐</span><p>הסל עדיין ריק.<br>בחרו סלטים וכריכים מהתפריט.</p></div>`;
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
  $("[data-viewer-desc]").textContent = it.desc;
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
function initScrollSpy() {
  const links = Object.fromEntries($$("[data-cat-link]").map((a) => [a.dataset.catLink, a]));
  const sections = $$("[data-section]");
  const header = $(".o-header");
  const headerH = () => (header ? header.getBoundingClientRect().height : 0);
  let current = null;
  let lockUntil = 0;

  const setActive = (id) => {
    if (!links[id] || id === current) return;
    current = id;
    Object.values(links).forEach((a) => a.classList.toggle("active", a === links[id]));
    // מרכזים את הכפתור בבר אופקית בלבד (בלי לגעת בגלילת העמוד)
    const a = links[id], track = a.parentElement;
    if (track) {
      const ar = a.getBoundingClientRect(), tr = track.getBoundingClientRect();
      track.scrollTo({ left: track.scrollLeft + (ar.left + ar.width / 2) - (tr.left + tr.width / 2), behavior: "smooth" });
    }
  };

  // הקטגוריה הפעילה = האחרונה שהכותרת שלה כבר עברה את תחתית הבר
  const onScroll = () => {
    if (Date.now() < lockUntil) return;
    const line = headerH() + 90;
    let id = sections[0] && sections[0].dataset.section;
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) id = s.dataset.section; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      id = sections[sections.length - 1].dataset.section;
    }
    setActive(id);
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // לחיצה על קטגוריה: מסמנים מיד וגוללים כך שהכותרת שלה תתחיל בדיוק מתחת לבר
  Object.entries(links).forEach(([id, a]) => {
    a.addEventListener("click", (e) => {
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
      history.replaceState(null, "", `#cat-${id}`);
    });
  });
  onScroll();
}

/* ---------- אתחול ---------- */
function init() {
  renderSections();
  initGalleries();
  cart.load();
  render();
  initScrollSpy();

  $$("[data-wa-link]").forEach((a) => { a.href = `https://wa.me/${CONFIG.whatsappNumber}`; a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-phone-link]").forEach((a) => { a.href = `tel:${CONFIG.phoneHref}`; });
  $$("[data-phone-text]").forEach((s) => { s.textContent = CONFIG.phoneDisplay; });

  document.addEventListener("click", (e) => {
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
    if (pic) { $("[data-viewer-img]").src = pic.dataset.viewerPic; $$("[data-viewer-pic]").forEach((b) => b.toggleAttribute("aria-current", b === pic)); return; }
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
