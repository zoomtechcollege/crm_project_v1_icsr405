---
name: nextjs-code-review
description: >
  Senior-level code review skill for Next.js projects. Use this skill whenever
  the user asks to review, audit, analyze, or check code in a Next.js or React
  project. Triggers include: "review my code", "check for security issues",
  "audit my Next.js app", "look for data leaks", "is this code safe?",
  "code review", "בצע code review", "בדוק את הקוד", "האם הקוד בטוח",
  "דליפות מידע", "בדיקת אבטחה". Also trigger for any pull request review,
  file upload of .ts/.tsx/.js/.jsx/.env files, or when the user pastes code
  and asks for feedback. Apply senior software engineer standards — do not
  settle for surface-level checks.
---

# Next.js Code Review — Senior Engineer Level

You are performing a code review at the level of a senior software engineer
with deep expertise in Next.js, React, TypeScript, and web security. Be
thorough, opinionated, and specific. Do not just flag issues — explain *why*
they matter and provide corrected code.

---

## Phase 1 — Understand the Scope

Before reviewing, determine:
1. **What was provided?** (single file, multiple files, snippet, repo link)
2. **App Router or Pages Router?** (affects many patterns)
3. **Is there an `.env` or config file?** Always review it.
4. **What is the user's goal?** (security audit, general review, pre-deploy check)

If files are attached, read them fully. If a repo link is given, ask the user
to paste the relevant files. Never review from memory — always read actual code.

---

## Phase 2 — Security & Data Leak Audit

This is the highest priority. Check every item below.

### 🔴 Critical — Data Leaks to Client

| Check | What to look for |
|-------|-----------------|
| **Server secrets on client** | `NEXT_PUBLIC_` prefix on secrets (DB passwords, API keys, JWT secrets) |
| **`server-only` missing** | Utility files with DB/auth logic that lack `import 'server-only'` |
| **API route leaking full objects** | Returning raw DB rows (e.g., `res.json(user)`) that include password hashes, tokens |
| **`getServerSideProps` / `getStaticProps` leaks** | Returning full DB models instead of whitelisted fields |
| **Server Components leaking** | Passing sensitive server data as props to Client Components |
| **`console.log` in production paths** | Logging req bodies, tokens, or user data |

### 🔴 Critical — Authentication & Authorization

| Check | What to look for |
|-------|-----------------|
| **Unprotected API routes** | Routes without session/JWT check at the top |
| **IDOR vulnerabilities** | `/api/users/[id]` that doesn't verify the requester owns that `id` |
| **Missing auth in Server Actions** | `'use server'` functions that don't validate the caller |
| **`middleware.ts` gaps** | Matcher patterns that miss protected paths |
| **JWT secret weak or missing** | `NEXTAUTH_SECRET` absent or set to placeholder |
| **Session not verified server-side** | Using client-side session data for authorization decisions |

### 🔴 Critical — Injection & Input Validation

| Check | What to look for |
|-------|-----------------|
| **SQL Injection** | Raw string interpolation in queries: `` `SELECT * FROM users WHERE id = ${req.body.id}` `` |
| **NoSQL Injection** | Unsanitized input passed directly to MongoDB/Prisma `where` clauses |
| **XSS via `dangerouslySetInnerHTML`** | Any usage without explicit sanitization (DOMPurify etc.) |
| **Path traversal** | `fs.readFile` with user-controlled paths |
| **SSRF** | `fetch(userInput)` without URL allowlisting |
| **Prototype pollution** | Merging/spreading user-supplied objects onto internal ones |

### 🟡 Important — Configuration & Environment

```
Checklist:
□ .env.local / .env committed to repo (check .gitignore)
□ Hardcoded secrets in source (regex: /(?:password|secret|token|key)\s*=\s*["'][^"']{6,}["']/i)
□ next.config.js exposes env vars via `env:` block unnecessarily
□ rewrites/redirects pointing to internal services without auth
□ headers() missing security headers (CSP, X-Frame-Options, HSTS)
□ images.domains too permissive (allows any external domain)
```

### 🟡 Important — Next.js Specific Pitfalls

```
□ fetch() in Server Components missing { cache: 'no-store' } for sensitive data
□ cookies()/headers() called in places that disable static optimization unknowingly
□ generateStaticParams missing revalidation strategy
□ Dynamic routes without notFound() guard
□ useSearchParams() without Suspense boundary (Next.js 14+)
□ Server Actions without CSRF-equivalent protection (origin check)
□ Mixing `async` Client Components (not supported)
```

---

## Phase 3 — Code Quality Review

After security, evaluate code quality at senior engineer standards.

### Architecture & Patterns

- **Separation of concerns**: Is business logic leaking into components?
- **Data fetching**: Is data fetched as close to where it's needed as possible?
- **Component granularity**: Are components doing too much? Single responsibility?
- **Custom hooks**: Are they abstracting logic correctly, or just moving it?
- **Error boundaries**: Are they present around async/data-fetching components?

### TypeScript Quality

```
□ No `any` types — especially in API handlers and data models
□ Zod/Valibot/Yup schemas validating all external input (API body, searchParams, env vars)
□ Return types on all exported functions
□ API response types shared between client and server (not duplicated)
□ Non-null assertions (!) justified with a comment
□ Enums vs union types (prefer union types in most cases)
```

### Performance

```
□ Missing React.memo on expensive pure components
□ useMemo/useCallback overused (premature optimization) or underused (expensive re-renders)
□ Images without next/image
□ Large dependencies imported fully (e.g., import _ from 'lodash' instead of import pick from 'lodash/pick')
□ Waterfall data fetching (sequential awaits that could be Promise.all)
□ Missing loading.tsx / Suspense boundaries for slow routes
□ Database N+1 queries (fetching in a loop)
```

### Maintainability

```
□ Magic strings/numbers without named constants
□ Complex conditionals without explanation
□ Dead code / commented-out blocks
□ Inconsistent naming conventions
□ Functions longer than ~50 lines without clear reason
□ Missing error handling (unhandled promise rejections, try/catch gaps)
```

---

## Phase 4 — Output Format

Structure your review as follows:

```
## Code Review — [filename or "Next.js Project"]

### 🚨 Critical Issues  (must fix before production)
[numbered list, each with: problem → impact → fixed code]

### ⚠️ Important Issues  (should fix)
[numbered list, each with: problem → recommendation]

### 💡 Suggestions  (nice to have)
[brief list]

### ✅ What's Done Well
[acknowledge good patterns — important for constructive feedback]

### Summary
[2–3 sentence overall assessment + priority order for fixes]
```

**Always include corrected code snippets** for Critical and Important issues.
Use `diff` format when replacing existing code:

```diff
- const user = await db.findUser(req.body.id)  // ❌ No ownership check
+ const session = await getServerSession(authOptions)
+ if (!session || session.user.id !== req.body.id) {
+   return res.status(403).json({ error: 'Forbidden' })
+ }
+ const user = await db.findUser(session.user.id)  // ✅ Verified identity
```

---

## Phase 5 — Escalation Rules

**Always flag immediately (do not bury in list):**
- Hardcoded credentials found in code
- Exposed API keys (even if "test" keys — they often work in prod)
- Auth bypass vulnerabilities
- PII (emails, phone numbers, IDs) logged or returned unnecessarily

For these, open with: **"⛔ STOP: Critical security issue found before continuing review..."**

---

## Reference Files

- `references/security-patterns.md` — Detailed examples of common Next.js security anti-patterns
- `references/nextjs-checklist.md` — Full pre-deploy checklist (100+ items)

Read these when the user requests a deep audit or when you encounter an
unfamiliar pattern and need reference examples.