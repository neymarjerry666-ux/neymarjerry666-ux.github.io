# Release Checklist — `neymarjerry666-ux.github.io` (v2)

Target branch: `feat/v2-bilingual-rstation` → `main`  
Verification command: `node scripts/audit_site.mjs` (exit code `0`)

---

## 1. Architecture, Static Hygiene & Policy Compliance

- [x] **Pure static GitHub Pages output**: zero frontend frameworks, zero build step, zero external CDNs (blocking external `<script>`, `<link>`, `<img>`, `srcset`, `<iframe>`, and CSS `url()`/`@import`), `.nojekyll` present at repository root.
- [x] **Asset path integrity**: all relative references across all `.html`, `.css`, and `.js` files verified present; repository-root fallback is restricted strictly to root-level JS while subdirectory JS (`demos/`, `lab/`) is validated strictly relative to its own directory.
- [x] **Content & privacy redlines (`AGENTS.md`)**: 29 forbidden-term and privacy patterns checked across all published `.html`, `.js`, `.css`, and `.md` files (0 hits) — covering generic 4-digit course-code patterns, unapproved institution/site/project labels, overstated test claims, banned terminology pairs, prohibited legal/production claims, and plaintext phone prefixes/numbers; public contact limited strictly to `jianruihuang@outlook.com` and public GitHub links (0 `tel:` links).
- [x] **Public copy hygiene**: all internal development placeholder tags and drop-in migration notices removed from `index.html`, `i18n.js`, `style.css`, and `demos/ai-bim-checker/` (migration steps retained solely in Section 5 below).
- [x] **Factual scope consistency**:
  - **DWSS**: 81 synthetic records at 31 October cutoff (`78/81`, `96.30%`, `3` WIP excluded), RISC `92.11%` (`35/38`, `0.23` days lag), `SAFE-003` vs `SAFE-007`, `16/16` OOXML structural checks, `11` claims / `237` citations / `78` bookmarks, `4` CSVs / `6` DAX measures, `26/26` vs `15/26` (`57.7%`). DEVB DWSS v1.2 noted as design reference; SHA-256 explicitly scoped as snapshot hash only.
  - **R Station**: Thesis Table 4-1 exact parity (`17` tracks, `26` turnouts, `48` fouling posts & signals, `18` buffer stops, `16` planar facilities; `~60 h` incl. workspace setup vs `~69 s` excl. database and template setup; `6/8` exact `0%`, drainage `+114.8 m` / `0.854%`, fencing `−1.3 m` / `0.142%`); Thesis Table 4-2 scoped strictly to the 7 selected parameters (`TB 10099-2017`, `TB 10082-2017`, `GB 146.2-2020`), with Row 4 (`No. 9 turnout placement`) specified as `DGNLib geometry + manual placement check` / `DGNLib 构件定义与人工布设核查`.
  - **AI BIM Checker (Harbour Tower)**: aligned to the authentic Harbour Tower (海港中心) synthetic 16-storey office prototype Level 3F scenarios — `3F C-03 [O-01]` (`1,050 mm` pre-fix with `200 mm` cabinet projection → `1,250 mm` post-recess vs simulated `≥ 1,200 mm`, `HK-D` provenance pending), `3F R-08 [O-04]` (beam soffit `B21` finished headroom `2,350 mm`, still bounded at `2,700 mm` by duct `AC8` after lift; Hong Kong Cap. 123F & APP-5 not enabled / not substituted), and `3F D-07 [P-01 / HK-D]` (row 11 missing level field, native dimension provenance pending, shared door type impacting `16` instances). Main-page SVG schema updated to `Corridor, door, window, room` with full EN/ZH synchronization. Explicitly qualified throughout as synthetic prototype, Hong Kong statutory applicability unverified, independent four-group experiments in progress, and not professional sign-off.

---

## 2. Mobile Portrait, Bilingual & Accessibility Polish (`375px` / `390px` / `430px`)

- [x] **Single-row top navigation**: 6-item nav rail stays single-row with `44px` link touch height and zero page-level horizontal overflow at `375px`, `390px`, and `430px` in both EN and ZH; `.demo-pill` order adjustment scoped cleanly to `@media (max-width: 760px)`.
- [x] **Table 4-1 & Table 4-2 scroll cues**: clear bilingual mobile scroll hint bar (`Swipe horizontally for all columns →` / `左右滑动查看完整列 →`) plus subtle CSS horizontal scroll shadows on `.table-wrap`.
- [x] **Touch targets `>= 44px`**: every visible interactive `<button>` across `/`, `/?lang=zh`, `/demos/ai-bim-checker/?demo`, `/lab/`, `/lab/claw-machine/`, and `/lab/pelican-bicycle/` verified `>= 44×44px` on `375px`, `390px`, and `430px`.
- [x] **One-handed mobile lightbox close**: `<dialog id="viewer">` provides a full-width `48px`-tall thumb-zone Close button (`.viewer-close-bottom`) on mobile alongside the header close control.
- [x] **Bilingual UX & state preservation**:
  - Main page inline `#ai-bim-checker` SVGs, footer `Interactive Lab` link (`交互实验小馆（Interactive Lab）`), and CSU scholarship text (`2022–23、2023–24 学年三等奖学金`) synchronize cleanly across EN/ZH.
  - `/demos/ai-bim-checker/?demo` preserves reviewer notes, acknowledgement checkboxes, and review gate status per finding across EN/ZH toggles.
  - `/lab/claw-machine/` adds `setPointerCapture` + `pointercancel` on canvas and button drag, keyboard hold activation on direction buttons, localized `CHUTE` / `落物口` canvas label, and Chinese `aria-label` updates.

---

## 3. Performance, CLS & SEO / Share Cards

- [x] **CLS prevention & lazy loading**: above-the-fold Power BI plate (`assets/dwss-powerbi.png`) marked `fetchpriority="high" decoding="async"` with explicit dimensions; all 9 below-the-fold `<img>` assets on `index.html` carry `loading="lazy" decoding="async"` plus explicit intrinsic `width` and `height` attributes, verified loaded in headless Chromium.
- [x] **Open Graph, Twitter Card & Favicon**: generated local `1200×630` share card `assets/og-cover.png`, wired `canonical`, `og:type`, `og:site_name`, `og:locale`, `og:title`, `og:description`, `og:url`, `og:image`, and `twitter:card="summary_large_image"` on `index.html` (plus subpath OG/canonical tags on `demos/ai-bim-checker/index.html` and `lab/index.html`); inline SVG favicon present on every HTML page.

---

## 4. Automated Release Gate Results (`node scripts/audit_site.mjs`)

- [x] `[1/6]` Relative Resource References (strict subdir JS check): **PASS**
- [x] `[2/6]` Forbidden Terms Scan (29 rules): **PASS**
- [x] `[3/6]` Zero External CDN Check (incl. `<img>`, `srcset`, `<iframe>`): **PASS**
- [x] `[4/6]` Privacy Link Check (no `tel:`): **PASS**
- [x] `[5/6]` Performance, CLS & SEO/OG Check: **PASS**
- [x] `[6/6]` Headless E2E Smoke Suite (15 viewport/route passes across `1440px`, `430px`, `390px`, `375px`, with Windows Chrome/Edge discovery & CDP listener cleanup): **PASS** (`console.error = 0`, `pageerror = 0`, HTTP `>= 400 = 0`, horizontal overflow = `0`, EN/ZH toggle + SVG/footer sync + persistence verified, mobile touch targets `>= 44px`, one-handed lightbox verified, Harbour Tower 3F `?demo` gate & language-switch state preservation verified, `/lab/` toys & ZH accessibility verified).

---

## 5. Internal Migration Runbook (`ai-bim-checker/web/` Drop-In)

When replacing the lightweight offline prototype in `demos/ai-bim-checker/` with the full `ai-bim-checker/web/` static build:

1. Copy the static bundle contents into `demos/ai-bim-checker/` (overwrite `index.html`, scripts, styles, and bundled local data assets):
   ```bash
   cp -R ../ai-bim-checker/web/* demos/ai-bim-checker/
   ```
2. Verify that every asset reference inside `demos/ai-bim-checker/` uses relative `./...` paths (no leading `/` root paths that break under GitHub Pages subpaths, and zero external CDN links).
3. Ensure `?demo` launches visitor mode offline without backend API calls, preserves all Harbour Tower synthetic prototype / HK unverified / four-group ongoing / non-sign-off notices, and exposes a clean back-link to `../../index.html#ai-bim-checker`.
4. Run `node scripts/audit_site.mjs` from the repository root and confirm **6/6 PASS** (exit code `0`) before committing.

