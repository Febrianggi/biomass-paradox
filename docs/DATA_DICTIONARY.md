# Data Dictionary

**English** · [Bahasa Indonesia](DATA_DICTIONARY.id.md) · [Back to README](../README.md)

Complete variable reference for the raw panels (`data/`), country-name lookup, and country-level analysis tables (`output/tables/`). A compact CSV summary of the 15 primary indicators is also stored in [`sdg_data_dictionary.csv`](../data/sdg_data_dictionary.csv).

---

## 1. Raw Panel Files

- [`sdg_energy_climate_panel_2023.csv`](../data/sdg_energy_climate_panel_2023.csv) — 215 World Bank sovereign economies × 34 columns (189 complete cases on the six core indicators, covering 8.02 billion people).
- [`sdg_energy_climate_panel_2019.csv`](../data/sdg_energy_climate_panel_2019.csv) — 215 World Bank sovereign economies × 33 columns (189 complete cases matching the 2023 cohort; `co2_gdp_ppp_iea` is present only in the saved 2023 panel and is unused in modeling).

### 1.1 Six Core Clustering Features (`X1`–`X6`)

All six indicators enter the 2023 clustering fit and the 2019 / 2027* centroid projections. Right-skewed positive indicators (`X4`–`X6`) are transformed with `log(1 + x)` before 2023 Z-score standardisation.

| Variable | Official Series Code | SDG Target / Indicator | Custodian | Unit | Model Transformation |
|---|---|---|---|---|---|
| `elec_access` | `EG_ACS_ELEC` (`ALLAREA`) | SDG 7.1 / 7.1.1 | World Bank / ESMAP (UNSD) | % of population | Z-score (`X1`) |
| `clean_cooking` | `EG_EGY_CLEAN` (`ALLAREA`) | SDG 7.1 / 7.1.2 | WHO (UNSD) | % of population | Z-score (`X2`) |
| `renew_share_tfec` | `EG_FEC_RNEW` | SDG 7.2 / 7.2.1 | IEA / IRENA / UNSD | % of total final energy consumption | Z-score (`X3`) |
| `renew_cap_wpc` | `EG_EGY_RNEW` (`ALL`) | SDG 7.b / 7.b.1 & 12.a.1 | IRENA (UNSD) | Watts per capita | `log(1 + x)`, then Z-score (`X4`) |
| `energy_intensity` | `EG_EGY_PRIM` | SDG 7.3 / 7.3.1 | IEA / UNSD | MJ per constant 2021 PPP USD GDP | `log(1 + x)`, then Z-score (`X5`) |
| `co2_per_capita` | `EN.GHG.CO2.PC.CE.AR5` / `EN_ATM_CO2` | SDG 13.2 / 9.4 (13.2.2 / 9.4.1) | EC-JRC EDGAR AR5 (WB) & IEA (UNSD) | tonnes CO2 per capita | `log(1 + x)`, then Z-score (`X6`) |

### 1.2 External Validators, Renewable Technology Mix, and CO2 Helper Columns

None of these variables are used to fit the clustering models.

| Variable | Official Series Code / Derivation | SDG Context | Custodian | Unit | Analytical Role |
|---|---|---|---|---|---|
| `elec_rural` | `EG_ACS_ELEC` (`RURAL`) | SDG 7.1 / 7.1.1 | World Bank / UNSD | % of rural population | Rural electrification gap exploration |
| `cap_solar_wpc` | `EG_EGY_RNEW` (`SOLAR`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watts per capita | Renewable electricity mix (solar) |
| `cap_wind_wpc` | `EG_EGY_RNEW` (`WIND`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watts per capita | Renewable electricity mix (wind) |
| `cap_hydro_wpc` | `EG_EGY_RNEW` (`HYDROPOWER`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watts per capita | Renewable electricity mix (hydropower) |
| `cap_geothermal_wpc` | `EG_EGY_RNEW` (`GEOTHERMAL`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watts per capita | Renewable electricity mix (geothermal) |
| `cap_bioenergy_wpc` | `EG_EGY_RNEW` (`BIOENERGY`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watts per capita | Renewable electricity mix (modern bioenergy) |
| `cap_marine_wpc` | `EG_EGY_RNEW` (`MARINE`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watts per capita | Renewable electricity mix (marine; raw panel only) |
| `gdp_pc_ppp` | `NY.GDP.PCAP.PP.KD` | SDG 8.1 / 8.1.1 (proxy) | World Bank WDI | constant 2021 PPP USD | Leakage-free external validation (Kruskal-Wallis) |
| `urban_pct` | `SP.URB.TOTL.IN.ZS` | SDG 11 (context) | UN Population Div / WB | % of total population | Leakage-free external validation (Kruskal-Wallis) |
| `population` | `SP.POP.TOTL` | Context | UN Population Div / WB | People | Population weighting by regime and denominator for `co2_pc_iea` |
| `co2_pc_edgar` | `EN.GHG.CO2.PC.CE.AR5` | SDG 13.2 / 13.2.2 | EC-JRC EDGAR AR5 (WB) | tonnes CO2 per capita | Primary source for `co2_per_capita` (186 of 189 complete cases) |
| `co2_mt_iea` | `EN_ATM_CO2` (`TOTAL`) | SDG 9.4 / 9.4.1 | IEA (UNSD) | Million tonnes CO2 | National CO2 total used for IEA per-capita fallback |
| `co2_pc_iea` | `(co2_mt_iea * 1e6) / population` | SDG 9.4 / 9.4.1 | Derived (IEA & WB) | tonnes CO2 per capita | Fallback for `co2_per_capita` when EDGAR is missing (`MNE`, `SRB`, `SSD` in `n = 189`) |
| `co2_source` | Derived (`WB_EDGAR_AR5` / `UN_SDG_IEA` / `NA`) | Audit | Script-derived | Category | Provenance flag recording which source supplied `co2_per_capita` |
| `co2_gdp_ppp_iea` | `EN_ATM_CO2GDP` | SDG 9.4 / 9.4.1 | IEA (UNSD) | kg CO2 per PPP USD | Carbon intensity of GDP (saved in 2023 panel only; unused in modeling) |

### 1.3 Identity and Geographic Metadata

| Variable | Type | Source | Description |
|---|---|---|---|
| `iso3` | String (3 chars) | World Bank / ISO 3166-1 alpha-3 | Primary country key across all datasets |
| `iso2` | String (2 chars) | World Bank / ISO 3166-1 alpha-2 | Two-letter country code |
| `m49` | String (numeric) | UN Statistics Division | UN M49 numeric area code used to join UNSD SDG API series to World Bank metadata |
| `year` | Integer | UNSD & World Bank | Observation year (`2019` or `2023`) |
| `country_en` | String | World Bank API v2 | Official World Bank English economy name |
| `region`, `region_id` | String | World Bank API v2 | World Bank geographic region name and 3-letter code |
| `income_group`, `income_id` | String | World Bank API v2 | World Bank income classification and 3-letter code |
| `lon`, `lat` | Numeric | World Bank API v2 | Capital-city longitude and latitude (degrees) |
| `is_un_member` | Logical | `countrycode` (`un.name.en`) | `TRUE` for the 193 UN member states |
| `is_asean` | Logical | Script-derived | `TRUE` for the 11 ASEAN nations (`BRN`, `IDN`, `KHM`, `LAO`, `MMR`, `MYS`, `PHL`, `SGP`, `THA`, `TLS`, `VNM`) |

---

## 2. Country Name Lookup (`iso3166_country_names.csv`)

[`iso3166_country_names.csv`](../data/iso3166_country_names.csv) (189 rows × 4 columns) aligns bilingual display names in the dashboard to ISO 3166-1:

| Variable | Type | Description |
|---|---|---|
| `iso3` | String | ISO 3166-1 alpha-3 code matching the 189 analysed economies |
| `iso2` | String | ISO 3166-1 alpha-2 code (read without converting Namibia `"NA"` to missing) |
| `country_en_iso` | String | Short English country name following ISO 3166-1 |
| `country_id` | String | Indonesian country name used in the Indonesian dashboard interface |

---

## 3. Analysis Result Tables (`output/tables/`)

All 18 CSV files in [`output/tables/`](../output/tables) are generated deterministically (`seed = 2026`) by [`sdg_energy_transition_analysis.R`](../analysis/sdg_energy_transition_analysis.R) and [`sdg_energy_transition_analysis.Rmd`](../analysis/sdg_energy_transition_analysis.Rmd).

### 3.1 Country-Level Datasets (189 Rows Each)

#### `table_07_full_results_189_countries_2019_2023.csv` (49 columns)
| Column(s) | Type | Description |
|---|---|---|
| `iso3`, `country_en`, `region`, `income_group`, `is_asean`, `population`, `gdp_pc_ppp`, `urban_pct`, `elec_rural`, `cap_solar_wpc`..`cap_bioenergy_wpc` | Mixed | Country identifiers, external validators, and 2023 renewable technology mix |
| `elec_2019`..`co2_pc_2019`, `elec_2023`..`co2_pc_2023` | Numeric | Raw values of the six core indicators in 2019 and 2023 |
| `pc1_2019`, `pc2_2019`, `pc1_2023`, `pc2_2023` | Numeric | Principal component scores (PC1 = 59.4% variance, PC2 = 17.6%) using 2023 scaling and rotation |
| `regime_k2`, `kode_k2` | Integer / String | Binary K-Means `k = 2` alternative (`1`/`2`, `B1`/`B2`) |
| `regime_2019`, `kode_2019` | Integer / String | 2019 regime projected onto frozen 2023 scaling and K-Means `k = 4` centroids (`R1`–`R4`) |
| `regime_2023`, `kode_2023`, `nama_id`, `nama_en` | Integer / String | Primary 2023 K-Means `k = 4` regime assignment and bilingual labels |
| `regime_pam`, `regime_ward`, `regime_gmm` | Integer | Aligned `k = 4` cluster assignments (`1`–`4`) for PAM, Ward's D2, and GMM (`VEV`) |
| `sil_width`, `gmm_uncert`, `dist_to_centroid` | Numeric | Individual K-Means `k = 4` Silhouette width, GMM posterior uncertainty, and Euclidean distance to the 2023 centroid in Z-score space |
| `status_migrasi` | String | 2019-to-2023 regime transition label |
| `delta_cooking`, `delta_renew_cap`, `delta_energy_int`, `delta_co2_pc` | Numeric | Rounded (`2` decimals) 2023 minus 2019 changes on four highlighted indicators |

#### `table_14_change_pathway_memberships.csv` (15 columns)
| Column(s) | Type | Description |
|---|---|---|
| `iso3`, `country_en`, `kode_2019`, `kode_2023` | String | Economy identifiers and 2019 / 2023 regimes |
| `pathway`, `memb_max`, `memb_P1`, `memb_P2`, `memb_P3` | String / Numeric | Assigned FANNY (`k = 3`, `memb.exp = 1.3`) change pathway (`P1`–`P3`), maximum fuzzy membership, and per-pathway membership weights |
| `d_elec`, `d_cook`, `d_rshare`, `d_cap`, `d_int`, `d_co2` | Numeric | Unrounded raw 2023 minus 2019 differences across all six core indicators |

#### `table_17_forecast_2027_country_projections.csv` (20 columns)
| Column(s) | Type | Description |
|---|---|---|
| `iso3`, `country_en`, `kode_2019`, `kode_2023` | String | Economy identifiers and historical regimes |
| `regime_2027`, `kode_2027`, `berubah_2027` | Integer / String / Logical | Projected 2027 regime on frozen 2023 centroids and indicator flag for a projected shift vs 2023 |
| `margin_centroid_2027` | Numeric | Distance margin (`d2 - d1` in Z-score space) between the second-nearest and nearest 2023 centroid; values near zero (e.g., `CAN 0.003`, `CHN 0.005`) indicate borderline crossings |
| `elec_2027`..`co2_pc_2027` | Numeric | Multi-target Elastic Net projected 2027 values for all six indicators |
| `d_elec_23_27`..`d_co2_23_27` | Numeric | Projected 2027 minus actual 2023 indicator changes |

### 3.2 Summary and Diagnostic Tables (15 Files)

| File | Scope |
|---|---|
| [`table_01_data_quality_audit_2023.csv`](../output/tables/table_01_data_quality_audit_2023.csv) | Missingness, bounds, medians, and 100%-ceiling share across 215 economies (2023) |
| [`table_02_descriptive_stats_transformation.csv`](../output/tables/table_02_descriptive_stats_transformation.csv) | Raw descriptive statistics and skewness before vs after `log(1 + x)` (`n = 189`) |
| [`table_03_mahalanobis_outliers.csv`](../output/tables/table_03_mahalanobis_outliers.csv) | Six economies exceeding `D^2 > 22.46` (`chi^2_{6, 0.999}`), retained as genuine regimes |
| [`table_04_model_comparison.csv`](../output/tables/table_04_model_comparison.csv) | Internal validity metrics and `B = 500` bootstrap Jaccard across 4 methods × `k = 2..6` |
| [`table_05_ari_agreement_between_methods.csv`](../output/tables/table_05_ari_agreement_between_methods.csv) | Pairwise Adjusted Rand Index (ARI) matrix among K-Means, PAM, Ward's D2, and GMM at `k = 4` |
| [`table_06_global_regime_profiles_2023.csv`](../output/tables/table_06_global_regime_profiles_2023.csv) | Means, medians, population shares, external validators, nearest-center economies, and PAM medoids for `R1`–`R4` |
| [`table_08_migration_matrix_2019_2023.csv`](../output/tables/table_08_migration_matrix_2019_2023.csv) | `4 × 4` regime transition counts from 2019 to 2023 |
| [`table_09_indonesia_asean_benchmark.csv`](../output/tables/table_09_indonesia_asean_benchmark.csv) | 11 ASEAN nations across 2019–2023 regimes, core indicators, and IRENA renewable technology mix |
| [`table_10_two_regime_alternative_k2.csv`](../output/tables/table_10_two_regime_alternative_k2.csv) | Binary `k = 2` (`B1` vs `B2`) profiles and nested `R1`–`R4` composition |
| [`table_11_gmm_covariance_sensitivity.csv`](../output/tables/table_11_gmm_covariance_sensitivity.csv) | Component variances and K-Means agreement for unconstrained GMM (`VEV`) vs isotropic spherical GMM (`EII`) |
| [`table_12_change_pathways_k_comparison.csv`](../output/tables/table_12_change_pathways_k_comparison.csv) | `k = 2..6` stability and validity grid for FANNY (log-diff & raw-diff) and PAM |
| [`table_13_change_pathway_profiles.csv`](../output/tables/table_13_change_pathway_profiles.csv) | Median indicator changes, Z-centroids, and 2023 regime composition for pathways `P1`–`P3` |
| [`table_15_forecast_2027_cv_metrics.csv`](../output/tables/table_15_forecast_2027_cv_metrics.csv) | 10-fold out-of-fold MAE, RMSE, `R^2`, and paired-bootstrap 95% CIs (`2019 -> 2023`) for persistence, own-lag OLS, and Elastic Net |
| [`table_16_forecast_2027_regime_migration.csv`](../output/tables/table_16_forecast_2027_regime_migration.csv) | Projected `2023 -> 2027` regime transition counts and out-of-fold regime agreement metrics |
| [`table_16b_transition_check.csv`](../output/tables/table_16b_transition_check.csv) | `2 × 2` binary transition confusion table (`actual_shift` vs `predicted_shift`) on the frozen 2023 regime map |
