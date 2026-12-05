# עלה טרי – אתר גרסה 1

אתר סטטי (HTML/CSS/JS, בלי צורך בהתקנות). פותחים את `index.html` בדפדפן.

## קבצים
- `index.html` – מבנה האתר, SEO, Schema.org ומקום להטמעת פיקסלים (ב-`<head>`)
- `styles.css` – עיצוב Mobile-First ב-RTL
- `script.js` – נתוני התפריט, סינון, רשימת הצעת מחיר, טופס, וואטסאפ ומדידה

## מה להחליף לפני העלייה לאוויר
כל מקום להחלפה מסומן בקוד ב-`[להחלפה]` / `[להשלמה]`, ובממשק בתגית צהובה מקווקוות.

| מה | איפה |
|---|---|
| מספר וואטסאפ וטלפון | `CONFIG` בראש `script.js` (+ `telephone` ב-Schema ב-`index.html`) |
| שליחת הטופס (Formspree/Make/Zapier) | `CONFIG.formEndpoint` ב-`script.js` |
| תמונות מנות | שדה `image` לכל מנה ב-`MENU_ITEMS` |
| תמונות Hero | ה-`div.ph` בסקשן ה-Hero → `<img>` |
| מחירים, כשרות, אזורי משלוח | חבילות האירוח ושאלות נפוצות ב-`index.html` |
| דומיין ותמונת שיתוף | `canonical`, `og:image` |
| GA4 / Google Ads / Meta Pixel | הערה ב-`<head>`; האירועים נשלחים דרך `track()` |

## אירועי מדידה שנשלחים
`add_to_quote`, `generate_lead`, `click_whatsapp`, `click_phone`, `menu_filter`, `open_quote_list`, `quote_to_form`, `hero_quote`, `hero_menu`, `header_cta`, `b2b_cta`
