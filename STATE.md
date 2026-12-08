# STATE — mbakur.com (updated 2026-12-08)

Working branch: `audit-recheck-2026-12`. Push to `main` = live deploy via GitHub Actions only. Hostinger Auto-deployment is OFF (owner, 2026-12-08) — never use Hostinger "Redeploy" (it copies the raw repo into public_html). Rollback tag: `rollback-before-security-deploy` (ea4c7cb).

## Done
- Unified SiteHeader, ui-button/ui-card, 44px+ targets, reduced motion (Sept 26 design pass).
- Customer portal: login/signup/reset UI, Supabase migration + RLS tests passed, SMTP saved, contact section now links to /dashboard and mailto.
- Local recheck 2026-12-08: 12 routes × AR/EN × 390/768/1366 — no horizontal overflow, correct dir/lang, no runtime errors on route landing.
- `npm run build` passes (one 1.68 MB JS bundle warning). Agents added in `.claude/agents/`.
- Security pass LIVE 2026-12-08 (6815eec): all FTP scripts go through `ftp-connect.js` (mandatory TLS, certificate verified, tested against a self-signed server → rejected); `.htaccess` blocks source/docs/hidden/.md/.sql/root project files and adds nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options DENY, CSP Report-Only (tested on local Apache: site routes, assets, images, .well-known still 200; 0 CSP reports on 12 routes × AR/EN × 3 sizes); react-router-dom 7.18.5 and i18next 26.3.4 → production `npm audit` 0. Live verified: headers present, project files/src/.md/.sql/hidden → 403, 72 checks (12 routes × AR/EN × 390/768/1366) pass, 0 CSP reports.
- Incident 2026-12-08: FTPS strict sync failed in CI (run 48134743270); Hostinger Git pull had already replaced index.html with the source version → site down ~25 min. Restored by reverting CI to plain FTP.

- LIVE 2026-12-09 (1b7d094, Actions run 48159275161 success; 72 live browser checks pass): hero uses hero-mobile/desktop.mp4 + hero-poster.jpg fallback (old 64 MB video moved to ~/Documents/mbakur-media-archive); touch devices get a 5-item bottom bar (no hamburger); desktop transparent one-row header, name once as h1; name font options A/B pending owner choice. QA: 120-run matrix + fixes pass.

## Open defects (verified 2026-12-08)
1. 7 of 8 brand guides crash to a blank screen on page 4 (colours), AR+EN, all sizes. Only SAMT works. (D16/D01)
2. Unknown URLs and the "Build Something That Lasts" CTA (`/contact`) and `/tool/*` show an empty page; no 404. (D04/SEO-02)
3. Footer: 6 `href="#"` links, placeholder phone `+966500000000`, email `hello@mohammedbakur.com` differs from `art@mbakur.com`. (D07)
4. Mobile hero: 64 MB video, no poster — black screen at 390px. Single bundle, no route splitting. (SEO-06)
5. Language resets to English on reload; no /ar URLs; same title on every page; no canonical/hreflang; no robots.txt/sitemap.xml. (L07/SEO-01/03/04)
6. English text in Arabic: /legacy case studies and BrandIdentity final CTA. (L04/L05)
7. Guide nav arrows unnamed, 41px; footer links 17px tall. `npm run lint`: 151 errors.
8. Not tested: real iOS/Android, authenticated portal, email delivery, n8n worker.
9. Security follow-ups: CI deploy still uses plain FTP — FTPS strict failed; diagnose (likely certificate hostname vs FTP_SERVER) before retrying.  CSP not exercised on login/Supabase calls or YouTube modal; dev-tool advisories remain (vite, basic-ftp, postcss, cross-spawn…); 7 unused FTP scripts deleted (recoverable from commit 2879c77).

## Next step
Owner picks fixes from the top-5 list; start with the guide crash on the work branch, then QA agent re-runs the matrix.
