# Release Checklist — `neymarjerry666-ux.github.io` (v2)

Target branch: `feat/v2-bilingual-rstation` → `main`  
Verification command: `node scripts/audit_site.mjs` (exit code `0`)

---

## 1. Architecture, Static Hygiene & Policy Compliance

- [x] **Pure static GitHub Pages output**: zero frontend frameworks, zero build step, zero external CDNs, `.nojekyll` present at repository root.
- [x] **Asset path integrity**: all 59 relative references across 15 resource files (30 unique local targets including `assets/`, `demos/ai-bim-checker/`, and `lab/`) verified present.
- [x] **Content & privacy redlines (`AGENTS.md`)**: 19 forbidden-term rules checked across all 17 published HTML/JS/CSS/MD files (0 hits); public contact limited strictly to `jianruihuang@outlook.com` and public GitHub links (0 `tel:` links).
- [x] **Factual scope consistency**:
  - **DWSS**: 81 synthetic records at 31 October cutoff (`78/81`, `96.30%`, `3` WIP excluded), RISC `92.11%` (`35/38`, `0.23` days lag), `SAFE-003` vs `SAFE-007`, `16/16` OOXML structural checks, `11` claims / `237` citations / `78` bookmarks, `4` CSVs / `6` DAX measures, `26/26` vs `15/26` (`57.7%`). DEVB DWSS v1.2 noted as design reference; SHA-256 explicitly scoped as snapshot hash only.
  - **R Station**: Thesis Table 4-1 exact parity (`17` tracks, `26` turnouts, `48` fouling posts & signals, `18` buffer stops, `16` planar facilities; `~60 h` incl. workspace setup vs `~69 s` excl. database and template setup; `6/8` exact `0%`, drainage `+114.8 m` / `0.854%`, fencing `−1.3 m` / `0.142%`); Thesis Table 4-2 scoped strictly to the 7 selected parameters (`TB 10099-2017`, `TB 10082-2017`, `GB 146.2-2020`).
  - **AI BIM Checker**: explicitly qualified in EN & ZH (both main page and visitor demo shell) as a **synthetic 16-storey office building prototype**, with **Hong Kong statutory applicability unverified**, **independent four-group experiments in progress**, and **not professional sign-off**.

---

## 2. Mobile Portrait Polish (`375px` / `390px` / `430px`)

- [x] **Single-row top navigation**: 6-item nav rail stays single-row with `44px` link touch height and zero page-level horizontal overflow at `375px`, `390px`, and `430px` in both EN and ZH.
- [x] **Table 4-1 & Table 4-2 scroll cues**: clear bilingual mobile scroll hint bar (`Swipe horizontally for all columns →` / `左右滑动查看完整列 →`) plus subtle CSS horizontal scroll shadows on `.table-wrap`.
- [x] **Touch targets `>= 44px`**: every visible interactive `<button>` across `/`, `/?lang=zh`, `/demos/ai-bim-checker/?demo`, `/lab/`, `/lab/claw-machine/`, and `/lab/pelican-bicycle/` verified `>= 44×44px` on `375px`, `390px`, and `430px` (including the R Station slider handle via a `44×44px` hit box wrapping its sleek drafting pill).
- [x] **One-handed mobile lightbox close**: `<dialog id="viewer">` anchors cleanly in mobile viewports with a full-width `48px`-tall thumb-zone Close button (`.viewer-close-bottom`) at the bottom edge alongside the header close control.

---

## 3. Performance, CLS & SEO / Share Cards

- [x] **CLS prevention & lazy loading**: above-the-fold Power BI plate (`assets/dwss-powerbi.png`) marked `fetchpriority="high" decoding="async"` with explicit dimensions; all 9 below-the-fold `<img>` assets on `index.html` carry `loading="lazy" decoding="async"` plus explicit intrinsic `width` and `height` attributes, verified loaded in headless Chromium.
- [x] **Open Graph, Twitter Card & Favicon**: generated local `1200×630` share card `assets/og-cover.png`, wired `canonical`, `og:type`, `og:site_name`, `og:locale`, `og:title`, `og:description`, `og:url`, `og:image`, and `twitter:card="summary_large_image"` on `index.html` (plus subpath OG/canonical tags on `demos/ai-bim-checker/index.html` and `lab/index.html`); inline SVG favicon present on every HTML page.

---

## 4. Automated Release Gate Results (`node scripts/audit_site.mjs`)

- [x] `[1/6]` Relative Resource References: **PASS**
- [x] `[2/6]` Forbidden Terms Scan (19 rules): **PASS**
- [x] `[3/6]` Zero External CDN Check: **PASS**
- [x] `[4/6]` Privacy Link Check (no `tel:`): **PASS**
- [x] `[5/6]` Performance, CLS & SEO/OG Check: **PASS**
- [x] `[6/6]` Headless E2E Smoke Suite (15 viewport/route passes across `1440px`, `430px`, `390px`, `375px`): **PASS** (`console.error = 0`, `pageerror = 0`, HTTP `>= 400 = 0`, horizontal overflow = `0`, EN/ZH toggle + persistence verified, mobile touch targets `>= 44px`, one-handed lightbox verified, `?demo` gate & `/lab/` toys verified).

---

## 5. Pending Optional Post-Release Drop-In

- [ ] When ready, replace the verified staging shell in `demos/ai-bim-checker/` with the local `ai-bim-checker/web/` static bundle (using relative `./...` paths only), update `.staging-tag` in `index.html` / `i18n.js`, and re-run `node scripts/audit_site.mjs`.
