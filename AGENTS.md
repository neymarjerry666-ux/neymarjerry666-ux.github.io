# AGENTS.md — Site Principles & Engineering Redlines

This file defines the binding editorial, technical, factual, and privacy rules for `neymarjerry666-ux.github.io`. Every agent and contributor modifying this repository must follow these constraints strictly.

---

## 1. Visual Positioning & Static Architecture

- **Visual positioning**: Restrained, publication / engineering folio aesthetic — clean editorial typography, subtle hairline rules, calm blueprint/slate palette (`--paper`, `--slate`, `--blueprint`, `--signal`), semantic data tables, high-resolution evidence plates, and native `<dialog>` inspection. Avoid flashy animations, marketing hype, or decorative bloat.
- **Zero frontend frameworks**: Plain semantic HTML5, modern CSS, and vanilla ES JavaScript only. No React, Vue, Svelte, Tailwind, Bootstrap, or UI component libraries.
- **Zero external CDNs**: Do not load external fonts, CSS, JS, icons, or analytics from third-party CDNs (no Google Fonts, jsDelivr, unpkg, Cloudflare CDN, etc.).
- **Zero build step**: Pure static files directly hostable on GitHub Pages (`.nojekyll` kept at root). No bundler, transpiler, or package manager build pipeline.
- **Repository layout**:
  - Root: `.nojekyll`, `README.md`, `AGENTS.md`, `index.html`, `style.css`, `viewer.js` (and future vanilla static modules/pages if explicitly planned).
  - `assets/`: All images (`.png`, `.webp`, etc.) and PDF dossiers.
  - `scripts/`: Zero-dependency Node.js audit and maintenance scripts (`scripts/audit_site.mjs`).

---

## 2. Absolute Forbidden Terms (Zero Tolerance)

The following terms **must never appear** in any published site HTML, JS (including i18n/data dictionaries and comments), CSS, or public Markdown file (`README.md`, etc.). Only this policy file (`AGENTS.md`) and the automated checker (`scripts/audit_site.mjs`) may reference them to define and enforce the denylist:

| Category | Forbidden Terms |
| --- | --- |
| Course / internal codes | `RECO7613`, `7613`, `RECO7609`, `7609`, generic `\bRECO\d{4}\b` |
| Unapproved project / institution / site labels | `AI-BEANiE`, `Dundee`, `邓迪`, `邓迪国际学院`, `新田`, `Xintian`, `闰悦`, `Runyue` |
| Unverified / overstated test claims | `blind`, `盲测`, `beat raw AI`, `4/4 vs 1/1` |
| Incorrect tool / scope terminology | `open 3d`, `BIM/IFC`, `BIM (IFC)` |
| Weak / unprofessional self-descriptors | `currently learning`, `学习中` |
| Prohibited legal / production claims | `法定电子签章`, `生产 API`, `在线大模型` |
| Plaintext phone numbers / prefixes | `+852`, `+86`, `6949 2881`, `135 3816` |

---

## 3. Factual & Scope Redlines

### 3.1 R Station (Railway BIM Dissertation)

Strictly preserve the existing Thesis Table 4-1 figures and scope qualifications:

- **Facility counts**:
  - `17` tracks
  - `26` turnouts
  - `48` fouling posts and signals
  - `18` buffer stops
  - `16` planar facilities
- **Modelling effort comparison**:
  - Manual baseline from 2D drawings: `~60 h` (**including workspace setup**)
  - Batch regeneration of 170+ facility models: `~69 s` (**excluding database and template setup**)
- **Quantity cross-check (Thesis Table 4-1)**:
  - `6/8` facility categories match exactly (`0%` gap), including Walls (`974.1 m` manual vs `974.1 m` generated).
  - Drainage channels: `13,442.5 m` manual vs `13,557.3 m` generated → `+114.8 m` (`0.854%`).
  - Fencing: `912.8 m` manual vs `911.5 m` generated → `-1.3 m` (`0.142%`).
  - Both differences fall within the `5%` study comparison threshold; always preserve the caveat that agreement between two models does **not** establish as-built accuracy.
- **Code check boundary**:
  - `7` selected geometric and operational parameters checked against `TB 10099-2017`, `TB 10082-2017`, and `GB 146.2-2020`.
  - **Never** exaggerate this as `100% full-code compliance` or full statutory compliance.

### 3.2 DWSS Reporting Assistant

- **No certification or legal sign-off claims**:
  - **Never** claim ISO 19650 certification or statutory/legal e-signature (`法定电子签章`).
  - State clearly that Hong Kong DEVB DWSS Data Standardisation Report v1.2 is used as a design reference rather than compliance certification.
  - State clearly that the SHA-256 digest covers the canonical confirmed snapshot JSON for session verification only and is not an e-signature or legal sign-off.
  - State clearly that the prototype runs offline with deterministic rules, templates, and synthetic data (no live LLM and no production DWSS API).
- **Verified baseline figures**:
  - `81` synthetic monthly records at the 31 October cutoff: `78/81` (`96.30%`) Published records enter formal counts; `3` unpublished WIP records remain visible in the quality register and excluded from formal totals.
  - RISC initial requests: `92.11%` (`35/38`) first-pass rate, `0.23` days average approval lag.
  - Safety exceptions: `SAFE-003` closed `5` calendar days past deadline (complete) vs `SAFE-007` open and `3` days overdue at cutoff.
  - Word OOXML export (`Automated P1 demo`, `16/16` structural checks passed): `11` claims, `237` in-text citations linked to `78` unique Annex B source bookmarks; `[SAFE-003]` jump on `C09` manually spot-checked in macOS Word.
  - Power BI Desktop: `4` byte-reconciled CSVs, `6` DAX measures matching Python/SQLite with zero discrepancy.
  - Synthetic benchmark: `26/26` deterministic rules vs `15/26` (`57.7%`) for `gemini-3.5-flash-lite` (temperature 0, JSON mode; `3` format-only + `8` substantive errors).

### 3.3 AI BIM Checker

Whenever AI BIM Checker is described on this site, all three qualifiers **must be explicitly stated**:

1. Based on a **synthetic 16-storey office building prototype** (合成 16 层办公楼原型).
2. **Hong Kong statutory / regulatory applicability is unverified** (香港法例适用性未核定).
3. **Independent four-group experiments are still in progress** (独立四组实验尚在进行中).

---

## 4. Privacy & Contact Information

- Public pages may display **only** `jianruihuang@outlook.com` and public GitHub links (e.g., `https://github.com/neymarjerry666-ux` and linked public repositories/GitHub Pages demos).
- **Never** include any phone number (`tel:` links, mobile numbers, WhatsApp, etc.) or private personal address anywhere in public files.

---

## 5. Mandatory Verification Before Commit

Before committing or pushing any change, run the zero-dependency audit script from the repository root and confirm exit code `0`:

```bash
node scripts/audit_site.mjs
```
