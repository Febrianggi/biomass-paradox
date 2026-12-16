# Kamus Data (Data Dictionary)

[English](DATA_DICTIONARY.md) · **Bahasa Indonesia** · [Kembali ke README](README.id.md)

Referensi lengkap seluruh variabel pada berkas panel mentah (`data/`), tabel padanan nama negara, dan tabel hasil analisis tingkat negara (`output/tables/`). Ringkasan CSV untuk 15 indikator utama juga tersedia di [`sdg_data_dictionary.csv`](../data/sdg_data_dictionary.csv).

---

## 1. Berkas Panel Mentah

- [`sdg_energy_climate_panel_2023.csv`](../data/sdg_energy_climate_panel_2023.csv) — 215 ekonomi berdaulat World Bank × 34 kolom (189 negara *complete-case* pada enam fitur inti, mencakup 8,02 miliar jiwa).
- [`sdg_energy_climate_panel_2019.csv`](../data/sdg_energy_climate_panel_2019.csv) — 215 ekonomi berdaulat World Bank × 33 kolom (189 negara *complete-case* yang identik dengan kohort 2023; kolom `co2_gdp_ppp_iea` hanya ada di panel 2023 tersimpan dan tidak dipakai dalam pemodelan).

### 1.1 Enam Fitur Inti Clustering (`X1`–`X6`)

Keenam indikator ini masuk ke pelatihan *clustering* 2023 serta proyeksi centroid 2019 dan 2027*. Tiga indikator positif berekor kanan (`X4`–`X6`) ditransformasi dengan `log(1 + x)` sebelum standardisasi Z-score memakai parameter tahun 2023.

| Variabel | Kode Seri Resmi | Target / Indikator SDG | Kustodian | Satuan | Transformasi Model |
|---|---|---|---|---|---|
| `elec_access` | `EG_ACS_ELEC` (`ALLAREA`) | SDG 7.1 / 7.1.1 | World Bank / ESMAP (UNSD) | % populasi | Z-score (`X1`) |
| `clean_cooking` | `EG_EGY_CLEAN` (`ALLAREA`) | SDG 7.1 / 7.1.2 | WHO (UNSD) | % populasi | Z-score (`X2`) |
| `renew_share_tfec` | `EG_FEC_RNEW` | SDG 7.2 / 7.2.1 | IEA / IRENA / UNSD | % konsumsi energi final total | Z-score (`X3`) |
| `renew_cap_wpc` | `EG_EGY_RNEW` (`ALL`) | SDG 7.b / 7.b.1 & 12.a.1 | IRENA (UNSD) | Watt per kapita | `log(1 + x)`, lalu Z-score (`X4`) |
| `energy_intensity` | `EG_EGY_PRIM` | SDG 7.3 / 7.3.1 | IEA / UNSD | MJ per USD PPP konstan 2021 | `log(1 + x)`, lalu Z-score (`X5`) |
| `co2_per_capita` | `EN.GHG.CO2.PC.CE.AR5` / `EN_ATM_CO2` | SDG 13.2 / 9.4 (13.2.2 / 9.4.1) | EC-JRC EDGAR AR5 (WB) & IEA (UNSD) | ton CO2 per kapita | `log(1 + x)`, lalu Z-score (`X6`) |

### 1.2 Variabel Validasi Eksternal, Bauran Teknologi EBT, dan Kolom Pembantu CO2

Seluruh variabel di bawah ini **tidak** dimasukkan ke pelatihan model *clustering*.

| Variabel | Kode Seri Resmi / Turunan | Konteks SDG | Kustodian | Satuan | Peran Analisis |
|---|---|---|---|---|---|
| `elec_rural` | `EG_ACS_ELEC` (`RURAL`) | SDG 7.1 / 7.1.1 | World Bank / UNSD | % populasi perdesaan | Eksplorasi ketimpangan akses listrik perdesaan |
| `cap_solar_wpc` | `EG_EGY_RNEW` (`SOLAR`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watt per kapita | Bauran listrik EBT (tenaga surya) |
| `cap_wind_wpc` | `EG_EGY_RNEW` (`WIND`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watt per kapita | Bauran listrik EBT (tenaga angin) |
| `cap_hydro_wpc` | `EG_EGY_RNEW` (`HYDROPOWER`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watt per kapita | Bauran listrik EBT (tenaga air) |
| `cap_geothermal_wpc` | `EG_EGY_RNEW` (`GEOTHERMAL`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watt per kapita | Bauran listrik EBT (panas bumi) |
| `cap_bioenergy_wpc` | `EG_EGY_RNEW` (`BIOENERGY`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watt per kapita | Bauran listrik EBT (bioenergi modern) |
| `cap_marine_wpc` | `EG_EGY_RNEW` (`MARINE`) | SDG 7.b / 7.b.1 | IRENA (UNSD) | Watt per kapita | Bauran listrik EBT (energi laut; hanya di panel mentah) |
| `gdp_pc_ppp` | `NY.GDP.PCAP.PP.KD` | SDG 8.1 / 8.1.1 (proksi) | World Bank WDI | USD PPP konstan 2021 | Validasi eksternal bebas bocor (uji Kruskal-Wallis) |
| `urban_pct` | `SP.URB.TOTL.IN.ZS` | SDG 11 (konteks) | UN Population Div / WB | % populasi perkotaan | Validasi eksternal bebas bocor (uji Kruskal-Wallis) |
| `population` | `SP.POP.TOTL` | Konteks | UN Population Div / WB | Jiwa | Bobot populasi per rezim & pembagi `co2_pc_iea` |
| `co2_pc_edgar` | `EN.GHG.CO2.PC.CE.AR5` | SDG 13.2 / 13.2.2 | EC-JRC EDGAR AR5 (WB) | ton CO2 per kapita | Sumber primer `co2_per_capita` (186 dari 189 negara *complete-case*) |
| `co2_mt_iea` | `EN_ATM_CO2` (`TOTAL`) | SDG 9.4 / 9.4.1 | IEA (UNSD) | Juta ton CO2 | Total emisi CO2 nasional untuk cadangan per kapita IEA |
| `co2_pc_iea` | `(co2_mt_iea * 1e6) / population` | SDG 9.4 / 9.4.1 | Turunan (IEA & WB) | ton CO2 per kapita | Cadangan `co2_per_capita` saat EDGAR kosong (`MNE`, `SRB`, `SSD` pada `n = 189`) |
| `co2_source` | Turunan (`WB_EDGAR_AR5` / `UN_SDG_IEA` / `NA`) | Audit | Turunan skrip R | Kategori | Penanda sumber asal angka `co2_per_capita` |
| `co2_gdp_ppp_iea` | `EN_ATM_CO2GDP` | SDG 9.4 / 9.4.1 | IEA (UNSD) | kg CO2 per USD PPP | Intensitas karbon terhadap PDB (hanya di panel 2023; tidak dipakai model) |

### 1.3 Identitas dan Metadata Geografis

| Variabel | Tipe | Sumber | Keterangan |
|---|---|---|---|
| `iso3` | String (3 huruf) | World Bank / ISO 3166-1 alpha-3 | Kunci primer negara di seluruh berkas |
| `iso2` | String (2 huruf) | World Bank / ISO 3166-1 alpha-2 | Kode negara dua huruf |
| `m49` | String (angka) | UN Statistics Division | Kode wilayah UN M49 untuk menggabungkan seri UNSD SDG API dengan metadata World Bank |
| `year` | Integer | UNSD & World Bank | Tahun observasi (`2019` atau `2023`) |
| `country_en` | String | World Bank API v2 | Nama resmi ekonomi versi World Bank (bahasa Inggris) |
| `region`, `region_id` | String | World Bank API v2 | Nama wilayah World Bank dan kode singkat 3 huruf |
| `income_group`, `income_id` | String | World Bank API v2 | Kelompok pendapatan World Bank dan kode singkat 3 huruf |
| `lon`, `lat` | Numerik | World Bank API v2 | Bujur dan lintang ibu kota (derajat) |
| `is_un_member` | Logikal | `countrycode` (`un.name.en`) | `TRUE` untuk 193 negara anggota PBB |
| `is_asean` | Logikal | Turunan skrip R | `TRUE` untuk 11 negara ASEAN (`BRN`, `IDN`, `KHM`, `LAO`, `MMR`, `MYS`, `PHL`, `SGP`, `THA`, `TLS`, `VNM`) |

---

## 2. Padanan Nama Negara (`iso3166_country_names.csv`)

[`iso3166_country_names.csv`](../data/iso3166_country_names.csv) (189 baris × 4 kolom) menyelaraskan nama negara dwibahasa pada dashboard ke standar ISO 3166-1:

| Variabel | Tipe | Keterangan |
|---|---|---|
| `iso3` | String | Kode ISO 3166-1 alpha-3 untuk 189 ekonomi yang dianalisis |
| `iso2` | String | Kode ISO 3166-1 alpha-2 (dibaca tanpa mengubah `"NA"` Namibia menjadi nilai hilang) |
| `country_en_iso` | String | Nama singkat negara bahasa Inggris mengikuti ISO 3166-1 |
| `country_id` | String | Nama negara bahasa Indonesia pada antarmuka dashboard |

---

## 3. Tabel Hasil Analisis (`output/tables/`)

Seluruh 18 berkas CSV di [`output/tables/`](../output/tables) dihasilkan secara deterministik (`seed = 2026`) oleh [`sdg_energy_transition_analysis.R`](../analysis/sdg_energy_transition_analysis.R) dan [`sdg_energy_transition_analysis.Rmd`](../analysis/sdg_energy_transition_analysis.Rmd).

### 3.1 Dataset Tingkat Negara (Masing-Masing 189 Baris)

#### `table_07_full_results_189_countries_2019_2023.csv` (49 kolom)
| Kolom | Tipe | Keterangan |
|---|---|---|
| `iso3`, `country_en`, `region`, `income_group`, `is_asean`, `population`, `gdp_pc_ppp`, `urban_pct`, `elec_rural`, `cap_solar_wpc`..`cap_bioenergy_wpc` | Campuran | Identitas negara, validator eksternal, dan bauran teknologi EBT 2023 |
| `elec_2019`..`co2_pc_2019`, `elec_2023`..`co2_pc_2023` | Numerik | Nilai asli enam indikator inti tahun 2019 dan 2023 |
| `pc1_2019`, `pc2_2019`, `pc1_2023`, `pc2_2023` | Numerik | Skor komponen utama PCA (PC1 = 59,4% varians, PC2 = 17,6%) memakai scaling & rotasi 2023 |
| `regime_k2`, `kode_k2` | Integer / String | Alternatif partisi biner K-Means `k = 2` (`1`/`2`, `B1`/`B2`) |
| `regime_2019`, `kode_2019` | Integer / String | Rezim 2019 hasil proyeksi ke parameter scaling & centroid K-Means `k = 4` tahun 2023 (`R1`–`R4`) |
| `regime_2023`, `kode_2023`, `nama_id`, `nama_en` | Integer / String | Rezim utama 2023 K-Means `k = 4` beserta label Indonesia & Inggris |
| `regime_pam`, `regime_ward`, `regime_gmm` | Integer | Keanggotaan klaster `k = 4` terurut deterministik (`1`–`4`) untuk PAM, Ward's D2, dan GMM (`VEV`) |
| `sil_width`, `gmm_uncert`, `dist_to_centroid` | Numerik | Lebar Silhouette individu K-Means `k = 4`, ketidakpastian posterior GMM, dan jarak Euklides ke centroid 2023 (ruang Z-score) |
| `status_migrasi` | String | Label perpindahan rezim 2019 ke 2023 |
| `delta_cooking`, `delta_renew_cap`, `delta_energy_int`, `delta_co2_pc` | Numerik | Perubahan 2023 dikurangi 2019 (dibulatkan 2 desimal) pada empat indikator sorotan |

#### `table_14_change_pathway_memberships.csv` (15 kolom)
| Kolom | Tipe | Keterangan |
|---|---|---|
| `iso3`, `country_en`, `kode_2019`, `kode_2023` | String | Identitas ekonomi serta rezim 2019 dan 2023 |
| `pathway`, `memb_max`, `memb_P1`, `memb_P2`, `memb_P3` | String / Numerik | Jalur perubahan FANNY (`k = 3`, `memb.exp = 1,3`; `P1`–`P3`), keanggotaan fuzzy maksimum, dan bobot keanggotaan tiap jalur |
| `d_elec`, `d_cook`, `d_rshare`, `d_cap`, `d_int`, `d_co2` | Numerik | Selisih mentah tanpa pembulatan (2023 − 2019) untuk seluruh enam indikator inti |

#### `table_17_forecast_2027_country_projections.csv` (20 kolom)
| Kolom | Tipe | Keterangan |
|---|---|---|
| `iso3`, `country_en`, `kode_2019`, `kode_2023` | String | Identitas ekonomi dan rezim historis |
| `regime_2027`, `kode_2027`, `berubah_2027` | Integer / String / Logikal | Rezim proyeksi 2027 pada centroid tetap 2023 serta penanda apakah berubah dari 2023 |
| `margin_centroid_2027` | Numerik | Selisih jarak (`d2 - d1` pada ruang Z-score) antara centroid terdekat kedua dan terdekat pertama; nilai mendekati nol (mis. `CAN 0,003`, `CHN 0,005`) menandai perbatasan tipis |
| `elec_2027`..`co2_pc_2027` | Numerik | Nilai proyeksi 2027 dari model Elastic Net multivariabel untuk keenam indikator |
| `d_elec_23_27`..`d_co2_23_27` | Numerik | Selisih proyeksi 2027 dikurangi nilai aktual 2023 |

### 3.2 Tabel Ringkasan dan Diagnostik (15 Berkas)

| Berkas | Cakupan |
|---|---|
| [`table_01_data_quality_audit_2023.csv`](../output/tables/table_01_data_quality_audit_2023.csv) | Data hilang, rentang nilai, median, dan persentase batas atas 100% pada 215 ekonomi (2023) |
| [`table_02_descriptive_stats_transformation.csv`](../output/tables/table_02_descriptive_stats_transformation.csv) | Statistik deskriptif dan perubahan kemencengan (*skewness*) sebelum vs sesudah `log(1 + x)` (`n = 189`) |
| [`table_03_mahalanobis_outliers.csv`](../output/tables/table_03_mahalanobis_outliers.csv) | Enam ekonomi dengan `D^2 > 22,46` (`chi^2_{6; 0,999}`) yang dipertahankan sebagai rezim nyata |
| [`table_04_model_comparison.csv`](../output/tables/table_04_model_comparison.csv) | Metrik validitas internal dan stabilitas bootstrap Jaccard `B = 500` untuk 4 metode × `k = 2..6` |
| [`table_05_ari_agreement_between_methods.csv`](../output/tables/table_05_ari_agreement_between_methods.csv) | Matriks Adjusted Rand Index (ARI) berpasangan antar K-Means, PAM, Ward's D2, dan GMM pada `k = 4` |
| [`table_06_global_regime_profiles_2023.csv`](../output/tables/table_06_global_regime_profiles_2023.csv) | Rata-rata, median, populasi, validator eksternal, contoh pusat K-Means, dan medoid PAM untuk `R1`–`R4` |
| [`table_08_migration_matrix_2019_2023.csv`](../output/tables/table_08_migration_matrix_2019_2023.csv) | Matriks hitungan perpindahan rezim `4 × 4` dari 2019 ke 2023 |
| [`table_09_indonesia_asean_benchmark.csv`](../output/tables/table_09_indonesia_asean_benchmark.csv) | 11 negara ASEAN lintas rezim 2019–2023, indikator inti, dan bauran teknologi EBT IRENA |
| [`table_10_two_regime_alternative_k2.csv`](../output/tables/table_10_two_regime_alternative_k2.csv) | Profil alternatif biner `k = 2` (`B1` vs `B2`) beserta komposisi `R1`–`R4` di dalamnya |
| [`table_11_gmm_covariance_sensitivity.csv`](../output/tables/table_11_gmm_covariance_sensitivity.csv) | Varians komponen dan kesesuaian terhadap K-Means untuk GMM bebas (`VEV`) vs GMM sferis (`EII`) |
| [`table_12_change_pathways_k_comparison.csv`](../output/tables/table_12_change_pathways_k_comparison.csv) | Grid stabilitas dan validitas `k = 2..6` untuk FANNY (selisih log & selisih mentah) serta PAM |
| [`table_13_change_pathway_profiles.csv`](../output/tables/table_13_change_pathway_profiles.csv) | Median perubahan indikator, centroid Z, dan komposisi rezim 2023 untuk jalur `P1`–`P3` |
| [`table_15_forecast_2027_cv_metrics.csv`](../output/tables/table_15_forecast_2027_cv_metrics.csv) | MAE, RMSE, `R^2` 10-fold out-of-fold dan IK 95% bootstrap berpasangan (`2019 -> 2023`) untuk persistensi, OLS *own-lag*, dan Elastic Net |
| [`table_16_forecast_2027_regime_migration.csv`](../output/tables/table_16_forecast_2027_regime_migration.csv) | Hitungan proyeksi perpindahan rezim `2023 -> 2027` dan metrik kesesuaian rezim out-of-fold |
| [`table_16b_transition_check.csv`](../output/tables/table_16b_transition_check.csv) | Tabel konfusi transisi biner `2 × 2` (`actual_shift` vs `predicted_shift`) pada peta rezim tetap 2023 |
