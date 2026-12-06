# Catatan Perubahan

[English](CHANGELOG.md) · **Bahasa Indonesia**

Riwayat perubahan per commit beserta daftar berkas yang berubah di repositori ini (terbaru di atas).

Keterangan status: `A` Ditambahkan · `M` Diubah · `D` Dihapus · `R` Diganti nama

## `8aeef68` · 2026-11-30 — Menambahkan animasi grafik dashboard dan gulir otomatis ke tab aktif

- **Ringkasan:** Menambahkan animasi masuk pada grafik dan gulir otomatis ke panel tab yang dipilih di `dashboard/index.html`.
- **Berkas berubah (1):**
  - `M` `dashboard/index.html`

## `6fa3376` · 2026-11-30 — Membersihkan aturan CSS/i18n tak terpakai, memperbaiki bug skrip unduh, dan menerjemahkan komentar R

- **Ringkasan:** Menghapus aturan CSS dan kunci i18n yang tidak terpakai di `dashboard/index.html`, `index.html`, dan `dashboard/bot.js`, memperbaiki bug pada `download_sdg_data.R`, serta menyeragamkan komentar skrip R ke bahasa Inggris.
- **Berkas berubah (5):**
  - `M` `dashboard/bot.js`
  - `M` `dashboard/index.html`
  - `M` `download_sdg_data.R`
  - `M` `index.html`
  - `M` `sdg_energy_transition_analysis.R`

## `3e76088` · 2026-11-28 — Memperkenalkan asisten data BiOT dan hero tetap pada tampilan ponsel

- **Ringkasan:** Memberi nama dan identitas asisten dashboard sebagai BiOT beserta ikon khusus (`dashboard/img/biot-96.webp`), memperbarui prompt dan respons asisten (`dashboard/bot.js`, `worker/worker.js`), merapikan tata letak hero ponsel di `index.html`, serta mendokumentasikan BiOT di kedua README.
- **Berkas berubah (7):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/bot.js`
  - `A` `dashboard/img/biot-96.webp`
  - `M` `dashboard/index.html`
  - `M` `index.html`
  - `M` `worker/worker.js`

## `e8f8ed9` · 2026-11-27 — Membuka halaman depan dengan video pengantar hutan

- **Ringkasan:** Menambahkan video pengantar hutan versi desktop/ponsel dan gambar poster (`media/forest-intro.mp4`, `media/forest-intro-mobile.mp4`, `media/forest-intro.webp`) yang dikendalikan oleh `forest-intro.js` di `index.html`, serta memperbarui kedua README.
- **Berkas berubah (7):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `A` `forest-intro.js`
  - `M` `index.html`
  - `A` `media/forest-intro-mobile.mp4`
  - `A` `media/forest-intro.mp4`
  - `A` `media/forest-intro.webp`

## `e55eaf7` · 2026-11-27 — Menambahkan ikon bot dan notifikasi pembuka untuk asisten data dashboard

- **Ringkasan:** Menambahkan ikon pembuka dan dorongan notifikasi awal untuk asisten data di `dashboard/bot.js`, `dashboard/index.html`, dan `index.html`.
- **Berkas berubah (3):**
  - `M` `dashboard/bot.js`
  - `M` `dashboard/index.html`
  - `M` `index.html`

## `70eaf9e` · 2026-11-26 — Menyederhanakan narasi pada dashboard

- **Ringkasan:** Meringkas teks narasi dan penjelasan pada `dashboard/index.html` agar lebih mudah dibaca.
- **Berkas berubah (1):**
  - `M` `dashboard/index.html`

## `fdbc9fc` · 2026-11-26 — Memindahkan posisi legenda perpindahan rezim pada matriks migrasi

- **Ringkasan:** Menyesuaikan posisi legenda untuk matriks migrasi perpindahan rezim di `dashboard/index.html`.
- **Berkas berubah (1):**
  - `M` `dashboard/index.html`

## `a58ee1c` · 2026-11-26 — Menyeimbangkan tinggi kartu, merapikan Evaluasi Model, dan menganimasikan pilihan tabel CV

- **Ringkasan:** Menyamakan tinggi kartu di seluruh tab dashboard, menyederhanakan tampilan Evaluasi Model, menambahkan animasi pilihan tabel cross-validation di `dashboard/index.html`, serta memperbarui kedua README.
- **Berkas berubah (3):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/index.html`

## `4418b65` · 2026-11-26 — Menata ulang tab 2019–2027 & ASEAN, menambah modal daftar negara, dan menghubungkan tabel CV ke grafik proyeksi

- **Ringkasan:** Menata ulang tata letak tab 2019–2027 & ASEAN, menambahkan modal daftar negara, menghubungkan pemilihan tabel CV ke grafik proyeksi di `dashboard/index.html`, serta memperbarui kedua README.
- **Berkas berubah (3):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/index.html`

## `2e9039d` · 2026-11-26 — Mengganti nama CSV panel 2023 dan menghapus sisa referensi tahun 2015

- **Ringkasan:** Mengganti nama `data/sdg_energy_climate_panel_2015_2023.csv` menjadi `data/sdg_energy_climate_panel_2023.csv` serta menghapus sisa referensi tahun dasar 2015 di skrip R, worker, dan kedua README.
- **Berkas berubah (7):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `D` `data/sdg_energy_climate_panel_2015_2023.csv`
  - `A` `data/sdg_energy_climate_panel_2023.csv`
  - `M` `download_sdg_data.R`
  - `M` `sdg_energy_transition_analysis.R`
  - `M` `worker/worker.js`

## `468e48a` · 2026-11-26 — Menyeragamkan pipeline 2019–2027, meningkatkan kuadran biplot PCA, dan menambahkan landasan literatur

- **Ringkasan:** Menyeragamkan alur analisis `2019 -> 2023 -> 2027`, meningkatkan anotasi kuadran pada biplot PCA, memperbarui tabel/grafik/JSON dashboard, serta menambahkan rujukan literatur di `index.html`, `dashboard/index.html`, dan kedua README.
<details>
<summary>Berkas berubah (25)</summary>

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

## `32bb661` · 2026-11-26 — Menambahkan proyeksi Elastic Net multi-target hingga 2027

- **Ringkasan:** Menambahkan panel dasar 2019 (`data/sdg_energy_climate_panel_2019.csv`), pemetaan negara ISO 3166, dan tabel proyeksi Elastic Net 2027 (`table_15`–`table_17`), sekaligus memperbarui skrip R, data/UI dashboard, dan kedua README.
- **Berkas berubah (12):**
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

## `62ee948` · 2026-11-26 — Menghapus teks petunjuk legenda yang berlebih di dashboard

- **Ringkasan:** Menghapus label `edaLegendHint` yang tidak diperlukan dari `dashboard/index.html`.
- **Berkas berubah (1):**
  - `M` `dashboard/index.html`

## `c625c02` · 2026-11-26 — Menambahkan fitur interaktif dan detail pada grafik dashboard

- **Ringkasan:** Menambah kontrol interaktif dan detail grafik di `dashboard/index.html` serta memperbarui penjelasannya di kedua README.
- **Berkas berubah (3):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/index.html`

## `3e0c68c` · 2026-11-26 — Memperluas penjelasan temuan analisis

- **Ringkasan:** Menambahkan catatan interpretasi lanjutan untuk temuan utama pada `dashboard/index.html`, `README.md`, dan `README.id.md`.
- **Berkas berubah (3):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/index.html`

## `eff078c` · 2026-11-26 — Menambahkan cakupan peta benua dengan hitungan rezim dinamis dan topbar stabil

- **Ringkasan:** Menambahkan pilihan cakupan peta per benua beserta hitungan rezim dinamis dan bilah navigasi atas yang stabil di `dashboard/index.html`, serta memperbarui kedua README.
- **Berkas berubah (3):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/index.html`

## `49c8327` · 2026-11-26 — Menulis ulang README dengan panduan dashboard dan cara pakai asisten data

- **Ringkasan:** Menulis ulang `README.md` dan `README.id.md` agar temuan utama tampil di awal dan mendokumentasikan cara membaca tab dashboard serta asisten data.
- **Berkas berubah (2):**
  - `M` `README.id.md`
  - `M` `README.md`

## `e055348` · 2026-11-26 — Menyelaraskan nama negara versi Indonesia dan Inggris ke standar ISO 3166-1 (bagian 2)

- **Ringkasan:** Menyelesaikan penyelarasan nama negara berstandar ISO 3166-1 pada `dashboard/data/`, `dashboard/index.html`, `dashboard/bot.js`, `index.html`, dan `README.id.md`.
- **Berkas berubah (6):**
  - `M` `README.id.md`
  - `M` `dashboard/bot.js`
  - `M` `dashboard/data/dashboard_data.js`
  - `M` `dashboard/data/dashboard_data.json`
  - `M` `dashboard/index.html`
  - `M` `index.html`

## `f6131e7` · 2026-11-26 — Menyederhanakan pesan sambutan asisten data

- **Ringkasan:** Meringkas teks sapaan pembuka pada `dashboard/bot.js`.
- **Berkas berubah (1):**
  - `M` `dashboard/bot.js`

## `081cd2c` · 2026-11-26 — Menyelaraskan nama negara ke ISO 3166-1, menambah dukungan Alpha-2, dan merapikan asisten data

- **Ringkasan:** Menyeragamkan nama negara ke ISO 3166-1, menambahkan dukungan pencarian kode Alpha-2, serta menyempurnakan `dashboard/bot.js`, `worker/worker.js`, `dashboard/data/`, `dashboard/index.html`, dan `index.html`.
- **Berkas berubah (6):**
  - `M` `dashboard/bot.js`
  - `M` `dashboard/data/dashboard_data.js`
  - `M` `dashboard/data/dashboard_data.json`
  - `M` `dashboard/index.html`
  - `M` `index.html`
  - `M` `worker/worker.js`

## `f57735a` · 2026-11-25 — Menyesuaikan label teks brand versi Inggris di dashboard

- **Ringkasan:** Memperbarui label header `brand` versi Inggris menjadi `SDG 7 · 13` di `dashboard/index.html`.
- **Berkas berubah (1):**
  - `M` `dashboard/index.html`

## `9a1e38a` · 2026-11-25 — Menyesuaikan label tag brand pada header dashboard

- **Ringkasan:** Menyeragamkan label header `brand` menjadi `SDG 7 · 13` di `dashboard/index.html`.
- **Berkas berubah (1):**
  - `M` `dashboard/index.html`

## `34d328f` · 2026-11-25 — Menyesuaikan label catatan kaki antarmuka asisten pada dashboard/bot.js

- **Ringkasan:** Memperbarui teks indikator mode lokal dan mode AI pada bagian bawah asisten di `dashboard/bot.js`.
- **Berkas berubah (1):**
  - `M` `dashboard/bot.js`

## `79a6e1f` · 2026-11-25 — Menambahkan asisten data lokal tahan salah ketik dan mode AI hibrida dengan proxy Cloudflare Worker

- **Ringkasan:** Menambahkan `dashboard/bot.js` (tanya-jawab lokal tahan salah ketik berbasis `dashboard_data.json`), proxy Cloudflare Worker opsional (`worker/worker.js`, `worker/wrangler.toml`), serta memperbarui kedua README.
- **Berkas berubah (5):**
  - `M` `README.id.md`
  - `M` `README.md`
  - `M` `dashboard/bot.js`
  - `A` `worker/worker.js`
  - `A` `worker/wrangler.toml`

## `edf27f4` · 2026-11-25 — Menyelaraskan gradasi masthead dashboard pada tema terang

- **Ringkasan:** Menambahkan variabel `--page-bg` dan merapikan transisi latar masthead untuk tema terang di `dashboard/index.html`.
- **Berkas berubah (1):**
  - `M` `dashboard/index.html`

## `31842ad` · 2026-11-25 — Menyederhanakan teks eyebrow dan footer di halaman pembuka

- **Ringkasan:** Meringkas label eyebrow dan menghapus baris keterangan gambar tambahan di `index.html`.
- **Berkas berubah (1):**
  - `M` `index.html`

## `3db6f34` · 2026-11-25 — Menyeragamkan favicon dan menyinkronkan pembaruan dashboard serta halaman pembuka

- **Ringkasan:** Menyeragamkan favicon situs serta menyelaraskan pembaruan pada `index.html`, `dashboard/index.html`, dan `dashboard/bot.js`.
- **Berkas berubah (3):**
  - `M` `dashboard/bot.js`
  - `M` `dashboard/index.html`
  - `M` `index.html`

## `cc91510` · 2026-11-25 — Meluncurkan halaman pembuka Biomass Paradox, aset visual, dan asisten data

- **Ringkasan:** Mengganti halaman pengalihan `index.html` dengan halaman pembuka dwibahasa lengkap dengan aset gambar WebP lokal (`dashboard/img/`), menambahkan `dashboard/bot.js`, memperbarui `dashboard/index.html`, dan memperbarui kedua README.
- **Berkas berubah (11):**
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

## `6c8ade4` · 2026-11-25 — Mendesain ulang dashboard energi serta memperbaiki interaksi tabel dan matriks

- **Ringkasan:** Mendesain ulang `dashboard/index.html`, menambahkan aset foto tungku kayu (`dashboard/img/laos-wood-stove-*.webp`), dan memperbaiki interaksi pengurutan tabel serta klik matriks.
- **Berkas berubah (3):**
  - `A` `dashboard/img/laos-wood-stove-1240.webp`
  - `A` `dashboard/img/laos-wood-stove-640.webp`
  - `M` `dashboard/index.html`

## `462e15e` · 2026-11-25 — Meningkatkan kontras garis sorot negara pada peta di kedua tema

- **Ringkasan:** Menambahkan variabel `--map-hover` dan kelas `.map-hover-halo` agar garis batas negara yang disorot tampak jelas di tema terang maupun gelap (`dashboard/index.html`).
- **Berkas berubah (1):**
  - `M` `dashboard/index.html`

## `702de03` · 2026-11-25 — Menambahkan jalur transisi perubahan, proyeksi bersih, dan perbaikan pilihan dashboard

- **Ringkasan:** Menambahkan tabel klaster jalur perubahan 2019→2023 (`table_12`–`table_14`) dan ringkasan konsol (`output/console_summary.txt`), memperbarui JSON/UI dashboard, serta memperbarui kedua README.
- **Berkas berubah (13):**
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

## `37529e5` · 2026-11-24 — Mendesain ulang dashboard energi dan memperbaiki batas negara interaktif

- **Ringkasan:** Memperbarui `sdg_energy_transition_analysis.R`, menghasilkan ulang `dashboard_data.json` / `dashboard_data.js`, serta memperbaiki pemetaan batas negara interaktif di `dashboard/index.html`.
- **Berkas berubah (4):**
  - `M` `dashboard/data/dashboard_data.js`
  - `M` `dashboard/data/dashboard_data.json`
  - `M` `dashboard/index.html`
  - `M` `sdg_energy_transition_analysis.R`

## `166b3bc` · 2026-11-24 — Menyeragamkan nama berkas berbahasa Inggris, skrip dashboard, dan dokumentasi dwibahasa

- **Ringkasan:** Menyeragamkan nama skrip R, kamus data, tabel keluaran, grafik, ringkasan konsol, serta skrip dashboard ke penamaan Inggris dan memperbarui kedua README.
<details>
<summary>Berkas berubah (24)</summary>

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

## `45ab277` · 2026-11-24 — Mengembalikan commit penyeragaman nama berkas dan dokumentasi

- **Ringkasan:** Mengembalikan perubahan pada commit `373af91`, memulihkan sementara penamaan berkas dan struktur sebelumnya pada skrip, grafik, tabel, dashboard, dan README.
<details>
<summary>Berkas berubah (24)</summary>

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

## `373af91` · 2026-11-24 — Menyeragamkan nama berkas ke bahasa Inggris dan merapikan teks dashboard serta skrip

- **Ringkasan:** Mengganti nama skrip R, kamus data, tabel, dan grafik ke bahasa Inggris, memperbarui `dashboard/index.html`, serta merapikan teks di `README.md` dan `README.id.md`.
<details>
<summary>Berkas berubah (24)</summary>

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

## `07480e3` · 2026-11-24 — Menulis ulang README dan menambahkan README bahasa Indonesia

- **Ringkasan:** Menulis ulang `README.md` dan menambahkan `README.id.md` untuk dokumentasi dwibahasa.
- **Berkas berubah (2):**
  - `A` `README.id.md`
  - `M` `README.md`

## `c9ec5f4` · 2026-11-24 — Memperbaiki halaman pengalihan awal di root

- **Ringkasan:** Memperbarui halaman pengalihan `index.html` di root agar pengunjung langsung diarahkan ke dashboard dengan benar.
- **Berkas berubah (1):**
  - `A` `index.html`

## `42e0dd3` · 2026-11-24 — Unggahan awal analisis transisi energi bersih dan dashboard interaktif

- **Ringkasan:** Mengunggah skrip analisis R awal (`analisis_sdg_transisi_energi.R`), dataset panel 2015–2023 beserta kamus data, 11 tabel hasil, 6 grafik, ringkasan konsol, serta dashboard interaktif (`dashboard/`, `index.html`, `README.md`).
<details>
<summary>Berkas berubah (26)</summary>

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
