# Project memory

## Product intent & audience

- **LeetCode Profile Finder**: search a LeetCode username and view that user's public profile + coding stats on-site (no redirect to LeetCode).
- Audience: developers/coding-practice users wanting quick profile stats lookups; GitHub Profile Finder–style UX.
- No auth, no admin, no database, no extra pages — single search/dashboard flow; repeat searches without page refresh.

## Brand personality & voice

- Professional, technical, data-trustworthy tone.
- Friendly error copy for invalid/unavailable usernames; honest "Not available" for missing data (never show zeros for unavailable stats).

## Visual design & UX direction

- Modern dark dashboard theme with LeetCode-inspired orange as primary color; optional dark/light mode toggle (moon/sun, top bar) — implemented.
- Dashboard structure: homepage with title "LeetCode Profile Finder", description "Explore LeetCode profiles and coding statistics.", username input + Search button, spinner while loading, friendly error state; profile dashboard appears below search box.
- Profile card with rounded corners: avatar, username, real name, about, country, profile link, global ranking.
- Statistics as separate cards; progress bars for Easy/Medium/Hard solved (share of total); additional cards for contest rating, contests attended, badges, submission activity (streak/active days).
- Smooth hover effects, clean typography/spacing, responsive desktop + mobile.
- Lucide React icons only (per `.bolt/prompt`); `@/` path alias; Tailwind CSS styling.

## Decisions, constraints & rationale

- Data source: LeetCode's undocumented internal GraphQL endpoint (live fetch only; no hardcoded stats, no fabricated data).
- Flask can't run in the Bolt preview, so the backend role is implemented as a hosted serverless (edge) function that mirrors the Flask contract: accept username → query LeetCode GraphQL → return structured JSON; handles timeouts, network errors, invalid usernames; implementation details hidden from frontend.
- The brief's `frontend/` + `backend/app.py` split is not used in preview; local Flask variant may be added later on request.
- Verified quirks in LeetCode GraphQL responses: difficulty labels are capitalized ("Easy"/"Medium", not uppercase) when aggregating solve counts; avatar paths may be relative or already full URLs (must handle both to avoid doubled URLs).
- Frontend calls the deployed function via its hosted address (no placeholder URLs in config); Vite dev proxy forwards requests to the function.
- Stack: Vite + React, Axios, Tailwind; backend function uses requests-style fetch to GraphQL.

## Open questions & assumptions

- Assumption: LeetCode's internal GraphQL endpoint stays reachable/unchanged; response shapes are undocumented and may drift — field names should be re-verified if data breaks.
- Open: whether user wants the local Flask (`backend/app.py`) version added for self-hosting.
- Assumption: submission activity is summarized as streak/active days from LeetCode's calendar data.
- Rate limiting/reliability of LeetCode's endpoint under repeated searches is untested beyond spot checks.