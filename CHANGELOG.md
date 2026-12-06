# Changelog

**English** · [Bahasa Indonesia](CHANGELOG.id.md)

Commit-by-commit change history and modified files in this repository (newest first).

Status legend: `A` Added · `M` Modified · `D` Deleted · `R` Renamed

## `8aeef68` · 2026-11-30 — Animate dashboard charts and scroll to active tab panel

- **Summary:** Added chart entry animations and automatic scrolling to the selected tab panel in `dashboard/index.html`.
- **Changed files (1):**
  - `M` `dashboard/index.html`

## `6fa3376` · 2026-11-30 — Clean up unused CSS/i18n rules, fix download script bug, and translate R comments

- **Summary:** Removed unused CSS and i18n keys in `dashboard/index.html`, `index.html`, and `dashboard/bot.js`, fixed a bug in `download_sdg_data.R`, and standardized R script comments in English.
- **Changed files (5):**
  - `M` `dashboard/bot.js`
  - `M` `dashboard/index.html`
  - `M` `download_sdg_data.R`
  - `M` `index.html`
  - `M` `sdg_energy_transition_analysis.R`

## `3e76088` · 2026-11-28 — Introduce BiOT data assistant and mobile fixed hero

- **Summary:** Named and branded the dashboard assistant as BiOT with a dedicated icon (`dashboard/img/biot-96.webp`), updated assistant prompts and responses (`dashboard/bot.js`, `worker/worker.js`), refined mobile hero layout in `index.html`, and documented BiOT in both READMEs.
- **Changed files (7):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/bot.js`
  - `A` `dashboard/img/biot-96.webp`
  - `M` `dashboard/index.html`
  - `M` `index.html`
  - `M` `worker/worker.js`

## `e8f8ed9` · 2026-11-27 — Open landing page with forest video intro

- **Summary:** Added desktop/mobile forest intro videos and poster (`media/forest-intro.mp4`, `media/forest-intro-mobile.mp4`, `media/forest-intro.webp`) controlled by `forest-intro.js` on `index.html`, and updated both READMEs.
- **Changed files (7):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `A` `forest-intro.js`
  - `M` `index.html`
  - `A` `media/forest-intro-mobile.mp4`
  - `A` `media/forest-intro.mp4`
  - `A` `media/forest-intro.webp`

## `e55eaf7` · 2026-11-27 — Add bot icon and entry notification nudge for dashboard assistant

- **Summary:** Added a launcher icon and entry notification prompt for the data assistant in `dashboard/bot.js`, `dashboard/index.html`, and `index.html`.
- **Changed files (3):**
  - `M` `dashboard/bot.js`
  - `M` `dashboard/index.html`
  - `M` `index.html`

## `70eaf9e` · 2026-11-26 — Simplify dashboard narrative copy

- **Summary:** Condensed narrative text and explanations across `dashboard/index.html` for clearer reading.
- **Changed files (1):**
  - `M` `dashboard/index.html`

## `fdbc9fc` · 2026-11-26 — Reposition regime-shift legends for migration matrices

- **Summary:** Adjusted legend placement for the regime migration matrices in `dashboard/index.html`.
- **Changed files (1):**
  - `M` `dashboard/index.html`

## `a58ee1c` · 2026-11-26 — Balance card heights, streamline Model Evaluation, and animate CV table selection

- **Summary:** Equalized card heights across dashboard tabs, streamlined the Model Evaluation view, animated cross-validation table selection in `dashboard/index.html`, and updated both READMEs.
- **Changed files (3):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/index.html`

## `4418b65` · 2026-11-26 — Reorganize 2019–2027 & ASEAN tab, add roster modal, and link CV table to forecast plot

- **Summary:** Reorganized the 2019–2027 & ASEAN tab layout, added a country roster modal, connected CV table selection to the forecast chart in `dashboard/index.html`, and updated both READMEs.
- **Changed files (3):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/index.html`

## `2e9039d` · 2026-11-26 — Rename 2023 panel CSV and remove remaining 2015 references

- **Summary:** Renamed `data/sdg_energy_climate_panel_2015_2023.csv` to `data/sdg_energy_climate_panel_2023.csv` and removed remaining 2015 baseline references across R scripts, worker, and both READMEs.
- **Changed files (7):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `D` `data/sdg_energy_climate_panel_2015_2023.csv`
  - `A` `data/sdg_energy_climate_panel_2023.csv`
  - `M` `download_sdg_data.R`
  - `M` `sdg_energy_transition_analysis.R`
  - `M` `worker/worker.js`

## `468e48a` · 2026-11-26 — Standardize 2019–2027 pipeline, upgrade PCA biplot quadrants, and add literature foundation

- **Summary:** Standardized the `2019 -> 2023 -> 2027` analytical pipeline, upgraded PCA biplot quadrant annotations, refreshed tables/figures/dashboard JSON, and added literature references across `index.html`, `dashboard/index.html`, and both READMEs.
<details>
<summary>Changed files (25)</summary>

- `M` `README.id.md`
- `M` `README.md`
- `M` `dashboard/bot.js`
- `M` `dashboard/data/dashboard_data.js`
- `M` `dashboard/data/dashboard_data.json`
- `M` `dashboard/index.html`
- `M` `index.html`
- `M` `output/console_summary.txt`
- `D` `output/figures/fig06_migration_matrix_2015_2023.png`
- `A` `output/figures/fig06_migration_matrix_2019_2023.png`
- `D` `output/tables/table_07_full_results_189_countries_2015_2023.csv`
- `A` `output/tables/table_07_full_results_189_countries_2019_2023.csv`
- `D` `output/tables/table_08_migration_matrix_2015_2023.csv`
- `A` `output/tables/table_08_migration_matrix_2019_2023.csv`
- `M` `output/tables/table_09_indonesia_asean_benchmark.csv`
- `M` `output/tables/table_12_change_pathways_k_comparison.csv`
- `M` `output/tables/table_13_change_pathway_profiles.csv`
- `M` `output/tables/table_14_change_pathway_memberships.csv`
- `D` `output/tables/table_15_clean_cooking_forecast_metrics.csv`
- `R` `output/tables/table_18_forecast_2027_cv_metrics.csv` -> `output/tables/table_15_forecast_2027_cv_metrics.csv`
- `D` `output/tables/table_16_clean_cooking_forecast_oof.csv`
- `R` `output/tables/table_19_forecast_2027_regime_migration.csv` -> `output/tables/table_16_forecast_2027_regime_migration.csv`
- `D` `output/tables/table_17_clean_cooking_forecast_tuning.csv`
- `R` `output/tables/table_20_forecast_2027_country_projections.csv` -> `output/tables/table_17_forecast_2027_country_projections.csv`
- `M` `sdg_energy_transition_analysis.R`

</details>

## `32bb661` · 2026-11-26 — Add 2027 multi-target Elastic Net projections

- **Summary:** Added 2019 baseline panel (`data/sdg_energy_climate_panel_2019.csv`), ISO 3166 country mapping, and Elastic Net 2027 projection tables (`table_15` to `table_17`), updating R scripts, dashboard data/UI, and both READMEs.
- **Changed files (12):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/data/dashboard_data.js`
  - `M` `dashboard/data/dashboard_data.json`
  - `M` `dashboard/index.html`
  - `A` `data/iso3166_country_names.csv`
  - `A` `data/sdg_energy_climate_panel_2019.csv`
  - `M` `download_sdg_data.R`
  - `A` `output/tables/table_18_forecast_2027_cv_metrics.csv`
  - `A` `output/tables/table_19_forecast_2027_regime_migration.csv`
  - `A` `output/tables/table_20_forecast_2027_country_projections.csv`
  - `M` `sdg_energy_transition_analysis.R`

## `62ee948` · 2026-11-26 — Remove redundant legend hint text in dashboard

- **Summary:** Removed the unused `edaLegendHint` label and inline hint span from `dashboard/index.html`.
- **Changed files (1):**
  - `M` `dashboard/index.html`

## `c625c02` · 2026-11-26 — Enhance dashboard plot interactions and features

- **Summary:** Expanded interactive chart controls and plot details in `dashboard/index.html` and updated corresponding descriptions in both READMEs.
- **Changed files (3):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/index.html`

## `3e0c68c` · 2026-11-26 — Expand explanations of analysis findings

- **Summary:** Added deeper interpretation notes on key findings across `dashboard/index.html`, `README.md`, and `README.id.md`.
- **Changed files (3):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/index.html`

## `eff078c` · 2026-11-26 — Add continent map scopes with dynamic regime counts and stable topbar

- **Summary:** Added regional/continent zoom scopes with live regime counts and a stabilized top navigation bar in `dashboard/index.html`, updating both READMEs.
- **Changed files (3):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/index.html`

## `49c8327` · 2026-11-26 — Rewrite README with dashboard guide and assistant instructions

- **Summary:** Rewrote `README.md` and `README.id.md` to prioritize main findings and document dashboard tabs and data assistant usage.
- **Changed files (2):**
  - `M` `README.id.md`
  - `M` `README.md`

## `e055348` · 2026-11-26 — Align Indonesian and English country names to ISO 3166-1 (part 2)

- **Summary:** Completed ISO 3166-1 country name alignment across `dashboard/data/`, `dashboard/index.html`, `dashboard/bot.js`, `index.html`, and `README.id.md`.
- **Changed files (6):**
  - `M` `README.id.md`
  - `M` `dashboard/bot.js`
  - `M` `dashboard/data/dashboard_data.js`
  - `M` `dashboard/data/dashboard_data.json`
  - `M` `dashboard/index.html`
  - `M` `index.html`

## `f6131e7` · 2026-11-26 — Simplify assistant welcome message

- **Summary:** Shortened the opening greeting text in `dashboard/bot.js`.
- **Changed files (1):**
  - `M` `dashboard/bot.js`

## `081cd2c` · 2026-11-26 — Align country names to ISO 3166-1, add Alpha-2 support, and polish assistant

- **Summary:** Standardized country names to ISO 3166-1, added ISO Alpha-2 lookup support, and refined `dashboard/bot.js`, `worker/worker.js`, `dashboard/data/`, `dashboard/index.html`, and `index.html`.
- **Changed files (6):**
  - `M` `dashboard/bot.js`
  - `M` `dashboard/data/dashboard_data.js`
  - `M` `dashboard/data/dashboard_data.json`
  - `M` `dashboard/index.html`
  - `M` `index.html`
  - `M` `worker/worker.js`

## `f57735a` · 2026-11-25 — Refine English brand tag text on dashboard

- **Summary:** Updated the English `brand` header label to `SDG 7 · 13` in `dashboard/index.html`.
- **Changed files (1):**
  - `M` `dashboard/index.html`

## `9a1e38a` · 2026-11-25 — Refine brand tag text in dashboard header

- **Summary:** Standardized the `brand` header label to `SDG 7 · 13` in `dashboard/index.html`.
- **Changed files (1):**
  - `M` `dashboard/index.html`

## `34d328f` · 2026-11-25 — Adjust assistant footer labels in dashboard/bot.js

- **Summary:** Updated local-mode and AI-mode footer indicator strings in `dashboard/bot.js`.
- **Changed files (1):**
  - `M` `dashboard/bot.js`

## `79a6e1f` · 2026-11-25 — Add hybrid AI and typo-tolerant local data assistant with Cloudflare Worker proxy

- **Summary:** Introduced `dashboard/bot.js` (typo-tolerant local Q&A grounded in `dashboard_data.json`), optional Cloudflare Worker proxy (`worker/worker.js`, `worker/wrangler.toml`), and updated both READMEs.
- **Changed files (5):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/bot.js`
  - `A` `worker/worker.js`
  - `A` `worker/wrangler.toml`

## `edf27f4` · 2026-11-25 — Blend dashboard masthead gradient in light theme

- **Summary:** Added `--page-bg` variables and blended masthead background styling for the light theme in `dashboard/index.html`.
- **Changed files (1):**
  - `M` `dashboard/index.html`

## `31842ad` · 2026-11-25 — Simplify landing page eyebrow and footer text

- **Summary:** Simplified the eyebrow label and removed the extra image caption line in `index.html`.
- **Changed files (1):**
  - `M` `index.html`

## `3db6f34` · 2026-11-25 — Unify favicon and synchronize dashboard/landing updates

- **Summary:** Standardized the site favicon and synced assistant/page updates across `index.html`, `dashboard/index.html`, and `dashboard/bot.js`.
- **Changed files (3):**
  - `M` `dashboard/bot.js`
  - `M` `dashboard/index.html`
  - `M` `index.html`

## `cc91510` · 2026-11-25 — Launch Biomass Paradox landing page, visual assets, and data assistant

- **Summary:** Replaced the root redirect `index.html` with a full bilingual landing page backed by local WebP imagery (`dashboard/img/`), added `dashboard/bot.js`, updated `dashboard/index.html`, and updated both READMEs.
- **Changed files (11):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `A` `dashboard/bot.js`
  - `A` `dashboard/img/forest-canopy-1280.webp`
  - `A` `dashboard/img/forest-canopy-1920.webp`
  - `A` `dashboard/img/forest-canopy-768.webp`
  - `A` `dashboard/img/mist-band.webp`
  - `A` `dashboard/img/wood-chips-300.webp`
  - `A` `dashboard/img/wood-chips-600.webp`
  - `M` `dashboard/index.html`
  - `M` `index.html`

## `6c8ade4` · 2026-11-25 — Redesign energy dashboard and fix table and matrix interactions

- **Summary:** Redesigned `dashboard/index.html`, added cooking stove photography assets (`dashboard/img/laos-wood-stove-*.webp`), and fixed sorting and matrix click interactions.
- **Changed files (3):**
  - `A` `dashboard/img/laos-wood-stove-1240.webp`
  - `A` `dashboard/img/laos-wood-stove-640.webp`
  - `M` `dashboard/index.html`

## `462e15e` · 2026-11-25 — Improve country hover outline contrast in both map themes

- **Summary:** Added `--map-hover` and `.map-hover-halo` styles so hovered country borders stand out clearly in both light and dark map themes (`dashboard/index.html`).
- **Changed files (1):**
  - `M` `dashboard/index.html`

## `702de03` · 2026-11-25 — Add transition pathways, cleaned projections, and dashboard selection improvements

- **Summary:** Added 2019→2023 change-pathway clustering tables (`table_12`–`table_14`) and console output (`output/console_summary.txt`), refreshed dashboard JSON/UI, and updated both READMEs.
- **Changed files (13):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/data/dashboard_data.js`
  - `M` `dashboard/data/dashboard_data.json`
  - `M` `dashboard/index.html`
  - `M` `output/console_summary.txt`
  - `A` `output/tables/table_12_change_pathways_k_comparison.csv`
  - `A` `output/tables/table_13_change_pathway_profiles.csv`
  - `A` `output/tables/table_14_change_pathway_memberships.csv`
  - `A` `output/tables/table_15_clean_cooking_forecast_metrics.csv`
  - `A` `output/tables/table_16_clean_cooking_forecast_oof.csv`
  - `A` `output/tables/table_17_clean_cooking_forecast_tuning.csv`
  - `M` `sdg_energy_transition_analysis.R`

## `37529e5` · 2026-11-24 — Redesign energy dashboard and correct interactive country boundaries

- **Summary:** Updated `sdg_energy_transition_analysis.R`, regenerated `dashboard_data.json` / `dashboard_data.js`, and refined interactive country boundary mapping in `dashboard/index.html`.
- **Changed files (4):**
  - `M` `dashboard/data/dashboard_data.js`
  - `M` `dashboard/data/dashboard_data.json`
  - `M` `dashboard/index.html`
  - `M` `sdg_energy_transition_analysis.R`

## `166b3bc` · 2026-11-24 — Standardize English filenames, dashboard scripts, and bilingual documentation

- **Summary:** Standardized R scripts, data dictionary, output tables, figures, console summary, and dashboard scripts to English filenames and updated both READMEs.
<details>
<summary>Changed files (24)</summary>

- `M` `README.id.md`
- `M` `README.md`
- `M` `dashboard/index.html`
- `R` `data/kamus_data_sdg.csv` -> `data/sdg_data_dictionary.csv`
- `R` `unduh_data_resmi_sdg.R` -> `download_sdg_data.R`
- `R` `output/ringkasan_konsol.txt` -> `output/console_summary.txt`
- `R` `output/figures/fig01_evaluasi_komparatif_4_metode.png` -> `output/figures/fig01_four_method_comparison.png`
- `R` `output/figures/fig02_paradoks_biomassa_sdg7.png` -> `output/figures/fig02_biomass_paradox_sdg7.png`
- `R` `output/figures/fig03_pca_biplot_rezim_global.png` -> `output/figures/fig03_pca_biplot_global_regimes.png`
- `R` `output/figures/fig04_profil_zscore_centroid.png` -> `output/figures/fig04_centroid_zscore_profiles.png`
- `R` `output/figures/fig05_bauran_ebt_indonesia_asean.png` -> `output/figures/fig05_renewable_mix_indonesia_asean.png`
- `R` `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` -> `output/figures/fig06_migration_matrix_2015_2023.png`
- `R` `output/tables/tabel_01_audit_kualitas_data_2023.csv` -> `output/tables/table_01_data_quality_audit_2023.csv`
- `R` `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` -> `output/tables/table_02_descriptive_stats_transformation.csv`
- `R` `output/tables/tabel_03_pencilan_mahalanobis.csv` -> `output/tables/table_03_mahalanobis_outliers.csv`
- `R` `output/tables/tabel_04_evaluasi_komparatif_model.csv` -> `output/tables/table_04_model_comparison.csv`
- `R` `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` -> `output/tables/table_05_ari_agreement_between_methods.csv`
- `R` `output/tables/tabel_06_profil_rezim_global_2023.csv` -> `output/tables/table_06_global_regime_profiles_2023.csv`
- `R` `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` -> `output/tables/table_07_full_results_189_countries_2015_2023.csv`
- `R` `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` -> `output/tables/table_08_migration_matrix_2015_2023.csv`
- `R` `output/tables/tabel_09_benchmark_indonesia_asean.csv` -> `output/tables/table_09_indonesia_asean_benchmark.csv`
- `R` `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` -> `output/tables/table_10_two_regime_alternative_k2.csv`
- `R` `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` -> `output/tables/table_11_gmm_covariance_sensitivity.csv`
- `R` `analisis_sdg_transisi_energi.R` -> `sdg_energy_transition_analysis.R`

</details>

## `45ab277` · 2026-11-24 — Revert filename and documentation standardization commit

- **Summary:** Reverted commit `373af91`, temporarily restoring the earlier Indonesian filenames and structure across scripts, figures, tables, dashboard, and READMEs.
<details>
<summary>Changed files (24)</summary>

- `M` `README.id.md`
- `M` `README.md`
- `R` `sdg_energy_transition_analysis.R` -> `analisis_sdg_transisi_energi.R`
- `M` `dashboard/index.html`
- `R` `data/sdg_data_dictionary.csv` -> `data/kamus_data_sdg.csv`
- `R` `output/figures/fig01_four_method_comparison.png` -> `output/figures/fig01_evaluasi_komparatif_4_metode.png`
- `R` `output/figures/fig02_biomass_paradox_sdg7.png` -> `output/figures/fig02_paradoks_biomassa_sdg7.png`
- `R` `output/figures/fig03_pca_biplot_global_regimes.png` -> `output/figures/fig03_pca_biplot_rezim_global.png`
- `R` `output/figures/fig04_centroid_zscore_profiles.png` -> `output/figures/fig04_profil_zscore_centroid.png`
- `R` `output/figures/fig05_renewable_mix_indonesia_asean.png` -> `output/figures/fig05_bauran_ebt_indonesia_asean.png`
- `R` `output/figures/fig06_migration_matrix_2015_2023.png` -> `output/figures/fig06_matriks_migrasi_paris_2015_2023.png`
- `R` `output/console_summary.txt` -> `output/ringkasan_konsol.txt`
- `R` `output/tables/table_01_data_quality_audit_2023.csv` -> `output/tables/tabel_01_audit_kualitas_data_2023.csv`
- `R` `output/tables/table_02_descriptive_stats_transformation.csv` -> `output/tables/tabel_02_statistik_deskriptif_transformasi.csv`
- `R` `output/tables/table_03_mahalanobis_outliers.csv` -> `output/tables/tabel_03_pencilan_mahalanobis.csv`
- `R` `output/tables/table_04_model_comparison.csv` -> `output/tables/tabel_04_evaluasi_komparatif_model.csv`
- `R` `output/tables/table_05_ari_agreement_between_methods.csv` -> `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv`
- `R` `output/tables/table_06_global_regime_profiles_2023.csv` -> `output/tables/tabel_06_profil_rezim_global_2023.csv`
- `R` `output/tables/table_07_full_results_189_countries_2015_2023.csv` -> `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv`
- `R` `output/tables/table_08_migration_matrix_2015_2023.csv` -> `output/tables/tabel_08_matriks_migrasi_2015_2023.csv`
- `R` `output/tables/table_09_indonesia_asean_benchmark.csv` -> `output/tables/tabel_09_benchmark_indonesia_asean.csv`
- `R` `output/tables/table_10_two_regime_alternative_k2.csv` -> `output/tables/tabel_10_alternatif_dua_rezim_k2.csv`
- `R` `output/tables/table_11_gmm_covariance_sensitivity.csv` -> `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv`
- `R` `download_sdg_data.R` -> `unduh_data_resmi_sdg.R`

</details>

## `373af91` · 2026-11-24 — Standardize filenames to English and clean up dashboard and script text

- **Summary:** Renamed R scripts, data dictionary, tables, and figures to English, updated `dashboard/index.html`, and standardized text in `README.md` and `README.id.md`.
<details>
<summary>Changed files (24)</summary>

- `M` `README.id.md`
- `M` `README.md`
- `M` `dashboard/index.html`
- `R` `data/kamus_data_sdg.csv` -> `data/sdg_data_dictionary.csv`
- `R` `unduh_data_resmi_sdg.R` -> `download_sdg_data.R`
- `R` `output/ringkasan_konsol.txt` -> `output/console_summary.txt`
- `R` `output/figures/fig01_evaluasi_komparatif_4_metode.png` -> `output/figures/fig01_four_method_comparison.png`
- `R` `output/figures/fig02_paradoks_biomassa_sdg7.png` -> `output/figures/fig02_biomass_paradox_sdg7.png`
- `R` `output/figures/fig03_pca_biplot_rezim_global.png` -> `output/figures/fig03_pca_biplot_global_regimes.png`
- `R` `output/figures/fig04_profil_zscore_centroid.png` -> `output/figures/fig04_centroid_zscore_profiles.png`
- `R` `output/figures/fig05_bauran_ebt_indonesia_asean.png` -> `output/figures/fig05_renewable_mix_indonesia_asean.png`
- `R` `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` -> `output/figures/fig06_migration_matrix_2015_2023.png`
- `R` `output/tables/tabel_01_audit_kualitas_data_2023.csv` -> `output/tables/table_01_data_quality_audit_2023.csv`
- `R` `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` -> `output/tables/table_02_descriptive_stats_transformation.csv`
- `R` `output/tables/tabel_03_pencilan_mahalanobis.csv` -> `output/tables/table_03_mahalanobis_outliers.csv`
- `R` `output/tables/tabel_04_evaluasi_komparatif_model.csv` -> `output/tables/table_04_model_comparison.csv`
- `R` `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` -> `output/tables/table_05_ari_agreement_between_methods.csv`
- `R` `output/tables/tabel_06_profil_rezim_global_2023.csv` -> `output/tables/table_06_global_regime_profiles_2023.csv`
- `R` `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` -> `output/tables/table_07_full_results_189_countries_2015_2023.csv`
- `R` `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` -> `output/tables/table_08_migration_matrix_2015_2023.csv`
- `R` `output/tables/tabel_09_benchmark_indonesia_asean.csv` -> `output/tables/table_09_indonesia_asean_benchmark.csv`
- `R` `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` -> `output/tables/table_10_two_regime_alternative_k2.csv`
- `R` `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` -> `output/tables/table_11_gmm_covariance_sensitivity.csv`
- `R` `analisis_sdg_transisi_energi.R` -> `sdg_energy_transition_analysis.R`

</details>

## `07480e3` · 2026-11-24 — Rewrite README and add Indonesian README

- **Summary:** Rewrote `README.md` and added `README.id.md` for bilingual documentation.
- **Changed files (2):**
  - `A` `README.id.md`
  - `M` `README.md`

## `c9ec5f4` · 2026-11-24 — Fix root landing redirect page

- **Summary:** Updated the root `index.html` redirect so visitors open the dashboard properly.
- **Changed files (1):**
  - `A` `index.html`

## `42e0dd3` · 2026-11-24 — Initial upload of clean energy transition analysis and interactive dashboard

- **Summary:** Uploaded the initial R analysis (`analisis_sdg_transisi_energi.R`), 2015–2023 panel data and dictionary, 11 result tables, 6 figures, console summary, and interactive dashboard (`dashboard/`, `index.html`, `README.md`).
<details>
<summary>Changed files (26)</summary>

- `A` `README.md`
- `A` `analisis_sdg_transisi_energi.R`
- `A` `dashboard/data/dashboard_data.js`
- `A` `dashboard/data/dashboard_data.json`
- `A` `dashboard/index.html`
- `A` `data/kamus_data_sdg.csv`
- `A` `data/sdg_energy_climate_panel_2015_2023.csv`
- `A` `output/figures/fig01_evaluasi_komparatif_4_metode.png`
- `A` `output/figures/fig02_paradoks_biomassa_sdg7.png`
- `A` `output/figures/fig03_pca_biplot_rezim_global.png`
- `A` `output/figures/fig04_profil_zscore_centroid.png`
- `A` `output/figures/fig05_bauran_ebt_indonesia_asean.png`
- `A` `output/figures/fig06_matriks_migrasi_paris_2015_2023.png`
- `A` `output/ringkasan_konsol.txt`
- `A` `output/tables/tabel_01_audit_kualitas_data_2023.csv`
- `A` `output/tables/tabel_02_statistik_deskriptif_transformasi.csv`
- `A` `output/tables/tabel_03_pencilan_mahalanobis.csv`
- `A` `output/tables/tabel_04_evaluasi_komparatif_model.csv`
- `A` `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv`
- `A` `output/tables/tabel_06_profil_rezim_global_2023.csv`
- `A` `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv`
- `A` `output/tables/tabel_08_matriks_migrasi_2015_2023.csv`
- `A` `output/tables/tabel_09_benchmark_indonesia_asean.csv`
- `A` `output/tables/tabel_10_alternatif_dua_rezim_k2.csv`
- `A` `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv`
- `A` `unduh_data_resmi_sdg.R`

</details>
