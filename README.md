# Aeries Technical Assessment

TypeScript full-stack developer position — coding, problem-solving, and frontend engineering.

## Repository Structure

```
A/          - Task A: Python algorithm (Mystic Waves)
B/          - Task B: Python algorithm (CargoCraft Fleet)
C/          - Task C: API integration Q&A (Markdown)
frontend/   - Task D: E-commerce Product Detail Page (React + TypeScript)
```

---

## Task A — Mystic Waves

**How to run:**

```bash
python3 A/mystic_waves.py
```

**Input format:** First line is test case count `t`. Each of the next `t` lines contains two integers `x` and `n`.

**Assumptions:**
- Input follows the prescribed format exactly.
- Output is written directly to stdout.

---

## Task B — CargoCraft Fleet

**How to run:**

```bash
python3 B/cargocraft_fleet.py
```

**Input format:** First line is test case count `t`. Each of the next `t` lines contains a single integer `n` (total number of wheels).

**Assumptions:**
- Small vehicles have 4 wheels; large vehicles have 6 wheels.
- If `n` wheels cannot be formed exactly, output `-1`.
- Uses gcd(4, 6) = 2: odd `n` and `n = 2` are unsolvable.

---

## Task C — Xero Accounting API Q&A

**How to run/review:**

```bash
cat C/xero_api_answers.md
```

Answers are based on the [Xero Accounting API official documentation](https://developer.xero.com/documentation/api/accounting/overview).

**Assumptions:**
- OAuth 2.0 authentication flow is already configured.
- The `/Connections` endpoint is the preferred health-check before querying business data.
- Rate-limit handling follows Xero's documented limits (60 req/min per tenant, 10 req/min per connection per endpoint).

---

## Task D — Frontend: E-commerce Product Detail Page

See `frontend/README.md` for detailed setup instructions, architecture, and design decisions.

**Quick start:**

```bash
cd frontend
pnpm install
pnpm run dev
```

**Run tests:**

```bash
cd frontend
pnpm run test
```

**Assumptions:**
- All product data is served via mock API functions (no backend required).
- A single product page is sufficient; no product listing or multi-route navigation is implemented.
- URL-based variant pre-selection was removed to avoid a scroll-reset conflict with TanStack Router's scroll restoration.
- The product is a health smartwatch — "Aeries Vital Monitor" — aligned with the Australian pharmacy e-commerce context.

---

## Tech Stack Summary

| Task | Language / Stack |
|------|-----------------|
| A & B | Python 3 (standard library only) |
| C | Markdown |
| D | React 19 + TypeScript + TanStack Start + Tailwind v4 + shadcn/ui + Zustand |

---

## Submission Notes

- Repository: `https://github.com/GarryTmp/Aeries-Coding-Interview-Assessment`
- Branch: `main`
- All tasks are self-contained with zero external API dependencies.
