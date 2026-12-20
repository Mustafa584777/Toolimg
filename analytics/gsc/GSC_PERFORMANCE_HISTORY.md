# Google Search Console (GSC) Performance Log — `toolimg.online`

This directory is the central GitHub archive for `toolimg.online` Search Console exports.
Whenever a new GSC export is added:
1. Save the raw CSV files (`Chart.csv`, `Queries.csv`, `Pages.csv`, `Countries.csv`, `Devices.csv`, `Filters.csv`) inside `analytics/gsc/<YYYY-MM-DD>_to_<YYYY-MM-DD>/`.
2. Add a new dated snapshot section at the top of this file comparing Clicks, Impressions, CTR, Average Position, Winning Pages/Queries, and Issues vs. previous snapshots.

---

## Snapshot #2: 2026-06-22 to 2026-12-19 (Combined GSC + Index Coverage + GA4 Technical Audit)

- **GSC Archive Folder:** `analytics/gsc/2026-06-23_to_2026-12-19/`
- **Index Coverage Folder:** `analytics/indexing/2026-12-20/`
- **GA4 Pages Folder:** `analytics/ga4/2026-01-01_to_2026-12-20/`
- **Delta vs. Snapshot #1 (Dec 17 → Dec 19):**
  - **GSC Totals:** `5` Clicks · `599` Impressions (`+40` in 2 days) · `0.83%` CTR · Dec 19 Avg Position jumped to `43.7`
  - **Index Coverage (`2026-12-14`):** `30` Indexed (up from `11` on Dec 4, `+173%`!) · `53` Not Indexed (down from `64`)
  - **GA4 Totals (`2026-01-01` to `2026-12-20`):** `826` Views across `67` URL paths (`536` on `/`, `290` on inner pages)

### 1. Index Coverage Breakdown (`analytics/indexing/2026-12-20/`)

| Reason | Source | Validation | Pages | Technical Root Cause Verified in Codebase |
| --- | --- | --- | ---: | --- |
| Alternate page with proper canonical tag | Website | Failed | **14** | Duplicate 200 OK routes (`/compress-image-to-50kb` vs `/compress/compress-image-to-50kb`), trailing-slash duplicates, and `www.toolimg.online` vs apex |
| Page with redirect | Website | Failed | **13** | 2-hop redirect chains (`/.../` → 308 strip slash → 308 final URL) caused by Next.js trailing-slash normalization before `next.config.ts` `redirects()` |
| Blocked by robots.txt | Website | Failed | **9** | `public/robots.txt` blocks `/ru/`, `/fr/`, `/ar/`, `/en/`, `/pricing/`, `/de/tools/*`, `/utility/` so Googlebot cannot crawl their 301/404 status |
| Not found (404) | Website | Started | **6** | Legacy URLs still getting real hits (`/pricing/`, `/tools/`, `/dashboard/`, `/imprint`, `/tools/text-to-image-generator/`, `/ar`, `/de`, `/es`) with no 301 rules |
| Discovered - currently not indexed | Google systems | Passed | **7** | Pending crawl budget freed once blocked/redirecting legacy URLs settle |
| Crawled - currently not indexed | Google systems | Not Started | **3** | Internal link authority & canonical consolidation needed |
| Excluded by `noindex` tag | Website | Started | **1** | Expected (`/utility/*` or `/admin-panel`) |

### 2. GA4 Engagement vs. Bounce Highlights (`2026-01-01` to `2026-12-20`)

| Path | Views | Active Users | Avg Engagement | Bounce Rate | Insight |
| --- | ---: | ---: | ---: | ---: | --- |
| `/` (Homepage) | 536 | 361 | 8.9s | **69.2%** | Most traffic lands on `/`; ~69% leave without opening an inner tool |
| `/tools/hindi-handwriting-to-text/` | 32 | 30 | 3.9s | **80.0%** | **Critical UX/Redirect leak:** Top legacy URL suffers 2-hop redirect & loses 80% of visitors |
| `/tools/image-to-code/` | 29 | 9 | **57.1s** | **26.3%** | Strongest sticky engagement tool on GA4 |
| `/compress/compress-image-to-50kb` | 26 | 16 | 19.9s | **15.8%** | **Lowest bounce rate (`15.8%`)** — users love exact-KB compression once they reach it |
| `/tools/html-to-image/` | 16 | 9 | 14.4s | 46.7% | Solid engagement (also split across `/tools/html-to-image` without slash) |
| `/tools/` | 15 | 8 | 10.3s | 9.1% | Legacy URL with zero redirect rule (404 on current site) |
| `/tools/gemini-image-to-prompt` | 14 | 10 | 16.0s | **25.0%** | High retention (`75%` engaged) |
| `/pricing/` | 11 | 7 | 55.7s | 11.1% | Legacy URL returning 404 & blocked in `robots.txt` (`3` GSC impr at pos `2.33`!) |
| `/ocr/hindi-handwriting-to-text` | 4 | 3 | **55.7s** | 66.7% | #1 GSC click-winner (`3` clicks, `15.79%` CTR, `55.7s` engagement) |
| `/ocr/hindi-handwriting-to-text/hi` | — | — | — | — | Jumped to `9` GSC impr at **Avg Pos `8.11`** (Page 1!) |

---

## Snapshot #1: 2026-06-22 to 2026-12-17 (6-Month Baseline)

- **Raw CSV Folder:** `analytics/gsc/2026-06-22_to_2026-12-17/`
- **Search Type:** Web (text-based)
- **Date Range:** June 22, 2026 – December 17, 2026 (179 days)
- **Property Totals (`Chart.csv`):**
  - **Total Clicks:** `5`
  - **Total Impressions:** `559`
  - **Overall CTR:** `0.89%`

### 1. Monthly Trajectory (`Chart.csv`)

| Month | Clicks | Impressions | Trend Notes |
| --- | ---: | ---: | --- |
| 2026-06 (Jun 22–30) | 0 | 2 | Initial indexing |
| 2026-07 | 0 | 31 | Minimal early crawling |
| 2026-08 | 1 | 13 | First organic click (Aug 3) |
| 2026-09 | 0 | 7 | Low visibility pre-restructure |
| 2026-10 | 1 | 100 | Indexing expansion (Oct 13–30) |
| 2026-11 | 0 | 163 | Impressions up +63% MoM |
| 2026-12 (Dec 1–17 only) | **3** | **243** | **Sharp breakout:** 40 impr/day on Dec 12 & 13; 3 clicks in 5 days (Dec 11, 13, 15) |

---

### 2. Device & Top Country Breakdown

#### Devices (`Devices.csv`)
| Device | Clicks | Impressions | CTR | Avg Position |
| --- | ---: | ---: | ---: | ---: |
| **Mobile** | **4** | 199 | **2.01%** | 67.60 |
| Desktop | 1 | 358 | 0.28% | 70.03 |
| Tablet | 0 | 2 | 0% | 9.00 |

#### Top Countries (`Countries.csv`, 43 countries total)
| Country | Clicks | Impressions | CTR | Avg Position | Notes |
| --- | ---: | ---: | ---: | ---: | --- |
| **India** | **4** | **188** | **2.13%** | 60.13 | Primary converting market (80% of all clicks) |
| **Japan** | **1** | 1 | 100% | 2.00 | High-intent single query click |
| Russia | 0 | 180 | 0% | 86.79 | Mostly false-positive `tooligram` queries |
| United States | 0 | 70 | 0% | 64.04 | English OCR & Image-to-Code impressions |
| Ukraine | 0 | 22 | 0% | 80.91 | Brand-confusion noise (`tooligram`) |
| Pakistan | 0 | 15 | 0% | 31.07 | Best average position among South Asia impressions |
| Brazil | 0 | 8 | 0% | 63.38 | Emerging impressions |
| Bangladesh | 0 | 7 | 0% | 69.00 | Emerging impressions |
| Germany | 0 | 3 | 0% | **9.00** | Page-1 impression on German OCR URL |

---

### 3. Pages Performance (`Pages.csv`, 32 URLs, 744 URL-level impressions)

#### Top Converting & Ranking Pages
| Page URL | Clicks | Impressions | CTR | Avg Position | Status |
| --- | ---: | ---: | ---: | ---: | --- |
| `https://toolimg.online/ocr/hindi-handwriting-to-text` | **3** | 18 | **16.67%** | 43.28 | **#1 Winner** (60% of site clicks) |
| `https://toolimg.online/` | **1** | 33 | 3.03% | 24.64 | Homepage |
| `https://toolimg.online/about.html` | **1** | 17 | 5.88% | 7.47 | Legacy `.html` URL (now 301 redirected) |
| `https://toolimg.online/ocr/hindi-handwriting-to-text/hi` | 0 | 5 | 0% | **7.60** | Newly indexed Hindi version — already Page 1! |
| `https://toolimg.online/de/ocr/handschrift-in-text-umwandeln-kostenlos` | 0 | 2 | 0% | **9.00** | German OCR — already Page 1! |

#### Legacy `.html`, Duplicate & Hostname Split URLs (High Impression Dilution)
| Page URL | Impressions | Avg Position | Issue |
| --- | ---: | ---: | --- |
| `https://toolimg.online/terms.html` | **159** | 79.80 | Legacy `.html` getting #1 raw impressions |
| `https://toolimg.online/contact.html` | **75** | 69.57 | Legacy `.html` getting high crawl share |
| `https://toolimg.online/disclaimer.html` | 21 | 24.05 | Legacy `.html` |
| `https://toolimg.online/about.html` | 17 | 7.47 | Legacy `.html` (1 click) |
| `https://toolimg.online/privacy-policy.html` | 17 | 22.82 | Legacy `.html` |
| `https://toolimg.online/refund-policy.html` | 14 | 13.21 | Legacy `.html` |
| `https://toolimg.online/ocr/handwriting-to-text` | 126 | 85.49 | Canonical English OCR |
| `https://toolimg.online/tools/handwriting-to-text/` + non-slash | 25 | 9.38 / 63.50 | Old `/tools/` duplicate splitting signals |
| `https://toolimg.online/tools/hindi-handwriting-to-text` + `/` + `www` | 48 | 4.67–48.75 | 3 extra URLs competing with `/ocr/hindi-handwriting-to-text` |
| `https://toolimg.online/tools/image-to-code/` + non-slash + `www` | 87 | 4.38–71.78 | High demand topic split across 3 URLs |
| `https://www.toolimg.online/*` (3 URLs total) | 29 | 4.38–31.06 | `www` host indexed separately |
| `https://prompts.toolimg.online/` | 5 | 5.20 | Old subdomain indexed |
| `https://toolimg.online/pricing/` | 3 | 2.33 | Old unused URL |

---

### 4. Query Clusters (`Queries.csv`, 67 visible queries, 381 visible impressions)

| Cluster | Query Count | Impressions | Avg Position Range | Signal |
| --- | ---: | ---: | ---: | --- |
| **Brand Confusion (`tooligram`, `тулиграм`)** | 6 | **200** | 77.8 – 94.3 | Noise from Russian queries mistaking `toolimg` for Telegram/Tooligram |
| **Handwriting OCR (EN + HI + DE)** | 42 | **133** | 48.0 – 100.0 | Real core product demand (`handwriting to text`, `convert handwriting to text online free`, `hindi handwriting ocr`, `हस्तलेखन को टेक्स्ट में बदलना`, `handschrift in text umwandeln kostenlos`) |
| **Image / Screenshot to Code** | 14 | **35** | 50.0 – 99.5 | Secondary demand (`image to code ai`, `css to image`, `html to image`, `screenshot to code`) |
| **Core Image Utilities (HEIC, Passport, Grid)** | 3 | 3 | 26.0 – 84.0 | Early long-tail signals (`heic to jpg converter online` pos 26, `instagram carousel splitter` pos 59, `2x2 passport photo online` pos 84) |

---

### 5. Diagnosis: What Is Working vs. What Is Not Working

#### What Is Working
1. **Hindi Handwriting OCR is the clear product-market fit winner:** `/ocr/hindi-handwriting-to-text` drives **60% of all clicks** with an exceptional **16.67% CTR**, and the newly launched `/ocr/hindi-handwriting-to-text/hi` jumped directly to **avg position 7.6**!
2. **Localized / non-English OCR routes rank dramatically faster:** `/hi` (pos `7.6`) and `/de/ocr/handschrift-in-text-umwandeln-kostenlos` (pos `9.0`) hit Page 1 immediately compared to generic English keywords (pos `60–95`).
3. **India Mobile is the highest-converting audience:** 4 out of 5 clicks come from Mobile users in India (`2.01%` CTR).
4. **Momentum just accelerated in mid-December 2026:** First 17 days of December delivered `243` impressions and `3` clicks (more clicks than the previous 5.5 months combined).

#### What Is Not Working
1. **40.7% of page-level impressions are wasted on old `.html` legal pages (`303` impr):** `terms.html` (`159`), `contact.html` (`75`), etc. still sit in Google's index from the older static build.
2. **URL Cannibalization & `www` / trailing-slash / legacy `/tools/*` splits:** Old `/tools/hindi-handwriting-to-text/`, `/tools/handwriting-to-text/`, `/tools/image-to-code/`, `www.toolimg.online/*`, and `/pricing/` are still competing in SERPs or returning mixed signals instead of consolidating into clean canonical routes.
3. **No visibility yet for `/compress/*` tools & weak visibility for `/convert/*` and `/social-resize/*`:** Despite having dozens of compression and resizing tools, almost zero impressions are coming from those clusters yet.
4. **English generic OCR keywords sit on Pages 7–10 (`pos 71–98`):** Strong competition keeps generic English queries from getting clicks without topical authority, internal links, and canonical cleanup.
5. **Russian `tooligram` brand-noise (`180` Russia impr, `200` query impr):** Inflates Desktop impressions and depresses overall site CTR (`0.28%` desktop CTR).
