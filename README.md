# Is This Internship Real? — Evidence Checklist (v2.0)

**INT335 Design Thinking — Project P24 | Idea 21: Evidence Checklist for Each Internship Listing**

A mobile-first, 100% client-side student decision aid that helps students evaluate off-campus internship listings in under 90 seconds before applying or sharing sensitive personal details.

> **Ethical Framing:** This tool is a **student decision aid only**. It never issues a "Genuine / Fake" verdict, percentage scam score, or official employer certification. Instead, it tracks what evidence is **Present**, **Missing**, **Unclear**, or **Needs Independent Verification**.

---

## Features

- **Zero-Login Fast Entry:** Start a new check immediately or test with 3 realistic presets (WhatsApp Group Post, Job Board Duplicate, Official Career Page Listing).
- **4-Step Streamlined Checklist (CP6 v2.0 Usability Fixes):**
  1. **Listing & Source Basics:** Role, company, discovery channel, and official source status.
  2. **Role & Terms Completeness:** 6 fast 1-tap `Present / Missing / Unclear` pills with optional collapsible notes.
  3. **Recruiter Contact & Red-Flag Signals:** Contact channel pills + 5 common off-campus caution flags.
  4. **Evidence Summary & Next-Step Decision Aid:** Color-coded summary buckets (`Present`, `Missing or Unclear`, `Needs Independent Verification`), tailored verification mini-checklist, WhatsApp-ready summary copy, and Print / Save PDF support.
- **Local Persistence (`localStorage`):** Save, revisit, edit, and compare checked listings across sessions.
- **Warning Signs & Verification Guide:** Slide-over reference drawer with 5 common warning signs and 4 practical verification steps.

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Zero-Config Deployment

### 1. Vercel
1. Push this folder to GitHub (or import the repository in Vercel).
2. If deploying from the parent course folder, set **Root Directory** to `is-this-internship-real`.
3. Vercel automatically detects Vite (`npm run build` → `dist/`) and uses `vercel.json` for SPA fallback.
4. Click **Deploy**.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### 2. Netlify
1. Connect your repository in Netlify (set **Base directory** to `is-this-internship-real` if in a subfolder).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. `public/_redirects` is included automatically for SPA fallback.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

### 3. GitHub Pages
Because `vite.config.js` sets `base: './'`, the built `dist/` folder works on any subpath (`https://<user>.github.io/<repo>/`).
1. Run `npm run build`.
2. Push the `dist/` folder to your `gh-pages` branch (or configure a GitHub Actions workflow using `actions/upload-pages-artifact` on `./dist`).

---

## Credits

- **Course:** INT335 Design Thinking — Lovely Professional University
- **Project:** P24 — *Is This Internship Real?*
- **Team:** Aniket Agarwal • Madhav Narang • Shivam Patil • Suraj Kumar Bindra
