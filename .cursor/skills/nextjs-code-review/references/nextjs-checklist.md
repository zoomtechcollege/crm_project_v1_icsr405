# Next.js Pre-Deploy Checklist — Senior Engineer

Load this file when performing a comprehensive pre-production audit.

---

## 🔐 Authentication & Sessions

- [ ] All protected routes verified via server-side session check
- [ ] `getServerSession` (not `useSession`) used in API routes and Server Components
- [ ] `NEXTAUTH_SECRET` is a strong random value (32+ chars), never a placeholder
- [ ] `NEXTAUTH_URL` set correctly per environment
- [ ] Session expiry configured (`maxAge` in NextAuth options)
- [ ] Remember-me / long sessions have appropriate scope limits
- [ ] Logout invalidates server-side session (not just client cookie)
- [ ] OAuth callback URLs locked to production domain
- [ ] Magic link tokens are single-use and expire
- [ ] Password reset tokens expire within 1 hour

---

## 🔑 Secrets & Environment

- [ ] No secrets in `NEXT_PUBLIC_*` variables
- [ ] `.env*.local` in `.gitignore`
- [ ] No secrets committed — run: `git log --all --full-history -- "*.env*"`
- [ ] `next.config.js` `env:` block contains no secrets
- [ ] All production secrets in environment manager (Vercel env, AWS Secrets Manager, etc.)
- [ ] `import 'server-only'` on all files touching secrets or DB
- [ ] No `process.env.*` access in `app/` Client Components (use `NEXT_PUBLIC_` or server pass-through only)
- [ ] Stripe, Twilio, SendGrid keys are server-only

---

## 🛡️ API Routes & Server Actions

- [ ] Every API route checks auth at the top (before any logic)
- [ ] Every Server Action checks auth at the top
- [ ] All request bodies validated with Zod (or equivalent)
- [ ] All query params validated and typed
- [ ] Rate limiting on auth endpoints (login, signup, password reset)
- [ ] Rate limiting on any expensive computation or external API calls
- [ ] Error messages don't leak internal details (stack traces, DB errors)
- [ ] HTTP methods enforced (`if (req.method !== 'POST') return res.status(405)`)
- [ ] CORS configured explicitly if API is consumed cross-origin
- [ ] File upload endpoints: type validation, size limit, virus scan if applicable

---

## 🗄️ Database & Data Access

- [ ] No raw unsanitized queries (`$queryRawUnsafe`)
- [ ] All queries scoped to authenticated user's ownership
- [ ] Sensitive fields excluded from select by default (password, tokens)
- [ ] Soft deletes: ensure deleted records are excluded from all queries
- [ ] Pagination on all list endpoints (no unbounded queries)
- [ ] DB connection string not exposed anywhere client-accessible
- [ ] Prisma / ORM migrations reviewed for accidental data exposure
- [ ] Backups tested and documented

---

## 🌐 Client-Side Security

- [ ] No `dangerouslySetInnerHTML` with unsanitized data
- [ ] External URLs opened with `rel="noopener noreferrer"`
- [ ] No sensitive data stored in `localStorage` (tokens, PII)
- [ ] `sessionStorage` used instead of `localStorage` for temporary auth state
- [ ] React Query / SWR cache cleared on logout
- [ ] No sensitive data in URL params (IDs are OK; tokens/emails are not)

---

## ⚙️ next.config.js

- [ ] Security headers configured (CSP, HSTS, X-Frame-Options, etc.)
- [ ] `images.domains` / `images.remotePatterns` limited to known domains
- [ ] `rewrites` don't expose internal services
- [ ] `redirects` don't create open redirectors (validate destination)
- [ ] `publicRuntimeConfig` not used for secrets
- [ ] `reactStrictMode: true`
- [ ] `swcMinify: true` (enabled by default in Next.js 13+)

---

## 🏗️ App Router Specific (Next.js 13+)

- [ ] No `async` Client Components
- [ ] `useSearchParams()` wrapped in `<Suspense>`
- [ ] `cookies()` / `headers()` only in Server Components or Route Handlers
- [ ] Server Components don't pass unsanitized server data as props to Client Components
- [ ] `loading.tsx` files for all slow routes
- [ ] `error.tsx` files for all segments (don't expose stack traces)
- [ ] `not-found.tsx` configured and doesn't reveal internal paths
- [ ] Parallel routes / intercepting routes reviewed for auth consistency
- [ ] `generateStaticParams` + `revalidate` strategy documented

---

## 📦 Dependencies

- [ ] `npm audit` — no high/critical vulnerabilities
- [ ] Dependency versions pinned in `package.json` (no `^` on critical packages in prod)
- [ ] `next` version is current stable release
- [ ] No development-only packages in `dependencies` (should be `devDependencies`)
- [ ] Bundle size analyzed (`@next/bundle-analyzer`) — no surprise large imports

---

## 🔍 Logging & Observability

- [ ] No `console.log` of request bodies, tokens, or user PII in production code
- [ ] Structured logging with log levels (not just `console.error`)
- [ ] Errors reported to monitoring (Sentry, DataDog, etc.)
- [ ] PII stripped from error reports before sending to third-party services
- [ ] Access logs retained per compliance requirements

---

## 🚀 Performance Checklist

- [ ] All images use `next/image` with explicit `width` and `height`
- [ ] Fonts use `next/font` (prevents layout shift, avoids third-party DNS)
- [ ] Code splitting: large dependencies dynamically imported (`next/dynamic`)
- [ ] No waterfall fetches that could be `Promise.all`
- [ ] Static generation used where content doesn't need to be real-time
- [ ] ISR (`revalidate`) configured for semi-static pages
- [ ] Third-party scripts use `next/script` with appropriate `strategy`

---

## 📋 Code Quality

- [ ] TypeScript strict mode enabled (`"strict": true` in `tsconfig.json`)
- [ ] No `any` types in API handlers or data models
- [ ] ESLint + `eslint-config-next` configured and passing
- [ ] Prettier configured and enforced in CI
- [ ] All async functions have proper error handling
- [ ] All `Promise` rejections handled (no silent failures)
- [ ] No TODO/FIXME comments in production-critical paths
- [ ] Test coverage on auth flows and payment flows (even minimal)