# Stated makeover, December 2026

New
- `lib/principles/bhavana-angadi.ts` (her 19 principles, exact quotes) and `public/bhavana-portrait.jpg`
- `app/principles/bhavana-angadi/page.tsx`, `components/principles/*` (shared feature layout, reading progress, jump list, copy link)
- `components/SiteHeader.tsx` (shared sticky header), `lib/principles/latest.ts`

Changed
- `app/explore/page.tsx` (search, section chips, Stated Principles rail, empty states)
- `app/page.tsx` (new "Stated Principles" strip under the hero)
- `app/principles/page.tsx` (lists Bhavana once approved)

Publishing Bhavana: approved by Neha on behalf of Bhavana (`approved: true`), so the page is indexed and listed on the Principles index, home and Explore. Set it back to false to hide it.
Before approval ask her to confirm: names of third parties she mentions (husband, lecturer, former manager, startups, NGOs and their founders), her opinion on the pharma industry (Principle 06), and the wording of the editorial notes.
No database or payment changes.

## Round 2 (challenges fixes + visuals)
Challenge flow fixes
- Poster's submissions page and shortlist/winner buttons used database joins that fail silently here, so posters saw no submissions or "not found". Now plain queries; names use display_name; links go to /u/username.
- Applying: signed-in users now get an "Apply now" button (the form was far down with no button). Logged-out users get "Log in" and "Create free account", and both return to the challenge afterwards (sign-up carried no redirect before; email confirmation now returns to it).
- Submit: validates required text/file before sending, keeps the submission counter correct, shows next steps after success.
- Company challenge poster link pointed to a page that does not exist; now goes to the company profile.
- Run `supabase/challenges_fix.sql` once in Supabase: creates the upload bucket "challenge-submissions" (file upload failed without it) and adds access rules plus a counter trigger.
Visual
- Portraits are circles, so cards now show them as circles (they were cropped to half circles). Homepage, Explore and Principles index.
- Homepage uses the shared header; the older duplicate Principles block was replaced by the new strip (latest first, with Bhavana).
