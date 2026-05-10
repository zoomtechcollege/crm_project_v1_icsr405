---
name: backend-prompt-generator
description: >
  Generates a comprehensive, production-ready backend development prompt from a technical specification document (אפיון טכני).
  Use this skill whenever a user uploads or provides a backend specification document and wants to generate a prompt for building the server,
  or asks to "create a prompt from the spec", "turn this spec into a prompt", "generate a backend prompt", "צור פרומפט מהאפיון",
  "בנה פרומפט לצד שרת", or any variation of converting a spec/אפיון into actionable build instructions.
  Also trigger when a user has just received a generated prompt (like a backend spec prompt) and asks to "turn this into a skill" or "save this as a skill".
  This skill covers MERN stack backends (Node.js, Express, MongoDB, Mongoose) but the pattern applies to any backend stack.
---

# Backend Prompt Generator

Generate a comprehensive, developer-ready prompt for building a backend server from a technical specification document.

## Goal

Transform an אפיון טכני (technical specification) into a structured, copy-paste-ready prompt that another AI model (or the same session) can use to generate the full backend codebase — file by file, with no ambiguity.

## Output Format

The generated prompt must be presented in an **interactive widget** (using `show_widget`) with:
- A copy button to copy the full prompt text
- The prompt displayed in a monospace scrollable box
- Clear visual header labeling it as a backend generation prompt

The prompt itself must be structured in clearly delimited sections using `═══` separators, covering all the areas below.

---

## Prompt Sections to Generate

Read the specification carefully and extract/generate each of these sections:

### 1. Role & Context
One-paragraph framing: who the AI is (senior full-stack developer), what it's building (the platform name/type), and the overall quality bar (professional, secure, scalable).

### 2. Tech Stack
List every library/technology with:
- Exact package name
- Required version (semver range)
- One-line role in the system

Source this from the spec's technology table. If versions are missing, use current stable LTS.

### 3. Folder Structure
Reproduce the full directory tree exactly as specified — using ASCII tree notation. Every file must be listed. No omissions.

### 4. Data Models (Mongoose Schemas)
For each model:
- All fields with: type, required/optional, constraints (min/max/enum), default values, select:false where relevant
- All sub-documents with their fields
- Built-in logic: pre-save hooks, instance methods
- MongoDB indexes

Mark snapshot fields clearly (fields that freeze a value at creation time and must not update).

### 5. API Routes Table
For each feature group (/auth, /products, /orders, /users, /cart):
- HTTP method + path
- Authorization level (public / authenticated / admin-only)
- One-line description of what it does

### 6. Middleware Specification
For each middleware function:
- File name
- Exact behavior (inputs → outputs)
- Error codes returned
- How it chains with other middleware

### 7. Joi Validation Schemas
Show the actual Joi chain for the 3–5 most important schemas (register, createProduct, createOrder, objectId param).
Note the pattern for connecting schemas to routes.

### 8. Business Workflows (step-by-step)
For each critical flow, numbered steps:
- Registration + email verification
- Login + JWT issuance
- 2FA for admins
- Order creation (stock deduction, snapshot, email, socket emit)
- Cart sync (localStorage merge)

### 9. Socket.IO Events
- Setup instructions (attach to HTTP server, CORS config)
- Table of events: direction, name, payload, target room

### 10. Email Service
- Nodemailer transport config
- List of all email types with trigger, content summary, expiry

### 11. CORS Configuration
- Multi-client array structure
- Matching logic (origin lookup → return client-specific options)
- Consistency with Socket.IO origins

### 12. Environment Variables
Full `.env` example with real placeholder values and one-line comment per variable.

### 13. Performance Patterns
- `.lean()` usage policy
- `.select()` field selection policy
- Pagination: query params, MongoDB implementation, response shape

### 14. HTTP Response Codes
Table: code → meaning → when returned.

### 15. Coding Rules
Numbered list of hard rules:
- Service layer has no req/res access
- Controller only calls service + sends response
- Price always computed from DB, never client input
- Snapshot fields never reference live data
- One-time tokens cleaned immediately after use
- Password never returned in any response

### 16. Build Order
Numbered instruction: which file to create first, in what order, and that all code must be shown (no omissions).

---

## Instructions for Cursor

1. **Read the full spec** before generating anything. Extract every detail — don't invent values not in the spec.
2. **If the spec is in Hebrew**, the prompt output should still be **bilingual**: section headers in English, content in Hebrew where it was in the spec (field names, descriptions) but all code/syntax in English.
3. **For missing details** (e.g., version numbers not specified): use current stable defaults and note them as assumptions.
4. **Widget display**: wrap the full prompt in a `show_widget` interactive box with a working copy button. See the Output Format section above.
5. **Do not summarize** — the prompt must be complete enough that a developer can paste it and get full working code with zero follow-up questions.
6. **Prompt length**: expect 800–1500 words. Do not truncate.

---

## Reference: Prompt Template Structure

```
[Role paragraph]

═══════════════════════════════════════
  סטאק טכנולוגי נדרש
═══════════════════════════════════════
[tech stack list]

═══════════════════════════════════════
  מבנה תיקיות
═══════════════════════════════════════
[ASCII tree]

... [continue for all 16 sections]

התחל בקובץ package.json, לאחר מכן server.js, app.js, db.js,
ואז כל feature בסדר. בנה קובץ אחרי קובץ. הצג את כל הקוד — אל תשמיט חלקים.
```

---

## Edge Cases

- **Spec missing a section** (e.g., no Socket.IO): omit that section from the prompt, don't invent.
- **Multiple client types** (storefront + admin + mobile): generate a CORS clients array entry for each.
- **Cloudinary marked optional**: include it in env vars with a comment marking it optional.
- **Soft delete vs hard delete**: capture whichever the spec specifies per route.