# CRM Retail (Next.js)

מערכת CRM קמעונאית המבוססת על Next.js App Router.

## הפעלה מקומית

```bash
pnpm install
pnpm dev
```

האפליקציה זמינה בכתובת [http://localhost:3000](http://localhost:3000).

## מבנה ארכיטקטורה

- `app` - מעטפת RSC, routes, וקבצי תשתית גלובליים (`error`, `not-found`, `loading`).
- `components/shared` - רכיבי תשתית רוחביים: `TableSkeleton`, `EmptyState`, `ErrorState`, `Toaster`.
- `features/_shared` - utilities חוצי פיצ'רים כמו נרמול הודעות שגיאה.

## קונבנציית RSC / CC

- רכיבי `Server Components` משמשים ל־layout, SEO, וטעינת נתונים ראשונית.
- רכיבי `Client Components` משמשים לאינטראקציות כמו toast, טפסים, dialog ו-hooks.
- ספקי UI גלובליים מוגדרים ב־`app/providers.tsx`.

## הקשחת Production שיושמה

- **נגישות**: RTL, `lang="he"`, skip link, מצבי focus-visible, תמיכה ב־`prefers-reduced-motion`.
- **רספונסיביות**: פריסת mobile-first עם breakpoints ברורים לרכיבי דף ותשתית.
- **אמינות UX**: עמודי fallback גלובליים (`app/error.tsx`, `app/not-found.tsx`) ומצבי loading/empty/error אחידים.
- **Feedback למשתמש**: מערכת toast אחידה עם `sonner`.

## סקריפטים

- `pnpm dev` - סביבת פיתוח.
- `pnpm build` - בניית production.
- `pnpm start` - הרצת build.
- `pnpm lint` - בדיקת ESLint.
