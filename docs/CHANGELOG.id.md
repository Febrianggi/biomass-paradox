# Catatan Perubahan

[English](CHANGELOG.md) · **Bahasa Indonesia**

Riwayat perubahan per commit beserta daftar berkas yang berubah di repositori ini (terbaru di atas).

Keterangan status: `A` Ditambahkan · `M` Diubah · `D` Dihapus · `R` Diganti nama

## Daftar Isi

- [2027-01-02: Abaikan cache Wrangler](#2027-01-02-abaikan-cache-wrangler)
- [`d28d0fc` (2027-01-02): Asisten hanya memakai Gemini](#d28d0fc-2027-01-02-asisten-hanya-memakai-gemini)
- [`61fe863` (2027-01-02): Sembunyikan scrollbar abu-abu](#61fe863-2027-01-02-sembunyikan-scrollbar-abu-abu)
- [`9555fe3` (2027-01-01): Periksa situs sebelum diterbitkan](#9555fe3-2027-01-01-periksa-situs-sebelum-diterbitkan)
- [`94d4d92` (2026-12-29): Gambar tab yang terbuka lebih dulu dan perketat proxy asisten](#94d4d92-2026-12-29-gambar-tab-yang-terbuka-lebih-dulu-dan-perketat-proxy-asisten)
- [`f7ec58e` (2026-12-18): Bagikan data dasbor dan perkecil video pembuka](#f7ec58e-2026-12-18-bagikan-data-dasbor-dan-perkecil-video-pembuka)
- [`e9303bf` (2026-12-16): Merapikan lokasi berkas](#e9303bf-2026-12-16-merapikan-lokasi-berkas)
- [`f80390c` (2026-12-16): Menambahkan laporan R Markdown, kamus data dwibahasa, teks rata kiri-kanan, dan bar kontrol seukuran konten](#f80390c-2026-12-16-menambahkan-laporan-r-markdown-kamus-data-dwibahasa-teks-rata-kiri-kanan-dan-bar-kontrol-seukuran-konten)
- [`ef7c66b` (2026-12-14): Menambahkan Lisensi MIT](#ef7c66b-2026-12-14-menambahkan-lisensi-mit)
- [`08afbc8` (2026-12-13): Melipat filter peta di balik tombol panah](#08afbc8-2026-12-13-melipat-filter-peta-di-balik-tombol-panah)
- [`1153666` (2026-12-13): Menghapus variabel warna yang tidak terpakai dari halaman muka](#1153666-2026-12-13-menghapus-variabel-warna-yang-tidak-terpakai-dari-halaman-muka)
- [`ec2dfa8` (2026-12-13): Kartu tujuan SDG, rel tab yang selalu terbuka dengan ikon beranimasi, dan mode gelap sebagai bawaan](#ec2dfa8-2026-12-13-kartu-tujuan-sdg-rel-tab-yang-selalu-terbuka-dengan-ikon-beranimasi-dan-mode-gelap-sebagai-bawaan)
- [`a5bef86` (2026-12-13): Permukaan neumorfik, sidebar tab, geser peta, serta tab Ringkasan dan Kesimpulan](#a5bef86-2026-12-13-permukaan-neumorfik-sidebar-tab-geser-peta-serta-tab-ringkasan-dan-kesimpulan)
- [`5e12fe2` (2026-12-13): Tampilkan ikon SDG dan sejajarkan tab dengan tombol bahasa](#5e12fe2-2026-12-13-tampilkan-ikon-sdg-dan-sejajarkan-tab-dengan-tombol-bahasa)
- [`b195e12` (2026-12-12): Foto hutan tetap di belakang semua tampilan dan tab pindah ke bilah atas](#b195e12-2026-12-12-foto-hutan-tetap-di-belakang-semua-tampilan-dan-tab-pindah-ke-bilah-atas)
- [`b93f578` (2026-12-12): Menampilkan galat perpindahan pada peta rezim tetap](#b93f578-2026-12-12-menampilkan-galat-perpindahan-pada-peta-rezim-tetap)
- [`68b575b` · 2026-12-09 — Menambahkan 189 foto landmark Wikimedia Commons dan kredit untuk sorotan negara](#68b575b-2026-12-09-menambahkan-189-foto-landmark-wikimedia-commons-dan-kredit-untuk-sorotan-negara)
- [`b4d7d0b` · 2026-12-09 — Sorotan negara dengan landmark dan zoom, baris pengguna, label rerata dan median](#b4d7d0b-2026-12-09-sorotan-negara-dengan-landmark-dan-zoom-baris-pengguna-label-rerata-dan-median)
- [`034d231` · 2026-12-08 — Gradasi hijau di bawah hero, sapaan BiOT berwaktu, kursor daun](#034d231-2026-12-08-gradasi-hijau-di-bawah-hero-sapaan-biot-berwaktu-kursor-daun)
- [`9d23076` · 2026-12-07 — Menyeragamkan kapsul kontrol, tombol tema beranimasi, dan catatan perubahan](#9d23076-2026-12-07-menyeragamkan-kapsul-kontrol-tombol-tema-beranimasi-dan-catatan-perubahan)
- [`6b8e71d` · 2026-12-06 — Menambahkan catatan perubahan dwibahasa per commit dan menautkan dari README](#6b8e71d-2026-12-06-menambahkan-catatan-perubahan-dwibahasa-per-commit-dan-menautkan-dari-readme)
- [`8aeef68` · 2026-11-30 — Menambahkan animasi grafik dashboard dan gulir otomatis ke tab aktif](#8aeef68-2026-11-30-menambahkan-animasi-grafik-dashboard-dan-gulir-otomatis-ke-tab-aktif)
- [`6fa3376` · 2026-11-30 — Membersihkan aturan CSS/i18n tak terpakai, memperbaiki skrip unduh, dan menerjemahkan komentar R](#6fa3376-2026-11-30-membersihkan-aturan-cssi18n-tak-terpakai-memperbaiki-skrip-unduh-dan-menerjemahkan-komentar-r)
- [`3e76088` · 2026-11-28 — Memperkenalkan asisten data BiOT dan hero tetap pada tampilan ponsel](#3e76088-2026-11-28-memperkenalkan-asisten-data-biot-dan-hero-tetap-pada-tampilan-ponsel)
- [`e8f8ed9` · 2026-11-27 — Membuka halaman pembuka dengan video pengantar hutan](#e8f8ed9-2026-11-27-membuka-halaman-pembuka-dengan-video-pengantar-hutan)
- [`e55eaf7` · 2026-11-27 — Menambahkan ikon bot dan notifikasi pembuka untuk asisten data dashboard](#e55eaf7-2026-11-27-menambahkan-ikon-bot-dan-notifikasi-pembuka-untuk-asisten-data-dashboard)
- [`70eaf9e` · 2026-11-26 — Menyederhanakan narasi pada dashboard](#70eaf9e-2026-11-26-menyederhanakan-narasi-pada-dashboard)
- [`fdbc9fc` · 2026-11-26 — Memindahkan posisi legenda perpindahan rezim pada matriks migrasi](#fdbc9fc-2026-11-26-memindahkan-posisi-legenda-perpindahan-rezim-pada-matriks-migrasi)
- [`a58ee1c` · 2026-11-26 — Menyeimbangkan tinggi kartu, merapikan Evaluasi Model, dan menganimasikan pilihan tabel CV](#a58ee1c-2026-11-26-menyeimbangkan-tinggi-kartu-merapikan-evaluasi-model-dan-menganimasikan-pilihan-tabel-cv)
- [`4418b65` · 2026-11-26 — Menata ulang tab 2019-2027 & ASEAN, menambah modal daftar negara, dan menghubungkan tabel CV ke grafik proyeksi](#4418b65-2026-11-26-menata-ulang-tab-2019-2027--asean-menambah-modal-daftar-negara-dan-menghubungkan-tabel-cv-ke-grafik-proyeksi)
- [`2e9039d` · 2026-11-26 — Mengganti nama CSV panel 2023 dan menghapus sisa referensi tahun 2015](#2e9039d-2026-11-26-mengganti-nama-csv-panel-2023-dan-menghapus-sisa-referensi-tahun-2015)
- [`468e48a` · 2026-11-26 — Menyeragamkan pipeline 2019-2027, meningkatkan kuadran biplot PCA, dan menambahkan landasan literatur](#468e48a-2026-11-26-menyeragamkan-pipeline-2019-2027-meningkatkan-kuadran-biplot-pca-dan-menambahkan-landasan-literatur)
- [`32bb661` · 2026-11-26 — Menambahkan proyeksi Elastic Net multi-target hingga 2027](#32bb661-2026-11-26-menambahkan-proyeksi-elastic-net-multi-target-hingga-2027)
- [`62ee948` · 2026-11-26 — Menghapus teks petunjuk legenda yang berlebih di dashboard](#62ee948-2026-11-26-menghapus-teks-petunjuk-legenda-yang-berlebih-di-dashboard)
- [`c625c02` · 2026-11-26 — Menambahkan fitur interaktif dan detail pada grafik dashboard](#c625c02-2026-11-26-menambahkan-fitur-interaktif-dan-detail-pada-grafik-dashboard)
- [`3e0c68c` · 2026-11-26 — Memperluas penjelasan temuan analisis](#3e0c68c-2026-11-26-memperluas-penjelasan-temuan-analisis)
- [`eff078c` · 2026-11-26 — Menambahkan cakupan peta benua dengan hitungan rezim dinamis dan topbar stabil](#eff078c-2026-11-26-menambahkan-cakupan-peta-benua-dengan-hitungan-rezim-dinamis-dan-topbar-stabil)
- [`49c8327` · 2026-11-26 — Menulis ulang README dengan panduan dashboard dan cara pakai asisten data](#49c8327-2026-11-26-menulis-ulang-readme-dengan-panduan-dashboard-dan-cara-pakai-asisten-data)
- [`e055348` · 2026-11-26 — Menyelaraskan nama negara versi Indonesia dan Inggris ke standar ISO 3166-1 (bagian 2)](#e055348-2026-11-26-menyelaraskan-nama-negara-versi-indonesia-dan-inggris-ke-standar-iso-3166-1-bagian-2)
- [`f6131e7` · 2026-11-26 — Menyederhanakan pesan sambutan asisten data](#f6131e7-2026-11-26-menyederhanakan-pesan-sambutan-asisten-data)
- [`081cd2c` · 2026-11-26 — Menyelaraskan nama negara ke ISO 3166-1, menambah dukungan Alpha-2, dan merapikan asisten data](#081cd2c-2026-11-26-menyelaraskan-nama-negara-ke-iso-3166-1-menambah-dukungan-alpha-2-dan-merapikan-asisten-data)
- [`f57735a` · 2026-11-25 — Menyesuaikan label teks brand versi Inggris di dashboard](#f57735a-2026-11-25-menyesuaikan-label-teks-brand-versi-inggris-di-dashboard)
- [`9a1e38a` · 2026-11-25 — Menyesuaikan label tag brand pada header dashboard](#9a1e38a-2026-11-25-menyesuaikan-label-tag-brand-pada-header-dashboard)
- [`34d328f` · 2026-11-25 — Menyesuaikan label catatan kaki antarmuka asisten pada dashboard/bot.js](#34d328f-2026-11-25-menyesuaikan-label-catatan-kaki-antarmuka-asisten-pada-dashboardbotjs)
- [`79a6e1f` · 2026-11-25 — Menambahkan asisten data lokal tahan salah ketik dan mode AI hibrida dengan proxy Cloudflare Worker](#79a6e1f-2026-11-25-menambahkan-asisten-data-lokal-tahan-salah-ketik-dan-mode-ai-hibrida-dengan-proxy-cloudflare-worker)
- [`edf27f4` · 2026-11-25 — Menyelaraskan gradasi masthead dashboard pada tema terang](#edf27f4-2026-11-25-menyelaraskan-gradasi-masthead-dashboard-pada-tema-terang)
- [`31842ad` · 2026-11-25 — Menyederhanakan teks eyebrow dan footer di halaman pembuka](#31842ad-2026-11-25-menyederhanakan-teks-eyebrow-dan-footer-di-halaman-pembuka)
- [`3db6f34` · 2026-11-25 — Menyeragamkan favicon dan menyinkronkan pembaruan dashboard serta halaman pembuka](#3db6f34-2026-11-25-menyeragamkan-favicon-dan-menyinkronkan-pembaruan-dashboard-serta-halaman-pembuka)
- [`cc91510` · 2026-11-25 — Meluncurkan halaman pembuka Biomass Paradox, aset visual, dan asisten data](#cc91510-2026-11-25-meluncurkan-halaman-pembuka-biomass-paradox-aset-visual-dan-asisten-data)
- [`6c8ade4` · 2026-11-25 — Mendesain ulang dashboard energi serta memperbaiki interaksi tabel dan matriks](#6c8ade4-2026-11-25-mendesain-ulang-dashboard-energi-serta-memperbaiki-interaksi-tabel-dan-matriks)
- [`462e15e` · 2026-11-25 — Meningkatkan kontras garis sorot negara pada peta di kedua tema](#462e15e-2026-11-25-meningkatkan-kontras-garis-sorot-negara-pada-peta-di-kedua-tema)
- [`702de03` · 2026-11-25 — Menambahkan jalur transisi perubahan, prediksi bersih, dan perbaikan pilihan dashboard](#702de03-2026-11-25-menambahkan-jalur-transisi-perubahan-prediksi-bersih-dan-perbaikan-pilihan-dashboard)
- [`37529e5` · 2026-11-24 — Mendesain ulang dashboard energi dan memperbaiki batas negara interaktif](#37529e5-2026-11-24-mendesain-ulang-dashboard-energi-dan-memperbaiki-batas-negara-interaktif)
- [`166b3bc` · 2026-11-24 — Menyeragamkan nama berkas berbahasa Inggris, skrip dashboard, dan dokumentasi dwibahasa](#166b3bc-2026-11-24-menyeragamkan-nama-berkas-berbahasa-inggris-skrip-dashboard-dan-dokumentasi-dwibahasa)
- [`45ab277` · 2026-11-24 — Mengembalikan commit penyeragaman nama berkas dan dokumentasi](#45ab277-2026-11-24-mengembalikan-commit-penyeragaman-nama-berkas-dan-dokumentasi)
- [`373af91` · 2026-11-24 — Menyeragamkan nama berkas ke bahasa Inggris dan merapikan teks dashboard serta skrip](#373af91-2026-11-24-menyeragamkan-nama-berkas-ke-bahasa-inggris-dan-merapikan-teks-dashboard-serta-skrip)
- [`07480e3` · 2026-11-24 — Menulis ulang README dan menambahkan README bahasa Indonesia](#07480e3-2026-11-24-menulis-ulang-readme-dan-menambahkan-readme-bahasa-indonesia)
- [`c9ec5f4` · 2026-11-24 — Memperbaiki halaman pengalihan awal di root](#c9ec5f4-2026-11-24-memperbaiki-halaman-pengalihan-awal-di-root)
- [`42e0dd3` · 2026-11-24 — Unggahan awal analisis transisi energi bersih dan dashboard interaktif](#42e0dd3-2026-11-24-unggahan-awal-analisis-transisi-energi-bersih-dan-dashboard-interaktif)

## 2027-01-02: Abaikan cache Wrangler

`.wrangler/` kini diabaikan Git. Folder itu dibuat `wrangler deploy` di `worker/` dan berisi data akun Cloudflare, jadi tidak boleh ikut ter-commit. Folder ini belum pernah ada di riwayat repositori.

### Berkas berubah (3)

- `A` `.gitignore` — mengabaikan `.wrangler/`
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.md` — entri ini dalam bahasa Inggris, dan hash entri sebelumnya

## `d28d0fc` (2027-01-02): Asisten hanya memakai Gemini

Layanan AI cadangan dihapus karena tidak dipakai. BiOT sekarang hanya memakai Google Gemini, dan tetap menjawab dari data situs kalau Gemini tidak tersambung.

### Ringkasan perubahan

- **Worker (`worker/worker.js`, `worker/wrangler.toml`):** kode dan pengaturan layanan cadangan dihapus. Model Gemini cadangan yang lama diganti `gemini-3.8-flash`. Worker perlu di-deploy ulang supaya ini berlaku.
- **Tampilan (`dashboard/bot.js`):** keterangan di bawah jawaban hanya menyebut Gemini.

### Berkas berubah (9)

- `M` `README.md` — hanya menyebut Gemini
- `M` `dashboard/bot.js` — menyebut Gemini sebagai sumber jawaban
- `M` `dashboard/index.html` — memuat berkas asisten yang baru
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/README.id.md` — hanya menyebut Gemini
- `M` `index.html` — memuat berkas asisten yang baru
- `M` `worker/worker.js` — hanya bertanya ke Gemini
- `M` `worker/wrangler.toml` — pengaturan layanan yang dihapus sudah tidak ada

## `61fe863` (2027-01-02): Sembunyikan scrollbar abu-abu

Scrollbar abu-abu di tepi kanan halaman sudah tidak tampil. Halaman tetap bisa digulir dengan roda mouse, sentuhan, dan keyboard.

### Ringkasan perubahan

- **Halaman dan panel (`dashboard/index.html`):** scrollbar halaman dan semua panel yang bergulir naik turun disembunyikan.
- **Tabel lebar (`dashboard/index.html`):** bagian yang bergulir ke samping tetap punya garis tipis tanpa panah, supaya pengguna mouse tahu masih ada isi lain.

### Berkas berubah (4)

- `M` `dashboard/index.html` — menyembunyikan scrollbar
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.md` — entri ini, dan hash entri sebelumnya
- `M` `index.html` — menyembunyikan scrollbar

## `9555fe3` (2027-01-01): Periksa situs sebelum diterbitkan

GitHub kini membuka situs sebelum menerbitkannya. Bila ada yang rusak, langkah penerbitan tidak berjalan dan situs yang tayang tetap seperti semula.

### Ringkasan perubahan

- **Pemeriksaan situs (`tests/check_site.py`):** membuka halaman pada lebar desktop dan ponsel lalu mengeklik setiap tab. Pemeriksaan berhenti bila ada galat skrip, berkas hilang, tautan mati di dalam situs, halaman kosong, atau halaman yang bergeser ke samping.
- **Alur kerja (`.github/workflows/pages.yml`):** penerbitan menunggu pemeriksaan. Pull request diperiksa dan tidak diterbitkan.

### Berkas berubah (6)

- `A` `.github/workflows/pages.yml` — menjalankan pemeriksaan, lalu menerbitkan situs
- `M` `README.md` — mencantumkan pemeriksaan situs
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/README.id.md` — mencantumkan pemeriksaan situs
- `A` `tests/check_site.py` — membuka halaman dan tab di Chrome lalu melaporkan yang rusak

---

## `94d4d92` (2026-12-29): Gambar tab yang terbuka lebih dulu dan perketat proxy asisten

Mengganti bahasa menggambar ulang ketujuh tab sebelum halaman merespons, film pembuka juga berjalan di koneksi lambat, dan proxy asisten menerima permintaan yang tidak datang dari situs web.

### Ringkasan perubahan

- **Pergantian bahasa (`dashboard/index.html`):** tab yang terbuka langsung digambar. Tab lain menyusul saat peramban senggang, dan memilih satu tab hanya menggambar tab itu lebih dulu, sehingga pencarian di halaman tetap menemukan teksnya.
- **Film pembuka (`index.html`):** tidak lagi berjalan sendiri di koneksi 2G dan 3G. Tombol putar ulang tetap berfungsi.
- **Proxy asisten (`worker/worker.js`):** pertanyaan tanpa header `Origin` ditolak. Worker perlu di-deploy ulang supaya ini berlaku.

### Berkas berubah (5)

- `M` `dashboard/index.html` — menggambar tab yang terbuka lebih dulu
- `M` `index.html` — melewati film di koneksi lambat
- `M` `worker/worker.js` — mewajibkan origin yang diizinkan
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.md` — entri ini dalam bahasa Inggris, dan hash entri sebelumnya

---

## `f7ec58e` (2026-12-18): Bagikan data dasbor dan perkecil video pembuka

Dasbor dan BiOT berbagi satu permintaan. Cadangan skrip tetap berfungsi ketika JSON tidak tersedia.

### Ringkasan perubahan

- **`dashboard/index.html`** Batasi gulir tabel KMO di layar kecil dan sediakan ruang saat data dimuat.

### Berkas berubah (8)

- `M` `dashboard/bot.js` — Gunakan data halaman saat asisten dibuka.
- `M` `dashboard/index.html` — Batasi gulir tabel KMO di layar kecil dan sediakan ruang saat data dimuat.
- `A` `dashboard/load-data.js` — Bagikan satu permintaan dengan cadangan skrip.
- `M` `index.html` — Muat fungsi data bersama di halaman pembuka.
- `M` `media/forest-intro-mobile.mp4` — Kompres video dengan resolusi dan laju bingkai asli.
- `M` `media/forest-intro.mp4` — Kompres video dengan resolusi dan laju bingkai asli.
- `M` `docs/CHANGELOG.md` — Catat perubahan dan tautkan commit sebelumnya.
- `M` `docs/CHANGELOG.id.md` — Catat perubahan dan tautkan commit sebelumnya.

## `e9303bf` (2026-12-16): Merapikan lokasi berkas

Mengelompokkan dokumentasi (`README.id.md`, catatan perubahan, dan kamus data dwibahasa) ke `docs/`, skrip analisis R/Rmd ke `analysis/`, serta `forest-intro.js` ke `dashboard/`, sekaligus memperbarui seluruh jalur relatif di skrip, HTML, dan dokumentasi.

<details><summary>Berkas berubah (13)</summary>

- `M` `README.md` — Memperbarui tautan relatif dan struktur repositori
- `R` `download_sdg_data.R` -> `analysis/download_sdg_data.R` — Dipindahkan dari `download_sdg_data.R` ke `analysis/download_sdg_data.R`
- `R` `sdg_energy_transition_analysis.R` -> `analysis/sdg_energy_transition_analysis.R` — Dipindahkan dari `sdg_energy_transition_analysis.R` ke `analysis/sdg_energy_transition_analysis.R`
- `R` `sdg_energy_transition_analysis.Rmd` -> `analysis/sdg_energy_transition_analysis.Rmd` — Dipindahkan dari `sdg_energy_transition_analysis.Rmd` ke `analysis/sdg_energy_transition_analysis.Rmd`
- `R` `forest-intro.js` -> `dashboard/forest-intro.js` — Dipindahkan dari `forest-intro.js` ke `dashboard/forest-intro.js`
- `R` `CHANGELOG.id.md` -> `docs/CHANGELOG.id.md` — Dipindahkan dari `CHANGELOG.id.md` ke `docs/CHANGELOG.id.md`
- `M` `docs/CHANGELOG.id.md` — Mengisi hash commit sebelumnya dan mencatat penataan lokasi berkas
- `R` `CHANGELOG.md` -> `docs/CHANGELOG.md` — Dipindahkan dari `CHANGELOG.md` ke `docs/CHANGELOG.md`
- `M` `docs/CHANGELOG.md` — Mengisi hash commit sebelumnya dan mencatat penataan lokasi berkas
- `R` `data/DATA_DICTIONARY.id.md` -> `docs/DATA_DICTIONARY.id.md` — Dipindahkan dari `data/DATA_DICTIONARY.id.md` ke `docs/DATA_DICTIONARY.id.md`
- `R` `data/DATA_DICTIONARY.md` -> `docs/DATA_DICTIONARY.md` — Dipindahkan dari `data/DATA_DICTIONARY.md` ke `docs/DATA_DICTIONARY.md`
- `R` `README.id.md` -> `docs/README.id.md` — Dipindahkan dari `README.id.md` ke `docs/README.id.md`
- `M` `index.html` — Memperbarui jalur aset/dokumen agar mengikuti lokasi baru

</details>

---

## `f80390c` (2026-12-16): Menambahkan laporan R Markdown, kamus data dwibahasa, teks rata kiri-kanan, dan bar kontrol seukuran konten

Menambahkan dokumen R Markdown reproduksibel (`sdg_energy_transition_analysis.Rmd`) bersama kamus data lengkap bahasa Inggris dan Indonesia yang ditautkan dari kedua README, serta merapikan tata letak teks kartu dan lebar bar kontrol di dashboard dan halaman pembuka agar teks mengisi penuh ke kanan dan kotak kontrol ringkas menyesuaikan ukuran kontennya.

### Ringkasan perubahan

- **Laporan R Markdown reproduksibel (`sdg_energy_transition_analysis.Rmd`):** mereproduksi penuh Tahap 1 s.d. 5C dari `sdg_energy_transition_analysis.R` (`seed = 2026`, `B = 500`), membangun ulang seluruh 18 tabel CSV di `output/tables/` dan 6 grafik PNG di `output/figures/` dengan kecocokan angka sel-per-sel 100%.
- **Kamus data dwibahasa (`data/DATA_DICTIONARY.md`, `data/DATA_DICTIONARY.id.md`):** mendokumentasikan seluruh kolom pada panel mentah 2019 dan 2023, `iso3166_country_names.csv`, serta seluruh 18 tabel hasil analisis, lengkap dengan tautan langsung dari `README.md` dan `README.id.md`.
- **Teks rata kiri-kanan dan kotak kontrol seukuran konten (`dashboard/index.html`, `index.html`):** menghapus batas `max-width` sempit pada judul/teks hero dashboard, `.ov-lead`, `.card-head p`, `.ov-guide`, dan blok teks halaman pembuka, menerapkan `text-align: justify` pada teks naratif kartu, serta mengubah `.control-bar` (dan `.state-box`) menjadi `width: fit-content; max-width: 100%` agar bar kontrol ringkas tidak menyisakan ruang kosong lebar di kanan (sambil tetap mempertahankan grid penuh di ponsel).

<details><summary>Berkas berubah (9)</summary>

- `A` `data/DATA_DICTIONARY.id.md` — Kamus data lengkap bahasa Indonesia untuk panel mentah, padanan negara, dan seluruh 18 tabel hasil analisis
- `A` `data/DATA_DICTIONARY.md` — Kamus data lengkap bahasa Inggris untuk panel mentah, padanan negara, dan seluruh 18 tabel hasil analisis
- `A` `sdg_energy_transition_analysis.Rmd` — Dokumen R Markdown reproduksibel untuk Tahap 1 s.d. 5C (`seed = 2026`)
- `M` `CHANGELOG.id.md` — Mengisi hash `ef7c66b` dan mencatat perubahan ini dalam bahasa Indonesia
- `M` `CHANGELOG.md` — Mengisi hash `ef7c66b` dan mencatat perubahan ini dalam bahasa Inggris
- `M` `README.id.md` — Menautkan `data/DATA_DICTIONARY.id.md`, mencantumkan `.Rmd` dan kamus data, serta menambahkan perintah `rmarkdown::render`
- `M` `README.md` — Menautkan `data/DATA_DICTIONARY.md`, mencantumkan `.Rmd` dan kamus data, serta menambahkan perintah `rmarkdown::render`
- `M` `dashboard/index.html` — Meratakan teks naratif kartu kiri-kanan selebar kartu dan menyesuaikan lebar `.control-bar` serta `.state-box` dengan kontennya
- `M` `index.html` — Meratakan teks naratif kiri-kanan pada hero, judul bagian, panel, penutup CTA, dan footer halaman pembuka

</details>

---

## `ef7c66b` (2026-12-14): Menambahkan Lisensi MIT

Menambahkan Lisensi MIT untuk kode, sehingga orang lain boleh memakainya ulang asalkan pemberitahuan hak cipta tetap disertakan. Kedua README kini punya bagian Lisensi, yang juga menyebutkan bahwa data, gambar, dan pustaka dari sumber lain tetap mengikuti ketentuan masing-masing.

### Berkas berubah (5)

- `A` `LICENSE` — Teks Lisensi MIT beserta pemegang hak cipta
- `M` `README.md` — Menambahkan bagian License dan mencantumkan `LICENSE` di struktur repositori
- `M` `README.id.md` — Perubahan yang sama dalam bahasa Indonesia
- `M` `CHANGELOG.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini
- `M` `CHANGELOG.id.md` — Perubahan yang sama dalam bahasa Indonesia

---

## `08afbc8` (2026-12-13): Melipat filter peta di balik tombol panah

Bar kontrol di atas Peta Rezim kini bisa dilipat agar peta lebih lega. Tombol panah ada di kiri bar; saat terlipat, bar menyusut menjadi satu tombol **Filter negara** dengan panah ke kanan, dan saat terbuka tampilannya sama seperti sebelumnya.

### Ringkasan perubahan

- **Tombol lipat (`dashboard/index.html`):** tombol panah ganda di awal bar kontrol Peta Rezim mengganti kelas `is-folded` dan `aria-expanded`; saat terlipat, keempat kolom disembunyikan, bar menyusut seukuran tombol, dan label "Filter negara" / "Country filters" tampil; saat terbuka, label hanya dibacakan pembaca layar dan panah berputar ke kiri. Bar mulai dalam keadaan terbuka, putaran panah mengikuti pengaturan kurangi gerak, dan di ponsel tombol menempati barisnya sendiri.
- **Panduan (`README.md`, `README.id.md`):** baris Peta Rezim menjelaskan tombol lipat.

### Berkas berubah (5)

- `M` `CHANGELOG.id.md` — Mencatat perubahan ini dan hash commit sebelumnya.
- `M` `CHANGELOG.md` — Mencatat perubahan ini dan hash commit sebelumnya (bahasa Inggris).
- `M` `README.id.md` — Menjelaskan tombol lipat di baris Peta Rezim.
- `M` `README.md` — Menjelaskan tombol lipat di baris Regime Map (bahasa Inggris).
- `M` `dashboard/index.html` — Menambah tombol lipat, gayanya, label ID/EN, dan penangan kliknya.

## `1153666` (2026-12-13): Menghapus variabel warna yang tidak terpakai dari halaman muka

Audit kode tidak terpakai menemukan tiga variabel warna di halaman muka yang tidak dibaca aturan mana pun. Tampilan halaman tidak berubah.

### Ringkasan perubahan

- **Halaman muka (`index.html`):** menghapus `--forest-2`, `--cream`, dan `--cream-muted`; `--forest` tetap karena dipakai sebagai warna cadangan foto halaman.

### Berkas berubah (3)

- `M` `CHANGELOG.id.md` — Mencatat pembersihan ini dan hash commit sebelumnya.
- `M` `CHANGELOG.md` — Mencatat pembersihan ini dan hash commit sebelumnya (bahasa Inggris).
- `M` `index.html` — Menghapus variabel --forest-2, --cream, dan --cream-muted yang tidak dipakai.

## `ec2dfa8` (2026-12-13): Kartu tujuan SDG, rel tab yang selalu terbuka dengan ikon beranimasi, dan mode gelap sebagai bawaan

Ikon SDG kini membuka kartu tentang tiap tujuan, rel tab selalu terbuka dengan ikon yang digambar khusus untuk proyek ini dan bergerak saat dipilih, dan kedua halaman dibuka dalam mode gelap.

### Ringkasan perubahan

- **Kartu tujuan SDG (`dashboard/index.html`):** ikon SDG 7 dan SDG 13 kini berupa tombol. Masing-masing membuka kartu di depan halaman berisi tujuan SDG itu, indikator yang diambil dashboard ini darinya (lima untuk SDG 7, CO2 per kapita untuk SDG 13), satu kalimat tentang apa yang ditunjukkannya di sini dengan median yang dibaca dari `dashboard_data.json`, dan tombol ke tab **Paradoks Biomassa**. Kartu ditutup dengan **×**, `Esc`, atau klik di luar kartu, menjaga fokus keyboard tetap di dalamnya selama terbuka, lalu mengembalikannya ke ikon.
- **Rel yang selalu terbuka (`dashboard/index.html`):** tombol **Tab** dan pemeriksaan muat-tidaknya tab dihapus. Rel selalu ada di kanan mulai 641 px dan halaman memberi ruang untuknya; di ponsel rel menjadi bilah di bagian bawah, sedangkan kapsul bahasa, tombol tema, dan CSV tetap di bilah atas (nama proyek tetap dibacakan pembaca layar tetapi tidak ditampilkan). Rel dipindah keluar dari bilah atas, karena blur latar bilah itu akan ikut menentukan posisinya.
- **Ikon tab baru dan gerakannya (`dashboard/index.html`):** tunas, penanda lokasi, api tungku, simpul klaster yang terhubung, jam pasir, tabung data, dan bendera, masing-masing dengan animasi pendeknya sendiri saat tabnya dipilih (tumbuh, jatuh, berkedip, berputar, terbalik, memantul, berkibar); preferensi kurangi gerakan mematikannya.
- **Gelap sebagai bawaan (`dashboard/index.html`, `index.html`):** meta color-scheme dimulai dengan `dark`; tombol tema menyimpan pilihan yang dibuat dan tidak lagi mengikuti pengaturan sistem.
- **README (`README.md`, `README.id.md`):** menjelaskan kartu tujuan, rel dan ikonnya, serta tema bawaan.

### Berkas berubah (6)

- `M` `CHANGELOG.id.md` — Menambahkan entri ini dan hash commit sebelumnya.
- `M` `CHANGELOG.md` — Menambahkan entri ini dan hash commit sebelumnya.
- `M` `README.id.md` — Memperbarui panduan membaca.
- `M` `README.md` — Memperbarui panduan membaca dalam bahasa Inggris.
- `M` `dashboard/index.html` — Kartu SDG, rel yang selalu terbuka, ikon dan animasi baru, mode gelap bawaan.
- `M` `index.html` — Tema gelap sebagai bawaan.

## `a5bef86` (2026-12-13): Permukaan neumorfik, sidebar tab, geser peta, serta tab Ringkasan dan Kesimpulan

Kedua halaman kini menampilkan satu foto hutan utuh yang diam di belakang setiap bagian (tanpa gradasi; sedikit diredupkan di mode gelap, lapisan putih tipis di mode terang) dengan panel neumorfik tembus pandang yang hanya memburamkan bagian di belakangnya, bilah atas ikut berganti warna sesuai tema, satu-satunya tautan ke dashboard di halaman pembuka ada di bawah, dan dashboard mendapat tab **Ringkasan**, tab **Kesimpulan**, sidebar tab, serta fitur geser peta.

### Ringkasan perubahan

- **Satu foto, satu lapisan (`dashboard/index.html`, `index.html`):** mengikuti referensi yang dibagikan Febri, kedua halaman memasang satu foto hutan utuh yang diam di belakang setiap bagian dan satu lapisan rata di atasnya: `rgba(242, 245, 239, 0.7)` di mode terang, `rgba(6, 14, 10, 0.55)` di mode gelap. Scrim hero, gradasi di bawah hero halaman pembuka, pita masthead dashboard, dan selubung tiap bagian dihapus. Hanya panel yang memburamkan foto (`backdrop-filter`); bagian halaman tetap transparan.
- **Panel neumorfik (`dashboard/index.html`, `index.html`):** kartu, bilah kontrol, kartu rezim, tabel, angka KPI, dan panel halaman pembuka berwarna sage (terang) atau lumut (gelap) yang tembus pandang dengan tepi terang tipis, timbul dengan bayangan lembut terang di kiri atas dan gelap di kanan bawah (lebih tipis dari sebelumnya di mode terang); isian, angka KPI, bidang peta, dan pilihan aktif tampak tertekan. Isian tetap punya garis tepi tipis, dan pil, chip, serta tombol legenda yang aktif juga diberi garis tinta dan huruf lebih tebal, sehingga statusnya tidak bergantung pada bayangan. Teks yang langsung berada di atas foto memakai warna sekunder yang lebih gelap (terang) atau lebih terang (gelap).
- **Bilah atas mengikuti tema (`dashboard/index.html`, `index.html`):** bilah atas dashboard dan navigasi halaman pembuka memakai bahan halaman di kedua tema, tidak lagi pita hutan gelap; hanya hero yang tetap gelap. Kapsul bahasa dan tombol tema timbul dari bilah itu, dan bahasa yang dipilih tampak tertekan. Ini juga menghilangkan bercak putih di **ID / EN** pada mode terang, yang muncul karena token bayangan tema terang terbaca di dalam pita gelap lama.
- **Tab di bilah atas atau sidebar (`dashboard/index.html`):** skrip memeriksa apakah ketujuh tab muat dalam satu baris bilah atas (bilah kini memakai lebar penuh). Jika muat, tab ada di sana; jika tidak, `html.tabs-side` mengubah daftar tab yang sama menjadi rel kaca melayang di kanan dengan tombol **Tab**; tiap tab berisi ikon di atas label singkat, dan tab aktif diberi warna hijau daun dengan garis tepi. Mulai 1024 px sidebar menempel di samping konten dan terbuka saat halaman dimuat; di bawah itu sidebar terbuka di atas konten, awalnya tertutup, dan menutup setelah tab dipilih atau `Esc` ditekan. Saat dibuka, tab muncul satu per satu dengan efek timbul sesaat (`tab-rise`, jeda 70 ms) dan saat ditutup animasinya berjalan terbalik; preferensi kurangi gerakan melewati keduanya. Tombol panah bekerja di kedua arah. Di ponsel, kapsul bahasa, tombol tema, dan CSV pindah ke dalam sidebar, sehingga bilah yang menempel hanya satu baris. BiOT bergeser ke kiri sidebar yang menempel.
- **Geser peta (`dashboard/index.html`):** tombol **+**, **−**, dan **↺** memperbesar atau memperkecil peta dunia dari tengahnya dan mengembalikannya ke cakupan yang dipilih. Saat diperbesar, peta bisa diseret (mouse, pena, atau satu jari), tampilan tetap di dalam batas dunia, dan seretan tidak pernah memilih negara tempat seretan berakhir. Sentuhan tetap menggulir halaman sampai peta diperbesar.
- **Tata letak halaman pembuka (`index.html`):** foto kanopi dipindah dari hero menjadi foto halaman yang diam, teks hero mengikuti tema, dan pita penutup menjadi panel tembus pandang.
- **Tautan halaman pembuka di bawah (`index.html`):** hero tidak lagi punya tombol **Buka peta 189 negara**; satu-satunya tautan ke dashboard ada di bagian penutup.
- **Teks rezim tetap terbaca (`dashboard/index.html`, `index.html`):** warna teks R1 dan R3 di mode terang digelapkan (`#9A4508`, `#036B4D`) agar kontrasnya tetap minimal 4,5:1 di permukaan sage.
- **Tab Ringkasan dan Kesimpulan (`dashboard/index.html`):** **Ringkasan** terbuka pertama dan memuat pertanyaan, enam indikator, analisis dalam empat langkah, empat rezim beserta mediannya, dan panduan dengan tombol ke setiap tab lain. **Kesimpulan** ada di paling akhir dengan lima temuan, prioritas kebijakan per rezim (teks yang sama dengan kartu rezim), dan empat batas kesimpulan dari README. Semua angka di kedua tab dihitung dari `dashboard_data.json` saat halaman dirender.
- **BiOT (`dashboard/bot.js`):** sapaan, panel obrolan, pesan, chip, dan kolom isian memakai bahan neumorfik yang sama. Penanda cache naik ke `bot.js?v=7`.
- **README (`README.md`, `README.id.md`):** menjelaskan tautan dashboard yang hanya ada di bawah, gaya permukaan, bilah atas dan sidebar, geser peta, serta kedua tab baru.

### Berkas berubah (7)

- `M` `CHANGELOG.id.md` — Menambahkan entri ini dan hash commit sebelumnya.
- `M` `CHANGELOG.md` — Menambahkan entri ini dan hash commit sebelumnya.
- `M` `README.id.md` — Memperbarui panduan membaca dan tabel tab.
- `M` `README.md` — Memperbarui panduan membaca dan tabel tab dalam bahasa Inggris.
- `M` `dashboard/bot.js` — Menata ulang asisten dengan bahan neumorfik.
- `M` `dashboard/index.html` — Foto dan lapisan yang diam, panel neumorfik tembus pandang, bilah atas mengikuti tema, rel tab, geser peta, tab Ringkasan dan Kesimpulan.
- `M` `index.html` — Foto dan lapisan tanpa gradasi, panel dan navigasi neumorfik tembus pandang, tombol dashboard dihapus dari hero.

## `5e12fe2` (2026-12-13): Tampilkan ikon SDG dan sejajarkan tab dengan tombol bahasa

Dashboard kini menampilkan ikon SDG 7 dan 13 di samping nama proyek. Kelima tab sejajar dengan tombol bahasa mulai lebar 1024 piksel agar peta dan grafik mendapat lebih banyak ruang.

### Ringkasan perubahan

- **Navigasi (`dashboard/index.html`)** menyesuaikan jarak tab dan memendekkan label unduhan CSV sesuai lebar layar. Nama lengkap tombol tetap tersedia bagi pembaca layar.
- **Ikon SDG (`dashboard/img/`)** menggunakan dua berkas SVG dari PBB Indonesia dengan teks alternatif dan keterangan sesuai bahasa antarmuka.

### Berkas berubah (7)

- `M` `CHANGELOG.id.md` — Mencatat perubahan navigasi dan melengkapi hash sebelumnya.
- `M` `CHANGELOG.md` — Menyelaraskan riwayat dalam bahasa Inggris.
- `M` `README.id.md` — Menjelaskan letak tab dan label tombol unduhan.
- `M` `README.md` — Memperbarui petunjuk navigasi dalam bahasa Inggris.
- `A` `dashboard/img/sdg-13.svg` — Menambahkan ikon Penanganan Perubahan Iklim.
- `A` `dashboard/img/sdg-7.svg` — Menambahkan ikon Energi Bersih dan Terjangkau.
- `M` `dashboard/index.html` — Mengatur tata letak navbar dan keterangan ikon dalam dua bahasa.

## `b195e12` (2026-12-12): Foto hutan tetap di belakang semua tampilan dan tab pindah ke bilah atas

Foto kanopi hutan kini menempel di belakang seluruh dashboard dengan lapisan tipis terang atau gelap, tidak lagi hanya di pita header, dan lima tombol tab kini berada di bilah atas di samping tombol bahasa dan tema, sehingga dashboard hanya punya satu header yang menempel.

### Ringkasan perubahan

- **Latar tetap (`dashboard/index.html`):** `body::before` menampilkan `forest-canopy-1280.webp` (`1920` di atas 1280 px) dengan `position: fixed`, dan lapisan kabut dipindah keluar dari masthead lalu ditempelkan di 60% bagian atas layar, sehingga foto dan kabut tetap diam saat halaman digulir. Kabut berada di atas lapisan latar dan di belakang konten (lapisan konten diberi `z-index: 1`), memudar ke arah bawah layar dengan mask, opasitasnya tetap saat digulir, dan kini tampil di semua tampilan. Kecepatan geraknya (`54s`) dan opasitasnya (`0.55`, `0.32` di ponsel) kini sama dengan hero halaman pembuka.
- **Satu foto, dua lapisan (`dashboard/index.html`):** masthead tidak lagi membawa fotonya sendiri (`.mast-photo` dihapus), yang sebelumnya ikut tergulir di atas foto tetap. Latarnya kini lapisan gelap (78%) di atas foto tetap yang memudar ke lapisan halaman. `main` membawa `--veil` selebar layar (88% terang, 84% gelap) lewat `border-image`, sehingga teks tetap kontras dan tooltip serta modal yang fixed tidak terpotong. Body tidak lagi mewarnai latarnya sendiri, kartu tetap padat, dan token `--page-bg` yang tidak terpakai dihapus.
- **Tab di bilah atas (`dashboard/index.html`):** tablist pindah dari `.nav-bar` sendiri ke `.topbar`, di antara brand dan pil bahasa. Mulai 1340 px semuanya satu baris (label `SDG 7 · 13` disembunyikan di sana); di bawahnya tab turun ke baris kedua di header yang sama. Di ponsel kotak header memakai `display: contents`, sehingga baris brand dan bahasa ikut tergulir dan hanya baris tab yang menempel, seperti sebelumnya.
- **Offset sticky (`dashboard/index.html`):** skrip mengukur seluruh header (atau baris tab di ponsel) untuk `--nav-height`, yang menentukan posisi control bar dan titik gulir saat tab dibuka. `--stick-top` dan `--utility-height` dihapus.
- **Video pembuka sekali per tab (`index.html`):** skrip awal menyimpan `bp-film-seen` di `sessionStorage`, sehingga video hutan diputar pada kunjungan pertama di satu tab browser dan tidak diputar lagi saat kembali dari dashboard. **Putar ulang animasi** tetap bisa memutarnya.
- **README (`README.md`, `README.id.md`):** panduan dashboard menyebut posisi tab yang baru dan bahwa foto tetap terlihat di belakang setiap tampilan, dan panduan halaman pembuka menyebut video diputar sekali per tab.

### Berkas berubah (6)

- `M` `CHANGELOG.id.md` — Menambah entri ini dan mengisi hash `b93f578` untuk commit sebelumnya.
- `M` `CHANGELOG.md` — Menambah entri ini dan mengisi hash `b93f578` untuk commit sebelumnya.
- `M` `README.id.md` — Menjelaskan tab di bilah atas, latar hutan yang tetap, dan video sekali per tab.
- `M` `README.md` — Menjelaskan tab di bilah atas, latar hutan yang tetap, dan video sekali per tab.
- `M` `dashboard/index.html` — Foto hutan dan kabut tetap, lapisan gelap di hero menggantikan foto kedua, lapisan halaman di `main`, tab dipindah ke bilah atas, dan offset sticky diukur dari header baru.
- `M` `index.html` — Memutar video pembuka hanya pada kunjungan pertama di satu tab browser.

## `b93f578` (2026-12-12): Menampilkan galat perpindahan pada peta rezim tetap

Kesesuaian label 2023 mencakup negara yang tetap. Tabel perpindahan memperlihatkan tiga perubahan yang terlewat.

### Ringkasan perubahan

- **Metode (`sdg_energy_transition_analysis.R`)** Menyilangkan perpindahan prediksi dan aktual berdasarkan prediksi indikator di luar fold.
- **Interpretasi (`dashboard/index.html`)** Menyertakan margin untuk tujuh proyeksi dan menandai dua negara terdekat dengan batas.

<details><summary>Berkas berubah (9)</summary>

- `M` `CHANGELOG.id.md` — Mencatat revisi ini dan menautkan commit sebelumnya.
- `M` `CHANGELOG.md` — Mencatat revisi ini dan menautkan commit sebelumnya.
- `M` `README.id.md` — Menyilangkan perpindahan prediksi dan aktual berdasarkan prediksi indikator di luar fold. Menyertakan margin untuk tujuh proyeksi dan menandai dua negara terdekat dengan batas.
- `M` `README.md` — Menyilangkan perpindahan prediksi dan aktual berdasarkan prediksi indikator di luar fold. Menyertakan margin untuk tujuh proyeksi dan menandai dua negara terdekat dengan batas.
- `M` `dashboard/data/dashboard_data.js` — Menyilangkan perpindahan prediksi dan aktual berdasarkan prediksi indikator di luar fold.
- `M` `dashboard/data/dashboard_data.json` — Menyilangkan perpindahan prediksi dan aktual berdasarkan prediksi indikator di luar fold.
- `M` `dashboard/index.html` — Menyertakan margin untuk tujuh proyeksi dan menandai dua negara terdekat dengan batas.
- `A` `output/tables/table_16b_transition_check.csv` — Menyilangkan perpindahan prediksi dan aktual berdasarkan prediksi indikator di luar fold.
- `M` `sdg_energy_transition_analysis.R` — Menyilangkan perpindahan prediksi dan aktual berdasarkan prediksi indikator di luar fold.

</details>

## `68b575b` (2026-12-09): Menambahkan 189 foto landmark Wikimedia Commons dan kredit untuk sorotan negara

Menambahkan foto landmark berlisensi bebas dari Wikimedia Commons untuk seluruh 189 negara yang dianalisis pada kartu sorotan peta rezim, menggantikan siluet poligon bawaan dengan foto WebP 640 × 400 beserta tautan atribusi.

### Ringkasan perubahan

- **Foto landmark (`dashboard/img/landmarks/*.webp`):** menambahkan 189 foto WebP yang telah diubah ukuran dan dipotong (`640 × 400`, seluruhnya di bawah 80 KB; total 9,13 MB) sesuai setiap landmark di `dashboard/data/landmarks.js` dengan lisensi CC0, CC BY, CC BY-SA, atau Public domain.
- **Manifes foto & kredit kartu (`dashboard/data/landmark_photos.js`):** mengisi `window.LANDMARK_PHOTOS` untuk seluruh 189 kode ISO3 (`file`, `author`, `license`, `source`) agar kartu sorotan menampilkan foto dan menautkan `Foto: fotografer (lisensi)` langsung ke Wikimedia Commons.
- **Daftar atribusi (`dashboard/img/landmarks/CREDITS.md`):** menambahkan tabel atribusi 189 baris yang memuat negara, landmark, nama berkas, fotografer, lisensi, catatan ubah ukuran/potong, serta tautan sumber.

<details><summary>Berkas berubah (193)</summary>

- `M` `CHANGELOG.md` — Mengisi hash commit `b4d7d0b` dan menambahkan entri ini (bahasa Inggris)
- `M` `CHANGELOG.id.md` — Mengisi hash commit `b4d7d0b` dan menambahkan entri ini
- `M` `dashboard/data/landmark_photos.js` — Mengisi `window.LANDMARK_PHOTOS` untuk seluruh 189 negara (berkas, fotografer, lisensi, tautan sumber Wikimedia Commons)
- `A` `dashboard/img/landmarks/CREDITS.md` — Tabel atribusi lengkap untuk seluruh 189 foto landmark beserta keterangan ubah ukuran/potong untuk kepatuhan CC BY-SA
- `A` `dashboard/img/landmarks/afg.webp` — Foto landmark Band-e-Amir lakes (Afghanistan, Public domain)
- `A` `dashboard/img/landmarks/ago.webp` — Foto landmark Kalandula Falls (Angola, CC0)
- `A` `dashboard/img/landmarks/alb.webp` — Foto landmark Berat old town (Albania, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/are.webp` — Foto landmark Burj Khalifa (United Arab Emirates, CC BY 2.0)
- `A` `dashboard/img/landmarks/arg.webp` — Foto landmark Iguazú Falls (Argentina, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/arm.webp` — Foto landmark Mount Ararat and Khor Virap (Armenia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/atg.webp` — Foto landmark Nelson's Dockyard (Antigua and Barbuda, CC BY 2.0)
- `A` `dashboard/img/landmarks/aus.webp` — Foto landmark Sydney Opera House (Australia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/aut.webp` — Foto landmark Schönbrunn Palace (Austria, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/aze.webp` — Foto landmark Flame Towers, Baku (Azerbaijan, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/bdi.webp` — Foto landmark Lake Tanganyika (Burundi, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/bel.webp` — Foto landmark Atomium (Belgium, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/ben.webp` — Foto landmark Ganvié stilt village (Benin, CC BY 2.0)
- `A` `dashboard/img/landmarks/bfa.webp` — Foto landmark Sindou Peaks (Burkina Faso, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/bgd.webp` — Foto landmark Sundarbans (Bangladesh, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/bgr.webp` — Foto landmark Rila Monastery (Bulgaria, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/bhr.webp` — Foto landmark Bahrain Fort (Qal'at al-Bahrain) (Bahrain, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/bhs.webp` — Foto landmark Exuma Cays (Bahamas, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/bih.webp` — Foto landmark Stari Most, Mostar (Bosnia and Herzegovina, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/blr.webp` — Foto landmark Mir Castle (Belarus, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/blz.webp` — Foto landmark Great Blue Hole (Belize, CC BY 2.0)
- `A` `dashboard/img/landmarks/bol.webp` — Foto landmark Salar de Uyuni (Bolivia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/bra.webp` — Foto landmark Christ the Redeemer (Brazil, CC0)
- `A` `dashboard/img/landmarks/brb.webp` — Foto landmark Bridgetown and its Garrison (Barbados, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/brn.webp` — Foto landmark Sultan Omar Ali Saifuddien Mosque (Brunei Darussalam, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/btn.webp` — Foto landmark Paro Taktsang (Tiger's Nest) (Bhutan, CC BY 2.0)
- `A` `dashboard/img/landmarks/bwa.webp` — Foto landmark Okavango Delta (Botswana, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/caf.webp` — Foto landmark Boali Falls (Central African Republic, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/can.webp` — Foto landmark Niagara Falls (Canada, CC0)
- `A` `dashboard/img/landmarks/che.webp` — Foto landmark Matterhorn (Switzerland, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/chl.webp` — Foto landmark Moai of Rapa Nui (Easter Island) (Chile, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/chn.webp` — Foto landmark Great Wall (China, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/civ.webp` — Foto landmark Basilica of Our Lady of Peace (Côte d'Ivoire, CC0)
- `A` `dashboard/img/landmarks/cmr.webp` — Foto landmark Mount Cameroon (Cameroon, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/cod.webp` — Foto landmark Virunga National Park (Congo, Democratic Republic of the, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/cog.webp` — Foto landmark Odzala-Kokoua National Park (Congo, CC BY 4.0)
- `A` `dashboard/img/landmarks/col.webp` — Foto landmark Cartagena walled city (Colombia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/com.webp` — Foto landmark Mount Karthala (Comoros, CC BY 2.0)
- `A` `dashboard/img/landmarks/cpv.webp` — Foto landmark Pico do Fogo (Cabo Verde, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/cri.webp` — Foto landmark Arenal Volcano (Costa Rica, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/cub.webp` — Foto landmark Old Havana (Cuba, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/cyp.webp` — Foto landmark Petra tou Romiou (Cyprus, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/cze.webp` — Foto landmark Charles Bridge, Prague (Czechia, CC BY 2.0)
- `A` `dashboard/img/landmarks/deu.webp` — Foto landmark Brandenburg Gate (Germany, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/dji.webp` — Foto landmark Lake Assal (Djibouti, Public domain)
- `A` `dashboard/img/landmarks/dma.webp` — Foto landmark Boiling Lake (Dominica, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/dnk.webp` — Foto landmark Nyhavn, Copenhagen (Denmark, CC BY 4.0)
- `A` `dashboard/img/landmarks/dom.webp` — Foto landmark Colonial City of Santo Domingo (Dominican Republic, CC0)
- `A` `dashboard/img/landmarks/dza.webp` — Foto landmark Tassili n'Ajjer (Algeria, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/ecu.webp` — Foto landmark Galápagos Islands (Ecuador, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/egy.webp` — Foto landmark Pyramids of Giza (Egypt, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/eri.webp` — Foto landmark Asmara modernist city (Eritrea, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/esp.webp` — Foto landmark Sagrada Família (Spain, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/est.webp` — Foto landmark Tallinn Old Town (Estonia, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/eth.webp` — Foto landmark Rock-hewn churches of Lalibela (Ethiopia, CC BY 3.0)
- `A` `dashboard/img/landmarks/fin.webp` — Foto landmark Suomenlinna (Finland, Public domain)
- `A` `dashboard/img/landmarks/fji.webp` — Foto landmark Mamanuca Islands (Fiji, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/fra.webp` — Foto landmark Eiffel Tower (France, CC BY 2.0)
- `A` `dashboard/img/landmarks/fsm.webp` — Foto landmark Nan Madol (Micronesia, Federated States of, Public domain)
- `A` `dashboard/img/landmarks/gab.webp` — Foto landmark Lopé National Park (Gabon, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/gbr.webp` — Foto landmark Big Ben and the Palace of Westminster (United Kingdom, CC0)
- `A` `dashboard/img/landmarks/geo.webp` — Foto landmark Gergeti Trinity Church (Georgia, CC BY 4.0)
- `A` `dashboard/img/landmarks/gha.webp` — Foto landmark Cape Coast Castle (Ghana, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/gin.webp` — Foto landmark Mount Nimba (Guinea, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/gmb.webp` — Foto landmark Kunta Kinteh Island (Gambia, CC BY-SA 1.0)
- `A` `dashboard/img/landmarks/gnb.webp` — Foto landmark Bijagós Archipelago (Guinea-Bissau, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/gnq.webp` — Foto landmark Pico Basilé (Equatorial Guinea, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/grc.webp` — Foto landmark Acropolis of Athens (Greece, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/grd.webp` — Foto landmark Grand Anse Beach (Grenada, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/gtm.webp` — Foto landmark Tikal (Guatemala, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/guy.webp` — Foto landmark Kaieteur Falls (Guyana, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/hnd.webp` — Foto landmark Copán (Honduras, CC BY 2.0)
- `A` `dashboard/img/landmarks/hrv.webp` — Foto landmark Plitvice Lakes (Croatia, CC BY 2.0)
- `A` `dashboard/img/landmarks/hti.webp` — Foto landmark Citadelle Laferrière (Haiti, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/hun.webp` — Foto landmark Hungarian Parliament Building (Hungary, CC BY 4.0)
- `A` `dashboard/img/landmarks/idn.webp` — Foto landmark Borobudur (Indonesia, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/ind.webp` — Foto landmark Taj Mahal (India, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/irl.webp` — Foto landmark Cliffs of Moher (Ireland, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/irn.webp` — Foto landmark Persepolis (Iran, Islamic Republic of, CC BY 4.0)
- `A` `dashboard/img/landmarks/irq.webp` — Foto landmark Ziggurat of Ur (Iraq, Public domain)
- `A` `dashboard/img/landmarks/isl.webp` — Foto landmark Gullfoss (Iceland, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/isr.webp` — Foto landmark Masada (Israel, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/ita.webp` — Foto landmark Colosseum (Italy, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/jam.webp` — Foto landmark Dunn's River Falls (Jamaica, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/jor.webp` — Foto landmark Petra (Jordan, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/jpn.webp` — Foto landmark Mount Fuji (Japan, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/kaz.webp` — Foto landmark Baiterek Tower, Astana (Kazakhstan, CC BY 2.0)
- `A` `dashboard/img/landmarks/ken.webp` — Foto landmark Maasai Mara (Kenya, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/kgz.webp` — Foto landmark Issyk-Kul (Kyrgyzstan, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/khm.webp` — Foto landmark Angkor Wat (Cambodia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/kir.webp` — Foto landmark Phoenix Islands Protected Area (Kiribati, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/kna.webp` — Foto landmark Brimstone Hill Fortress (Saint Kitts and Nevis, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/kor.webp` — Foto landmark Gyeongbokgung Palace (Korea, Republic of, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/kwt.webp` — Foto landmark Kuwait Towers (Kuwait, CC BY 4.0)
- `A` `dashboard/img/landmarks/lao.webp` — Foto landmark Pha That Luang (Lao People's Democratic Republic, CC0)
- `A` `dashboard/img/landmarks/lbn.webp` — Foto landmark Baalbek (Lebanon, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/lbr.webp` — Foto landmark Providence Island, Monrovia (Liberia, CC BY 3.0)
- `A` `dashboard/img/landmarks/lby.webp` — Foto landmark Leptis Magna (Libya, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/lca.webp` — Foto landmark The Pitons (Saint Lucia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/lka.webp` — Foto landmark Sigiriya (Sri Lanka, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/lso.webp` — Foto landmark Maletsunyane Falls (Lesotho, Public domain)
- `A` `dashboard/img/landmarks/ltu.webp` — Foto landmark Trakai Island Castle (Lithuania, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/lux.webp` — Foto landmark Bock Casemates (Luxembourg, Public domain)
- `A` `dashboard/img/landmarks/lva.webp` — Foto landmark Riga Old Town (Latvia, CC BY 2.0)
- `A` `dashboard/img/landmarks/mar.webp` — Foto landmark Hassan II Mosque (Morocco, CC BY 2.0)
- `A` `dashboard/img/landmarks/mda.webp` — Foto landmark Orheiul Vechi (Moldova, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/mdg.webp` — Foto landmark Avenue of the Baobabs (Madagascar, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/mdv.webp` — Foto landmark Coral atolls (Maldives, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/mex.webp` — Foto landmark Chichén Itzá (Mexico, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/mhl.webp` — Foto landmark Bikini Atoll (Marshall Islands, Public domain)
- `A` `dashboard/img/landmarks/mkd.webp` — Foto landmark Lake Ohrid (North Macedonia, CC BY 2.0)
- `A` `dashboard/img/landmarks/mli.webp` — Foto landmark Great Mosque of Djenné (Mali, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/mlt.webp` — Foto landmark Valletta (Malta, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/mmr.webp` — Foto landmark Shwedagon Pagoda (Myanmar, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/mne.webp` — Foto landmark Bay of Kotor (Montenegro, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/mng.webp` — Foto landmark Genghis Khan Equestrian Statue (Mongolia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/moz.webp` — Foto landmark Island of Mozambique (Mozambique, CC BY 2.0)
- `A` `dashboard/img/landmarks/mrt.webp` — Foto landmark Richat Structure (Mauritania, Public domain)
- `A` `dashboard/img/landmarks/mus.webp` — Foto landmark Le Morne Brabant (Mauritius, CC BY 2.0)
- `A` `dashboard/img/landmarks/mwi.webp` — Foto landmark Lake Malawi (Malawi, CC BY 2.0)
- `A` `dashboard/img/landmarks/mys.webp` — Foto landmark Petronas Twin Towers (Malaysia, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/nam.webp` — Foto landmark Sossusvlei dunes (Namibia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/ner.webp` — Foto landmark Agadez Grand Mosque (Niger, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/nga.webp` — Foto landmark Zuma Rock (Nigeria, CC BY 2.0)
- `A` `dashboard/img/landmarks/nic.webp` — Foto landmark Ometepe Island (Nicaragua, CC0)
- `A` `dashboard/img/landmarks/nld.webp` — Foto landmark Kinderdijk windmills (Netherlands, CC BY 3.0)
- `A` `dashboard/img/landmarks/nor.webp` — Foto landmark Geirangerfjord (Norway, CC BY-SA 2.5)
- `A` `dashboard/img/landmarks/npl.webp` — Foto landmark Mount Everest (Nepal, CC BY 2.0)
- `A` `dashboard/img/landmarks/nru.webp` — Foto landmark Anibare Bay (Nauru, CC BY 2.0)
- `A` `dashboard/img/landmarks/nzl.webp` — Foto landmark Milford Sound (New Zealand, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/omn.webp` — Foto landmark Sultan Qaboos Grand Mosque (Oman, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/pak.webp` — Foto landmark Badshahi Mosque (Pakistan, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/pan.webp` — Foto landmark Panama Canal (Panama, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/per.webp` — Foto landmark Machu Picchu (Peru, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/phl.webp` — Foto landmark Banaue Rice Terraces (Philippines, Public domain)
- `A` `dashboard/img/landmarks/plw.webp` — Foto landmark Rock Islands (Palau, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/png.webp` — Foto landmark Kokoda Track (Papua New Guinea, CC BY 2.0)
- `A` `dashboard/img/landmarks/pol.webp` — Foto landmark Wawel Castle (Poland, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/prk.webp` — Foto landmark Mount Paektu (Korea, Democratic People's Republic of, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/prt.webp` — Foto landmark Belém Tower (Portugal, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/pry.webp` — Foto landmark Itaipu Dam (Paraguay, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/qat.webp` — Foto landmark Museum of Islamic Art, Doha (Qatar, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/rou.webp` — Foto landmark Bran Castle (Romania, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/rus.webp` — Foto landmark Saint Basil's Cathedral (Russian Federation, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/rwa.webp` — Foto landmark Volcanoes National Park (Rwanda, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/sau.webp` — Foto landmark Hegra (Mada'in Salih) (Saudi Arabia, CC BY 2.0)
- `A` `dashboard/img/landmarks/sdn.webp` — Foto landmark Pyramids of Meroë (Sudan, Public domain)
- `A` `dashboard/img/landmarks/sen.webp` — Foto landmark Gorée Island (Senegal, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/sgp.webp` — Foto landmark Marina Bay Sands (Singapore, CC BY 4.0)
- `A` `dashboard/img/landmarks/slb.webp` — Foto landmark Marovo Lagoon (Solomon Islands, Public domain)
- `A` `dashboard/img/landmarks/sle.webp` — Foto landmark Tiwai Island (Sierra Leone, CC BY-SA 1.0)
- `A` `dashboard/img/landmarks/slv.webp` — Foto landmark Joya de Cerén (El Salvador, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/som.webp` — Foto landmark Laas Geel (Somalia, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/srb.webp` — Foto landmark Belgrade Fortress (Serbia, CC BY 4.0)
- `A` `dashboard/img/landmarks/ssd.webp` — Foto landmark Sudd wetland (South Sudan, CC BY 2.0)
- `A` `dashboard/img/landmarks/stp.webp` — Foto landmark Pico Cão Grande (Sao Tome and Principe, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/sur.webp` — Foto landmark Central Suriname Nature Reserve (Suriname, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/svk.webp` — Foto landmark Spiš Castle (Slovakia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/svn.webp` — Foto landmark Lake Bled (Slovenia, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/swe.webp` — Foto landmark Stockholm Gamla Stan (Sweden, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/swz.webp` — Foto landmark Sibebe Rock (Eswatini, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/syc.webp` — Foto landmark Vallée de Mai (Seychelles, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/syr.webp` — Foto landmark Palmyra (Syrian Arab Republic, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/tcd.webp` — Foto landmark Ennedi Plateau (Chad, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/tgo.webp` — Foto landmark Koutammakou (Togo, CC BY 2.0)
- `A` `dashboard/img/landmarks/tha.webp` — Foto landmark Wat Arun (Thailand, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/tjk.webp` — Foto landmark Pamir Mountains (Tajikistan, CC BY 3.0)
- `A` `dashboard/img/landmarks/tkm.webp` — Foto landmark Darvaza gas crater (Turkmenistan, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/tls.webp` — Foto landmark Cristo Rei of Dili (Timor-Leste, CC BY 4.0)
- `A` `dashboard/img/landmarks/ton.webp` — Foto landmark Ha'amonga 'a Maui (Tonga, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/tto.webp` — Foto landmark Pitch Lake (Trinidad and Tobago, Public domain)
- `A` `dashboard/img/landmarks/tun.webp` — Foto landmark Amphitheatre of El Jem (Tunisia, CC BY-SA 2.0)
- `A` `dashboard/img/landmarks/tur.webp` — Foto landmark Hagia Sophia (Türkiye, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/tuv.webp` — Foto landmark Funafuti Lagoon (Tuvalu, CC BY 2.0)
- `A` `dashboard/img/landmarks/tza.webp` — Foto landmark Mount Kilimanjaro (Tanzania, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/uga.webp` — Foto landmark Source of the Nile, Jinja (Uganda, CC BY 3.0)
- `A` `dashboard/img/landmarks/ukr.webp` — Foto landmark Saint Sophia Cathedral, Kyiv (Ukraine, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/ury.webp` — Foto landmark Colonia del Sacramento (Uruguay, CC BY-SA 3.0)
- `A` `dashboard/img/landmarks/usa.webp` — Foto landmark Statue of Liberty (United States, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/uzb.webp` — Foto landmark Registan, Samarkand (Uzbekistan, CC BY 2.0)
- `A` `dashboard/img/landmarks/vct.webp` — Foto landmark Tobago Cays (Saint Vincent and the Grenadines, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/ven.webp` — Foto landmark Angel Falls (Venezuela, Bolivarian Republic of, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/vnm.webp` — Foto landmark Ha Long Bay (Viet Nam, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/vut.webp` — Foto landmark Mount Yasur (Vanuatu, CC BY 2.5)
- `A` `dashboard/img/landmarks/wsm.webp` — Foto landmark To Sua Ocean Trench (Samoa, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/yem.webp` — Foto landmark Old Walled City of Shibam (Yemen, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/zaf.webp` — Foto landmark Table Mountain (South Africa, CC BY 2.0)
- `A` `dashboard/img/landmarks/zmb.webp` — Foto landmark Victoria Falls (Mosi-oa-Tunya) (Zambia, CC BY-SA 4.0)
- `A` `dashboard/img/landmarks/zwe.webp` — Foto landmark Great Zimbabwe (Zimbabwe, CC BY-SA 2.0)

</details>

---

## `b4d7d0b` (2026-12-09): Sorotan negara dengan landmark dan zoom, baris pengguna, label rerata dan median

Klik negara di peta rezim kini memperbesar peta ke negara itu dan membuka kartu sorotan berisi landmark utamanya, seperti di dashboard banjir. Commit yang sama menyebut untuk siapa dashboard dibuat, memberi label rerata dan median pada kartu rezim, menandai medoid PAM yang oleh K-Means ditempatkan di rezim lain, menerjemahkan layar muat, dan mengisi ruang kosong di bawah foto serpih kayu di halaman pembuka.

### Ringkasan perubahan

- **Sorotan negara (`dashboard/index.html`, `dashboard/data/landmarks.js`, `dashboard/data/landmark_photos.js`):** klik negara, atau pilih lewat **Cari negara**, menganimasikan viewBox peta ke negara itu (pusat bergerak linear, ukuran pada skala log, 700 ms) dan menampilkan kartu di sisi kiri peta: landmark, deskripsi singkat, angka 2023, dan jalur rezim 2019 → 2023 → 2027*. **×**, `Esc`, atau **Cakupan** baru memperkecil peta kembali dengan animasi yang sama, dan kartu bergeser keluar. Setiap 189 negara punya satu landmark dalam bahasa Inggris dan Indonesia. Selama foto belum ditambahkan di `landmark_photos.js`, kartu menampilkan siluet negara dalam warna rezimnya; negara pulau kecil diberi cincin di peta dan di kartu. Di ponsel kartu berada di bawah peta.
- **Baris pengguna (`dashboard/index.html`):** baris baru di bawah tesis menyebut penggunanya: peneliti, mahasiswa, jurnalis, dan publik.
- **Label rerata dan median (`dashboard/index.html`):** baris kartu rezim kini bertuliskan `(rerata)` atau `(median)`. Pangsa EBT R4 sebesar 7,3% adalah rerata, sedangkan panduan plot Paradoks Biomassa memakai median 1,31%; kartu tidak lagi tampak bertentangan.
- **Catatan medoid PAM (`dashboard/index.html`):** jika medoid PAM sebuah kelompok berada di rezim K-Means lain (Slovenia untuk R4, yang oleh K-Means ditempatkan di R3), kartu memberi tanda `*` dan penjelasannya.
- **Layar muat (`dashboard/index.html`):** `applyStaticText()` mengatur bahasa halaman, nama tab, dan pesan muat sebelum data tiba, sehingga pengguna bahasa Inggris tidak lagi melihat teks Indonesia saat dashboard dimuat. Petunjuk galat muat juga diterjemahkan.
- **Panel serpih kayu (`index.html`):** foto meregang setinggi teks di sampingnya sehingga tidak ada ruang kosong di bawahnya; di ponsel foto tetap selebar panel.

### Berkas berubah (8)

- `M` `CHANGELOG.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini
- `M` `CHANGELOG.id.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini (bahasa Indonesia)
- `M` `README.id.md` — Menjelaskan sorotan negara di baris Peta Rezim
- `M` `README.md` — Menjelaskan sorotan negara di baris Regime Map (bahasa Inggris)
- `A` `dashboard/data/landmark_photos.js` — Daftar foto kosong beserta format untuk menambah foto landmark dan kreditnya
- `A` `dashboard/data/landmarks.js` — Satu landmark dan deskripsi per negara, bahasa Inggris dan Indonesia
- `M` `dashboard/index.html` — Sorotan negara dan zoom beranimasi, baris pengguna, label rerata/median, catatan medoid, layar muat dwibahasa
- `M` `index.html` — Foto serpih kayu mengisi tinggi panel

---

## `034d231` (2026-12-08): Gradasi hijau di bawah hero, sapaan BiOT berwaktu, kursor daun

Mengganti pita abu-abu pada gradasi hutan ke halaman dengan titik warna bernuansa hijau, menghentikan sapaan BiOT yang menutupi kartu dan tombol penutup, dan menambahkan kursor daun.

### Ringkasan perubahan

- **Gradasi (`index.html`):** campuran satu langkah dari #0B1711 ke #F5F3EA melewati abu-abu datar; kini gradasinya hutan, lumut, sage, lichen, halaman sepanjang 320px (220px di ponsel). Di mode gelap semua titik menjadi warna hutan.
- **Sapaan BiOT (`dashboard/bot.js`, `index.html`, `dashboard/index.html`):** gelembung tetap terbuka sampai ditutup manual dan menutupi isi serta tombol **Buka peta 189 negara**; kini tampil sekali per sesi selama 9 detik. Penanda cache dinaikkan ke `bot.js?v=6`.
- **Kursor kustom (`index.html`, `dashboard/index.html`, `dashboard/bot.js`):** kursor SVG data-URI dengan varian hover untuk tautan dan tombol; kolom teks tetap memakai kursor teks dan layar sentuh tidak menampilkannya.

### Berkas berubah (5)

- `M` `CHANGELOG.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini
- `M` `CHANGELOG.id.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini (bahasa Indonesia)
- `M` `dashboard/bot.js` — Sapaan tertutup otomatis setelah 9 detik; widget memakai pointer kustom
- `M` `dashboard/index.html` — Kursor daun, bot.js v=6
- `M` `index.html` — Gradasi hijau bertingkat, kursor daun, bot.js v=6

---

## `9d23076` (2026-12-07): Menyeragamkan kapsul kontrol, tombol tema beranimasi, dan catatan perubahan

Menyeragamkan pengalih bahasa dan tombol tema ke dalam `.control-pill` buram dengan tombol bulan/matahari beranimasi di halaman pembuka dan dashboard, serta merombak catatan perubahan dwibahasa lengkap dengan daftar isi dan rincian per commit.

### Ringkasan perubahan

- **Kapsul kontrol dan tombol tema seragam (`index.html`, `dashboard/index.html`):** Mengganti tombol `.icon-btn` dengan `.theme-btn` bundar di dalam `.control-pill` (selaras dengan `ind-flood-vuln`), dilengkapi transisi rotasi/skala SVG `.theme-icons`, animasi riak `.is-animating`, serta aturan `prefers-reduced-motion`.
- **Sinkronisasi status tema (`index.html`, `dashboard/index.html`):** Menambahkan `syncThemeState()` dan listener `matchMedia('(prefers-color-scheme: dark)')` agar `document.documentElement.dataset.theme` dan `aria-pressed` selalu sinkron dengan `meta[name="color-scheme"]` dan `localStorage`.
- **Perombakan catatan perubahan (`CHANGELOG.md`, `CHANGELOG.id.md`):** Melengkapi hash commit `6b8e71d`, menambahkan daftar isi klikabel (`## Daftar Isi` / `## Contents`), ringkasan naratif, poin `Ringkasan perubahan`, serta keterangan pada setiap berkas `A`/`M`/`D`/`R`.

### Berkas berubah (4)

- `M` `CHANGELOG.id.md` — Merombak catatan perubahan bahasa Indonesia dengan daftar isi, hash commit, dan keterangan berkas
- `M` `CHANGELOG.md` — Merombak catatan perubahan bahasa Inggris dengan daftar isi, hash commit, dan keterangan berkas
- `M` `dashboard/index.html` — Membungkus pengalih ID/EN dan tombol tema bundar beranimasi dalam .control-pill dengan syncThemeState()
- `M` `index.html` — Membungkus pengalih ID/EN halaman pembuka dan tombol tema beranimasi dalam .control-pill dengan syncThemeState()

## `6b8e71d` (2026-12-06): Menambahkan catatan perubahan dwibahasa per commit dan menautkan dari README

Membuat catatan perubahan awal per commit dalam bahasa Inggris dan Indonesia yang mencakup seluruh 38 commit sebelumnya serta menautkannya dari kedua README.

### Ringkasan perubahan

- **Catatan perubahan dwibahasa (`CHANGELOG.md`, `CHANGELOG.id.md`):** Mendokumentasikan riwayat commit sejak unggahan awal `42e0dd3` hingga `8aeef68` beserta legenda status dan daftar berkas berubah.
- **Tautan dokumentasi (`README.md`, `README.id.md`):** Menambahkan rujukan catatan perubahan pada bagian struktur repositori dan ringkasan.

### Berkas berubah (4)

- `A` `CHANGELOG.id.md` — Menambahkan catatan perubahan bahasa Indonesia per commit
- `A` `CHANGELOG.md` — Menambahkan catatan perubahan bahasa Inggris per commit
- `M` `README.id.md` — Menambahkan tautan catatan perubahan ke README bahasa Indonesia
- `M` `README.md` — Menambahkan tautan catatan perubahan ke README bahasa Inggris

## `8aeef68` (2026-11-30): Menambahkan animasi grafik dashboard dan gulir otomatis ke tab aktif

Menambahkan animasi buka kiri-ke-kanan pada kurva evaluasi model dan batang bertumpuk ASEAN, serta menyelaraskan perpindahan tab agar panel yang dipilih otomatis menggulir tepat di bawah bilah navigasi tempel.

### Ringkasan perubahan

- **Animasi grafik (`dashboard/index.html`):** Menambahkan `@keyframes chart-reveal` (sapuan clip-path saat `prefers-reduced-motion: no-preference`) pada `.model-series` dan `.bar-segments` dengan pemicu `IntersectionObserver`.
- **Penyelarasan gulir tab (`dashboard/index.html`):** Menambahkan fungsi `switchTab()` untuk menggulirkan panel tab aktif tepat di bawah `.nav-bar` saat tab diganti lewat klik atau papan ketik.

### Berkas berubah (1)

- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `6fa3376` (2026-11-30): Membersihkan aturan CSS/i18n tak terpakai, memperbaiki skrip unduh, dan menerjemahkan komentar R

Menghapus selektor CSS mati dan kunci i18n tak terpakai dari dashboard dan halaman pembuka, memperkuat atribut tautan eksternal, memperbaiki bug di skrip pengunduhan data SDG, dan menyeragamkan komentar skrip R ke bahasa Inggris.

### Ringkasan perubahan

- **Pembersihan CSS dan i18n tak terpakai (`dashboard/index.html`, `index.html`):** Menghapus aturan `.quad-btn`, `.q-top`, `.legend-hint`, dan `.mig-layout` yang tidak terpakai, menghapus kunci `why1`/`whyBullets`/`proj27TargetLbl`, serta menambahkan `rel="noopener noreferrer"` pada tautan eksternal.
- **Pemeliharaan asisten & skrip R (`dashboard/bot.js`, `download_sdg_data.R`, `sdg_energy_transition_analysis.R`):** Memperbarui komentar header `bot.js` menjadi BiOT, memperbaiki bug di `download_sdg_data.R`, dan menerjemahkan komentar skrip R ke bahasa Inggris.

### Berkas berubah (5)

- `M` `dashboard/bot.js` — Memperbarui logika, alias, prompt, atau teks antarmuka asisten data
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `M` `download_sdg_data.R` — Memperbarui skrip akuisisi data SDG resmi
- `M` `index.html` — Memperbarui tata letak, teks, atau aset halaman pembuka
- `M` `sdg_energy_transition_analysis.R` — Memperbarui alur analisis R, pemodelan, atau komentar

## `3e76088` (2026-11-28): Memperkenalkan asisten data BiOT dan hero tetap pada tampilan ponsel

Memberi identitas asisten data dashboard sebagai BiOT beserta ikon maskot WebP khusus, memperbarui sapaan dan prompt pada klien serta worker, merapikan tata letak hero ponsel, dan mendokumentasikan BiOT di kedua README.

### Ringkasan perubahan

- **Identitas & maskot BiOT (`dashboard/bot.js`, `dashboard/img/biot-96.webp`, `worker/worker.js`):** Mengganti label umum (`Tanya data` / `Ask the data`) menjadi `BiOT`, memasang `biot-96.webp` pada tombol peluncur, notifikasi pembuka, dan header dialog, serta memperbarui instruksi worker.
- **Halaman pembuka & dokumentasi (`index.html`, `dashboard/index.html`, `README.md`, `README.id.md`):** Menstabilkan tata letak hero di ponsel pada `index.html` dan menambahkan bagian "Kenalan dengan BiOT, asisten data" di kedua README.

### Berkas berubah (7)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/bot.js` — Memperbarui logika, alias, prompt, atau teks antarmuka asisten data
- `A` `dashboard/img/biot-96.webp` — Menambahkan ikon WebP maskot BiOT (96px)
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `M` `index.html` — Memperbarui tata letak, teks, atau aset halaman pembuka
- `M` `worker/worker.js` — Memperbarui prompt, konteks data, atau penanganan negara di Cloudflare Worker

## `e8f8ed9` (2026-11-27): Membuka halaman pembuka dengan video pengantar hutan

Menambahkan tayangan video pengantar hutan layar penuh tanpa suara di halaman pembuka lengkap dengan berkas MP4 desktop/ponsel, poster WebP, tombol Lewati/Putar ulang animasi, dan lewati otomatis untuk preferensi kurangi gerakan.

### Ringkasan perubahan

- **Pengontrol video pengantar (`forest-intro.js`, `index.html`):** Membangun logika modal `<dialog id="forest-film">` dengan `HTMLDialogElement.showModal()`, tombol `Lewati animasi` / `Putar ulang animasi`, batas waktu tunggu, dan lewati otomatis saat `prefers-reduced-motion` atau `saveData` aktif.
- **Aset video & dokumentasi (`media/`, `README.md`, `README.id.md`):** Menambahkan `forest-intro.mp4`, `forest-intro-mobile.mp4`, dan poster `forest-intro.webp`, serta mendokumentasikan kontrol video di kedua README.

### Berkas berubah (7)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `A` `forest-intro.js` — Menambahkan pengontrol video pembuka hutan untuk pemutaran modal, sumber ponsel, dan preferensi kurangi gerakan
- `M` `index.html` — Menambahkan markup modal `#forest-film`, tombol Lewati/Putar ulang, dan gaya poster
- `A` `media/forest-intro-mobile.mp4` — Menambahkan video pengantar hutan versi potret ponsel
- `A` `media/forest-intro.mp4` — Menambahkan video pengantar hutan versi desktop
- `A` `media/forest-intro.webp` — Menambahkan gambar poster untuk video pengantar hutan

## `e55eaf7` (2026-11-27): Menambahkan ikon bot dan notifikasi pembuka untuk asisten data dashboard

Menambahkan ikon bot khusus dan notifikasi pembuka berjangka di atas tombol meluncur asisten agar pengunjung langsung melihat fitur tanya-jawab data interaktif.

### Ringkasan perubahan

- **Ikon bot & notifikasi pembuka (`dashboard/bot.js`):** Menambahkan lencana SVG `BOT_ICON`, gelembung notifikasi `.bp-nudge` yang muncul setelah 900 ms dengan tombol tutup tersimpan di `sessionStorage` (`bp_bot_nudge_dismissed`), serta indikator titik aktif.
- **Pembaruan versi skrip (`index.html`, `dashboard/index.html`):** Memperbarui rujukan modul ke `bot.js?v=4`.

### Berkas berubah (3)

- `M` `dashboard/bot.js` — Memperbarui logika, alias, prompt, atau teks antarmuka asisten data
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `M` `index.html` — Memperbarui tata letak, teks, atau aset halaman pembuka

## `70eaf9e` (2026-11-26): Menyederhanakan narasi pada dashboard

Meringkas label tab, subjudul kartu, dan teks atribusi footer di `dashboard/index.html` agar narasi lebih ringkas tanpa mengubah angka analisis.

### Berkas berubah (1)

- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `fdbc9fc` (2026-11-26): Memindahkan posisi legenda perpindahan rezim pada matriks migrasi

Memindahkan baris legenda migrasi dan catatannya ke bawah kolom daftar negara di dalam `.mig-side` / `.mig-foot` pada `dashboard/index.html` agar kedua matriks 4x4 sejajar rapi dengan daftar negaranya.

### Berkas berubah (1)

- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `a58ee1c` (2026-11-26): Menyeimbangkan tinggi kartu, merapikan Evaluasi Model, dan menganimasikan pilihan tabel CV

Menyamakan tinggi kartu grid di seluruh tab dashboard, memindahkan panduan plot sebar ke kartu 4 kolom, merapikan narasi Evaluasi Model, dan menambahkan animasi pemilihan baris pada tabel validasi silang 4-tahunan.

### Ringkasan perubahan

- **Tata letak kartu & panduan 4 kolom (`dashboard/index.html`):** Menyamakan tinggi kartu di `.atlas-grid` dan `.two-col`, serta memindahkan `#eda-guide` ke kartu lebar penuh 4 kolom.
- **Evaluasi Model & animasi tabel CV (`dashboard/index.html`, `README.md`, `README.id.md`):** Merapikan `#model-insight-box` (menyaring tabel akurasi OOF ke Elastic Net), menambahkan animasi `slideSelection` pada `.cv-table-wrap`, dan memperbarui ringkasan tab di kedua README.

### Berkas berubah (3)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `4418b65` (2026-11-26): Menata ulang tab 2019-2027 & ASEAN, menambah modal daftar negara, dan menghubungkan tabel CV ke grafik proyeksi

Menata ulang tab 2019-2027 & ASEAN menjadi tata letak matriks dan daftar negara berdampingan, menambahkan modal pop-up untuk sel berisi lebih dari 20 negara (`+N`), serta mengganti menu dropdown target 2027 dengan baris tabel validasi silang yang bisa diklik.

### Ringkasan perubahan

- **Tata letak matriks & modal daftar negara (`dashboard/index.html`):** Menambahkan tata letak `.mig-split` berdampingan dan dialog `.modal-backdrop` yang dibuka tombol `+N` saat sel berisi lebih dari 20 negara.
- **Plot proyeksi interaktif dari tabel CV (`dashboard/index.html`, `README.md`, `README.id.md`):** Mengganti `#proj27-target-select` dengan baris `.cv-pick-row` pada tabel validasi silang 4-tahunan untuk mengganti `#proj27-scatter-wrap`, serta memperbarui panduan tab di kedua README.

### Berkas berubah (3)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `2e9039d` (2026-11-26): Mengganti nama CSV panel 2023 dan menghapus sisa referensi tahun 2015

Mengganti `data/sdg_energy_climate_panel_2015_2023.csv` dengan `data/sdg_energy_climate_panel_2023.csv` khusus tahun 2023 serta membersihkan sisa referensi tahun dasar 2015 dari skrip R, konteks Cloudflare Worker, dan kedua README.

### Ringkasan perubahan

- **Perapian CSV panel (`data/sdg_energy_climate_panel_2023.csv`):** Menghapus CSV lama 2015-2023 dan menyimpan berkas panel khusus 2023.
- **Penyelarasan skrip & dokumentasi (`download_sdg_data.R`, `sdg_energy_transition_analysis.R`, `worker/worker.js`, `README.md`, `README.id.md`):** Memperbarui jalur berkas serta menghapus sisa rujukan tahun 2015 pada skrip R, prompt proxy AI, dan kedua README.

### Berkas berubah (7)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `D` `data/sdg_energy_climate_panel_2015_2023.csv` — Menghapus berkas keluaran berbasis 2015 yang digantikan
- `A` `data/sdg_energy_climate_panel_2023.csv` — Menambahkan berkas dataset atau referensi CSV
- `M` `download_sdg_data.R` — Memperbarui skrip akuisisi data SDG resmi
- `M` `sdg_energy_transition_analysis.R` — Memperbarui alur analisis R, pemodelan, atau komentar
- `M` `worker/worker.js` — Memperbarui prompt, konteks data, atau penanganan negara di Cloudflare Worker

## `468e48a` (2026-11-26): Menyeragamkan pipeline 2019-2027, meningkatkan kuadran biplot PCA, dan menambahkan landasan literatur

Menyeragamkan seluruh alur analisis dan keluaran ke rentang sepadan `2019 -> 2023 -> 2027*`, meningkatkan biplot PCA dengan bilah kuadran interaktif dan area kuadran yang dapat diklik di kanvas, serta menambahkan tujuh rujukan jurnal ilmiah.

### Ringkasan perubahan

- **Penyeragaman alur 2019-2023-2027 (`sdg_energy_transition_analysis.R`, `output/`, `dashboard/data/`):** Mengganti tabel dan grafik migrasi 2015-2023 (`table_07`, `table_08`, `fig06`) dengan versi 2019-2023, menomori ulang tabel proyeksi 2027 (`table_15`–`table_17`), serta memperbarui `dashboard_data.json` / `dashboard_data.js` dan `console_summary.txt`.
- **Kuadran biplot PCA interaktif (`dashboard/index.html`, `dashboard/bot.js`):** Menambahkan bilah pilihan kuadran `K-1`–`K-4` (`Q-1`–`Q-4` di EN) dan area klik kuadran langsung di kanvas SVG biplot PCA, serta memperbarui konteks asisten data.
- **Landasan jurnal ilmiah (`index.html`, `dashboard/index.html`, `README.md`, `README.id.md`):** Menambahkan tujuh artikel jurnal 2017-2025 ber-DOI pada halaman pembuka, akordeon Data & Metodologi, dan kedua README.

<details>
<summary>Berkas berubah (25)</summary>

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/bot.js` — Memperbarui logika, alias, prompt, atau teks antarmuka asisten data
- `M` `dashboard/data/dashboard_data.js` — Memperbarui bundel data JS dashboard
- `M` `dashboard/data/dashboard_data.json` — Memperbarui dataset JSON dashboard dari alur R
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `M` `index.html` — Memperbarui tata letak, teks, atau aset halaman pembuka
- `M` `output/console_summary.txt` — Memperbarui ringkasan keluaran konsol R
- `D` `output/figures/fig06_migration_matrix_2015_2023.png` — Menghapus berkas keluaran berbasis 2015 yang digantikan
- `A` `output/figures/fig06_migration_matrix_2019_2023.png` — Menambahkan grafik analisis 300 DPI
- `D` `output/tables/table_07_full_results_189_countries_2015_2023.csv` — Menghapus berkas keluaran berbasis 2015 yang digantikan
- `A` `output/tables/table_07_full_results_189_countries_2019_2023.csv` — Menambahkan tabel CSV keluaran analisis
- `D` `output/tables/table_08_migration_matrix_2015_2023.csv` — Menghapus berkas keluaran berbasis 2015 yang digantikan
- `A` `output/tables/table_08_migration_matrix_2019_2023.csv` — Menambahkan tabel CSV keluaran analisis
- `M` `output/tables/table_09_indonesia_asean_benchmark.csv` — Memperbarui tabel CSV keluaran analisis
- `M` `output/tables/table_12_change_pathways_k_comparison.csv` — Memperbarui tabel CSV keluaran analisis
- `M` `output/tables/table_13_change_pathway_profiles.csv` — Memperbarui tabel CSV keluaran analisis
- `M` `output/tables/table_14_change_pathway_memberships.csv` — Memperbarui tabel CSV keluaran analisis
- `D` `output/tables/table_15_clean_cooking_forecast_metrics.csv` — Menghapus tabel prediksi memasak bersih lama yang digantikan tabel proyeksi multi-target 2027
- `R` `output/tables/table_18_forecast_2027_cv_metrics.csv` -> `output/tables/table_15_forecast_2027_cv_metrics.csv` — Mengganti nama `output/tables/table_18_forecast_2027_cv_metrics.csv` menjadi `output/tables/table_15_forecast_2027_cv_metrics.csv`
- `D` `output/tables/table_16_clean_cooking_forecast_oof.csv` — Menghapus tabel prediksi memasak bersih lama yang digantikan tabel proyeksi multi-target 2027
- `R` `output/tables/table_19_forecast_2027_regime_migration.csv` -> `output/tables/table_16_forecast_2027_regime_migration.csv` — Mengganti nama `output/tables/table_19_forecast_2027_regime_migration.csv` menjadi `output/tables/table_16_forecast_2027_regime_migration.csv`
- `D` `output/tables/table_17_clean_cooking_forecast_tuning.csv` — Menghapus tabel prediksi memasak bersih lama yang digantikan tabel proyeksi multi-target 2027
- `R` `output/tables/table_20_forecast_2027_country_projections.csv` -> `output/tables/table_17_forecast_2027_country_projections.csv` — Mengganti nama `output/tables/table_20_forecast_2027_country_projections.csv` menjadi `output/tables/table_17_forecast_2027_country_projections.csv`
- `M` `sdg_energy_transition_analysis.R` — Memperbarui alur analisis R, pemodelan, atau komentar

</details>

## `32bb661` (2026-11-26): Menambahkan proyeksi Elastic Net multi-target hingga 2027

Menambahkan panel baseline 2019 yang lengkap 100% serta model Elastic Net multi-target `glmnet` yang divalidasi pada `2019 -> 2023` untuk memproyeksikan keenam indikator SDG 7 dan SDG 13 beserta potensi perpindahan rezim pada 2027.

### Ringkasan perubahan

- **Baseline 2019 & pemetaan ISO (`data/sdg_energy_climate_panel_2019.csv`, `data/iso3166_country_names.csv`, `download_sdg_data.R`):** Menyimpan panel lengkap 189 ekonomi tahun 2019 dan tabel referensi nama negara ISO 3166.
- **Pemodelan Elastic Net 2027 (`sdg_energy_transition_analysis.R`, `output/tables/table_18`–`table_20`):** Melatih Elastic Net validasi silang bersarang 10 lipatan untuk keenam target dan mengekspor metrik CV, migrasi rezim, serta proyeksi negara.
- **Tampilan 2027 di dashboard (`dashboard/index.html`, `dashboard/data/`, `README.md`, `README.id.md`):** Menambahkan lapisan peta `proj2027`, kartu `#proj27-card` beserta matriks migrasi dan plot sebar, serta memperbarui kedua README.

<details>
<summary>Berkas berubah (12)</summary>

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/data/dashboard_data.js` — Memperbarui bundel data JS dashboard
- `M` `dashboard/data/dashboard_data.json` — Memperbarui dataset JSON dashboard dari alur R
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `A` `data/iso3166_country_names.csv` — Menambahkan berkas dataset atau referensi CSV
- `A` `data/sdg_energy_climate_panel_2019.csv` — Menambahkan berkas dataset atau referensi CSV
- `M` `download_sdg_data.R` — Memperbarui skrip akuisisi data SDG resmi
- `A` `output/tables/table_18_forecast_2027_cv_metrics.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/table_19_forecast_2027_regime_migration.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/table_20_forecast_2027_country_projections.csv` — Menambahkan tabel CSV keluaran analisis
- `M` `sdg_energy_transition_analysis.R` — Memperbarui alur analisis R, pemodelan, atau komentar

</details>

## `62ee948` (2026-11-26): Menghapus teks petunjuk legenda yang berlebih di dashboard

Menghapus label `edaLegendHint` dan teks petunjuk berlebih dari `#eda-legend` di `dashboard/index.html`.

### Berkas berubah (1)

- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `c625c02` (2026-11-26): Menambahkan fitur interaktif dan detail pada grafik dashboard

Menjadikan legenda rezim `R1` sampai `R4` pada scatter plot interaktif dengan animasi perpindahan cincin sorotan antarrezim maupun kembali ke fokus satu negara.

### Ringkasan perubahan

- **Legenda rezim klikabel & animasi cincin (`dashboard/index.html`):** Menambahkan tombol `.legend-btn` di `#eda-legend` beserta fungsi `captureEdaRings()`, `drawEdaRings()`, dan `laminarPair()` untuk transisi halus antarrezim atau kembali ke satu negara.
- **Pembaruan dokumentasi (`README.md`, `README.id.md`):** Mendokumentasikan fitur sorot legenda interaktif pada tabel tab Paradoks Biomassa.

### Berkas berubah (3)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `3e0c68c` (2026-11-26): Memperluas penjelasan temuan analisis

Menambahkan penjelasan lanjutan mengenai metode dan cara membaca grafik di dalam dashboard serta kedua README, mencakup penyelarasan label rezim, alasan pemilihan `k = 4` vs `k = 2`, dan interpretasi kuadran pada ketiga plot sebar.

### Ringkasan perubahan

- **Penjelas di dalam dashboard (`dashboard/index.html`):** Menambahkan akordeon `#regime-explainer` di tab Peta Rezim, `.guide-box` / `.quad-grid` di bawah plot Paradoks Biomassa, serta rincian alasan `k = 4` vs `k = 2` di Evaluasi Model.
- **Panduan di README (`README.md`, `README.id.md`):** Menambahkan bagian tentang arti rezim di keempat algoritma, alasan pemilihan `k = 4` dibandingkan `k = 2`, serta panduan membaca ketiga plot Paradoks Biomassa.

### Berkas berubah (3)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `eff078c` (2026-11-26): Menambahkan cakupan peta benua dengan hitungan rezim dinamis dan topbar stabil

Memperluas kontrol cakupan peta dari sakelar Dunia/ASEAN menjadi pemilih 8 wilayah hingga tingkat benua dengan hitungan KPI dan kartu rezim dinamis, serta menstabilkan lebar tombol unduh di bilah atas.

### Ringkasan perubahan

- **Cakupan peta 8 wilayah (`dashboard/index.html`):** Mengganti `#zoom-world` / `#zoom-asean` dengan `#map-scope-select` (`world`, `asean`, `asia`, `africa`, `europe`, `north_america`, `south_america`, `oceania`), `CONTINENT_GROUPS`, `SCOPE_VIEWBOX`, dan hitungan wilayah dinamis.
- **Pembaruan topbar & README (`dashboard/index.html`, `README.md`, `README.id.md`):** Mengatur lebar minimum `#download-csv-btn`, rasio aspek `#world-svg`, dan memperbarui panduan cakupan peta di kedua README.

### Berkas berubah (3)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `49c8327` (2026-11-26): Menulis ulang README dengan panduan dashboard dan cara pakai asisten data

Menulis ulang `README.md` dan `README.id.md` agar diawali judul deskriptif dan temuan utama, diikuti panduan membaca setiap tab dashboard serta petunjuk memakai asisten data.

### Ringkasan perubahan

- **Struktur temuan utama di awal (`README.md`, `README.id.md`):** Menempatkan temuan inti dan tabel ringkasan empat rezim `k = 4` di bagian atas dengan judul deskriptif.
- **Panduan dashboard & asisten (`README.md`, `README.id.md`):** Menambahkan tabel panduan 5 tab, tips baca cepat, serta contoh pertanyaan dan mode kerja asisten data.

### Berkas berubah (2)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris

## `e055348` (2026-11-26): Menyelaraskan nama negara versi Indonesia dan Inggris ke standar ISO 3166-1 (bagian 2)

Menyelesaikan penyelarasan nama negara dwibahasa standar ISO 3166-1 pada bundel data, pemilih dan tabel dashboard, halaman pembuka, normalisasi diakritik asisten, dan README bahasa Indonesia.

### Ringkasan perubahan

- **Sinkronisasi data & UI ISO 3166-1 (`dashboard/data/`, `dashboard/index.html`, `index.html`, `README.id.md`):** Menghasilkan ulang `dashboard_data.json` / `dashboard_data.js`, mengurutkan daftar dan tabel memakai `cName()` sesuai bahasa aktif, serta menyelaraskan ejaan `Vietnam` pada teks Indonesia.
- **Normalisasi asisten (`dashboard/bot.js`):** Menambahkan penghapusan diakritik Unicode NFD di `norm()` dan alias tambahan (`naoero`, `lao pdr`), serta memperbarui skrip ke `bot.js?v=2`.

### Berkas berubah (6)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `dashboard/bot.js` — Memperbarui logika, alias, prompt, atau teks antarmuka asisten data
- `M` `dashboard/data/dashboard_data.js` — Memperbarui bundel data JS dashboard
- `M` `dashboard/data/dashboard_data.json` — Memperbarui dataset JSON dashboard dari alur R
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `M` `index.html` — Memperbarui tata letak, teks, atau aset halaman pembuka

## `f6131e7` (2026-11-26): Menyederhanakan pesan sambutan asisten data

Meringkas kalimat pembuka `intro` pada `dashboard/bot.js` dalam bahasa Indonesia dan Inggris agar sapaan awal lebih padat.

### Berkas berubah (1)

- `M` `dashboard/bot.js` — Memperbarui logika, alias, prompt, atau teks antarmuka asisten data

## `081cd2c` (2026-11-26): Menyelaraskan nama negara ke ISO 3166-1, menambah dukungan Alpha-2, dan merapikan asisten data

Menyeragamkan nama negara ke ISO 3166-1 (`country_en` / `country_id`), menambahkan dukungan kode ISO Alpha-2 dengan penjaga tabrakan kata di asisten data, menambahkan cache respons sesi, serta menyinkronkan worker dan data dashboard.

### Ringkasan perubahan

- **Pencocokan Alpha-2 & nama terlokalisasi (`dashboard/bot.js`, `worker/worker.js`):** Menambahkan daftar `ISO2_UPPER_ONLY` bersama `ISO3_UPPER_ONLY`, mengindeks nama `country_id`, menambah `summaryContext` + `replyCache`, serta memperbarui prompt worker.
- **Sinkronisasi data & UI (`dashboard/data/`, `dashboard/index.html`, `index.html`):** Memperbarui `dashboard_data.json` / `dashboard_data.js` dan menyelaraskan tampilan nama negara di dashboard dan halaman pembuka.

### Berkas berubah (6)

- `M` `dashboard/bot.js` — Memperbarui logika, alias, prompt, atau teks antarmuka asisten data
- `M` `dashboard/data/dashboard_data.js` — Memperbarui bundel data JS dashboard
- `M` `dashboard/data/dashboard_data.json` — Memperbarui dataset JSON dashboard dari alur R
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `M` `index.html` — Memperbarui tata letak, teks, atau aset halaman pembuka
- `M` `worker/worker.js` — Memperbarui prompt, konteks data, atau penanganan negara di Cloudflare Worker

## `f57735a` (2026-11-25): Menyesuaikan label teks brand versi Inggris di dashboard

Memperbarui label teks `brand` di header `dashboard/index.html` menjadi `SDG 7 · 13`.

### Berkas berubah (1)

- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `9a1e38a` (2026-11-25): Menyesuaikan label tag brand pada header dashboard

Menyeragamkan label `.brand-tag` di header dan kunci i18n Inggris `brand` menjadi `SDG 7 · 13` pada `dashboard/index.html`.

### Berkas berubah (1)

- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `34d328f` (2026-11-25): Menyesuaikan label catatan kaki antarmuka asisten pada dashboard/bot.js

Meringkas label status catatan kaki `footLocal` dan `footAi` pada `dashboard/bot.js` untuk bahasa Indonesia dan Inggris.

### Berkas berubah (1)

- `M` `dashboard/bot.js` — Memperbarui logika, alias, prompt, atau teks antarmuka asisten data

## `79a6e1f` (2026-11-25): Menambahkan asisten data lokal tahan salah ketik dan mode AI hibrida dengan proxy Cloudflare Worker

Meningkatkan `dashboard/bot.js` menjadi asisten hibrida yang memadukan proxy AI Cloudflare Worker opsional (Gemini utama, cadangan Groq) dengan mesin lokal tahan salah ketik otomatis, serta mendokumentasikan konfigurasinya di kedua README.

### Ringkasan perubahan

- **Mesin asisten hibrida (`dashboard/bot.js`):** Menambahkan integrasi `WORKER_URL`, konteks ringkas 189 negara, pencocokan alias dan toleransi salah ketik, serta intent metodologi (`methods`, `pathways`, `forecast`, `outliers`).
- **Proxy Cloudflare Worker & dokumentasi (`worker/worker.js`, `worker/wrangler.toml`, `README.md`, `README.id.md`):** Membuat proxy Worker dan konfigurasi Wrangler, serta mendokumentasikan mode lokal dan AI di kedua README.

### Berkas berubah (5)

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/bot.js` — Memperbarui logika, alias, prompt, atau teks antarmuka asisten data
- `A` `worker/worker.js` — Menambahkan proxy AI Cloudflare Worker (Gemini utama, cadangan Groq)
- `A` `worker/wrangler.toml` — Menambahkan konfigurasi deployment Cloudflare Worker

## `edf27f4` (2026-11-25): Menyelaraskan gradasi masthead dashboard pada tema terang

Menambahkan variabel `--page-bg` dan merapikan transisi gradasi masthead ke `--bg` di `dashboard/index.html` agar tema terang tampil lebih halus.

### Berkas berubah (1)

- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `31842ad` (2026-11-25): Menyederhanakan teks eyebrow dan footer di halaman pembuka

Meringkas teks eyebrow dan menghapus baris keterangan gambar yang berlebih di `index.html`.

### Berkas berubah (1)

- `M` `index.html` — Memperbarui tata letak, teks, atau aset halaman pembuka

## `3db6f34` (2026-11-25): Menyeragamkan favicon dan menyinkronkan pembaruan dashboard serta halaman pembuka

Menyeragamkan favicon SVG inline daun-dan-api Biomass Paradox serta menyinkronkan pembaruan antarmuka dan asisten di halaman pembuka, dashboard, dan skrip bot.

### Ringkasan perubahan

- **Favicon & sinkronisasi visual (`index.html`, `dashboard/index.html`):** Memasang ikon SVG daun-dan-api yang sama di kedua halaman serta menyelaraskan gaya header/masthead.
- **Penyelarasan asisten (`dashboard/bot.js`):** Menyesuaikan gaya dan teks asisten agar seragam dengan halaman pembuka dan dashboard.

### Berkas berubah (3)

- `M` `dashboard/bot.js` — Memperbarui logika, alias, prompt, atau teks antarmuka asisten data
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `M` `index.html` — Memperbarui tata letak, teks, atau aset halaman pembuka

## `cc91510` (2026-11-25): Meluncurkan halaman pembuka Biomass Paradox, aset visual, dan asisten data

Mengganti berkas pengalihan root dengan halaman pembuka dwibahasa lengkap dengan aset fotografi WebP lokal, menambahkan asisten data awal `dashboard/bot.js` berbasis aturan, serta memperbarui dashboard dan kedua README.

### Ringkasan perubahan

- **Halaman pembuka dwibahasa & gambar (`index.html`, `dashboard/img/`):** Membangun halaman pembuka naratif mengenai paradoks biomassa beserta aset WebP lokal (`forest-canopy-*.webp`, `mist-band.webp`, `wood-chips-*.webp`).
- **Asisten data berbasis aturan (`dashboard/bot.js`, `dashboard/index.html`):** Membuat `dashboard/bot.js` untuk tanya-jawab negara, ASEAN, rezim, dan nilai ekstrem langsung dari `dashboard_data.json`, lalu menautkannya di kedua halaman.
- **Dokumentasi (`README.md`, `README.id.md`):** Mendokumentasikan halaman pembuka dan asisten data lokal.

<details>
<summary>Berkas berubah (11)</summary>

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `A` `dashboard/bot.js` — Menambahkan modul asisten data lokal berbasis aturan
- `A` `dashboard/img/forest-canopy-1280.webp` — Menambahkan aset visual WebP lokal untuk halaman pembuka atau dashboard
- `A` `dashboard/img/forest-canopy-1920.webp` — Menambahkan aset visual WebP lokal untuk halaman pembuka atau dashboard
- `A` `dashboard/img/forest-canopy-768.webp` — Menambahkan aset visual WebP lokal untuk halaman pembuka atau dashboard
- `A` `dashboard/img/mist-band.webp` — Menambahkan aset visual WebP lokal untuk halaman pembuka atau dashboard
- `A` `dashboard/img/wood-chips-300.webp` — Menambahkan aset visual WebP lokal untuk halaman pembuka atau dashboard
- `A` `dashboard/img/wood-chips-600.webp` — Menambahkan aset visual WebP lokal untuk halaman pembuka atau dashboard
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `M` `index.html` — Mengganti pengalihan dengan halaman pembuka dwibahasa Biomass Paradox

</details>

## `6c8ade4` (2026-11-25): Mendesain ulang dashboard energi serta memperbaiki interaksi tabel dan matriks

Memperbarui `dashboard/index.html` dengan palet editorial hangat, kontrol kapsul, aksen utama lime, aset foto tungku kayu, padding gulir ramah fokus papan ketik, serta memperbaiki pengurutan tabel dan interaksi klik matriks migrasi.

### Ringkasan perubahan

- **Tema editorial hangat & fotografi (`dashboard/index.html`, `dashboard/img/laos-wood-stove-*.webp`):** Mengadopsi token warna netral hangat `#F8F8F6` / `#161614`, aksen utama `--lime`, tombol/input berbentuk kapsul, serta foto tungku kayu WebP 640px/1240px.
- **Perbaikan interaksi (`dashboard/index.html`):** Memperbaiki pengurutan kolom tabel, klik/semat sel matriks migrasi, dan `scroll-padding-top` untuk bilah tempel.

### Berkas berubah (3)

- `A` `dashboard/img/laos-wood-stove-1240.webp` — Menambahkan aset visual WebP lokal untuk halaman pembuka atau dashboard
- `A` `dashboard/img/laos-wood-stove-640.webp` — Menambahkan aset visual WebP lokal untuk halaman pembuka atau dashboard
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `462e15e` (2026-11-25): Meningkatkan kontras garis sorot negara pada peta di kedua tema

Menambahkan warna garis sorot ungu `--map-hover` dan lapisan dasar `.map-hover-halo` pada `dashboard/index.html` agar batas negara yang disorot tetap kontras di tema terang maupun gelap.

### Berkas berubah (1)

- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard

## `702de03` (2026-11-25): Menambahkan jalur transisi perubahan, prediksi bersih, dan perbaikan pilihan dashboard

Memperluas alur R dengan pengelompokan jalur perubahan FANNY fuzzy (`table_12`–`table_14`) dan prediksi memasak bersih 10-lipatan (`table_15`–`table_17`), memperbarui JSON/UI dashboard dengan dok utilitas tempel dan cincin pilihan beranimasi, serta memperbarui kedua README.

### Ringkasan perubahan

- **Jalur perubahan & pemodelan prediksi (`sdg_energy_transition_analysis.R`, `output/tables/table_12`–`table_17`, `output/console_summary.txt`):** Menambahkan klaster FANNY fuzzy (`k = 2`–`6`, 200 sub-sampel) dan validasi silang Elastic Net / OLS / persistensi untuk memasak bersih 2023.
- **Pembaruan UI & data dashboard (`dashboard/index.html`, `dashboard/data/`):** Menambahkan bagian Jalur Perubahan dan Prediksi Memasak Bersih, `.utility-dock`, `.selection-ring`, serta animasi `.selection-slide`, lalu menghasilkan ulang data JSON/JS.
- **Dokumentasi (`README.md`, `README.id.md`):** Menambahkan pertanyaan penelitian 4–5, metode 8–9, temuan jalur/prediksi, serta paket `glmnet`.

<details>
<summary>Berkas berubah (13)</summary>

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/data/dashboard_data.js` — Memperbarui bundel data JS dashboard
- `M` `dashboard/data/dashboard_data.json` — Memperbarui dataset JSON dashboard dari alur R
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `M` `output/console_summary.txt` — Memperbarui ringkasan keluaran konsol R
- `A` `output/tables/table_12_change_pathways_k_comparison.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/table_13_change_pathway_profiles.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/table_14_change_pathway_memberships.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/table_15_clean_cooking_forecast_metrics.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/table_16_clean_cooking_forecast_oof.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/table_17_clean_cooking_forecast_tuning.csv` — Menambahkan tabel CSV keluaran analisis
- `M` `sdg_energy_transition_analysis.R` — Memperbarui alur analisis R, pemodelan, atau komentar

</details>

## `37529e5` (2026-11-24): Mendesain ulang dashboard energi dan memperbaiki batas negara interaktif

Mendesain ulang `dashboard/index.html` dengan tipografi jurnalisme data (`Newsreader`, `Inter`, `JetBrains Mono`) serta menghasilkan ulang batas peta SVG Natural Earth di `sdg_energy_transition_analysis.R` dan `dashboard/data/`.

### Ringkasan perubahan

- **Desain ulang editorial (`dashboard/index.html`):** Beralih ke `Newsreader` + `Inter` + `JetBrains Mono`, memperbarui token warna slate terang/gelap, dan menajamkan kontras teks rezim.
- **Perbaikan batas peta (`sdg_energy_transition_analysis.R`, `dashboard/data/dashboard_data.json`, `dashboard/data/dashboard_data.js`):** Memperbaiki ekspor geometri negara di skrip R dan menghasilkan ulang data dashboard.

### Berkas berubah (4)

- `M` `dashboard/data/dashboard_data.js` — Memperbarui bundel data JS dashboard
- `M` `dashboard/data/dashboard_data.json` — Memperbarui dataset JSON dashboard dari alur R
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `M` `sdg_energy_transition_analysis.R` — Memperbarui alur analisis R, pemodelan, atau komentar

## `166b3bc` (2026-11-24): Menyeragamkan nama berkas berbahasa Inggris, skrip dashboard, dan dokumentasi dwibahasa

Menerapkan kembali penyeragaman nama skrip R, kamus data, 6 grafik, 11 tabel, dan ringkasan konsol ke bahasa Inggris, serta memperbarui rujukan di dashboard dan kedua README.

### Ringkasan perubahan

- **Penyeragaman nama berkas Inggris (21 entri `R`):** Mengganti nama `analisis_sdg_transisi_energi.R` -> `sdg_energy_transition_analysis.R`, `unduh_data_resmi_sdg.R` -> `download_sdg_data.R`, `kamus_data_sdg.csv` -> `sdg_data_dictionary.csv`, `ringkasan_konsol.txt` -> `console_summary.txt`, `fig01`–`fig06`, serta `table_01`–`table_11`.
- **Sinkronisasi rujukan (`dashboard/index.html`, `README.md`, `README.id.md`):** Memperbarui seluruh tautan skrip, tabel, grafik, dan ringkasan konsol di dashboard dan kedua README.

<details>
<summary>Berkas berubah (24)</summary>

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `R` `data/kamus_data_sdg.csv` -> `data/sdg_data_dictionary.csv` — Mengganti nama `data/kamus_data_sdg.csv` menjadi `data/sdg_data_dictionary.csv`
- `R` `unduh_data_resmi_sdg.R` -> `download_sdg_data.R` — Mengganti nama `unduh_data_resmi_sdg.R` menjadi `download_sdg_data.R`
- `R` `output/ringkasan_konsol.txt` -> `output/console_summary.txt` — Mengganti nama `output/ringkasan_konsol.txt` menjadi `output/console_summary.txt`
- `R` `output/figures/fig01_evaluasi_komparatif_4_metode.png` -> `output/figures/fig01_four_method_comparison.png` — Mengganti nama `output/figures/fig01_evaluasi_komparatif_4_metode.png` menjadi `output/figures/fig01_four_method_comparison.png`
- `R` `output/figures/fig02_paradoks_biomassa_sdg7.png` -> `output/figures/fig02_biomass_paradox_sdg7.png` — Mengganti nama `output/figures/fig02_paradoks_biomassa_sdg7.png` menjadi `output/figures/fig02_biomass_paradox_sdg7.png`
- `R` `output/figures/fig03_pca_biplot_rezim_global.png` -> `output/figures/fig03_pca_biplot_global_regimes.png` — Mengganti nama `output/figures/fig03_pca_biplot_rezim_global.png` menjadi `output/figures/fig03_pca_biplot_global_regimes.png`
- `R` `output/figures/fig04_profil_zscore_centroid.png` -> `output/figures/fig04_centroid_zscore_profiles.png` — Mengganti nama `output/figures/fig04_profil_zscore_centroid.png` menjadi `output/figures/fig04_centroid_zscore_profiles.png`
- `R` `output/figures/fig05_bauran_ebt_indonesia_asean.png` -> `output/figures/fig05_renewable_mix_indonesia_asean.png` — Mengganti nama `output/figures/fig05_bauran_ebt_indonesia_asean.png` menjadi `output/figures/fig05_renewable_mix_indonesia_asean.png`
- `R` `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` -> `output/figures/fig06_migration_matrix_2015_2023.png` — Mengganti nama `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` menjadi `output/figures/fig06_migration_matrix_2015_2023.png`
- `R` `output/tables/tabel_01_audit_kualitas_data_2023.csv` -> `output/tables/table_01_data_quality_audit_2023.csv` — Mengganti nama `output/tables/tabel_01_audit_kualitas_data_2023.csv` menjadi `output/tables/table_01_data_quality_audit_2023.csv`
- `R` `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` -> `output/tables/table_02_descriptive_stats_transformation.csv` — Mengganti nama `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` menjadi `output/tables/table_02_descriptive_stats_transformation.csv`
- `R` `output/tables/tabel_03_pencilan_mahalanobis.csv` -> `output/tables/table_03_mahalanobis_outliers.csv` — Mengganti nama `output/tables/tabel_03_pencilan_mahalanobis.csv` menjadi `output/tables/table_03_mahalanobis_outliers.csv`
- `R` `output/tables/tabel_04_evaluasi_komparatif_model.csv` -> `output/tables/table_04_model_comparison.csv` — Mengganti nama `output/tables/tabel_04_evaluasi_komparatif_model.csv` menjadi `output/tables/table_04_model_comparison.csv`
- `R` `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` -> `output/tables/table_05_ari_agreement_between_methods.csv` — Mengganti nama `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` menjadi `output/tables/table_05_ari_agreement_between_methods.csv`
- `R` `output/tables/tabel_06_profil_rezim_global_2023.csv` -> `output/tables/table_06_global_regime_profiles_2023.csv` — Mengganti nama `output/tables/tabel_06_profil_rezim_global_2023.csv` menjadi `output/tables/table_06_global_regime_profiles_2023.csv`
- `R` `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` -> `output/tables/table_07_full_results_189_countries_2015_2023.csv` — Mengganti nama `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` menjadi `output/tables/table_07_full_results_189_countries_2015_2023.csv`
- `R` `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` -> `output/tables/table_08_migration_matrix_2015_2023.csv` — Mengganti nama `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` menjadi `output/tables/table_08_migration_matrix_2015_2023.csv`
- `R` `output/tables/tabel_09_benchmark_indonesia_asean.csv` -> `output/tables/table_09_indonesia_asean_benchmark.csv` — Mengganti nama `output/tables/tabel_09_benchmark_indonesia_asean.csv` menjadi `output/tables/table_09_indonesia_asean_benchmark.csv`
- `R` `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` -> `output/tables/table_10_two_regime_alternative_k2.csv` — Mengganti nama `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` menjadi `output/tables/table_10_two_regime_alternative_k2.csv`
- `R` `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` -> `output/tables/table_11_gmm_covariance_sensitivity.csv` — Mengganti nama `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` menjadi `output/tables/table_11_gmm_covariance_sensitivity.csv`
- `R` `analisis_sdg_transisi_energi.R` -> `sdg_energy_transition_analysis.R` — Mengganti nama `analisis_sdg_transisi_energi.R` menjadi `sdg_energy_transition_analysis.R`

</details>

## `45ab277` (2026-11-24): Mengembalikan commit penyeragaman nama berkas dan dokumentasi

Mengembalikan perubahan pada commit `373af91`, memulihkan sementara nama berkas skrip, kamus data, tabel, grafik, dan ringkasan konsol berbahasa Indonesia beserta rujukan di dashboard dan kedua README.

### Ringkasan perubahan

- **Pengembalian nama berkas (21 entri `R`):** Memulihkan `analisis_sdg_transisi_energi.R`, `unduh_data_resmi_sdg.R`, `kamus_data_sdg.csv`, `ringkasan_konsol.txt`, `fig01`–`fig06`, dan `tabel_01`–`tabel_11`.
- **Pemulihan rujukan (`dashboard/index.html`, `README.md`, `README.id.md`):** Mengembalikan tautan berkas di dashboard dan kedua README sebelum diterapkan ulang pada `166b3bc`.

<details>
<summary>Berkas berubah (24)</summary>

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `R` `sdg_energy_transition_analysis.R` -> `analisis_sdg_transisi_energi.R` — Mengganti nama `sdg_energy_transition_analysis.R` menjadi `analisis_sdg_transisi_energi.R`
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `R` `data/sdg_data_dictionary.csv` -> `data/kamus_data_sdg.csv` — Mengganti nama `data/sdg_data_dictionary.csv` menjadi `data/kamus_data_sdg.csv`
- `R` `output/figures/fig01_four_method_comparison.png` -> `output/figures/fig01_evaluasi_komparatif_4_metode.png` — Mengganti nama `output/figures/fig01_four_method_comparison.png` menjadi `output/figures/fig01_evaluasi_komparatif_4_metode.png`
- `R` `output/figures/fig02_biomass_paradox_sdg7.png` -> `output/figures/fig02_paradoks_biomassa_sdg7.png` — Mengganti nama `output/figures/fig02_biomass_paradox_sdg7.png` menjadi `output/figures/fig02_paradoks_biomassa_sdg7.png`
- `R` `output/figures/fig03_pca_biplot_global_regimes.png` -> `output/figures/fig03_pca_biplot_rezim_global.png` — Mengganti nama `output/figures/fig03_pca_biplot_global_regimes.png` menjadi `output/figures/fig03_pca_biplot_rezim_global.png`
- `R` `output/figures/fig04_centroid_zscore_profiles.png` -> `output/figures/fig04_profil_zscore_centroid.png` — Mengganti nama `output/figures/fig04_centroid_zscore_profiles.png` menjadi `output/figures/fig04_profil_zscore_centroid.png`
- `R` `output/figures/fig05_renewable_mix_indonesia_asean.png` -> `output/figures/fig05_bauran_ebt_indonesia_asean.png` — Mengganti nama `output/figures/fig05_renewable_mix_indonesia_asean.png` menjadi `output/figures/fig05_bauran_ebt_indonesia_asean.png`
- `R` `output/figures/fig06_migration_matrix_2015_2023.png` -> `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` — Mengganti nama `output/figures/fig06_migration_matrix_2015_2023.png` menjadi `output/figures/fig06_matriks_migrasi_paris_2015_2023.png`
- `R` `output/console_summary.txt` -> `output/ringkasan_konsol.txt` — Mengganti nama `output/console_summary.txt` menjadi `output/ringkasan_konsol.txt`
- `R` `output/tables/table_01_data_quality_audit_2023.csv` -> `output/tables/tabel_01_audit_kualitas_data_2023.csv` — Mengganti nama `output/tables/table_01_data_quality_audit_2023.csv` menjadi `output/tables/tabel_01_audit_kualitas_data_2023.csv`
- `R` `output/tables/table_02_descriptive_stats_transformation.csv` -> `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` — Mengganti nama `output/tables/table_02_descriptive_stats_transformation.csv` menjadi `output/tables/tabel_02_statistik_deskriptif_transformasi.csv`
- `R` `output/tables/table_03_mahalanobis_outliers.csv` -> `output/tables/tabel_03_pencilan_mahalanobis.csv` — Mengganti nama `output/tables/table_03_mahalanobis_outliers.csv` menjadi `output/tables/tabel_03_pencilan_mahalanobis.csv`
- `R` `output/tables/table_04_model_comparison.csv` -> `output/tables/tabel_04_evaluasi_komparatif_model.csv` — Mengganti nama `output/tables/table_04_model_comparison.csv` menjadi `output/tables/tabel_04_evaluasi_komparatif_model.csv`
- `R` `output/tables/table_05_ari_agreement_between_methods.csv` -> `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` — Mengganti nama `output/tables/table_05_ari_agreement_between_methods.csv` menjadi `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv`
- `R` `output/tables/table_06_global_regime_profiles_2023.csv` -> `output/tables/tabel_06_profil_rezim_global_2023.csv` — Mengganti nama `output/tables/table_06_global_regime_profiles_2023.csv` menjadi `output/tables/tabel_06_profil_rezim_global_2023.csv`
- `R` `output/tables/table_07_full_results_189_countries_2015_2023.csv` -> `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` — Mengganti nama `output/tables/table_07_full_results_189_countries_2015_2023.csv` menjadi `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv`
- `R` `output/tables/table_08_migration_matrix_2015_2023.csv` -> `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` — Mengganti nama `output/tables/table_08_migration_matrix_2015_2023.csv` menjadi `output/tables/tabel_08_matriks_migrasi_2015_2023.csv`
- `R` `output/tables/table_09_indonesia_asean_benchmark.csv` -> `output/tables/tabel_09_benchmark_indonesia_asean.csv` — Mengganti nama `output/tables/table_09_indonesia_asean_benchmark.csv` menjadi `output/tables/tabel_09_benchmark_indonesia_asean.csv`
- `R` `output/tables/table_10_two_regime_alternative_k2.csv` -> `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` — Mengganti nama `output/tables/table_10_two_regime_alternative_k2.csv` menjadi `output/tables/tabel_10_alternatif_dua_rezim_k2.csv`
- `R` `output/tables/table_11_gmm_covariance_sensitivity.csv` -> `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` — Mengganti nama `output/tables/table_11_gmm_covariance_sensitivity.csv` menjadi `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv`
- `R` `download_sdg_data.R` -> `unduh_data_resmi_sdg.R` — Mengganti nama `download_sdg_data.R` menjadi `unduh_data_resmi_sdg.R`

</details>

## `373af91` (2026-11-24): Menyeragamkan nama berkas ke bahasa Inggris dan merapikan teks dashboard serta skrip

Mengganti nama skrip R, kamus data, 11 tabel keluaran, 6 grafik, dan ringkasan konsol dari bahasa Indonesia ke bahasa Inggris, serta membersihkan teks bernuansa tugas kuliah di dashboard, skrip, dan kedua README.

### Ringkasan perubahan

- **Penyeragaman berkas ke Inggris (21 entri `R`):** Mengganti nama skrip R, `kamus_data_sdg.csv`, `ringkasan_konsol.txt`, `fig01`–`fig06`, dan `tabel_01`–`tabel_11` ke penamaan Inggris.
- **Perapian teks & rujukan (`dashboard/index.html`, `README.md`, `README.id.md`):** Memperbarui rujukan jalur berkas dan menghapus penulisan bernuansa tugas kuliah.

<details>
<summary>Berkas berubah (24)</summary>

- `M` `README.id.md` — Memperbarui dokumentasi README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris
- `M` `dashboard/index.html` — Memperbarui antarmuka, grafik, atau teks dwibahasa dashboard
- `R` `data/kamus_data_sdg.csv` -> `data/sdg_data_dictionary.csv` — Mengganti nama `data/kamus_data_sdg.csv` menjadi `data/sdg_data_dictionary.csv`
- `R` `unduh_data_resmi_sdg.R` -> `download_sdg_data.R` — Mengganti nama `unduh_data_resmi_sdg.R` menjadi `download_sdg_data.R`
- `R` `output/ringkasan_konsol.txt` -> `output/console_summary.txt` — Mengganti nama `output/ringkasan_konsol.txt` menjadi `output/console_summary.txt`
- `R` `output/figures/fig01_evaluasi_komparatif_4_metode.png` -> `output/figures/fig01_four_method_comparison.png` — Mengganti nama `output/figures/fig01_evaluasi_komparatif_4_metode.png` menjadi `output/figures/fig01_four_method_comparison.png`
- `R` `output/figures/fig02_paradoks_biomassa_sdg7.png` -> `output/figures/fig02_biomass_paradox_sdg7.png` — Mengganti nama `output/figures/fig02_paradoks_biomassa_sdg7.png` menjadi `output/figures/fig02_biomass_paradox_sdg7.png`
- `R` `output/figures/fig03_pca_biplot_rezim_global.png` -> `output/figures/fig03_pca_biplot_global_regimes.png` — Mengganti nama `output/figures/fig03_pca_biplot_rezim_global.png` menjadi `output/figures/fig03_pca_biplot_global_regimes.png`
- `R` `output/figures/fig04_profil_zscore_centroid.png` -> `output/figures/fig04_centroid_zscore_profiles.png` — Mengganti nama `output/figures/fig04_profil_zscore_centroid.png` menjadi `output/figures/fig04_centroid_zscore_profiles.png`
- `R` `output/figures/fig05_bauran_ebt_indonesia_asean.png` -> `output/figures/fig05_renewable_mix_indonesia_asean.png` — Mengganti nama `output/figures/fig05_bauran_ebt_indonesia_asean.png` menjadi `output/figures/fig05_renewable_mix_indonesia_asean.png`
- `R` `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` -> `output/figures/fig06_migration_matrix_2015_2023.png` — Mengganti nama `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` menjadi `output/figures/fig06_migration_matrix_2015_2023.png`
- `R` `output/tables/tabel_01_audit_kualitas_data_2023.csv` -> `output/tables/table_01_data_quality_audit_2023.csv` — Mengganti nama `output/tables/tabel_01_audit_kualitas_data_2023.csv` menjadi `output/tables/table_01_data_quality_audit_2023.csv`
- `R` `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` -> `output/tables/table_02_descriptive_stats_transformation.csv` — Mengganti nama `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` menjadi `output/tables/table_02_descriptive_stats_transformation.csv`
- `R` `output/tables/tabel_03_pencilan_mahalanobis.csv` -> `output/tables/table_03_mahalanobis_outliers.csv` — Mengganti nama `output/tables/tabel_03_pencilan_mahalanobis.csv` menjadi `output/tables/table_03_mahalanobis_outliers.csv`
- `R` `output/tables/tabel_04_evaluasi_komparatif_model.csv` -> `output/tables/table_04_model_comparison.csv` — Mengganti nama `output/tables/tabel_04_evaluasi_komparatif_model.csv` menjadi `output/tables/table_04_model_comparison.csv`
- `R` `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` -> `output/tables/table_05_ari_agreement_between_methods.csv` — Mengganti nama `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` menjadi `output/tables/table_05_ari_agreement_between_methods.csv`
- `R` `output/tables/tabel_06_profil_rezim_global_2023.csv` -> `output/tables/table_06_global_regime_profiles_2023.csv` — Mengganti nama `output/tables/tabel_06_profil_rezim_global_2023.csv` menjadi `output/tables/table_06_global_regime_profiles_2023.csv`
- `R` `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` -> `output/tables/table_07_full_results_189_countries_2015_2023.csv` — Mengganti nama `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` menjadi `output/tables/table_07_full_results_189_countries_2015_2023.csv`
- `R` `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` -> `output/tables/table_08_migration_matrix_2015_2023.csv` — Mengganti nama `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` menjadi `output/tables/table_08_migration_matrix_2015_2023.csv`
- `R` `output/tables/tabel_09_benchmark_indonesia_asean.csv` -> `output/tables/table_09_indonesia_asean_benchmark.csv` — Mengganti nama `output/tables/tabel_09_benchmark_indonesia_asean.csv` menjadi `output/tables/table_09_indonesia_asean_benchmark.csv`
- `R` `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` -> `output/tables/table_10_two_regime_alternative_k2.csv` — Mengganti nama `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` menjadi `output/tables/table_10_two_regime_alternative_k2.csv`
- `R` `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` -> `output/tables/table_11_gmm_covariance_sensitivity.csv` — Mengganti nama `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` menjadi `output/tables/table_11_gmm_covariance_sensitivity.csv`
- `R` `analisis_sdg_transisi_energi.R` -> `sdg_energy_transition_analysis.R` — Mengganti nama `analisis_sdg_transisi_energi.R` menjadi `sdg_energy_transition_analysis.R`

</details>

## `07480e3` (2026-11-24): Menulis ulang README dan menambahkan README bahasa Indonesia

Menulis ulang `README.md` dengan pertanyaan penelitian, metode, temuan utama, dan langkah reproduksi yang terstruktur, serta menambahkan terjemahan lengkap `README.id.md` beserta tautan alih bahasa.

### Ringkasan perubahan

- **Dokumentasi dwibahasa (`README.md`, `README.id.md`):** Menambahkan `README.id.md` (140 baris) dan memperluas `README.md` dengan ringkasan metode/hasil lengkap serta perintah menjalankan skrip R.

### Berkas berubah (2)

- `A` `README.id.md` — Menambahkan terjemahan README bahasa Indonesia
- `M` `README.md` — Memperbarui dokumentasi README bahasa Inggris

## `c9ec5f4` (2026-11-24): Memperbaiki halaman pengalihan awal di root

Menambahkan halaman pengalihan `index.html` di root agar pengunjung GitHub Pages pada `/` otomatis diarahkan ke `dashboard/`.

### Berkas berubah (1)

- `A` `index.html` — Menambahkan halaman pengalihan HTML root ke `dashboard/`

## `42e0dd3` (2026-11-24): Unggahan awal analisis transisi energi bersih dan dashboard interaktif

Rilis awal repositori berisi skrip analisis clustering multivariat R, pengunduh data API UNSD/Bank Dunia, dataset panel 2015-2023 dan kamus data, 11 tabel hasil, 6 grafik, ringkasan konsol, serta dashboard interaktif mandiri.

### Ringkasan perubahan

- **Analisis R & data (`analisis_sdg_transisi_energi.R`, `unduh_data_resmi_sdg.R`, `data/`):** Menambahkan skrip analisis R 907 baris (`set.seed(2026)`), skrip akuisisi API, `sdg_energy_climate_panel_2015_2023.csv`, dan `kamus_data_sdg.csv`.
- **Keluaran analisis (`output/tables/`, `output/figures/`, `output/ringkasan_konsol.txt`):** Menghasilkan `tabel_01`–`tabel_11`, `fig01`–`fig06`, serta ringkasan diagnostik konsol.
- **Dashboard interaktif & dokumentasi (`dashboard/`, `README.md`):** Menambahkan `dashboard/index.html`, `dashboard_data.json` / `dashboard_data.js`, dan `README.md` awal.

<details>
<summary>Berkas berubah (26)</summary>

- `A` `README.md` — Membuat README awal berbahasa Inggris
- `A` `analisis_sdg_transisi_energi.R` — Menambahkan skrip utama R untuk clustering dan diagnostik
- `A` `dashboard/data/dashboard_data.js` — Menghasilkan bundel data JS dashboard awal
- `A` `dashboard/data/dashboard_data.json` — Menghasilkan dataset JSON dashboard awal
- `A` `dashboard/index.html` — Menambahkan dashboard interaktif SDG 7 & 13
- `A` `data/kamus_data_sdg.csv` — Menambahkan berkas dataset atau referensi CSV
- `A` `data/sdg_energy_climate_panel_2015_2023.csv` — Menambahkan berkas dataset atau referensi CSV
- `A` `output/figures/fig01_evaluasi_komparatif_4_metode.png` — Menambahkan grafik analisis 300 DPI
- `A` `output/figures/fig02_paradoks_biomassa_sdg7.png` — Menambahkan grafik analisis 300 DPI
- `A` `output/figures/fig03_pca_biplot_rezim_global.png` — Menambahkan grafik analisis 300 DPI
- `A` `output/figures/fig04_profil_zscore_centroid.png` — Menambahkan grafik analisis 300 DPI
- `A` `output/figures/fig05_bauran_ebt_indonesia_asean.png` — Menambahkan grafik analisis 300 DPI
- `A` `output/figures/fig06_matriks_migrasi_paris_2015_2023.png` — Menambahkan grafik analisis 300 DPI
- `A` `output/ringkasan_konsol.txt` — Menambahkan ringkasan keluaran konsol R
- `A` `output/tables/tabel_01_audit_kualitas_data_2023.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/tabel_02_statistik_deskriptif_transformasi.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/tabel_03_pencilan_mahalanobis.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/tabel_04_evaluasi_komparatif_model.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/tabel_05_kesepakatan_ari_antar_metode.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/tabel_06_profil_rezim_global_2023.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/tabel_07_hasil_lengkap_189_negara_2015_2023.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/tabel_08_matriks_migrasi_2015_2023.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/tabel_09_benchmark_indonesia_asean.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/tabel_10_alternatif_dua_rezim_k2.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `output/tables/tabel_11_uji_hipotesis_batas_atas_gmm.csv` — Menambahkan tabel CSV keluaran analisis
- `A` `unduh_data_resmi_sdg.R` — Menambahkan skrip pengunduhan data API resmi UNSD/Bank Dunia

</details>
