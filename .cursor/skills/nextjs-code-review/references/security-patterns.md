# Security Patterns Reference — Next.js

Common anti-patterns with corrected examples. Load this file when doing a
deep security audit or when you encounter an unfamiliar vulnerability.

---

## 1. Data Leaks — Server to Client

### ❌ Anti-pattern: Returning full DB model from API route

```typescript
// pages/api/user.ts — DANGEROUS
export default async function handler(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.query.id } })
  res.json(user) // Leaks: password hash, internal IDs, tokens, etc.
}
```

### ✅ Fix: Whitelist only needed fields

```typescript
export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions)
  if (!session) return res.status(401).end()

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, createdAt: true }
    // password, tokens, internalFlags — never selected
  })
  res.json(user)
}
```

---

## 2. Server Action Without Auth

### ❌ Anti-pattern

```typescript
// app/actions/updateProfile.ts
'use server'
export async function updateProfile(data: FormData) {
  // No auth check — anyone can call this action directly
  await prisma.user.update({
    where: { id: data.get('userId') as string }, // Attacker controls this
    data: { name: data.get('name') as string }
  })
}
```

### ✅ Fix

```typescript
'use server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function updateProfile(data: FormData) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) throw new Error('Unauthorized')

  await prisma.user.update({
    where: { id: session.user.id }, // Always use session identity
    data: { name: data.get('name') as string }
  })
}
```

---

## 3. Environment Variable Exposure

### ❌ Anti-pattern

```javascript
// next.config.js
module.exports = {
  env: {
    DATABASE_URL: process.env.DATABASE_URL,  // Now public!
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY, // Now public!
  }
}
```

```typescript
// .env.local — WRONG naming
NEXT_PUBLIC_STRIPE_SECRET=sk_live_abc123  // Exposed in client bundle!
```

### ✅ Fix

```javascript
// next.config.js — only expose what the browser genuinely needs
module.exports = {
  env: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL, // OK
    // Never add secrets here
  }
}
```

Use `import 'server-only'` in all files that touch secrets:

```typescript
// lib/stripe.ts
import 'server-only' // Build will fail if imported in client component
import Stripe from 'stripe'
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
```

---

## 4. SQL / NoSQL Injection

### ❌ Anti-pattern

```typescript
// Raw query with interpolation
const users = await prisma.$queryRaw`
  SELECT * FROM "User" WHERE email = ${req.body.email}
` // Prisma handles this OK with tagged templates, but:

// This is VULNERABLE:
const users = await prisma.$queryRawUnsafe(
  `SELECT * FROM "User" WHERE email = '${req.body.email}'`
)
```

### ✅ Fix: Always use parameterized queries

```typescript
// Prisma ORM (safe)
const user = await prisma.user.findUnique({
  where: { email: req.body.email }
})

// Raw when necessary — use tagged template (Prisma escapes params)
const users = await prisma.$queryRaw`
  SELECT id, name FROM "User" WHERE email = ${req.body.email}
`
```

---

## 5. IDOR (Insecure Direct Object Reference)

### ❌ Anti-pattern

```typescript
// GET /api/documents/[id]
export default async function handler(req, res) {
  const doc = await prisma.document.findUnique({
    where: { id: req.query.id }
  })
  res.json(doc) // Any logged-in user can read any document!
}
```

### ✅ Fix: Scope all queries to the authenticated user

```typescript
export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions)
  if (!session) return res.status(401).end()

  const doc = await prisma.document.findFirst({
    where: {
      id: req.query.id as string,
      userId: session.user.id  // Ownership enforced at DB level
    }
  })

  if (!doc) return res.status(404).end() // Don't reveal existence
  res.json(doc)
}
```

---

## 6. Missing Security Headers

### ❌ Anti-pattern: Default Next.js headers (too permissive)

### ✅ Fix: `next.config.js` security headers

```javascript
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline'", // tighten in prod
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' blob: data: https:",
      "font-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join('; ')
  },
]

module.exports = {
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }]
  }
}
```

---

## 7. Middleware Auth Gaps

### ❌ Anti-pattern: Partial matcher coverage

```typescript
// middleware.ts
export const config = {
  matcher: ['/dashboard/:path*'] // Misses /api/admin, /settings, etc.
}
```

### ✅ Fix: Explicit allowlist (default-deny)

```typescript
export const config = {
  matcher: [
    /*
     * Match everything EXCEPT:
     * - _next/static, _next/image, favicon, public assets
     * - Login / signup pages
     */
    '/((?!_next/static|_next/image|favicon.ico|login|signup|api/auth).*)',
  ]
}

export async function middleware(req: NextRequest) {
  const token = await getToken({ req })
  const isProtected = !req.nextUrl.pathname.startsWith('/login')

  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/login', req.url))
  }
}
```

---

## 8. Input Validation with Zod

### ❌ Anti-pattern: Trusting request body shape

```typescript
export default async function handler(req, res) {
  const { name, email, role } = req.body // Attacker can set role: "admin"
  await prisma.user.create({ data: { name, email, role } })
}
```

### ✅ Fix: Parse and validate with Zod

```typescript
import { z } from 'zod'

const CreateUserSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  // role is NOT in schema — cannot be set by user
})

export default async function handler(req, res) {
  const result = CreateUserSchema.safeParse(req.body)
  if (!result.success) {
    return res.status(400).json({ errors: result.error.flatten() })
  }

  const { name, email } = result.data
  await prisma.user.create({
    data: { name, email, role: 'user' } // Role set server-side
  })
}
```