# Changelog

**English** · [Bahasa Indonesia](CHANGELOG.id.md)

Commit-by-commit change history and modified files in this repository (newest first).

Status legend: `A` Added · `M` Modified · `D` Deleted · `R` Renamed

## Contents

- [2027-01-02: Ignore the Wrangler cache](#2027-01-02-ignore-the-wrangler-cache)
- [`d28d0fc` (2027-01-02): The assistant uses Gemini only](#d28d0fc-2027-01-02-the-assistant-uses-gemini-only)
- [`61fe863` (2027-01-02): Hide the grey scrollbar](#61fe863-2027-01-02-hide-the-grey-scrollbar)
- [`9555fe3` (2027-01-01): Check the site before it is published](#9555fe3-2027-01-01-check-the-site-before-it-is-published)
- [`94d4d92` (2026-12-29): Draw the open tab first and tighten the assistant proxy](#94d4d92-2026-12-29-draw-the-open-tab-first-and-tighten-the-assistant-proxy)
- [`f7ec58e` (2026-12-18): Share dashboard data and reduce intro video size](#f7ec58e-2026-12-18-share-dashboard-data-and-reduce-intro-video-size)
- [`e9303bf` (2026-12-16): Manage files location](#e9303bf-2026-12-16-manage-files-location)
- [`f80390c` (2026-12-16): Add R Markdown report, bilingual data dictionaries, justified card copy, and fit-content control bars](#f80390c-2026-12-16-add-r-markdown-report-bilingual-data-dictionaries-justified-card-copy-and-fit-content-control-bars)
- [`ef7c66b` (2026-12-14): Add MIT License](#ef7c66b-2026-12-14-add-mit-license)
- [`08afbc8` (2026-12-13): Fold the map filters behind an arrow](#08afbc8-2026-12-13-fold-the-map-filters-behind-an-arrow)
- [`1153666` (2026-12-13): Remove unused colour variables from the landing page](#1153666-2026-12-13-remove-unused-colour-variables-from-the-landing-page)
- [`ec2dfa8` (2026-12-13): SDG goal cards, an always-open tab rail with animated icons, and dark mode by default](#ec2dfa8-2026-12-13-sdg-goal-cards-an-always-open-tab-rail-with-animated-icons-and-dark-mode-by-default)
- [`a5bef86` (2026-12-13): Neumorphic surfaces, a tab sidebar, map panning, and Overview and Conclusion tabs](#a5bef86-2026-12-13-neumorphic-surfaces-a-tab-sidebar-map-panning-and-overview-and-conclusion-tabs)
- [`5e12fe2` (2026-12-13): Show SDG icons and align dashboard tabs with the language switch](#5e12fe2-2026-12-13-show-sdg-icons-and-align-dashboard-tabs-with-the-language-switch)
- [`b195e12` (2026-12-12): Keep the forest photo behind every view and move the tabs into the top bar](#b195e12-2026-12-12-keep-the-forest-photo-behind-every-view-and-move-the-tabs-into-the-top-bar)
- [`b93f578` (2026-12-12): Show transition errors against the fixed regime map](#b93f578-2026-12-12-show-transition-errors-against-the-fixed-regime-map)
- [`68b575b` · 2026-12-09 — Add 189 Wikimedia Commons landmark photos and credits for country spotlight](#68b575b-2026-12-09-add-189-wikimedia-commons-landmark-photos-and-credits-for-country-spotlight)
- [`b4d7d0b` · 2026-12-09 — Country spotlight with landmark and zoom, audience line, mean and median labels](#b4d7d0b-2026-12-09-country-spotlight-with-landmark-and-zoom-audience-line-mean-and-median-labels)
- [`034d231` · 2026-12-08 — Green fade below the hero, timed BiOT greeting, leaf cursor](#034d231-2026-12-08-green-fade-below-the-hero-timed-biot-greeting-leaf-cursor)
- [`9d23076` · 2026-12-07 — Standardize control pill, animated theme toggle, and detailed changelogs](#9d23076-2026-12-07-standardize-control-pill-animated-theme-toggle-and-detailed-changelogs)
- [`6b8e71d` · 2026-12-06 — Add bilingual per-commit changelogs and link from READMEs](#6b8e71d-2026-12-06-add-bilingual-per-commit-changelogs-and-link-from-readmes)
- [`8aeef68` · 2026-11-30 — Animate dashboard charts and scroll to active tab panel](#8aeef68-2026-11-30-animate-dashboard-charts-and-scroll-to-active-tab-panel)
- [`6fa3376` · 2026-11-30 — Clean unused CSS/i18n rules, fix download script bug, and translate R comments](#6fa3376-2026-11-30-clean-unused-cssi18n-rules-fix-download-script-bug-and-translate-r-comments)
- [`3e76088` · 2026-11-28 — Introduce BiOT assistant and fixed hero on phone](#3e76088-2026-11-28-introduce-biot-assistant-and-fixed-hero-on-phone)
- [`e8f8ed9` · 2026-11-27 — Open landing page with forest video intro](#e8f8ed9-2026-11-27-open-landing-page-with-forest-video-intro)
- [`e55eaf7` · 2026-11-27 — Add bot icon and entry notification nudge for dashboard assistant](#e55eaf7-2026-11-27-add-bot-icon-and-entry-notification-nudge-for-dashboard-assistant)
- [`70eaf9e` · 2026-11-26 — Simplify dashboard narrative copy](#70eaf9e-2026-11-26-simplify-dashboard-narrative-copy)
- [`fdbc9fc` · 2026-11-26 — Move regime-shift legends for migration matrices](#fdbc9fc-2026-11-26-move-regime-shift-legends-for-migration-matrices)
- [`a58ee1c` · 2026-11-26 — Balance card heights, streamline Model Evaluation, and animate CV table selection](#a58ee1c-2026-11-26-balance-card-heights-streamline-model-evaluation-and-animate-cv-table-selection)
- [`4418b65` · 2026-11-26 — Reorganize 2019-2027 & ASEAN tab, add roster modal, and link CV table to forecast plot](#4418b65-2026-11-26-reorganize-2019-2027--asean-tab-add-roster-modal-and-link-cv-table-to-forecast-plot)
- [`2e9039d` · 2026-11-26 — Rename 2023 panel CSV and remove remaining 2015 references](#2e9039d-2026-11-26-rename-2023-panel-csv-and-remove-remaining-2015-references)
- [`468e48a` · 2026-11-26 — Standardize 2019-2027 pipeline, upgrade PCA biplot quadrants, and add literature foundation](#468e48a-2026-11-26-standardize-2019-2027-pipeline-upgrade-pca-biplot-quadrants-and-add-literature-foundation)
- [`32bb661` · 2026-11-26 — Add 2027 multi-target Elastic Net projections](#32bb661-2026-11-26-add-2027-multi-target-elastic-net-projections)
- [`62ee948` · 2026-11-26 — Remove redundant legend hint text in dashboard](#62ee948-2026-11-26-remove-redundant-legend-hint-text-in-dashboard)
- [`c625c02` · 2026-11-26 — Enhance dashboard plot interactions and features](#c625c02-2026-11-26-enhance-dashboard-plot-interactions-and-features)
- [`3e0c68c` · 2026-11-26 — Expand explanations of analysis findings](#3e0c68c-2026-11-26-expand-explanations-of-analysis-findings)
- [`eff078c` · 2026-11-26 — Add continent map scopes with dynamic regime counts and stable topbar](#eff078c-2026-11-26-add-continent-map-scopes-with-dynamic-regime-counts-and-stable-topbar)
- [`49c8327` · 2026-11-26 — Rewrite README with dashboard guide and assistant instructions](#49c8327-2026-11-26-rewrite-readme-with-dashboard-guide-and-assistant-instructions)
- [`e055348` · 2026-11-26 — Align Indonesian and English country names to ISO 3166-1 (part 2)](#e055348-2026-11-26-align-indonesian-and-english-country-names-to-iso-3166-1-part-2)
- [`f6131e7` · 2026-11-26 — Simplify assistant welcome message](#f6131e7-2026-11-26-simplify-assistant-welcome-message)
- [`081cd2c` · 2026-11-26 — Align country names to ISO 3166-1, add Alpha-2 support, and polish assistant](#081cd2c-2026-11-26-align-country-names-to-iso-3166-1-add-alpha-2-support-and-polish-assistant)
- [`f57735a` · 2026-11-25 — Refine English brand tag text on dashboard](#f57735a-2026-11-25-refine-english-brand-tag-text-on-dashboard)
- [`9a1e38a` · 2026-11-25 — Refine brand tag text in dashboard header](#9a1e38a-2026-11-25-refine-brand-tag-text-in-dashboard-header)
- [`34d328f` · 2026-11-25 — Adjust assistant footer labels in dashboard/bot.js](#34d328f-2026-11-25-adjust-assistant-footer-labels-in-dashboardbotjs)
- [`79a6e1f` · 2026-11-25 — Add hybrid AI and typo-tolerant local data assistant with Cloudflare Worker proxy](#79a6e1f-2026-11-25-add-hybrid-ai-and-typo-tolerant-local-data-assistant-with-cloudflare-worker-proxy)
- [`edf27f4` · 2026-11-25 — Blend dashboard masthead gradient in light theme](#edf27f4-2026-11-25-blend-dashboard-masthead-gradient-in-light-theme)
- [`31842ad` · 2026-11-25 — Simplify landing page eyebrow and footer text](#31842ad-2026-11-25-simplify-landing-page-eyebrow-and-footer-text)
- [`3db6f34` · 2026-11-25 — Unify favicon and synchronize dashboard/landing updates](#3db6f34-2026-11-25-unify-favicon-and-synchronize-dashboardlanding-updates)
- [`cc91510` · 2026-11-25 — Launch Biomass Paradox landing page, visual assets, and data assistant](#cc91510-2026-11-25-launch-biomass-paradox-landing-page-visual-assets-and-data-assistant)
- [`6c8ade4` · 2026-11-25 — Redesign energy dashboard and fix table and matrix interactions](#6c8ade4-2026-11-25-redesign-energy-dashboard-and-fix-table-and-matrix-interactions)
- [`462e15e` · 2026-11-25 — Improve country hover outline contrast in both map themes](#462e15e-2026-11-25-improve-country-hover-outline-contrast-in-both-map-themes)
- [`702de03` · 2026-11-25 — Add transition pathways, clean predictions, and dashboard selection improvements](#702de03-2026-11-25-add-transition-pathways-clean-predictions-and-dashboard-selection-improvements)
- [`37529e5` · 2026-11-24 — Redesign energy dashboard and correct interactive country boundaries](#37529e5-2026-11-24-redesign-energy-dashboard-and-correct-interactive-country-boundaries)
- [`166b3bc` · 2026-11-24 — Standardize English filenames, dashboard scripts, and bilingual documentation](#166b3bc-2026-11-24-standardize-english-filenames-dashboard-scripts-and-bilingual-documentation)
- [`45ab277` · 2026-11-24 — Revert filename and documentation standardization commit](#45ab277-2026-11-24-revert-filename-and-documentation-standardization-commit)
- [`373af91` · 2026-11-24 — Standardize filenames to English and clean up dashboard and script text](#373af91-2026-11-24-standardize-filenames-to-english-and-clean-up-dashboard-and-script-text)
- [`07480e3` · 2026-11-24 — Rewrite README and add Indonesian README](#07480e3-2026-11-24-rewrite-readme-and-add-indonesian-readme)
- [`c9ec5f4` · 2026-11-24 — Fix root landing redirect page](#c9ec5f4-2026-11-24-fix-root-landing-redirect-page)
- [`42e0dd3` · 2026-11-24 — Upload clean energy transition analysis and interactive dashboard](#42e0dd3-2026-11-24-upload-clean-energy-transition-analysis-and-interactive-dashboard)

## 2027-01-02: Ignore the Wrangler cache

Git now ignores `.wrangler/`. `wrangler deploy` creates it in `worker/` and it holds Cloudflare account details, so it must never be committed. It has never been in the history of this repository.

### Changed files (3)

- `A` `.gitignore` — ignores `.wrangler/`
- `M` `docs/CHANGELOG.id.md` — this entry in Indonesian, and the hash of the previous one
- `M` `docs/CHANGELOG.md` — this entry, and the hash of the previous one

## `d28d0fc` (2027-01-02): The assistant uses Gemini only

The backup AI service is removed because it is not used. BiOT now uses Google Gemini only, and still answers from the data of the site when Gemini cannot be reached.

### What changed

- **Worker (`worker/worker.js`, `worker/wrangler.toml`):** the code and settings of the backup service are gone. The oldest Gemini fallback is replaced by `gemini-3.8-flash`. The Worker has to be deployed again before this applies.
- **Display (`dashboard/bot.js`):** the note below an answer names Gemini only.

### Changed files (9)

- `M` `README.md` — names Gemini only
- `M` `dashboard/bot.js` — names Gemini as the source of an answer
- `M` `dashboard/index.html` — loads the new assistant file
- `M` `docs/CHANGELOG.id.md` — this entry, and the hash of the previous one
- `M` `docs/CHANGELOG.md` — this entry, and the hash of the previous one
- `M` `docs/README.id.md` — names Gemini only
- `M` `index.html` — loads the new assistant file
- `M` `worker/worker.js` — asks Gemini only
- `M` `worker/wrangler.toml` — settings of the removed service are gone

## `61fe863` (2027-01-02): Hide the grey scrollbar

The grey scrollbar at the right edge of the page is gone. Pages still scroll with the mouse wheel, touch and the keyboard.

### What changed

- **Page and panels (`dashboard/index.html`):** the scrollbar of the page and of every panel that scrolls up and down is hidden.
- **Wide tables (`dashboard/index.html`):** areas that scroll sideways keep a thin bar without arrows, so a mouse user can see that there is more.

### Changed files (4)

- `M` `dashboard/index.html` — hides the scrollbars
- `M` `docs/CHANGELOG.id.md` — this entry, and the hash of the previous one
- `M` `docs/CHANGELOG.md` — this entry, and the hash of the previous one
- `M` `index.html` — hides the scrollbars

## `9555fe3` (2027-01-01): Check the site before it is published

GitHub now opens the site before publishing it. When something is broken, the publish step does not run and the live site stays as it was.

### What changed

- **Site check (`tests/check_site.py`):** opens the pages at desktop and phone width and clicks every tab. It stops on script errors, missing files, dead links inside the site, empty pages and sideways scrolling.
- **Workflow (`.github/workflows/pages.yml`):** publishing waits for the checks. Pull requests are checked and not published.

### Changed files (6)

- `A` `.github/workflows/pages.yml` — run the checks, then publish
- `M` `README.md` — list the site check
- `M` `docs/CHANGELOG.id.md` — this entry, and the hash of the previous one
- `M` `docs/CHANGELOG.md` — this entry, and the hash of the previous one
- `M` `docs/README.id.md` — list the site check
- `A` `tests/check_site.py` — open pages and tabs in Chrome and report what is broken

---

## `94d4d92` (2026-12-29): Draw the open tab first and tighten the assistant proxy

Switching the language redrew all seven tabs before the page answered, the opening film also started on slow connections, and the assistant proxy accepted requests that did not come from a website.

### What changed

- **Language switch (`dashboard/index.html`):** the open tab is drawn at once. The other tabs follow while the browser is idle, and choosing a tab draws only that one first, so searching in the page still finds their text.
- **Opening film (`index.html`):** it no longer starts by itself on 2G and 3G connections. The replay button still plays it.
- **Assistant proxy (`worker/worker.js`):** a question without an `Origin` header is refused. The worker has to be deployed again before this applies.

### Changed files (5)

- `M` `dashboard/index.html` — draw the open tab first
- `M` `index.html` — skip the film on slow connections
- `M` `worker/worker.js` — require an allowed origin
- `M` `docs/CHANGELOG.id.md` — this entry in Indonesian, and the hash of the previous one
- `M` `docs/CHANGELOG.md` — this entry, and the hash of the previous one

---

## `f7ec58e` (2026-12-18): Share dashboard data and reduce intro video size

The dashboard and BiOT share a single request. The script backup still works when JSON is unavailable.

### What changed

- **`dashboard/index.html`** Contain the KMO table on small screens and reserve room during loading.

### Changed files (8)

- `M` `dashboard/bot.js` — Reuse the page data when the assistant opens.
- `M` `dashboard/index.html` — Contain the KMO table on small screens and reserve room during loading.
- `A` `dashboard/load-data.js` — Share one request with a script fallback.
- `M` `index.html` — Load the shared data helper on the landing page.
- `M` `media/forest-intro-mobile.mp4` — Re-encode the intro at its original resolution and frame rate.
- `M` `media/forest-intro.mp4` — Re-encode the intro at its original resolution and frame rate.
- `M` `docs/CHANGELOG.md` — Record the changes and link the previous commit.
- `M` `docs/CHANGELOG.id.md` — Record the changes and link the previous commit.

## `e9303bf` (2026-12-16): Manage files location

Grouped documentation (`README.id.md`, changelogs, and bilingual data dictionaries) into `docs/`, analysis R/Rmd scripts into `analysis/`, and `forest-intro.js` into `dashboard/`, updating all relative script and HTML paths.

<details><summary>Changed files (13)</summary>

- `M` `README.md` — Updated relative links and repository structure
- `R` `download_sdg_data.R` -> `analysis/download_sdg_data.R` — Moved from `download_sdg_data.R` to `analysis/download_sdg_data.R`
- `R` `sdg_energy_transition_analysis.R` -> `analysis/sdg_energy_transition_analysis.R` — Moved from `sdg_energy_transition_analysis.R` to `analysis/sdg_energy_transition_analysis.R`
- `R` `sdg_energy_transition_analysis.Rmd` -> `analysis/sdg_energy_transition_analysis.Rmd` — Moved from `sdg_energy_transition_analysis.Rmd` to `analysis/sdg_energy_transition_analysis.Rmd`
- `R` `forest-intro.js` -> `dashboard/forest-intro.js` — Moved from `forest-intro.js` to `dashboard/forest-intro.js`
- `R` `CHANGELOG.id.md` -> `docs/CHANGELOG.id.md` — Moved from `CHANGELOG.id.md` to `docs/CHANGELOG.id.md`
- `M` `docs/CHANGELOG.id.md` — Backfilled previous commit hash and recorded file reorganization
- `R` `CHANGELOG.md` -> `docs/CHANGELOG.md` — Moved from `CHANGELOG.md` to `docs/CHANGELOG.md`
- `M` `docs/CHANGELOG.md` — Backfilled previous commit hash and recorded file reorganization
- `R` `data/DATA_DICTIONARY.id.md` -> `docs/DATA_DICTIONARY.id.md` — Moved from `data/DATA_DICTIONARY.id.md` to `docs/DATA_DICTIONARY.id.md`
- `R` `data/DATA_DICTIONARY.md` -> `docs/DATA_DICTIONARY.md` — Moved from `data/DATA_DICTIONARY.md` to `docs/DATA_DICTIONARY.md`
- `R` `README.id.md` -> `docs/README.id.md` — Moved from `README.id.md` to `docs/README.id.md`
- `M` `index.html` — Updated asset and document paths to match the new locations

</details>

---

## `f80390c` (2026-12-16): Add R Markdown report, bilingual data dictionaries, justified card copy, and fit-content control bars

Added a reproducible R Markdown analysis report (`sdg_energy_transition_analysis.Rmd`) alongside full English and Indonesian data dictionaries linked from both READMEs, and tightened dashboard and landing-page typography and control-bar sizing so copy fills cards edge-to-edge and compact control bars hug their controls.

### What changed

- **Reproducible R Markdown report (`sdg_energy_transition_analysis.Rmd`):** mirrors Stages 1 to 5C of `sdg_energy_transition_analysis.R` (`seed = 2026`, `B = 500`), regenerating all 18 CSV tables in `output/tables/` and 6 PNG figures in `output/figures/` with exact cell-by-cell numerical parity.
- **Bilingual data dictionaries (`data/DATA_DICTIONARY.md`, `data/DATA_DICTIONARY.id.md`):** document every column across the 2019 and 2023 raw panels, `iso3166_country_names.csv`, and all 18 analysis output tables, with cross-links in `README.md` and `README.id.md`.
- **Justified copy and fit-content control boxes (`dashboard/index.html`, `index.html`):** removed narrow `max-width` caps on dashboard hero, `.ov-lead`, `.card-head p`, `.ov-guide`, and landing-page text blocks, applied `text-align: justify` across narrative card copy, and switched `.control-bar` (and `.state-box`) to `width: fit-content; max-width: 100%` so compact filter bars no longer leave wide trailing space (while preserving full-width grid controls on mobile).

<details><summary>Changed files (9)</summary>

- `A` `data/DATA_DICTIONARY.id.md` — Complete Indonesian data dictionary for raw panels, country lookup, and all 18 output tables
- `A` `data/DATA_DICTIONARY.md` — Complete English data dictionary for raw panels, country lookup, and all 18 output tables
- `A` `sdg_energy_transition_analysis.Rmd` — Reproducible R Markdown report covering Stages 1 to 5C (`seed = 2026`)
- `M` `CHANGELOG.id.md` — Backfilled `ef7c66b` and recorded this entry in Indonesian
- `M` `CHANGELOG.md` — Backfilled `ef7c66b` and recorded this entry in English
- `M` `README.id.md` — Linked `data/DATA_DICTIONARY.id.md`, listed the `.Rmd` and dictionaries, and added the `rmarkdown::render` command
- `M` `README.md` — Linked `data/DATA_DICTIONARY.md`, listed the `.Rmd` and dictionaries, and added the `rmarkdown::render` command
- `M` `dashboard/index.html` — Justified narrative card copy across full card width and sized `.control-bar` and `.state-box` to fit their contents
- `M` `index.html` — Justified narrative copy across landing-page hero, section heads, panels, closing CTA, and footer

</details>

---

## `ef7c66b` (2026-12-14): Add MIT License

Added an MIT License for the code, so others may reuse it as long as the copyright notice stays with it. Both READMEs now have a License section, which also says that data, images, and libraries from other sources keep their own terms.

### Changed files (5)

- `A` `LICENSE` — MIT License text with the copyright holders
- `M` `README.md` — Added the License section and listed `LICENSE` in the repository structure
- `M` `README.id.md` — Same changes in Indonesian
- `M` `CHANGELOG.md` — Backfilled the previous commit hash and added this entry
- `M` `CHANGELOG.id.md` — Same changes in Indonesian

---

## `08afbc8` (2026-12-13): Fold the map filters behind an arrow

The control bar above the Regime Map can now be folded so the map gets more room. An arrow sits at the left of the bar; folded, the bar shrinks to one **Country filters** button with the arrow pointing right, and open it looks as before.

### What changed

- **Fold button (`dashboard/index.html`):** a double-chevron button at the start of the Regime Map control bar toggles the `is-folded` class and `aria-expanded`; folded, the four fields are hidden, the bar shrinks to the button and the label "Country filters" / "Filter negara" shows; open, the label is read out but not shown and the arrow turns to point left. The bar starts open, the turn respects reduced motion, and on phones the button takes its own row.
- **Guides (`README.md`, `README.id.md`):** the Regime Map row explains the fold button.

### Changed files (5)

- `M` `CHANGELOG.id.md` — Recorded this change and the previous commit hash in Indonesian.
- `M` `CHANGELOG.md` — Recorded this change and the previous commit hash.
- `M` `README.id.md` — Described the fold button in the Peta Rezim row.
- `M` `README.md` — Described the fold button in the Regime Map row.
- `M` `dashboard/index.html` — Added the fold button, its styles, its ID/EN label and its click handler.

## `1153666` (2026-12-13): Remove unused colour variables from the landing page

An audit for unused code found three colour variables on the landing page that no rule reads. The page looks the same.

### What changed

- **Landing page (`index.html`):** removed `--forest-2`, `--cream` and `--cream-muted`; `--forest` stays because the page photo uses it as its fallback colour.

### Changed files (3)

- `M` `CHANGELOG.id.md` — Recorded this cleanup and the previous commit hash in Indonesian.
- `M` `CHANGELOG.md` — Recorded this cleanup and the previous commit hash.
- `M` `index.html` — Removed the unused --forest-2, --cream and --cream-muted variables.

## `ec2dfa8` (2026-12-13): SDG goal cards, an always-open tab rail with animated icons, and dark mode by default

The SDG icons now open a card about each goal, the tab rail stays open with icons drawn for this project that move when chosen, and both pages start in dark mode.

### What changed

- **SDG goal cards (`dashboard/index.html`):** the SDG 7 and SDG 13 icons are buttons. Each opens a card in front of the page with the goal's aim, the indicators this dashboard takes from it (five for SDG 7, CO2 per capita for SDG 13), one sentence on what they show here with medians read from `dashboard_data.json`, and a button to the **Biomass Paradox** tab. The card closes with **×**, `Esc` or a click outside, keeps keyboard focus inside while open and returns it to the icon.
- **Always-open rail (`dashboard/index.html`):** the **Tab / Tabs** toggle and the fit check are gone. The rail is always on the right from 641 px and the page leaves room for it; on phones it becomes a bar along the bottom and the language pill, theme button and CSV stay in the top bar (the project name is read out but not shown). The rail moved out of the top bar, whose backdrop blur would otherwise position it.
- **New tab icons and their moves (`dashboard/index.html`):** a sprout, a pin, a cooking flame, linked cluster nodes, an hourglass, a data drum and a flag, each with its own short animation when its tab is chosen (grow, drop, flicker, orbit, flip, squash, wave); reduced motion turns them off.
- **Dark by default (`dashboard/index.html`, `index.html`):** the colour-scheme meta starts as `dark`; the theme button stores the explicit choice and no longer follows the system setting.
- **READMEs (`README.md`, `README.id.md`):** describe the goal cards, the rail and its icons, and the default theme.

### Changed files (6)

- `M` `CHANGELOG.id.md` — Added this entry and the hash of the previous commit.
- `M` `CHANGELOG.md` — Added this entry and the hash of the previous commit.
- `M` `README.id.md` — Updated the Indonesian reading guide.
- `M` `README.md` — Updated the reading guide.
- `M` `dashboard/index.html` — SDG cards, always-open rail, new icons and animations, dark default.
- `M` `index.html` — Dark default theme.

## `a5bef86` (2026-12-13): Neumorphic surfaces, a tab sidebar, map panning, and Overview and Conclusion tabs

Both pages now show one whole forest photo fixed behind every section (no gradients; a light dim in dark mode, a thin white wash in light mode) with translucent neumorphic panels that blur only what is behind them, the top bar follows the theme, the landing page keeps its only dashboard link at the bottom, and the dashboard gains an **Overview** tab, a **Conclusion** tab, a tab sidebar and map panning.

### What changed

- **One photo, one wash (`dashboard/index.html`, `index.html`):** following a reference Febri shared, both pages fix one whole forest photo behind every section and lay one flat wash over it: `rgba(242, 245, 239, 0.7)` in light mode, `rgba(6, 14, 10, 0.55)` in dark mode. The hero scrim, the fade under the landing hero, the dashboard masthead band and the section veils are gone. Only panels blur the photo (`backdrop-filter`); sections are transparent.
- **Neumorphic panels (`dashboard/index.html`, `index.html`):** cards, the control bar, regime cards, tables, KPI readouts and the landing panels are translucent sage (light) or moss (dark) with a thin light rim, raised with a soft light top-left and dark bottom-right shadow (lighter than before in light mode); fields, KPI readouts, the map stage and chosen options are pressed in. Form fields keep a thin rim and chosen pills, chips and legend buttons also get an ink rim and heavier text, so their state does not depend on the shadow. Text that sits straight on the washed photo uses a darker (light) or lighter (dark) secondary colour.
- **Top bar follows the theme (`dashboard/index.html`, `index.html`):** the dashboard top bar and the landing navigation use the page material in both themes instead of the dark forest band; only the hero stays dark. The language pill and theme button are raised from it and the chosen language is pressed in. This also removes the white smudges on **ID / EN** in light mode, which came from light-theme shadow tokens resolving inside the old dark band.
- **Tabs in the top bar or a sidebar (`dashboard/index.html`):** a script checks whether the seven tabs fit on the top bar's one row (the bar now uses the full width). If they do, they sit there; if not, `html.tabs-side` turns the same tablist into a floating glass rail on the right with a **Tab / Tabs** toggle; each tab shows an icon over a short label, and the chosen one is tinted leaf green with a rim. From 1024 px the sidebar docks beside the content and is open on load; below that it opens over the content, starts closed and closes after a pick or `Esc`. Opening lets the tabs pop up one by one (`tab-rise`, 70 ms apart, with a short raised moment) and closing plays it backwards; reduced motion skips both. Arrow keys work in both orientations. On phones the language pill, theme button and CSV move into the sidebar, so the sticky bar is one row. BiOT moves left of the docked sidebar.
- **Map panning (`dashboard/index.html`):** **+**, **−** and **↺** buttons zoom the world map around its centre and return to the chosen extent. While zoomed in, dragging the map moves it (mouse, pen or one finger), the view stays inside the world box, and a drag never selects the country it ends on. Touch keeps scrolling the page until the map is zoomed.
- **Landing page layout (`index.html`):** the canopy photo moved out of the hero into the fixed page photo, the hero text follows the theme, and the closing band became a translucent panel.
- **Landing page link at the bottom (`index.html`):** the hero no longer has the **Buka peta 189 negara** button; the only link to the dashboard is the one in the closing section.
- **Readable regime text (`dashboard/index.html`, `index.html`):** the light-mode R1 and R3 text tones darkened (`#9A4508`, `#036B4D`) to keep at least 4.5:1 on the sage surface.
- **Overview and Conclusion tabs (`dashboard/index.html`):** **Ringkasan / Overview** opens first and covers the question, the six indicators, the analysis in four steps, the four regimes with their medians, and a guide with a button for every other tab. **Kesimpulan / Conclusion** comes last with five findings, the policy priority per regime (the same text as the regime cards) and four limits from the README. Every number in both tabs is computed from `dashboard_data.json` when the page renders.
- **BiOT (`dashboard/bot.js`):** the greeting, chat panel, messages, chips and input use the same neumorphic material. The cache marker moved to `bot.js?v=7`.
- **READMEs (`README.md`, `README.id.md`):** describe the bottom-only dashboard link, the surface style, the top bar and sidebar, map panning and the two new tabs.

### Changed files (7)

- `M` `CHANGELOG.id.md` — Added this entry and the hash of the previous commit.
- `M` `CHANGELOG.md` — Added this entry and the hash of the previous commit.
- `M` `README.id.md` — Updated the Indonesian reading guide and tab table.
- `M` `README.md` — Updated the reading guide and tab table.
- `M` `dashboard/bot.js` — Restyled the assistant with the neumorphic material.
- `M` `dashboard/index.html` — Fixed photo and wash, translucent neumorphic panels, theme-following top bar, tab rail, map panning, Overview and Conclusion tabs.
- `M` `index.html` — Fixed photo and wash without gradients, translucent neumorphic panels and navigation, dashboard button removed from the hero.

## `5e12fe2` (2026-12-13): Show SDG icons and align dashboard tabs with the language switch

The dashboard shows the SDG 7 and 13 icons next to the project name. The five tabs now fit beside the language switch from 1024 pixels up, leaving more room for the map and charts.

### What changed

- **Navigation (`dashboard/index.html`)** adjusts tab spacing and shortens the CSV label as space narrows. Screen readers retain the full download label.
- **Goal icons (`dashboard/img/`)** use local SVG files from UN Indonesia with alternative text and tooltips in the selected language.

### Changed files (7)

- `M` `CHANGELOG.id.md` — Updated the Indonesian navigation history.
- `M` `CHANGELOG.md` — Recorded the new layout and added the previous commit hash.
- `M` `README.id.md` — Updated the Indonesian navigation instructions.
- `M` `README.md` — Described the tab positions and shorter download labels.
- `A` `dashboard/img/sdg-13.svg` — Added the Climate Action icon.
- `A` `dashboard/img/sdg-7.svg` — Added the Affordable and Clean Energy icon.
- `M` `dashboard/index.html` — Aligned the tabs and localized the icon descriptions.

## `b195e12` (2026-12-12): Keep the forest photo behind every view and move the tabs into the top bar

The forest canopy photo now stays fixed behind the whole dashboard under a light or dark veil, instead of showing only in the header band, and the five view tabs sit in the top bar beside the language and theme switch, so the dashboard has one sticky header instead of two.

### What changed

- **Fixed background (`dashboard/index.html`):** `body::before` paints `forest-canopy-1280.webp` (`1920` above 1280 px) with `position: fixed`, and the mist layer moved out of the masthead and is fixed to the top 60% of the viewport, so the photo and the mist stay in place while the page scrolls. The mist sits above the veils and below the content (the content layers get `z-index: 1`), fades toward the bottom of the screen with a mask, keeps the same opacity while scrolling, and now shows on every view. Its drift speed (`54s`) and opacity (`0.55`, `0.32` on phones) now match the landing page hero.
- **One photo, two veils (`dashboard/index.html`):** the masthead no longer carries its own photo (`.mast-photo` removed), which had scrolled over the fixed copy. Its background is now a dark veil (78%) over the fixed photo that fades into the page veil. `main` carries a full-width `--veil` (88% light, 84% dark) through a `border-image`, so text keeps its contrast and the fixed tooltip and modal are not clipped. The body no longer paints its own background, the cards stay solid, and the unused `--page-bg` token is removed.
- **Tabs in the top bar (`dashboard/index.html`):** the tablist moved from its own `.nav-bar` into `.topbar`, between the brand and the language pill. From 1340 px everything sits on one row (the `SDG 7 · 13` tag hides there); below that the tabs take a second row inside the same sticky header. On phones the header boxes use `display: contents`, so the brand and language rows scroll away and only the tab row stays pinned, as before.
- **Sticky offsets (`dashboard/index.html`):** the script measures the whole header (or the tab row on phones) for `--nav-height`, which positions the control bar and the scroll target when a tab is opened. `--stick-top` and `--utility-height` are removed.
- **Opening film once per tab (`index.html`):** the boot script stores `bp-film-seen` in `sessionStorage`, so the forest film plays on the first visit in a browser tab and not again when you come back from the dashboard. **Replay animation** still plays it on demand.
- **READMEs (`README.md`, `README.id.md`):** the dashboard guide mentions where the tabs are now and that the photo stays behind every view, and the landing guide says the film plays once per tab.

### Changed files (6)

- `M` `CHANGELOG.id.md` — Add this entry and backfill hash `b93f578` for the previous commit.
- `M` `CHANGELOG.md` — Add this entry and backfill hash `b93f578` for the previous commit.
- `M` `README.id.md` — Describe the tabs in the top bar, the fixed forest background and the once-per-tab film.
- `M` `README.md` — Describe the tabs in the top bar, the fixed forest background and the once-per-tab film.
- `M` `dashboard/index.html` — Fixed forest photo and mist, a hero veil instead of a second photo, a page veil on `main`, tabs moved into the top bar, and sticky offsets measured from the new header.
- `M` `index.html` — Play the opening film only on the first visit in a browser tab.

## `b93f578` (2026-12-12): Show transition errors against the fixed regime map

Agreement with 2023 labels includes stable countries. The shift table makes the three missed changes visible.

### What changed

- **Method (`sdg_energy_transition_analysis.R`)** Cross predicted and observed changes using held-out indicator predictions.
- **Interpretation (`dashboard/index.html`)** Attach margins to the seven projections and flag the two closest boundaries.

<details><summary>Changed files (9)</summary>

- `M` `CHANGELOG.id.md` — Record this revision and link the preceding commit.
- `M` `CHANGELOG.md` — Record this revision and link the preceding commit.
- `M` `README.id.md` — Cross predicted and observed changes using held-out indicator predictions. Attach margins to the seven projections and flag the two closest boundaries.
- `M` `README.md` — Cross predicted and observed changes using held-out indicator predictions. Attach margins to the seven projections and flag the two closest boundaries.
- `M` `dashboard/data/dashboard_data.js` — Cross predicted and observed changes using held-out indicator predictions.
- `M` `dashboard/data/dashboard_data.json` — Cross predicted and observed changes using held-out indicator predictions.
- `M` `dashboard/index.html` — Attach margins to the seven projections and flag the two closest boundaries.
- `A` `output/tables/table_16b_transition_check.csv` — Cross predicted and observed changes using held-out indicator predictions.
- `M` `sdg_energy_transition_analysis.R` — Cross predicted and observed changes using held-out indicator predictions.

</details>

## `68b575b` (2026-12-09): Add 189 Wikimedia Commons landmark photos and credits for country spotlight

Added free-licensed Wikimedia Commons landmark photographs for all 189 analysed countries in the regime map spotlight card, replacing the fallback polygon silhouettes with real 640 × 400 WebP photos and linked attribution.

### What changed

- **Landmark photographs (`dashboard/img/landmarks/*.webp`):** added 189 resized and cropped WebP photos (`640 × 400`, all under 80 KB; total 9.13 MB) matching every landmark in `dashboard/data/landmarks.js` under CC0, CC BY, CC BY-SA, or Public domain licences.
- **Photo manifest & inline credits (`dashboard/data/landmark_photos.js`):** populated `window.LANDMARK_PHOTOS` with all 189 ISO3 entries (`file`, `author`, `license`, `source`) so the spotlight card renders the photo and links `Photo: author (licence)` directly to Wikimedia Commons.
- **Attribution register (`dashboard/img/landmarks/CREDITS.md`):** added a complete 189-row attribution table listing country, landmark, file, author, licence, resized/cropped modification notice, and source URL.

<details><summary>Changed files (193)</summary>

- `M` `CHANGELOG.md` — Backfilled `b4d7d0b` commit hash and added this entry
- `M` `CHANGELOG.id.md` — Backfilled `b4d7d0b` commit hash and added this entry (Indonesian)
- `M` `dashboard/data/landmark_photos.js` — Populated `window.LANDMARK_PHOTOS` with all 189 country entries (file, author, licence, Wikimedia Commons source URL)
- `A` `dashboard/img/landmarks/CREDITS.md` — Full attribution table for all 189 landmark photos, noting resized/cropped modifications for CC BY-SA compliance
- `A` `dashboard/img/landmarks/afg.webp` — Band-e-Amir lakes (Afghanistan, Public domain)
- `A` `dashboard/img/landmarks/ago.webp` — Kalandula Falls (Angola, CC0)
- `A` `dashboard/img/landmarks/alb.webp` — Berat old town (Albania, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/are.webp` — Burj Khalifa (United Arab Emirates, CC BY 2.0)
- `A` `dashboard/img/landmarks/arg.webp` — Iguazú Falls (Argentina, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/arm.webp` — Mount Ararat and Khor Virap (Armenia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/atg.webp` — Nelson's Dockyard (Antigua and Barbuda, CC BY 2.0)
- `A` `dashboard/img/landmarks/aus.webp` — Sydney Opera House (Australia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/aut.webp` — Schönbrunn Palace (Austria, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/aze.webp` — Flame Towers, Baku (Azerbaijan, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/bdi.webp` — Lake Tanganyika (Burundi, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/bel.webp` — Atomium (Belgium, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/ben.webp` — Ganvié stilt village (Benin, CC BY 2.0)
- `A` `dashboard/img/landmarks/bfa.webp` — Sindou Peaks (Burkina Faso, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/bgd.webp` — Sundarbans (Bangladesh, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/bgr.webp` — Rila Monastery (Bulgaria, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/bhr.webp` — Bahrain Fort (Qal'at al-Bahrain) (Bahrain, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/bhs.webp` — Exuma Cays (Bahamas, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/bih.webp` — Stari Most, Mostar (Bosnia and Herzegovina, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/blr.webp` — Mir Castle (Belarus, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/blz.webp` — Great Blue Hole (Belize, CC BY 2.0)
- `A` `dashboard/img/landmarks/bol.webp` — Salar de Uyuni (Bolivia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/bra.webp` — Christ the Redeemer (Brazil, CC0)
- `A` `dashboard/img/landmarks/brb.webp` — Bridgetown and its Garrison (Barbados, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/brn.webp` — Sultan Omar Ali Saifuddien Mosque (Brunei Darussalam, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/btn.webp` — Paro Taktsang (Tiger's Nest) (Bhutan, CC BY 2.0)
- `A` `dashboard/img/landmarks/bwa.webp` — Okavango Delta (Botswana, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/caf.webp` — Boali Falls (Central African Republic, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/can.webp` — Niagara Falls (Canada, CC0)
- `A` `dashboard/img/landmarks/che.webp` — Matterhorn (Switzerland, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/chl.webp` — Moai of Rapa Nui (Easter Island) (Chile, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/chn.webp` — Great Wall (China, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/civ.webp` — Basilica of Our Lady of Peace (Côte d'Ivoire, CC0)
- `A` `dashboard/img/landmarks/cmr.webp` — Mount Cameroon (Cameroon, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/cod.webp` — Virunga National Park (Congo, Democratic Republic of the, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/cog.webp` — Odzala-Kokoua National Park (Congo, CC BY 4.0)
- `A` `dashboard/img/landmarks/col.webp` — Cartagena walled city (Colombia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/com.webp` — Mount Karthala (Comoros, CC BY 2.0)
- `A` `dashboard/img/landmarks/cpv.webp` — Pico do Fogo (Cabo Verde, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/cri.webp` — Arenal Volcano (Costa Rica, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/cub.webp` — Old Havana (Cuba, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/cyp.webp` — Petra tou Romiou (Cyprus, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/cze.webp` — Charles Bridge, Prague (Czechia, CC BY 2.0)
- `A` `dashboard/img/landmarks/deu.webp` — Brandenburg Gate (Germany, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/dji.webp` — Lake Assal (Djibouti, Public domain)
- `A` `dashboard/img/landmarks/dma.webp` — Boiling Lake (Dominica, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/dnk.webp` — Nyhavn, Copenhagen (Denmark, CC BY 4.0)
- `A` `dashboard/img/landmarks/dom.webp` — Colonial City of Santo Domingo (Dominican Republic, CC0)
- `A` `dashboard/img/landmarks/dza.webp` — Tassili n'Ajjer (Algeria, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/ecu.webp` — Galápagos Islands (Ecuador, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/egy.webp` — Pyramids of Giza (Egypt, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/eri.webp` — Asmara modernist city (Eritrea, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/esp.webp` — Sagrada Família (Spain, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/est.webp` — Tallinn Old Town (Estonia, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/eth.webp` — Rock-hewn churches of Lalibela (Ethiopia, CC BY 3.0)
- `A` `dashboard/img/landmarks/fin.webp` — Suomenlinna (Finland, Public domain)
- `A` `dashboard/img/landmarks/fji.webp` — Mamanuca Islands (Fiji, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/fra.webp` — Eiffel Tower (France, CC BY 2.0)
- `A` `dashboard/img/landmarks/fsm.webp` — Nan Madol (Micronesia, Federated States of, Public domain)
- `A` `dashboard/img/landmarks/gab.webp` — Lopé National Park (Gabon, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/gbr.webp` — Big Ben and the Palace of Westminster (United Kingdom, CC0)
- `A` `dashboard/img/landmarks/geo.webp` — Gergeti Trinity Church (Georgia, CC BY 4.0)
- `A` `dashboard/img/landmarks/gha.webp` — Cape Coast Castle (Ghana, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/gin.webp` — Mount Nimba (Guinea, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/gmb.webp` — Kunta Kinteh Island (Gambia, CC BY-SA 1.0)
- `A` `dashboard/img/landmarks/gnb.webp` — Bijagós Archipelago (Guinea-Bissau, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/gnq.webp` — Pico Basilé (Equatorial Guinea, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/grc.webp` — Acropolis of Athens (Greece, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/grd.webp` — Grand Anse Beach (Grenada, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/gtm.webp` — Tikal (Guatemala, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/guy.webp` — Kaieteur Falls (Guyana, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/hnd.webp` — Copán (Honduras, CC BY 2.0)
- `A` `dashboard/img/landmarks/hrv.webp` — Plitvice Lakes (Croatia, CC BY 2.0)
- `A` `dashboard/img/landmarks/hti.webp` — Citadelle Laferrière (Haiti, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/hun.webp` — Hungarian Parliament Building (Hungary, CC BY 4.0)
- `A` `dashboard/img/landmarks/idn.webp` — Borobudur (Indonesia, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/ind.webp` — Taj Mahal (India, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/irl.webp` — Cliffs of Moher (Ireland, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/irn.webp` — Persepolis (Iran, Islamic Republic of, CC BY 4.0)
- `A` `dashboard/img/landmarks/irq.webp` — Ziggurat of Ur (Iraq, Public domain)
- `A` `dashboard/img/landmarks/isl.webp` — Gullfoss (Iceland, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/isr.webp` — Masada (Israel, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/ita.webp` — Colosseum (Italy, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/jam.webp` — Dunn's River Falls (Jamaica, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/jor.webp` — Petra (Jordan, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/jpn.webp` — Mount Fuji (Japan, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/kaz.webp` — Baiterek Tower, Astana (Kazakhstan, CC BY 2.0)
- `A` `dashboard/img/landmarks/ken.webp` — Maasai Mara (Kenya, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/kgz.webp` — Issyk-Kul (Kyrgyzstan, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/khm.webp` — Angkor Wat (Cambodia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/kir.webp` — Phoenix Islands Protected Area (Kiribati, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/kna.webp` — Brimstone Hill Fortress (Saint Kitts and Nevis, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/kor.webp` — Gyeongbokgung Palace (Korea, Republic of, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/kwt.webp` — Kuwait Towers (Kuwait, CC BY 4.0)
- `A` `dashboard/img/landmarks/lao.webp` — Pha That Luang (Lao People's Democratic Republic, CC0)
- `A` `dashboard/img/landmarks/lbn.webp` — Baalbek (Lebanon, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/lbr.webp` — Providence Island, Monrovia (Liberia, CC BY 3.0)
- `A` `dashboard/img/landmarks/lby.webp` — Leptis Magna (Libya, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/lca.webp` — The Pitons (Saint Lucia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/lka.webp` — Sigiriya (Sri Lanka, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/lso.webp` — Maletsunyane Falls (Lesotho, Public domain)
- `A` `dashboard/img/landmarks/ltu.webp` — Trakai Island Castle (Lithuania, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/lux.webp` — Bock Casemates (Luxembourg, Public domain)
- `A` `dashboard/img/landmarks/lva.webp` — Riga Old Town (Latvia, CC BY 2.0)
- `A` `dashboard/img/landmarks/mar.webp` — Hassan II Mosque (Morocco, CC BY 2.0)
- `A` `dashboard/img/landmarks/mda.webp` — Orheiul Vechi (Moldova, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/mdg.webp` — Avenue of the Baobabs (Madagascar, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/mdv.webp` — Coral atolls (Maldives, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/mex.webp` — Chichén Itzá (Mexico, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/mhl.webp` — Bikini Atoll (Marshall Islands, Public domain)
- `A` `dashboard/img/landmarks/mkd.webp` — Lake Ohrid (North Macedonia, CC BY 2.0)
- `A` `dashboard/img/landmarks/mli.webp` — Great Mosque of Djenné (Mali, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/mlt.webp` — Valletta (Malta, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/mmr.webp` — Shwedagon Pagoda (Myanmar, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/mne.webp` — Bay of Kotor (Montenegro, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/mng.webp` — Genghis Khan Equestrian Statue (Mongolia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/moz.webp` — Island of Mozambique (Mozambique, CC BY 2.0)
- `A` `dashboard/img/landmarks/mrt.webp` — Richat Structure (Mauritania, Public domain)
- `A` `dashboard/img/landmarks/mus.webp` — Le Morne Brabant (Mauritius, CC BY 2.0)
- `A` `dashboard/img/landmarks/mwi.webp` — Lake Malawi (Malawi, CC BY 2.0)
- `A` `dashboard/img/landmarks/mys.webp` — Petronas Twin Towers (Malaysia, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/nam.webp` — Sossusvlei dunes (Namibia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/ner.webp` — Agadez Grand Mosque (Niger, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/nga.webp` — Zuma Rock (Nigeria, CC BY 2.0)
- `A` `dashboard/img/landmarks/nic.webp` — Ometepe Island (Nicaragua, CC0)
- `A` `dashboard/img/landmarks/nld.webp` — Kinderdijk windmills (Netherlands, CC BY 3.0)
- `A` `dashboard/img/landmarks/nor.webp` — Geirangerfjord (Norway, CC BY-SA 2.5)
- `A` `dashboard/img/landmarks/npl.webp` — Mount Everest (Nepal, CC BY 2.0)
- `A` `dashboard/img/landmarks/nru.webp` — Anibare Bay (Nauru, CC BY 2.0)
- `A` `dashboard/img/landmarks/nzl.webp` — Milford Sound (New Zealand, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/omn.webp` — Sultan Qaboos Grand Mosque (Oman, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/pak.webp` — Badshahi Mosque (Pakistan, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/pan.webp` — Panama Canal (Panama, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/per.webp` — Machu Picchu (Peru, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/phl.webp` — Banaue Rice Terraces (Philippines, Public domain)
- `A` `dashboard/img/landmarks/plw.webp` — Rock Islands (Palau, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/png.webp` — Kokoda Track (Papua New Guinea, CC BY 2.0)
- `A` `dashboard/img/landmarks/pol.webp` — Wawel Castle (Poland, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/prk.webp` — Mount Paektu (Korea, Democratic People's Republic of, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/prt.webp` — Belém Tower (Portugal, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/pry.webp` — Itaipu Dam (Paraguay, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/qat.webp` — Museum of Islamic Art, Doha (Qatar, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/rou.webp` — Bran Castle (Romania, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/rus.webp` — Saint Basil's Cathedral (Russian Federation, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/rwa.webp` — Volcanoes National Park (Rwanda, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/sau.webp` — Hegra (Mada'in Salih) (Saudi Arabia, CC BY 2.0)
- `A` `dashboard/img/landmarks/sdn.webp` — Pyramids of Meroë (Sudan, Public domain)
- `A` `dashboard/img/landmarks/sen.webp` — Gorée Island (Senegal, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/sgp.webp` — Marina Bay Sands (Singapore, CC BY 4.0)
- `A` `dashboard/img/landmarks/slb.webp` — Marovo Lagoon (Solomon Islands, Public domain)
- `A` `dashboard/img/landmarks/sle.webp` — Tiwai Island (Sierra Leone, CC BY-SA 1.0)
- `A` `dashboard/img/landmarks/slv.webp` — Joya de Cerén (El Salvador, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/som.webp` — Laas Geel (Somalia, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/srb.webp` — Belgrade Fortress (Serbia, CC BY 4.0)
- `A` `dashboard/img/landmarks/ssd.webp` — Sudd wetland (South Sudan, CC BY 2.0)
- `A` `dashboard/img/landmarks/stp.webp` — Pico Cão Grande (Sao Tome and Principe, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/sur.webp` — Central Suriname Nature Reserve (Suriname, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/svk.webp` — Spiš Castle (Slovakia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/svn.webp` — Lake Bled (Slovenia, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/swe.webp` — Stockholm Gamla Stan (Sweden, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/swz.webp` — Sibebe Rock (Eswatini, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/syc.webp` — Vallée de Mai (Seychelles, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/syr.webp` — Palmyra (Syrian Arab Republic, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/tcd.webp` — Ennedi Plateau (Chad, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/tgo.webp` — Koutammakou (Togo, CC BY 2.0)
- `A` `dashboard/img/landmarks/tha.webp` — Wat Arun (Thailand, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/tjk.webp` — Pamir Mountains (Tajikistan, CC BY 3.0)
- `A` `dashboard/img/landmarks/tkm.webp` — Darvaza gas crater (Turkmenistan, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/tls.webp` — Cristo Rei of Dili (Timor-Leste, CC BY 4.0)
- `A` `dashboard/img/landmarks/ton.webp` — Ha'amonga 'a Maui (Tonga, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/tto.webp` — Pitch Lake (Trinidad and Tobago, Public domain)
- `A` `dashboard/img/landmarks/tun.webp` — Amphitheatre of El Jem (Tunisia, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/tur.webp` — Hagia Sophia (Türkiye, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/tuv.webp` — Funafuti Lagoon (Tuvalu, CC BY 2.0)
- `A` `dashboard/img/landmarks/tza.webp` — Mount Kilimanjaro (Tanzania, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/uga.webp` — Source of the Nile, Jinja (Uganda, CC BY 3.0)
- `A` `dashboard/img/landmarks/ukr.webp` — Saint Sophia Cathedral, Kyiv (Ukraine, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/ury.webp` — Colonia del Sacramento (Uruguay, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/usa.webp` — Statue of Liberty (United States, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/uzb.webp` — Registan, Samarkand (Uzbekistan, CC BY 2.0)
- `A` `dashboard/img/landmarks/vct.webp` — Tobago Cays (Saint Vincent and the Grenadines, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/ven.webp` — Angel Falls (Venezuela, Bolivarian Republic of, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/vnm.webp` — Ha Long Bay (Viet Nam, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/vut.webp` — Mount Yasur (Vanuatu, CC BY 2.5)
- `A` `dashboard/img/landmarks/wsm.webp` — To Sua Ocean Trench (Samoa, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/yem.webp` — Old Walled City of Shibam (Yemen, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/zaf.webp` — Table Mountain (South Africa, CC BY 2.0)
- `A` `dashboard/img/landmarks/zmb.webp` — Victoria Falls (Mosi-oa-Tunya) (Zambia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/zwe.webp` — Great Zimbabwe (Zimbabwe, CC BY-SA 2.0)

</details>

---

## `b4d7d0b` (2026-12-09): Country spotlight with landmark and zoom, audience line, mean and median labels

Clicking a country on the regime map now zooms to it and opens a spotlight card with a signature landmark, as on the flood dashboard. The same commit names who the dashboard is for, labels means and medians on the regime cards, flags the PAM medoid that K-Means places in another regime, translates the loading screen, and fills the empty space under the wood-chips photo on the landing page.

### What changed

- **Country spotlight (`dashboard/index.html`, `dashboard/data/landmarks.js`, `dashboard/data/landmark_photos.js`):** a click on a country, or a pick in **Find a country**, animates the map viewBox to the country (centre moves linearly, size on a log scale, 700 ms) and docks a card over the left of the map: landmark, short description, 2023 figures, and the regime path 2019 → 2023 → 2027*. **×**, `Esc`, or a new **Extent** zooms back out with the same animation, and the card slides away. Each of the 189 countries has one landmark in English and Indonesian. Until photos are added in `landmark_photos.js`, the card shows the country outline in its regime colour; small island states get a ring on the map and in the card. On phones the card sits below the map.
- **Audience line (`dashboard/index.html`):** a new line under the thesis names the users: researchers, students, journalists, and the public.
- **Mean and median labels (`dashboard/index.html`):** regime card rows now read `(mean)` or `(median)`. The R4 renewable share of 7.3% is a mean, while the Biomass Paradox plot guide quotes the 1.31% median; the cards no longer look like they contradict it.
- **PAM medoid note (`dashboard/index.html`):** when the PAM medoid of a group sits in another K-Means regime (Slovenia for R4, placed in R3 by K-Means), the card marks it with `*` and explains why.
- **Loading screen (`dashboard/index.html`):** `applyStaticText()` sets the page language, tab names, and the loading message before the data arrive, so English users no longer see Indonesian while the dashboard loads. The load-error hint is translated too.
- **Wood-chips panel (`index.html`):** the photo stretches to the height of the text beside it, so no blank space is left under it; phones keep the full-width photo.

### Changed files (8)

- `M` `CHANGELOG.md` — Backfilled the previous commit hash and added this entry
- `M` `CHANGELOG.id.md` — Backfilled the previous commit hash and added this entry (Indonesian)
- `M` `README.id.md` — Explains the country spotlight in the Peta Rezim row (Indonesian)
- `M` `README.md` — Explains the country spotlight in the Regime Map row
- `A` `dashboard/data/landmark_photos.js` — Empty photo list with the format for adding landmark photos and credits
- `A` `dashboard/data/landmarks.js` — One landmark and description per country, English and Indonesian
- `M` `dashboard/index.html` — Country spotlight and animated zoom, audience line, mean/median labels, medoid note, translated loading screen
- `M` `index.html` — Wood-chips photo fills the panel height

---

## `034d231` (2026-12-08): Green fade below the hero, timed BiOT greeting, leaf cursor

Replaced the grey band in the forest-to-page fade with green-hued stops, stopped the BiOT greeting from covering cards and the closing button, and added a leaf cursor.

### What changed

- **Fade (`index.html`):** a one-step blend from #0B1711 to #F5F3EA passed through flat grey; the fade now runs forest, moss, sage, lichen, page over 320px (220px on phones). In dark mode every stop resolves to the forest colour.
- **BiOT greeting (`dashboard/bot.js`, `index.html`, `dashboard/index.html`):** the bubble stayed open until closed by hand and covered content and the **Buka peta 189 negara** button; it now shows once per session for 9 seconds. Cache-bust bumped to `bot.js?v=6`.
- **Custom cursor (`index.html`, `dashboard/index.html`, `dashboard/bot.js`):** SVG data-URI cursor with a hover variant for links and buttons; text fields keep the text cursor and touch screens never show it.

### Changed files (5)

- `M` `CHANGELOG.md` — Backfilled the previous commit hash and added this entry
- `M` `CHANGELOG.id.md` — Backfilled the previous commit hash and added this entry (Indonesian)
- `M` `dashboard/bot.js` — Greeting auto-hides after 9 s; widget uses the custom pointer
- `M` `dashboard/index.html` — Leaf cursor, bot.js v=6
- `M` `index.html` — Green multi-stop fade, leaf cursor, bot.js v=6

---

## `9d23076` (2026-12-07): Standardize control pill, animated theme toggle, and detailed changelogs

Unified the language switcher and theme toggle inside a frosted `.control-pill` with an animated moon/sun button across both the landing page and dashboard, and overhauled the bilingual changelogs with clickable navigation and per-commit breakdowns.

### What changed

- **Unified control pill and theme toggle (`index.html`, `dashboard/index.html`):** Replaced the `.icon-btn` toggle with the circular `.theme-btn` inside `.control-pill` (matching `ind-flood-vuln`), adding `.theme-icons` SVG rotation/scale transitions, `.is-animating` ripple ring, and `prefers-reduced-motion` rules.
- **Theme state synchronization (`index.html`, `dashboard/index.html`):** Added `syncThemeState()` and a `matchMedia('(prefers-color-scheme: dark)')` listener so `document.documentElement.dataset.theme` and `aria-pressed` stay aligned with `meta[name="color-scheme"]` and `localStorage`.
- **Changelog overhaul (`CHANGELOG.md`, `CHANGELOG.id.md`):** Backfilled commit `6b8e71d`, added clickable `## Contents` / `## Daftar Isi` anchors, narrative overviews, `What changed` / `Ringkasan perubahan` bullets, and annotated `A`/`M`/`D`/`R` file lists.

### Changed files (4)

- `M` `CHANGELOG.id.md` — Overhauled Indonesian changelog with ToC, backfilled hash, and annotated file history
- `M` `CHANGELOG.md` — Overhauled English changelog with ToC, backfilled hash, and annotated file history
- `M` `dashboard/index.html` — Wrapped ID/EN switcher and animated circular theme button in .control-pill with syncThemeState()
- `M` `index.html` — Wrapped landing-page ID/EN switcher and animated theme toggle in .control-pill with syncThemeState()

## `6b8e71d` (2026-12-06): Add bilingual per-commit changelogs and link from READMEs

Introduced initial commit-by-commit changelogs in English and Indonesian covering all 38 prior commits and linked them from both README files.

### What changed

- **Bilingual changelogs (`CHANGELOG.md`, `CHANGELOG.id.md`):** Documented commit history from initial upload `42e0dd3` through `8aeef68` with status legends and modified file lists.
- **Documentation links (`README.md`, `README.id.md`):** Added changelog references in the repository structure and overview sections.

### Changed files (4)

- `A` `CHANGELOG.id.md` — Added Indonesian per-commit changelog
- `A` `CHANGELOG.md` — Added English per-commit changelog
- `M` `README.id.md` — Added changelog links to Indonesian README
- `M` `README.md` — Added changelog links to English README

## `8aeef68` (2026-11-30): Animate dashboard charts and scroll to active tab panel

Added smooth left-to-right reveal animations to model evaluation curves and ASEAN stacked bars, and aligned tab switches so newly selected panels scroll neatly below the sticky navigation bar.

### What changed

- **Chart reveal animations (`dashboard/index.html`):** Added `@keyframes chart-reveal` (clip-path sweep under `prefers-reduced-motion: no-preference`) on `.model-series` and `.bar-segments` triggered via `IntersectionObserver`.
- **Tab panel scroll alignment (`dashboard/index.html`):** Introduced `switchTab()` to scroll the newly activated tab panel directly beneath `.nav-bar` when switching tabs by click or keyboard.

### Changed files (1)

- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `6fa3376` (2026-11-30): Clean unused CSS/i18n rules, fix download script bug, and translate R comments

Removed dead CSS selectors and unused i18n keys from the dashboard and landing page, hardened external link attributes, fixed a bug in the SDG data download script, and standardized R script comments to English.

### What changed

- **Dead CSS and i18n cleanup (`dashboard/index.html`, `index.html`):** Removed unused `.quad-btn`, `.q-top`, `.legend-hint`, and `.mig-layout` rules, dropped dead `why1`/`whyBullets`/`proj27TargetLbl` keys, and added `rel="noopener noreferrer"` on external links.
- **Assistant & R script maintenance (`dashboard/bot.js`, `download_sdg_data.R`, `sdg_energy_transition_analysis.R`):** Updated `bot.js` header comment to reference BiOT, fixed bug in `download_sdg_data.R`, and translated R script comments into English.

### Changed files (5)

- `M` `dashboard/bot.js` — Updated data assistant logic, aliases, prompts, or UI strings
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `M` `download_sdg_data.R` — Updated official SDG data acquisition script
- `M` `index.html` — Updated landing page layout, copy, or assets
- `M` `sdg_energy_transition_analysis.R` — Updated R analysis pipeline, modeling, or comments

## `3e76088` (2026-11-28): Introduce BiOT assistant and fixed hero on phone

Branded the dashboard data assistant as BiOT with a custom WebP mascot icon, refined its greeting and prompts across client and worker scripts, improved mobile hero layout, and documented BiOT in both READMEs.

### What changed

- **BiOT identity & mascot (`dashboard/bot.js`, `dashboard/img/biot-96.webp`, `worker/worker.js`):** Replaced generic chat strings (`Tanya data` / `Ask the data`) with `BiOT`, wired `biot-96.webp` into the launcher, nudge popover, and dialog header, and updated worker instructions.
- **Landing & documentation (`index.html`, `dashboard/index.html`, `README.md`, `README.id.md`):** Stabilized the mobile hero layout in `index.html` and added the "Meet BiOT, the data assistant" section to both READMEs.

### Changed files (7)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/bot.js` — Updated data assistant logic, aliases, prompts, or UI strings
- `A` `dashboard/img/biot-96.webp` — Added BiOT mascot WebP icon (96px)
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `M` `index.html` — Updated landing page layout, copy, or assets
- `M` `worker/worker.js` — Updated Cloudflare Worker prompt, grounding context, or country handling

## `e8f8ed9` (2026-11-27): Open landing page with forest video intro

Added a silent fullscreen forest video intro overlay on the landing page with responsive desktop/mobile MP4 streams, a WebP poster frame, Skip/Replay controls, and reduced-motion bypass.

### What changed

- **Intro film controller (`forest-intro.js`, `index.html`):** Built `<dialog id="forest-film">` modal logic with `HTMLDialogElement.showModal()`, `Skip animation` / `Replay animation` triggers, stall timeout guard, and `prefers-reduced-motion` / `saveData` bypass.
- **Video & documentation assets (`media/`, `README.md`, `README.id.md`):** Added `forest-intro.mp4`, `forest-intro-mobile.mp4`, and `forest-intro.webp` poster, and documented the intro controls in both READMEs.

### Changed files (7)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `A` `forest-intro.js` — Added forest video intro controller handling modal playback, mobile source selection, and reduced motion
- `M` `index.html` — Added `#forest-film` intro modal markup, Skip/Replay controls, and poster styling
- `A` `media/forest-intro-mobile.mp4` — Added portrait mobile forest intro video
- `A` `media/forest-intro.mp4` — Added desktop forest intro video
- `A` `media/forest-intro.webp` — Added poster frame image for the forest intro film

## `e55eaf7` (2026-11-27): Add bot icon and entry notification nudge for dashboard assistant

Added a custom robot icon badge and a timed entry notification nudge above the floating assistant launcher so visitors immediately notice the interactive data Q&A tool.

### What changed

- **Bot icon & nudge popover (`dashboard/bot.js`):** Added `BOT_ICON` SVG badge, `.bp-nudge` speech bubble appearing after 900ms with a close button persisted in `sessionStorage` (`bp_bot_nudge_dismissed`), and an active dot indicator.
- **Cache-busted script tags (`index.html`, `dashboard/index.html`):** Updated module script references to `bot.js?v=4`.

### Changed files (3)

- `M` `dashboard/bot.js` — Updated data assistant logic, aliases, prompts, or UI strings
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `M` `index.html` — Updated landing page layout, copy, or assets

## `70eaf9e` (2026-11-26): Simplify dashboard narrative copy

Condensed tab labels, card subtitles, and footer attribution strings across `dashboard/index.html` to keep explanatory copy crisp without changing analytical values.

### Changed files (1)

- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `fdbc9fc` (2026-11-26): Move regime-shift legends for migration matrices

Moved the migration legend rows and note beneath the country roster column inside `.mig-side` / `.mig-foot` in `dashboard/index.html` so both 4x4 matrices align cleanly with their rosters.

### Changed files (1)

- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `a58ee1c` (2026-11-26): Balance card heights, streamline Model Evaluation, and animate CV table selection

Equalized grid card heights across dashboard tabs, moved the scatter plot guide into a 4-column card, streamlined the Model Evaluation narrative, and added row selection transitions on the 4-year CV table.

### What changed

- **Balanced card heights & 4-column guide (`dashboard/index.html`):** Stretched `.atlas-grid` and `.two-col` cards to equal height and moved `#eda-guide` into a full-width 4-column card.
- **Streamlined Model Evaluation & animated CV table (`dashboard/index.html`, `README.md`, `README.id.md`):** Simplified `#model-insight-box` (filtering OOF regime table to Elastic Net), added `slideSelection` transitions on `.cv-table-wrap`, and updated tab descriptions in both READMEs.

### Changed files (3)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `4418b65` (2026-11-26): Reorganize 2019-2027 & ASEAN tab, add roster modal, and link CV table to forecast plot

Restructured the 2019-2027 & ASEAN tab into stacked matrix-and-roster split cards, added a pop-up modal for large cell rosters (`+N`), and replaced the 2027 target dropdown with clickable rows in the 4-year cross-validation table.

### What changed

- **Split matrix layout & roster modal (`dashboard/index.html`):** Added `.mig-split` side-by-side matrix/roster layout and `.modal-backdrop` dialog opened by `+N` buttons when a cell exceeds 20 economies.
- **Interactive CV-driven forecast plot (`dashboard/index.html`, `README.md`, `README.id.md`):** Replaced `#proj27-target-select` with clickable `.cv-pick-row` rows in the 4-year CV table controlling `#proj27-scatter-wrap`, and updated tab guides in both READMEs.

### Changed files (3)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `2e9039d` (2026-11-26): Rename 2023 panel CSV and remove remaining 2015 references

Replaced `data/sdg_energy_climate_panel_2015_2023.csv` with the clean 2023-only `data/sdg_energy_climate_panel_2023.csv` and scrubbed remaining 2015 baseline references from R scripts, Cloudflare Worker context, and both READMEs.

### What changed

- **Panel CSV cleanup (`data/sdg_energy_climate_panel_2023.csv`):** Removed the legacy 2015-2023 CSV and saved the dedicated 2023 panel CSV.
- **Pipeline & documentation sync (`download_sdg_data.R`, `sdg_energy_transition_analysis.R`, `worker/worker.js`, `README.md`, `README.id.md`):** Updated file paths and removed outdated 2015 references across R scripts, AI proxy prompts, and READMEs.

### Changed files (7)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `D` `data/sdg_energy_climate_panel_2015_2023.csv` — Removed superseded 2015-baseline output file
- `A` `data/sdg_energy_climate_panel_2023.csv` — Added dataset or reference CSV file
- `M` `download_sdg_data.R` — Updated official SDG data acquisition script
- `M` `sdg_energy_transition_analysis.R` — Updated R analysis pipeline, modeling, or comments
- `M` `worker/worker.js` — Updated Cloudflare Worker prompt, grounding context, or country handling

## `468e48a` (2026-11-26): Standardize 2019-2027 pipeline, upgrade PCA biplot quadrants, and add literature foundation

Standardized the entire analytical pipeline and outputs onto the matched `2019 -> 2023 -> 2027*` window, upgraded the PCA biplot with interactive quadrant bars and clickable canvas quadrants, and added seven peer-reviewed literature references.

### What changed

- **2019-2023-2027 pipeline standardization (`sdg_energy_transition_analysis.R`, `output/`, `dashboard/data/`):** Replaced 2015-2023 migration tables and figure (`table_07`, `table_08`, `fig06`) with 2019-2023 equivalents, renumbered 2027 forecast tables (`table_15`–`table_17`), and regenerated `dashboard_data.json` / `dashboard_data.js` and `console_summary.txt`.
- **Interactive PCA biplot quadrants (`dashboard/index.html`, `dashboard/bot.js`):** Added `Q-1`–`Q-4` (`K-1`–`K-4` in ID) quadrant selection bar and clickable SVG quadrant hit zones on the PCA biplot, plus updated assistant grounding.
- **Peer-reviewed literature foundation (`index.html`, `dashboard/index.html`, `README.md`, `README.id.md`):** Added the 2017-2025 seven-article scientific foundation section with DOI links across the landing page, Data & Methods accordion, and both READMEs.

<details>
<summary>Changed files (25)</summary>

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/bot.js` — Updated data assistant logic, aliases, prompts, or UI strings
- `M` `dashboard/data/dashboard_data.js` — Regenerated dashboard JS data bundle
- `M` `dashboard/data/dashboard_data.json` — Regenerated dashboard JSON dataset from R pipeline
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `M` `index.html` — Updated landing page layout, copy, or assets
- `M` `output/console_summary.txt` — Updated R console summary output
- `D` `output/figures/fig06_migration_matrix_2015_2023.png` — Removed superseded 2015-baseline output file
- `A` `output/figures/fig06_migration_matrix_2019_2023.png` — Added 300-DPI analysis figure
- `D` `output/tables/table_07_full_results_189_countries_2015_2023.csv` — Removed superseded 2015-baseline output file
- `A` `output/tables/table_07_full_results_189_countries_2019_2023.csv` — Added analysis output CSV table
- `D` `output/tables/table_08_migration_matrix_2015_2023.csv` — Removed superseded 2015-baseline output file
- `A` `output/tables/table_08_migration_matrix_2019_2023.csv` — Added analysis output CSV table
- `M` `output/tables/table_09_indonesia_asean_benchmark.csv` — Updated analysis output CSV table
- `M` `output/tables/table_12_change_pathways_k_comparison.csv` — Updated analysis output CSV table
- `M` `output/tables/table_13_change_pathway_profiles.csv` — Updated analysis output CSV table
- `M` `output/tables/table_14_change_pathway_memberships.csv` — Updated analysis output CSV table
- `D` `output/tables/table_15_clean_cooking_forecast_metrics.csv` — Removed earlier clean-cooking-only forecast table superseded by multi-target 2027 tables
- `R` `output/tables/table_18_forecast_2027_cv_metrics.csv` -> `output/tables/table_15_forecast_2027_cv_metrics.csv` — Renamed `output/tables/table_18_forecast_2027_cv_metrics.csv` to `output/tables/table_15_forecast_2027_cv_metrics.csv`
- `D` `output/tables/table_16_clean_cooking_forecast_oof.csv` — Removed earlier clean-cooking-only forecast table superseded by multi-target 2027 tables
- `R` `output/tables/table_19_forecast_2027_regime_migration.csv` -> `output/tables/table_16_forecast_2027_regime_migration.csv` — Renamed `output/tables/table_19_forecast_2027_regime_migration.csv` to `output/tables/table_16_forecast_2027_regime_migration.csv`
- `D` `output/tables/table_17_clean_cooking_forecast_tuning.csv` — Removed earlier clean-cooking-only forecast table superseded by multi-target 2027 tables
- `R` `output/tables/table_20_forecast_2027_country_projections.csv` -> `output/tables/table_17_forecast_2027_country_projections.csv` — Renamed `output/tables/table_20_forecast_2027_country_projections.csv` to `output/tables/table_17_forecast_2027_country_projections.csv`
- `M` `sdg_energy_transition_analysis.R` — Updated R analysis pipeline, modeling, or comments

</details>

## `32bb661` (2026-11-26): Add 2027 multi-target Elastic Net projections

Added the 100%-complete 2019 baseline panel and multi-target `glmnet` Elastic Net models validated on `2019 -> 2023` to project all six SDG 7 and SDG 13 indicators and potential regime shifts to 2027.

### What changed

- **2019 baseline & ISO mapping (`data/sdg_energy_climate_panel_2019.csv`, `data/iso3166_country_names.csv`, `download_sdg_data.R`):** Saved the complete 189-economy 2019 panel and ISO 3166 country-name reference table.
- **2027 Elastic Net modeling & outputs (`sdg_energy_transition_analysis.R`, `output/tables/table_18`–`table_20`):** Trained 10-fold nested CV Elastic Net models for all six targets and exported CV metrics, regime migration, and country projections.
- **Dashboard 2027 views (`dashboard/index.html`, `dashboard/data/`, `README.md`, `README.id.md`):** Added the `proj2027` map layer, `#proj27-card` migration matrix, scatter plot, and updated both READMEs.

<details>
<summary>Changed files (12)</summary>

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/data/dashboard_data.js` — Regenerated dashboard JS data bundle
- `M` `dashboard/data/dashboard_data.json` — Regenerated dashboard JSON dataset from R pipeline
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `A` `data/iso3166_country_names.csv` — Added dataset or reference CSV file
- `A` `data/sdg_energy_climate_panel_2019.csv` — Added dataset or reference CSV file
- `M` `download_sdg_data.R` — Updated official SDG data acquisition script
- `A` `output/tables/table_18_forecast_2027_cv_metrics.csv` — Added analysis output CSV table
- `A` `output/tables/table_19_forecast_2027_regime_migration.csv` — Added analysis output CSV table
- `A` `output/tables/table_20_forecast_2027_country_projections.csv` — Added analysis output CSV table
- `M` `sdg_energy_transition_analysis.R` — Updated R analysis pipeline, modeling, or comments

</details>

## `62ee948` (2026-11-26): Remove redundant legend hint text in dashboard

Removed the redundant `edaLegendHint` label and inline hint span from `#eda-legend` in `dashboard/index.html`.

### Changed files (1)

- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `c625c02` (2026-11-26): Enhance dashboard plot interactions and features

Made the `R1` to `R4` regime legend interactive on the scatter plots with smooth laminar ring-transition animations between regimes and single-country focus.

### What changed

- **Clickable regime legend & ring transitions (`dashboard/index.html`):** Added `.legend-btn` toggles in `#eda-legend`, `captureEdaRings()`, `drawEdaRings()`, and `laminarPair()` animations when switching regimes or returning to single-country mode.
- **Documentation updates (`README.md`, `README.id.md`):** Documented interactive legend highlighting in the Biomass Paradox tab table.

### Changed files (3)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `3e0c68c` (2026-11-26): Expand explanations of analysis findings

Added deeper method and plot-reading explanations inside the dashboard and both READMEs, covering regime label alignment, `k = 4` vs `k = 2` rationale, and quadrant interpretations for all three scatter views.

### What changed

- **In-dashboard explainers (`dashboard/index.html`):** Added `#regime-explainer` accordion on the Regime Map tab, `.guide-box` / `.quad-grid` under the Biomass Paradox plots, and structured `k = 4` vs `k = 2` bullets in Model Evaluation.
- **README guides (`README.md`, `README.id.md`):** Added sections explaining what a regime means across all four clustering algorithms, why `k = 4` was chosen over `k = 2`, and how to read each Biomass Paradox plot.

### Changed files (3)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `eff078c` (2026-11-26): Add continent map scopes with dynamic regime counts and stable topbar

Expanded map extent controls from a two-way World/ASEAN switch into an 8-region selector covering continents with dynamically recomputed KPI and regime-card counts, and stabilized the topbar download button width.

### What changed

- **8-region map scopes (`dashboard/index.html`):** Replaced `#zoom-world` / `#zoom-asean` with `#map-scope-select` (`world`, `asean`, `asia`, `africa`, `europe`, `north_america`, `south_america`, `oceania`), `CONTINENT_GROUPS`, `SCOPE_VIEWBOX`, and live scoped counts.
- **Topbar & README updates (`dashboard/index.html`, `README.md`, `README.id.md`):** Fixed `#download-csv-btn` min-width and aspect ratio on `#world-svg`, and updated map extent instructions in both READMEs.

### Changed files (3)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `49c8327` (2026-11-26): Rewrite README with dashboard guide and assistant instructions

Restructured both `README.md` and `README.id.md` to lead with a descriptive title and key findings, followed by a tab-by-tab dashboard guide and instructions for the data assistant.

### What changed

- **Findings-first structure (`README.md`, `README.id.md`):** Moved main findings and the `k = 4` regime summary table near the top with clear descriptive headings.
- **Dashboard & assistant guides (`README.md`, `README.id.md`):** Added the 5-tab guide table, quick reading tips, and supported query types/modes for the data assistant.

### Changed files (2)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation

## `e055348` (2026-11-26): Align Indonesian and English country names to ISO 3166-1 (part 2)

Completed ISO 3166-1 bilingual country name alignment across the data bundle, dashboard pickers/tables, landing page, assistant diacritic normalization, and Indonesian README.

### What changed

- **ISO 3166-1 data & UI sync (`dashboard/data/`, `dashboard/index.html`, `index.html`, `README.id.md`):** Regenerated `dashboard_data.json` / `dashboard_data.js`, sorted picker and table rows by localized `cName()`, and aligned Indonesian `Vietnam` spelling.
- **Assistant normalization (`dashboard/bot.js`):** Added Unicode NFD diacritic stripping in `norm()` and additional aliases (`naoero`, `lao pdr`), plus bumped `bot.js?v=2`.

### Changed files (6)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `dashboard/bot.js` — Updated data assistant logic, aliases, prompts, or UI strings
- `M` `dashboard/data/dashboard_data.js` — Regenerated dashboard JS data bundle
- `M` `dashboard/data/dashboard_data.json` — Regenerated dashboard JSON dataset from R pipeline
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `M` `index.html` — Updated landing page layout, copy, or assets

## `f6131e7` (2026-11-26): Simplify assistant welcome message

Trimmed the opening `intro` string inside `dashboard/bot.js` in both Indonesian and English for a shorter first impression.

### Changed files (1)

- `M` `dashboard/bot.js` — Updated data assistant logic, aliases, prompts, or UI strings

## `081cd2c` (2026-11-26): Align country names to ISO 3166-1, add Alpha-2 support, and polish assistant

Standardized country names to ISO 3166-1 (`country_en` / `country_id`), added ISO Alpha-2 code lookup with collision guards in the assistant, added session response caching, and synced worker and dashboard data.

### What changed

- **Alpha-2 & localized name matching (`dashboard/bot.js`, `worker/worker.js`):** Added `ISO2_UPPER_ONLY` guard alongside `ISO3_UPPER_ONLY`, indexed `country_id` names, added `summaryContext` + `replyCache`, and updated worker prompt handling.
- **Data & UI synchronization (`dashboard/data/`, `dashboard/index.html`, `index.html`):** Updated `dashboard_data.json` / `dashboard_data.js` and synced localized country name rendering across dashboard and landing page.

### Changed files (6)

- `M` `dashboard/bot.js` — Updated data assistant logic, aliases, prompts, or UI strings
- `M` `dashboard/data/dashboard_data.js` — Regenerated dashboard JS data bundle
- `M` `dashboard/data/dashboard_data.json` — Regenerated dashboard JSON dataset from R pipeline
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `M` `index.html` — Updated landing page layout, copy, or assets
- `M` `worker/worker.js` — Updated Cloudflare Worker prompt, grounding context, or country handling

## `f57735a` (2026-11-25): Refine English brand tag text on dashboard

Updated the Indonesian `brand` header tag text to `SDG 7 · 13` in `dashboard/index.html`.

### Changed files (1)

- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `9a1e38a` (2026-11-25): Refine brand tag text in dashboard header

Standardized the header `.brand-tag` and English `brand` i18n label to `SDG 7 · 13` in `dashboard/index.html`.

### Changed files (1)

- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `34d328f` (2026-11-25): Adjust assistant footer labels in dashboard/bot.js

Shortened the `footLocal` and `footAi` status footer labels in `dashboard/bot.js` for both Indonesian and English.

### Changed files (1)

- `M` `dashboard/bot.js` — Updated data assistant logic, aliases, prompts, or UI strings

## `79a6e1f` (2026-11-25): Add hybrid AI and typo-tolerant local data assistant with Cloudflare Worker proxy

Upgraded `dashboard/bot.js` into a hybrid assistant pairing an optional Cloudflare Worker AI proxy (Gemini primary, Groq failover) with an enhanced typo-tolerant local fuzzy fallback engine, and documented deployment in both READMEs.

### What changed

- **Hybrid assistant engine (`dashboard/bot.js`):** Added `WORKER_URL` integration, compact 189-country grounding context, fuzzy Levenshtein/alias matching, and methodology intents (`methods`, `pathways`, `forecast`, `outliers`).
- **Cloudflare Worker proxy & docs (`worker/worker.js`, `worker/wrangler.toml`, `README.md`, `README.id.md`):** Created the serverless Worker proxy and Wrangler config, and documented local fallback vs AI mode setup in both READMEs.

### Changed files (5)

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/bot.js` — Updated data assistant logic, aliases, prompts, or UI strings
- `A` `worker/worker.js` — Added Cloudflare Worker AI proxy (Gemini primary, Groq failover)
- `A` `worker/wrangler.toml` — Added Cloudflare Worker deployment configuration

## `edf27f4` (2026-11-25): Blend dashboard masthead gradient in light theme

Added `--page-bg` variables and refined the masthead gradient transition into `--bg` in `dashboard/index.html` for smoother light-theme rendering.

### Changed files (1)

- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `31842ad` (2026-11-25): Simplify landing page eyebrow and footer text

Trimmed the eyebrow tagline and removed redundant photo caption lines in `index.html`.

### Changed files (1)

- `M` `index.html` — Updated landing page layout, copy, or assets

## `3db6f34` (2026-11-25): Unify favicon and synchronize dashboard/landing updates

Unified the Biomass Paradox inline SVG leaf-and-flame favicon and synchronized shared UI/assistant updates across the landing page, dashboard, and bot script.

### What changed

- **Shared favicon & visual sync (`index.html`, `dashboard/index.html`):** Applied the unified dark-forest SVG icon across both entry pages and aligned header/masthead styles.
- **Assistant alignment (`dashboard/bot.js`):** Synced assistant styling and copy updates with the landing page and dashboard.

### Changed files (3)

- `M` `dashboard/bot.js` — Updated data assistant logic, aliases, prompts, or UI strings
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `M` `index.html` — Updated landing page layout, copy, or assets

## `cc91510` (2026-11-25): Launch Biomass Paradox landing page, visual assets, and data assistant

Replaced the root HTML redirect with a full bilingual landing page backed by local WebP photography, added the initial rule-based `dashboard/bot.js` assistant, and updated the dashboard and both READMEs.

### What changed

- **Bilingual landing page & imagery (`index.html`, `dashboard/img/`):** Built the narrative landing page introducing the biomass paradox with local `forest-canopy-*.webp`, `mist-band.webp`, and `wood-chips-*.webp` images.
- **Rule-based data assistant (`dashboard/bot.js`, `dashboard/index.html`):** Created `dashboard/bot.js` for zero-backend country, ASEAN, regime, and extreme lookups from `dashboard_data.json`, and linked it from both pages.
- **Documentation (`README.md`, `README.id.md`):** Documented the landing page and local data assistant.

<details>
<summary>Changed files (11)</summary>

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `A` `dashboard/bot.js` — Added local rule-based data assistant module
- `A` `dashboard/img/forest-canopy-1280.webp` — Added local WebP visual asset for landing page or dashboard
- `A` `dashboard/img/forest-canopy-1920.webp` — Added local WebP visual asset for landing page or dashboard
- `A` `dashboard/img/forest-canopy-768.webp` — Added local WebP visual asset for landing page or dashboard
- `A` `dashboard/img/mist-band.webp` — Added local WebP visual asset for landing page or dashboard
- `A` `dashboard/img/wood-chips-300.webp` — Added local WebP visual asset for landing page or dashboard
- `A` `dashboard/img/wood-chips-600.webp` — Added local WebP visual asset for landing page or dashboard
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `M` `index.html` — Replaced redirect with full bilingual Biomass Paradox landing page

</details>

## `6c8ade4` (2026-11-25): Redesign energy dashboard and fix table and matrix interactions

Refreshed `dashboard/index.html` with a warm editorial palette, pill controls, lime primary accent, stove photography assets, WCAG-safe scroll padding, and fixed table sorting and migration matrix click behavior.

### What changed

- **Warm editorial theme & photography (`dashboard/index.html`, `dashboard/img/laos-wood-stove-*.webp`):** Adopted `#F8F8F6` / `#161614` warm neutral tokens, `--lime` primary CTA styling, pill-shaped buttons/inputs, and added 640px/1240px stove WebP photos.
- **Interaction fixes (`dashboard/index.html`):** Fixed table column sorting and migration-matrix cell click/pinning behavior plus sticky offset `scroll-padding-top`.

### Changed files (3)

- `A` `dashboard/img/laos-wood-stove-1240.webp` — Added local WebP visual asset for landing page or dashboard
- `A` `dashboard/img/laos-wood-stove-640.webp` — Added local WebP visual asset for landing page or dashboard
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `462e15e` (2026-11-25): Improve country hover outline contrast in both map themes

Added `--map-hover` violet outline colors and a surface-colored `.map-hover-halo` underlay in `dashboard/index.html` so hovered country borders stay crisp in both light and dark modes.

### Changed files (1)

- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy

## `702de03` (2026-11-25): Add transition pathways, clean predictions, and dashboard selection improvements

Extended the R pipeline with fuzzy FANNY change-pathway clustering (`table_12`–`table_14`) and 10-fold CV clean-cooking predictions (`table_15`–`table_17`), updated dashboard JSON/UI with sticky utility dock and animated selection rings, and updated both READMEs.

### What changed

- **Change pathways & forecast modeling (`sdg_energy_transition_analysis.R`, `output/tables/table_12`–`table_17`, `output/console_summary.txt`):** Added fuzzy FANNY (`k = 2` to `6`, 200 subsamples) and Elastic Net / OLS / persistence nested CV for 2023 clean cooking.
- **Dashboard UI & data refresh (`dashboard/index.html`, `dashboard/data/`):** Added the Change Pathways and Clean Cooking Prediction sections, `.utility-dock`, `.selection-ring`, and `.selection-slide` animations, and regenerated JSON/JS data.
- **Documentation (`README.md`, `README.id.md`):** Added research questions 4–5, methods 8–9, pathway/prediction findings, and `glmnet` dependency.

<details>
<summary>Changed files (13)</summary>

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/data/dashboard_data.js` — Regenerated dashboard JS data bundle
- `M` `dashboard/data/dashboard_data.json` — Regenerated dashboard JSON dataset from R pipeline
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `M` `output/console_summary.txt` — Updated R console summary output
- `A` `output/tables/table_12_change_pathways_k_comparison.csv` — Added analysis output CSV table
- `A` `output/tables/table_13_change_pathway_profiles.csv` — Added analysis output CSV table
- `A` `output/tables/table_14_change_pathway_memberships.csv` — Added analysis output CSV table
- `A` `output/tables/table_15_clean_cooking_forecast_metrics.csv` — Added analysis output CSV table
- `A` `output/tables/table_16_clean_cooking_forecast_oof.csv` — Added analysis output CSV table
- `A` `output/tables/table_17_clean_cooking_forecast_tuning.csv` — Added analysis output CSV table
- `M` `sdg_energy_transition_analysis.R` — Updated R analysis pipeline, modeling, or comments

</details>

## `37529e5` (2026-11-24): Redesign energy dashboard and correct interactive country boundaries

Redesigned `dashboard/index.html` around editorial data journalism typography (`Newsreader`, `Inter`, `JetBrains Mono`) and regenerated the Natural Earth SVG map boundaries in `sdg_energy_transition_analysis.R` and `dashboard/data/`.

### What changed

- **Editorial redesign (`dashboard/index.html`):** Switched to `Newsreader` + `Inter` + `JetBrains Mono`, refined light/dark slate tokens, and tightened semantic regime ink contrast.
- **Map boundary fix (`sdg_energy_transition_analysis.R`, `dashboard/data/dashboard_data.json`, `dashboard/data/dashboard_data.js`):** Fixed country geometry export in R and regenerated dashboard data.

### Changed files (4)

- `M` `dashboard/data/dashboard_data.js` — Regenerated dashboard JS data bundle
- `M` `dashboard/data/dashboard_data.json` — Regenerated dashboard JSON dataset from R pipeline
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `M` `sdg_energy_transition_analysis.R` — Updated R analysis pipeline, modeling, or comments

## `166b3bc` (2026-11-24): Standardize English filenames, dashboard scripts, and bilingual documentation

Re-applied the repository-wide rename of R scripts, data dictionary, 6 figures, 11 tables, and console summary to English filenames, and updated references across the dashboard and both READMEs.

### What changed

- **English asset & script renames (21 `R` entries):** Renamed `analisis_sdg_transisi_energi.R` -> `sdg_energy_transition_analysis.R`, `unduh_data_resmi_sdg.R` -> `download_sdg_data.R`, `kamus_data_sdg.csv` -> `sdg_data_dictionary.csv`, `ringkasan_konsol.txt` -> `console_summary.txt`, `fig01`–`fig06`, and `table_01`–`table_11`.
- **Reference synchronization (`dashboard/index.html`, `README.md`, `README.id.md`):** Updated all script, table, figure, and console summary links across the dashboard and bilingual READMEs.

<details>
<summary>Changed files (24)</summary>

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `R` `data/kamus_data_sdg.csv` -> `data/sdg_data_dictionary.csv` — Renamed `data/kamus_data_sdg.csv` to `data/sdg_data_dictionary.csv`
- `R` `unduh_data_resmi_sdg.R` -> `download_sdg_data.R` — Renamed `unduh_data_resmi_sdg.R` to `download_sdg_data.R`
- `R` `output/ringkasan_konsol.txt` -> `output/console_summary.txt` — Renamed `output/ringkasan_konsol.txt` to `output/console_summary.txt`
- `R` `output/figures/fig01_evaluasi_komparatif_4_metode.png` -> `output/figures/fig01_four_method_comparison.png` — Renamed `output/figures/fig01_evaluasi_komparatif_4_metode.png` to `output/figures/fig01_four_method_comparison.png`
- `R` `output/figures/fig02_paradoks_biomassa_sdg7.png` -> `output/figures/fig02_biomass_paradox_sdg7.png` — Renamed `output/figures/fig02_paradoks_biomassa_sdg7.png` to `output/figures/fig02_biomass_paradox_sdg7.png`
- `R` `output/figures/fig03_pca_biplot_rezim_global.png` -> `output/figures/fig03_pca_biplot_global_regimes.png` — Renamed `output/figures/fig03_pca_biplot_rezim_global.png` to `output/figures/fig03_pca_biplot_global_regimes.png`
- `R` `output/figures/fig04_profil_zscore_centroid.png` -> `output/figures/fig04_centroid_zscore_profiles.png` — Renamed `output/figures/fig04_profil_zscore_centroid.png` to `output/figures/fig04_centroid_zscore_profiles.png`
- `R` `output/figures/fig05_bauran_ebt_indonesia_asean.png` -> `output/figures/fig05_renewable_mix_indonesia_asean.png` — Renamed `output/figures/fig05_bauran_ebt_indonesia_asean.png` to `output/figures/fig05_renewable_mix_indonesia_asean.png`
- `R` `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` -> `output/figures/fig06_migration_matrix_2015_2023.png` — Renamed `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` to `output/figures/fig06_migration_matrix_2015_2023.png`
- `R` `output/tables/tabel_01_audit_kualitas_data_2023.csv` -> `output/tables/table_01_data_quality_audit_2023.csv` — Renamed `output/tables/tabel_01_audit_kualitas_data_2023.csv` to `output/tables/table_01_data_quality_audit_2023.csv`
- `R` `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` -> `output/tables/table_02_descriptive_stats_transformation.csv` — Renamed `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` to `output/tables/table_02_descriptive_stats_transformation.csv`
- `R` `output/tables/tabel_03_pencilan_mahalanobis.csv` -> `output/tables/table_03_mahalanobis_outliers.csv` — Renamed `output/tables/tabel_03_pencilan_mahalanobis.csv` to `output/tables/table_03_mahalanobis_outliers.csv`
- `R` `output/tables/tabel_04_evaluasi_komparatif_model.csv` -> `output/tables/table_04_model_comparison.csv` — Renamed `output/tables/tabel_04_evaluasi_komparatif_model.csv` to `output/tables/table_04_model_comparison.csv`
- `R` `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` -> `output/tables/table_05_ari_agreement_between_methods.csv` — Renamed `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` to `output/tables/table_05_ari_agreement_between_methods.csv`
- `R` `output/tables/tabel_06_profil_rezim_global_2023.csv` -> `output/tables/table_06_global_regime_profiles_2023.csv` — Renamed `output/tables/tabel_06_profil_rezim_global_2023.csv` to `output/tables/table_06_global_regime_profiles_2023.csv`
- `R` `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` -> `output/tables/table_07_full_results_189_countries_2015_2023.csv` — Renamed `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` to `output/tables/table_07_full_results_189_countries_2015_2023.csv`
- `R` `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` -> `output/tables/table_08_migration_matrix_2015_2023.csv` — Renamed `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` to `output/tables/table_08_migration_matrix_2015_2023.csv`
- `R` `output/tables/tabel_09_benchmark_indonesia_asean.csv` -> `output/tables/table_09_indonesia_asean_benchmark.csv` — Renamed `output/tables/tabel_09_benchmark_indonesia_asean.csv` to `output/tables/table_09_indonesia_asean_benchmark.csv`
- `R` `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` -> `output/tables/table_10_two_regime_alternative_k2.csv` — Renamed `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` to `output/tables/table_10_two_regime_alternative_k2.csv`
- `R` `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` -> `output/tables/table_11_gmm_covariance_sensitivity.csv` — Renamed `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` to `output/tables/table_11_gmm_covariance_sensitivity.csv`
- `R` `analisis_sdg_transisi_energi.R` -> `sdg_energy_transition_analysis.R` — Renamed `analisis_sdg_transisi_energi.R` to `sdg_energy_transition_analysis.R`

</details>

## `45ab277` (2026-11-24): Revert filename and documentation standardization commit

Reverted commit `373af91`, temporarily restoring the original Indonesian script, dictionary, table, figure, and console summary filenames along with matching dashboard and README references.

### What changed

- **Reverted renames (21 `R` entries):** Restored `analisis_sdg_transisi_energi.R`, `unduh_data_resmi_sdg.R`, `kamus_data_sdg.csv`, `ringkasan_konsol.txt`, `fig01`–`fig06`, and `tabel_01`–`tabel_11`.
- **Restored references (`dashboard/index.html`, `README.md`, `README.id.md`):** Reverted file links in the dashboard and both READMEs prior to the clean re-application in `166b3bc`.

<details>
<summary>Changed files (24)</summary>

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `R` `sdg_energy_transition_analysis.R` -> `analisis_sdg_transisi_energi.R` — Renamed `sdg_energy_transition_analysis.R` to `analisis_sdg_transisi_energi.R`
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `R` `data/sdg_data_dictionary.csv` -> `data/kamus_data_sdg.csv` — Renamed `data/sdg_data_dictionary.csv` to `data/kamus_data_sdg.csv`
- `R` `output/figures/fig01_four_method_comparison.png` -> `output/figures/fig01_evaluasi_komparatif_4_metode.png` — Renamed `output/figures/fig01_four_method_comparison.png` to `output/figures/fig01_evaluasi_komparatif_4_metode.png`
- `R` `output/figures/fig02_biomass_paradox_sdg7.png` -> `output/figures/fig02_paradoks_biomassa_sdg7.png` — Renamed `output/figures/fig02_biomass_paradox_sdg7.png` to `output/figures/fig02_paradoks_biomassa_sdg7.png`
- `R` `output/figures/fig03_pca_biplot_global_regimes.png` -> `output/figures/fig03_pca_biplot_rezim_global.png` — Renamed `output/figures/fig03_pca_biplot_global_regimes.png` to `output/figures/fig03_pca_biplot_rezim_global.png`
- `R` `output/figures/fig04_centroid_zscore_profiles.png` -> `output/figures/fig04_profil_zscore_centroid.png` — Renamed `output/figures/fig04_centroid_zscore_profiles.png` to `output/figures/fig04_profil_zscore_centroid.png`
- `R` `output/figures/fig05_renewable_mix_indonesia_asean.png` -> `output/figures/fig05_bauran_ebt_indonesia_asean.png` — Renamed `output/figures/fig05_renewable_mix_indonesia_asean.png` to `output/figures/fig05_bauran_ebt_indonesia_asean.png`
- `R` `output/figures/fig06_migration_matrix_2015_2023.png` -> `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` — Renamed `output/figures/fig06_migration_matrix_2015_2023.png` to `output/figures/fig06_matriks_migrasi_paris_2015_2023.png`
- `R` `output/console_summary.txt` -> `output/ringkasan_konsol.txt` — Renamed `output/console_summary.txt` to `output/ringkasan_konsol.txt`
- `R` `output/tables/table_01_data_quality_audit_2023.csv` -> `output/tables/tabel_01_audit_kualitas_data_2023.csv` — Renamed `output/tables/table_01_data_quality_audit_2023.csv` to `output/tables/tabel_01_audit_kualitas_data_2023.csv`
- `R` `output/tables/table_02_descriptive_stats_transformation.csv` -> `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` — Renamed `output/tables/table_02_descriptive_stats_transformation.csv` to `output/tables/tabel_02_statistik_deskriptif_transformasi.csv`
- `R` `output/tables/table_03_mahalanobis_outliers.csv` -> `output/tables/tabel_03_pencilan_mahalanobis.csv` — Renamed `output/tables/table_03_mahalanobis_outliers.csv` to `output/tables/tabel_03_pencilan_mahalanobis.csv`
- `R` `output/tables/table_04_model_comparison.csv` -> `output/tables/tabel_04_evaluasi_komparatif_model.csv` — Renamed `output/tables/table_04_model_comparison.csv` to `output/tables/tabel_04_evaluasi_komparatif_model.csv`
- `R` `output/tables/table_05_ari_agreement_between_methods.csv` -> `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` — Renamed `output/tables/table_05_ari_agreement_between_methods.csv` to `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv`
- `R` `output/tables/table_06_global_regime_profiles_2023.csv` -> `output/tables/tabel_06_profil_rezim_global_2023.csv` — Renamed `output/tables/table_06_global_regime_profiles_2023.csv` to `output/tables/tabel_06_profil_rezim_global_2023.csv`
- `R` `output/tables/table_07_full_results_189_countries_2015_2023.csv` -> `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` — Renamed `output/tables/table_07_full_results_189_countries_2015_2023.csv` to `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv`
- `R` `output/tables/table_08_migration_matrix_2015_2023.csv` -> `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` — Renamed `output/tables/table_08_migration_matrix_2015_2023.csv` to `output/tables/tabel_08_matriks_migrasi_2015_2023.csv`
- `R` `output/tables/table_09_indonesia_asean_benchmark.csv` -> `output/tables/tabel_09_benchmark_indonesia_asean.csv` — Renamed `output/tables/table_09_indonesia_asean_benchmark.csv` to `output/tables/tabel_09_benchmark_indonesia_asean.csv`
- `R` `output/tables/table_10_two_regime_alternative_k2.csv` -> `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` — Renamed `output/tables/table_10_two_regime_alternative_k2.csv` to `output/tables/tabel_10_alternatif_dua_rezim_k2.csv`
- `R` `output/tables/table_11_gmm_covariance_sensitivity.csv` -> `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` — Renamed `output/tables/table_11_gmm_covariance_sensitivity.csv` to `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv`
- `R` `download_sdg_data.R` -> `unduh_data_resmi_sdg.R` — Renamed `download_sdg_data.R` to `unduh_data_resmi_sdg.R`

</details>

## `373af91` (2026-11-24): Standardize filenames to English and clean up dashboard and script text

Renamed the R scripts, data dictionary, 11 output tables, 6 figures, and console summary from Indonesian to English, and removed coursework framing across the dashboard, scripts, and READMEs.

### What changed

- **English file standardization (21 `R` entries):** Renamed R scripts, `kamus_data_sdg.csv`, `ringkasan_konsol.txt`, `fig01`–`fig06`, and `tabel_01`–`tabel_11` to English equivalents.
- **Text & reference cleanup (`dashboard/index.html`, `README.md`, `README.id.md`):** Updated path references and removed coursework framing.

<details>
<summary>Changed files (24)</summary>

- `M` `README.id.md` — Updated Indonesian README documentation
- `M` `README.md` — Updated English README documentation
- `M` `dashboard/index.html` — Updated interactive dashboard UI, charts, or bilingual copy
- `R` `data/kamus_data_sdg.csv` -> `data/sdg_data_dictionary.csv` — Renamed `data/kamus_data_sdg.csv` to `data/sdg_data_dictionary.csv`
- `R` `unduh_data_resmi_sdg.R` -> `download_sdg_data.R` — Renamed `unduh_data_resmi_sdg.R` to `download_sdg_data.R`
- `R` `output/ringkasan_konsol.txt` -> `output/console_summary.txt` — Renamed `output/ringkasan_konsol.txt` to `output/console_summary.txt`
- `R` `output/figures/fig01_evaluasi_komparatif_4_metode.png` -> `output/figures/fig01_four_method_comparison.png` — Renamed `output/figures/fig01_evaluasi_komparatif_4_metode.png` to `output/figures/fig01_four_method_comparison.png`
- `R` `output/figures/fig02_paradoks_biomassa_sdg7.png` -> `output/figures/fig02_biomass_paradox_sdg7.png` — Renamed `output/figures/fig02_paradoks_biomassa_sdg7.png` to `output/figures/fig02_biomass_paradox_sdg7.png`
- `R` `output/figures/fig03_pca_biplot_rezim_global.png` -> `output/figures/fig03_pca_biplot_global_regimes.png` — Renamed `output/figures/fig03_pca_biplot_rezim_global.png` to `output/figures/fig03_pca_biplot_global_regimes.png`
- `R` `output/figures/fig04_profil_zscore_centroid.png` -> `output/figures/fig04_centroid_zscore_profiles.png` — Renamed `output/figures/fig04_profil_zscore_centroid.png` to `output/figures/fig04_centroid_zscore_profiles.png`
- `R` `output/figures/fig05_bauran_ebt_indonesia_asean.png` -> `output/figures/fig05_renewable_mix_indonesia_asean.png` — Renamed `output/figures/fig05_bauran_ebt_indonesia_asean.png` to `output/figures/fig05_renewable_mix_indonesia_asean.png`
- `R` `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` -> `output/figures/fig06_migration_matrix_2015_2023.png` — Renamed `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` to `output/figures/fig06_migration_matrix_2015_2023.png`
- `R` `output/tables/tabel_01_audit_kualitas_data_2023.csv` -> `output/tables/table_01_data_quality_audit_2023.csv` — Renamed `output/tables/tabel_01_audit_kualitas_data_2023.csv` to `output/tables/table_01_data_quality_audit_2023.csv`
- `R` `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` -> `output/tables/table_02_descriptive_stats_transformation.csv` — Renamed `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` to `output/tables/table_02_descriptive_stats_transformation.csv`
- `R` `output/tables/tabel_03_pencilan_mahalanobis.csv` -> `output/tables/table_03_mahalanobis_outliers.csv` — Renamed `output/tables/tabel_03_pencilan_mahalanobis.csv` to `output/tables/table_03_mahalanobis_outliers.csv`
- `R` `output/tables/tabel_04_evaluasi_komparatif_model.csv` -> `output/tables/table_04_model_comparison.csv` — Renamed `output/tables/tabel_04_evaluasi_komparatif_model.csv` to `output/tables/table_04_model_comparison.csv`
- `R` `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` -> `output/tables/table_05_ari_agreement_between_methods.csv` — Renamed `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` to `output/tables/table_05_ari_agreement_between_methods.csv`
- `R` `output/tables/tabel_06_profil_rezim_global_2023.csv` -> `output/tables/table_06_global_regime_profiles_2023.csv` — Renamed `output/tables/tabel_06_profil_rezim_global_2023.csv` to `output/tables/table_06_global_regime_profiles_2023.csv`
- `R` `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` -> `output/tables/table_07_full_results_189_countries_2015_2023.csv` — Renamed `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` to `output/tables/table_07_full_results_189_countries_2015_2023.csv`
- `R` `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` -> `output/tables/table_08_migration_matrix_2015_2023.csv` — Renamed `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` to `output/tables/table_08_migration_matrix_2015_2023.csv`
- `R` `output/tables/tabel_09_benchmark_indonesia_asean.csv` -> `output/tables/table_09_indonesia_asean_benchmark.csv` — Renamed `output/tables/tabel_09_benchmark_indonesia_asean.csv` to `output/tables/table_09_indonesia_asean_benchmark.csv`
- `R` `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` -> `output/tables/table_10_two_regime_alternative_k2.csv` — Renamed `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` to `output/tables/table_10_two_regime_alternative_k2.csv`
- `R` `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` -> `output/tables/table_11_gmm_covariance_sensitivity.csv` — Renamed `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` to `output/tables/table_11_gmm_covariance_sensitivity.csv`
- `R` `analisis_sdg_transisi_energi.R` -> `sdg_energy_transition_analysis.R` — Renamed `analisis_sdg_transisi_energi.R` to `sdg_energy_transition_analysis.R`

</details>

## `07480e3` (2026-11-24): Rewrite README and add Indonesian README

Rewrote `README.md` with structured research questions, methods, key results, and reproduction steps, and added a full Indonesian translation in `README.id.md` with cross-language links.

### What changed

- **Bilingual documentation (`README.md`, `README.id.md`):** Added `README.id.md` (140 lines) and expanded `README.md` with full method/result summaries and R setup commands.

### Changed files (2)

- `A` `README.id.md` — Added Indonesian README translation
- `M` `README.md` — Updated English README documentation

## `c9ec5f4` (2026-11-24): Fix root landing redirect page

Added a root `index.html` redirect page so GitHub Pages visitors at `/` automatically land on `dashboard/`.

### Changed files (1)

- `A` `index.html` — Added root HTML redirect to `dashboard/`

## `42e0dd3` (2026-11-24): Upload clean energy transition analysis and interactive dashboard

Initial repository release containing the R multivariate clustering pipeline, UNSD/World Bank data downloader, 2015-2023 panel dataset and dictionary, 11 result tables, 6 figures, console summary, and self-contained interactive dashboard.

### What changed

- **R analysis & data (`analisis_sdg_transisi_energi.R`, `unduh_data_resmi_sdg.R`, `data/`):** Added the 907-line R pipeline (`set.seed(2026)`), API acquisition script, `sdg_energy_climate_panel_2015_2023.csv`, and `kamus_data_sdg.csv`.
- **Analytical outputs (`output/tables/`, `output/figures/`, `output/ringkasan_konsol.txt`):** Generated `tabel_01`–`tabel_11`, `fig01`–`fig06`, and console diagnostics.
- **Interactive dashboard & docs (`dashboard/`, `README.md`):** Added `dashboard/index.html`, `dashboard_data.json` / `dashboard_data.js`, and initial `README.md`.

<details>
<summary>Changed files (26)</summary>

- `A` `README.md` — Created initial English README
- `A` `analisis_sdg_transisi_energi.R` — Added main R clustering and diagnostics script
- `A` `dashboard/data/dashboard_data.js` — Generated initial dashboard JS data bundle
- `A` `dashboard/data/dashboard_data.json` — Generated initial dashboard JSON dataset
- `A` `dashboard/index.html` — Added interactive SDG 7 & 13 dashboard
- `A` `data/kamus_data_sdg.csv` — Added dataset or reference CSV file
- `A` `data/sdg_energy_climate_panel_2015_2023.csv` — Added dataset or reference CSV file
- `A` `output/figures/fig01_evaluasi_komparatif_4_metode.png` — Added 300-DPI analysis figure
- `A` `output/figures/fig02_paradoks_biomassa_sdg7.png` — Added 300-DPI analysis figure
- `A` `output/figures/fig03_pca_biplot_rezim_global.png` — Added 300-DPI analysis figure
- `A` `output/figures/fig04_profil_zscore_centroid.png` — Added 300-DPI analysis figure
- `A` `output/figures/fig05_bauran_ebt_indonesia_asean.png` — Added 300-DPI analysis figure
- `A` `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` — Added 300-DPI analysis figure
- `A` `output/ringkasan_konsol.txt` — Added R console summary output
- `A` `output/tables/tabel_01_audit_kualitas_data_2023.csv` — Added analysis output CSV table
- `A` `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` — Added analysis output CSV table
- `A` `output/tables/tabel_03_pencilan_mahalanobis.csv` — Added analysis output CSV table
- `A` `output/tables/tabel_04_evaluasi_komparatif_model.csv` — Added analysis output CSV table
- `A` `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` — Added analysis output CSV table
- `A` `output/tables/tabel_06_profil_rezim_global_2023.csv` — Added analysis output CSV table
- `A` `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` — Added analysis output CSV table
- `A` `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` — Added analysis output CSV table
- `A` `output/tables/tabel_09_benchmark_indonesia_asean.csv` — Added analysis output CSV table
- `A` `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` — Added analysis output CSV table
- `A` `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` — Added analysis output CSV table
- `A` `unduh_data_resmi_sdg.R` — Added official UNSD/World Bank API download script

</details>
