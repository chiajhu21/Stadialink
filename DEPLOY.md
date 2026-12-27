# Deployment

This site is a **Next.js static export** (`output: "export"`, which builds to `out/`) hosted on **Cloudflare Pages**.

|                   |                                                                          |
| ----------------- | ------------------------------------------------------------------------ |
| Host              | Cloudflare Pages — project `stadialink`                                  |
| Production URL    | https://www.stadialink.com                                               |
| Apex redirect     | `stadialink.com` → `www` via the Cloudflare Worker `stadialink-apex-redirect` |
| Production branch | `main`                                                                   |
| Git-connected     | **No** — direct upload. Pushing to GitHub does **not** auto-deploy.      |

## Publish a new version

Deploys are manual. From the repo root:

```bash
npm run build
npx wrangler pages deploy out --project-name stadialink --branch main
```

`--branch main` is the project's production branch, so this updates the live domain. Omit it and you get a throwaway preview URL instead.

### Authentication

`wrangler` needs a Cloudflare API token with **Account → Cloudflare Pages → Edit** (it reads `CLOUDFLARE_API_TOKEN` from the environment), or run `npx wrangler login` for an interactive OAuth session.

## Before deploying

If the contact form should deliver email, set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` **before** `npm run build` — otherwise the live form falls back to an "email us directly" message.

> Turbopack can cache an older env value. If a freshly-set `NEXT_PUBLIC_*` key isn't picked up, do a clean rebuild: `rm -rf .next out && npm run build`.

## Deployment log

| Date       | Commit    | Summary                                                                                                                                  | Per-deploy URL                          |
| ---------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| 2026-12-27 | `72ec1c5` | Added the IDCrowd terms of use page (`/idcrowd/terms`), word for word the IDCrowd website's terms, for the links in app 0.5.1; no footer link. No other page changed. Published just before it was committed. Built with the contact-form key present. | `https://6b7c58a0.stadialink.pages.dev` |
| 2026-12-26 | `600247a` | IDCrowd privacy policy effective 2026-12-26 (app 0.5.0): inviting consultants, what is recorded about an invitation, what its email holds and who gets it. Published just before it was committed. Built with the contact-form key present. | `https://64b5f625.stadialink.pages.dev` |
| 2026-12-25 | `e7c8226` | IDCrowd privacy policy effective 2026-12-25 (app 0.4.0): opening a case, what is recorded about it, files stored at Cloudflare. Published just before it was committed. Built with the contact-form key present. | `https://eefcdecc.stadialink.pages.dev` |
| 2026-12-23 | `2778cd3` | IDCrowd privacy policy effective 2026-12-23 (app 0.3.0): emailed sign-in codes, Amazon Web Services as the sender, the app lock. Published just before it was committed. Built with the contact-form key present. | `https://7ca64a44.stadialink.pages.dev` |
| 2026-12-20 | `d4d50b5` | IDCrowd privacy policy: "program managers" without naming the CDC. | `https://8ddb0548.stadialink.pages.dev` |
| 2026-12-20 | `6777bca` | Contact form fixed: it now sends the Web3Forms access key (every message was refused before). Tested on the live site. | `https://beaeefae.stadialink.pages.dev` |
| 2026-12-20 | `c4f691c` | Added the IDCrowd app privacy policy page (`/idcrowd/privacy`), the address both app stores ask for; no footer link. | `https://0529c152.stadialink.pages.dev` |
| 2026-10-16 | `07ca619` | CaseBook MD privacy policy effective 2026-10-16 (app 0.17.0): the server also holds de-identified research records loaded with a tester, and a search in a shared study is sent to the server and not kept. Built with the contact-form key present. | `https://62de08cd.stadialink.pages.dev` |
| 2026-10-15 | `95655a7` | CaseBook MD privacy policy updated, effective 2026-10-15: labels and filing on the server, Ask, sharing with colleagues, team chat and Firebase alerts, retention since 0.12.0, and Microsoft Azure OpenAI as the AI provider. Built with the contact-form key present. | `https://6920f646.stadialink.pages.dev` |
| 2026-09-30 | `a88a6c7` | Added the CaseBook MD privacy policy page (`/casebook-md/privacy`) and a "CaseBook MD Privacy" footer link; footer links now wrap on narrow screens. Built with the contact-form key present. | `https://0214995e.stadialink.pages.dev` |
| 2026-06-28 | `5968d73` | Real anonymized portfolio refresh — 8 case studies, filterable Work grid, static `/work/[slug]` detail pages, Capabilities, a11y pass. Contact form wired via `.env.local`. | `https://02d1ca30.stadialink.pages.dev` |
