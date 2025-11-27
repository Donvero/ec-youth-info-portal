# EC Youth Information Portal — Implementation Plan

## Demo vs Phenomenal

- **Demo**: Working mock data, auth, role-based pages, CSV reports, polished UI and motion. Focused on live pitch.
- **Phenomenal**: Production integrations (government datasets, POPIA compliance), scalable user storage, real matching models, observability.

## 5-Minute Pitch Flow

1. Opening: Context and impact stats
2. Home: Three pillars overview
3. Opportunity Engine: Thando login, match and apply
4. Venture Studio: Business Advisor chat
5. Wellness Centre: Ask Chomi and emergency resources
6. Admin: Switch role, impact dashboard, reports
7. Close: Vision and next steps

## Credentials

- Youth: `thando@demo.com` / `password123`
- Admin: `admin@demo.local` / `demo123`

## Technical Notes

- Next.js App Router, Tailwind, Framer Motion
- NextAuth Credentials + bcrypt; JWT sessions with role in token
- Rate limiting, Zod validation, role guards
- Mock stores: `lib/store/*.json`; seed via `lib/userStore.ts`

## Rubric Mapping (Summary)

- Technical Viability: Working full-stack demo
- Innovation: Integrated matching + wellness + admin analytics
- Security: Auth, hashing, rate limiting, POPIA-ready approach
- Professionalism: Clean UI, documentation, stable flows
- Presentation: Structured flow with clear outcomes
