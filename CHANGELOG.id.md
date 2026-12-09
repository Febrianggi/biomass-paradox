# Catatan Perubahan

[English](CHANGELOG.md) · **Bahasa Indonesia**

Riwayat perubahan per commit beserta daftar berkas yang berubah di repositori ini (terbaru di atas).

Keterangan status: `A` Ditambahkan · `M` Diubah · `D` Dihapus · `R` Diganti nama

## Daftar Isi

- [2026-12-09 — Sorotan negara dengan landmark dan zoom, baris pengguna, label rerata dan median](#2026-12-09-sorotan-negara-dengan-landmark-dan-zoom-baris-pengguna-label-rerata-dan-median)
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

## 2026-12-09: Sorotan negara dengan landmark dan zoom, baris pengguna, label rerata dan median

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
