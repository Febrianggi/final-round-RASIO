# Catatan Perubahan

[English](CHANGELOG.md) · **Bahasa Indonesia**

Riwayat perubahan per commit beserta daftar berkas yang berubah di repositori ini (terbaru di atas).

Keterangan status: `A` Ditambahkan · `M` Diubah · `D` Dihapus · `R` Diganti nama

## Daftar Isi

- [2026-12-18: Gabungkan penggambaran ulang saat ukuran berubah](#2026-12-18-gabungkan-penggambaran-ulang-saat-ukuran-berubah)
- [`ce945be` (2026-12-16): Merapikan lokasi berkas](#ce945be-2026-12-16-merapikan-lokasi-berkas)
- [`f571845` (2026-12-14): Menambahkan Lisensi MIT](#f571845-2026-12-14-menambahkan-lisensi-mit)
- [`91829f2` (2026-12-12): Membedakan varians intersep dan lereng acak sekolah](#91829f2-2026-12-12-membedakan-varians-intersep-dan-lereng-acak-sekolah)
- [`f622f9b` · 2026-12-07 — Pembaruan catatan perubahan dwibahasa dengan daftar isi dan penjelasan berkas](#f622f9b-2026-12-07-pembaruan-catatan-perubahan-dwibahasa-dengan-daftar-isi-dan-penjelasan-berkas)
- [`5c2d7db` · 2026-12-06 — Menambahkan catatan perubahan dwibahasa per commit dan tautan dari README](#5c2d7db-2026-12-06-menambahkan-catatan-perubahan-dwibahasa-per-commit-dan-tautan-dari-readme)
- [`808da1e` · 2026-11-30 — Memperbaiki judul sumbu yang tertukar pada grafik kontribusi horizontal di Simulator](#808da1e-2026-11-30-memperbaiki-judul-sumbu-yang-tertukar-pada-grafik-kontribusi-horizontal-di-simulator)
- [`61d6e8b` · 2026-11-26 — Menata ulang README dwibahasa dengan temuan utama, panduan dashboard, dan langkah lokal](#61d6e8b-2026-11-26-menata-ulang-readme-dwibahasa-dengan-temuan-utama-panduan-dashboard-dan-langkah-lokal)
- [`b6875ed` · 2026-11-24 — Menambahkan notebook analisis dan data serta dokumentasi reproduksi](#b6875ed-2026-11-24-menambahkan-notebook-analisis-dan-data-serta-dokumentasi-reproduksi)
- [`a0bdc4c` · 2026-11-24 — Menyelaraskan dashboard dengan notebook Python dan menambah README Indonesia](#a0bdc4c-2026-11-24-menyelaraskan-dashboard-dengan-notebook-python-dan-menambah-readme-indonesia)
- [`872ade5` · 2026-11-06 — Mengunggah README awal](#872ade5-2026-11-06-mengunggah-readme-awal)
- [`3680612` · 2026-10-08 — Mengunggah dashboard HTML awal](#3680612-2026-10-08-mengunggah-dashboard-html-awal)

---

## 2026-12-18: Gabungkan penggambaran ulang saat ukuran berubah

Ringkasan menggambar ulang 900 titik hanya saat ukuran kanvas berubah ketika jendela diubah. Dasbor tetap berupa satu berkas HTML.

### Ringkasan perubahan

- **`src/app.js`** Jadwalkan paling banyak satu pemeriksaan ukuran per bingkai dan lewati panel tersembunyi.

### Berkas berubah (5)

- `M` `index.html` — Tanamkan aplikasi baru dan ikon halaman lokal.
- `A` `src/app.js` — Jadwalkan paling banyak satu pemeriksaan ukuran per bingkai dan lewati panel tersembunyi.
- `A` `src/build.py` — Bangun ulang skrip tertanam dari berkas sumber.
- `M` `docs/CHANGELOG.md` — Catat perubahan dan tautkan commit sebelumnya.
- `M` `docs/CHANGELOG.id.md` — Catat perubahan dan tautkan commit sebelumnya.

## `ce945be` (2026-12-16): Merapikan lokasi berkas

Merapikan berkas root ke `docs/` (README Indonesia dan catatan perubahan), `data/` (`Final Round Data.xlsx`), dan `notebooks/` (`FINAL_RASIO.ipynb`), serta memperbarui jalur baca data di notebook dan tautan README.

### Berkas berubah (8)

- `M` `README.md` — Memperbarui tautan relatif dan struktur repositori
- `R` `Final Round Data.xlsx` -> `data/Final Round Data.xlsx` — Dipindahkan dari `Final Round Data.xlsx` ke `data/Final Round Data.xlsx`
- `R` `CHANGELOG.id.md` -> `docs/CHANGELOG.id.md` — Dipindahkan dari `CHANGELOG.id.md` ke `docs/CHANGELOG.id.md`
- `M` `docs/CHANGELOG.id.md` — Mengisi hash commit sebelumnya dan mencatat penataan lokasi berkas
- `R` `CHANGELOG.md` -> `docs/CHANGELOG.md` — Dipindahkan dari `CHANGELOG.md` ke `docs/CHANGELOG.md`
- `M` `docs/CHANGELOG.md` — Mengisi hash commit sebelumnya dan mencatat penataan lokasi berkas
- `R` `README.id.md` -> `docs/README.id.md` — Dipindahkan dari `README.id.md` ke `docs/README.id.md`
- `R` `FINAL_RASIO.ipynb` -> `notebooks/FINAL_RASIO.ipynb` — Dipindahkan dari `FINAL_RASIO.ipynb` ke `notebooks/FINAL_RASIO.ipynb`

---

## `f571845` (2026-12-14): Menambahkan Lisensi MIT

Menambahkan Lisensi MIT untuk kode, sehingga orang lain boleh memakainya ulang asalkan pemberitahuan hak cipta tetap disertakan. Kedua README kini punya bagian Lisensi, yang juga menyebutkan bahwa data, gambar, dan pustaka dari sumber lain tetap mengikuti ketentuan masing-masing.

### Berkas berubah (5)

- `A` `LICENSE` — Teks Lisensi MIT beserta pemegang hak cipta
- `M` `README.md` — Menambahkan bagian License dan mencantumkan `LICENSE` di struktur repositori
- `M` `README.id.md` — Perubahan yang sama dalam bahasa Indonesia
- `M` `CHANGELOG.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini
- `M` `CHANGELOG.id.md` — Perubahan yang sama dalam bahasa Indonesia

---

## `91829f2` (2026-12-12): Membedakan varians intersep dan lereng acak sekolah

Rasio 62% membandingkan M3 dengan M1. Varians M4 bergantung pada jam belajar baku.

### Ringkasan perubahan

- **Metode (`FINAL_RASIO.ipynb`)** Menghitung fungsi varians model lereng acak dan rasionya pada rerata jam belajar.
- **Interpretasi (`index.html`)** Menjelaskan hasil Levene tanpa menyimpulkan kesamaan varians residual.

### Berkas berubah (6)

- `M` `CHANGELOG.id.md` — Mencatat revisi ini dan menautkan commit sebelumnya.
- `M` `CHANGELOG.md` — Mencatat revisi ini dan menautkan commit sebelumnya.
- `M` `FINAL_RASIO.ipynb` — Menghitung fungsi varians model lereng acak dan rasionya pada rerata jam belajar.
- `M` `README.id.md` — Menghitung fungsi varians model lereng acak dan rasionya pada rerata jam belajar. Menjelaskan hasil Levene tanpa menyimpulkan kesamaan varians residual.
- `M` `README.md` — Menghitung fungsi varians model lereng acak dan rasionya pada rerata jam belajar. Menjelaskan hasil Levene tanpa menyimpulkan kesamaan varians residual.
- `M` `index.html` — Menjelaskan hasil Levene tanpa menyimpulkan kesamaan varians residual.

## `f622f9b` (2026-12-07): Pembaruan catatan perubahan dwibahasa dengan daftar isi dan penjelasan berkas

Menata ulang kedua catatan perubahan menjadi dokumentasi per commit yang terstruktur dengan navigasi Daftar Isi, ringkasan naratif, rincian perubahan, serta daftar berkas berubah beranotasi.

### Ringkasan perubahan

- **Daftar Isi & konsistensi jangkar (`CHANGELOG.md`, `CHANGELOG.id.md`):** Menambahkan bagian `Contents` / `Daftar Isi` di awal berkas dengan jangkar tanda hubung tunggal yang cocok dengan setiap judul commit `## `.
- **Ringkasan naratif & penjelasan berkas (`CHANGELOG.md`, `CHANGELOG.id.md`):** Menambahkan ringkasan singkat, poin `Ringkasan perubahan` untuk commit multi-berkas, dan keterangan ringkas pada tiap berkas yang berubah.

### Berkas berubah (2)

- `M` `CHANGELOG.id.md` — Memperbarui catatan perubahan Indonesia dengan Daftar Isi, ringkasan naratif, dan penjelasan per berkas
- `M` `CHANGELOG.md` — Memperbarui catatan perubahan Inggris dengan Table of Contents, ringkasan naratif, dan penjelasan per berkas

---

## `5c2d7db` (2026-12-06): Menambahkan catatan perubahan dwibahasa per commit dan tautan dari README

Menambahkan catatan perubahan dwibahasa per commit (`CHANGELOG.md` dan `CHANGELOG.id.md`) yang mencatat enam commit terdahulu serta menautkannya dari kedua README.

### Ringkasan perubahan

- **Catatan perubahan dwibahasa awal (`CHANGELOG.md`, `CHANGELOG.id.md`):** Mendokumentasikan seluruh commit sejak unggahan dashboard awal hingga perbaikan sumbu Simulator.
- **Tautan di README (`README.md`, `README.id.md`):** Menambahkan tautan ke berkas catatan perubahan pada dokumentasi Inggris dan Indonesia.

### Berkas berubah (4)

- `A` `CHANGELOG.id.md` — Membuat catatan perubahan awal per commit berbahasa Indonesia
- `A` `CHANGELOG.md` — Membuat catatan perubahan awal per commit berbahasa Inggris
- `M` `README.id.md` — Menautkan `CHANGELOG.id.md` dari README Indonesia
- `M` `README.md` — Menautkan `CHANGELOG.md` dari README Inggris

---

## `808da1e` (2026-11-30): Memperbaiki judul sumbu yang tertukar pada grafik kontribusi horizontal di Simulator

Memperbaiki judul sumbu x dan y yang tertukar pada grafik batang kontribusi varians horizontal di tab Simulator pada `index.html`.

### Berkas berubah (1)

- `M` `index.html` — Mengembalikan posisi label sumbu grafik batang horizontal di tab Simulator ke sumbu yang tepat

---

## `61d6e8b` (2026-11-26): Menata ulang README dwibahasa dengan temuan utama, panduan dashboard, dan langkah lokal

Menata ulang `README.md` dan `README.id.md` agar temuan utama pemodelan multilevel tampil di bagian atas, mendokumentasikan 12 tab dashboard dan Simulator, serta merapikan langkah menjalankan server HTTP lokal.

### Ringkasan perubahan

- **Struktur README berbasis temuan (`README.md`, `README.id.md`):** Menempatkan pertanyaan riset, tabel perbandingan model M1–M4, uji ketahanan, dan rekomendasi di bagian awal.
- **Panduan dashboard & lokal (`README.md`, `README.id.md`):** Menambahkan panduan kelompok 12 tab dashboard, kontrol Simulator, keterbatasan, dan perintah `python -m http.server 8000`.

### Berkas berubah (2)

- `M` `README.id.md` — Menata ulang README Indonesia dengan temuan utama, panduan 12 tab, dan langkah lokal
- `M` `README.md` — Menata ulang README Inggris dengan temuan utama, panduan 12 tab, dan langkah lokal

---

## `b6875ed` (2026-11-24): Menambahkan notebook analisis dan data serta dokumentasi reproduksi

Menambahkan notebook analisis multilevel Python dan dataset Excel ke repositori, serta mendokumentasikan langkah reproduksinya di kedua README.

### Ringkasan perubahan

- **Notebook analisis & dataset (`FINAL_RASIO.ipynb`, `Final Round Data.xlsx`):** Menambahkan notebook pemodelan `MixedLM` (`statsmodels`) beserta data survei 900 siswa di 30 sekolah.
- **Dokumentasi reproduksi (`README.md`, `README.id.md`):** Menuliskan kebutuhan paket Python dan langkah menjalankan notebook pada kedua bahasa.

### Berkas berubah (4)

- `A` `FINAL_RASIO.ipynb` — Menambahkan notebook Jupyter untuk model M1–M4 `MixedLM`, uji ketahanan, dan diagnostik
- `A` `Final Round Data.xlsx` — Menambahkan berkas data mentah survei 900 siswa di 30 sekolah
- `M` `README.id.md` — Menambahkan langkah reproduksi Python serta tautan data dan notebook berbahasa Indonesia
- `M` `README.md` — Menambahkan langkah reproduksi Python serta tautan data dan notebook berbahasa Inggris

---

## `a0bdc4c` (2026-11-24): Menyelaraskan dashboard dengan notebook Python dan menambah README Indonesia

Menyelaraskan estimasi model yang tertanam pada `index.html` dengan keluaran notebook Python `statsmodels` `MixedLM` (termasuk varians M4 `tau00 = 1.876` dan `sigma^2 = 0.365`), memperbarui `README.md`, dan membuat `README.id.md`.

### Ringkasan perubahan

- **Penyelarasan metrik dashboard (`index.html`):** Memperbarui angka varians M4 dan statistik model yang tertanam agar cocok dengan notebook Python.
- **Dokumentasi dwibahasa (`README.md`, `README.id.md`):** Menambahkan pengalih bahasa `English · Bahasa Indonesia`, menyelaraskan tabel di `README.md`, dan membuat `README.id.md`.

### Berkas berubah (3)

- `A` `README.id.md` — Membuat README berbahasa Indonesia yang menjelaskan analisis multilevel dan dashboard
- `M` `README.md` — Memperbarui tabel model agar sesuai keluaran `MixedLM` Python dan menambah tautan bahasa Indonesia
- `M` `index.html` — Menyelaraskan angka varians M4 dan hasil model tertanam dengan notebook Python

---

## `872ade5` (2026-11-06): Mengunggah README awal

Menambahkan `README.md` yang merangkum analisis linear mixed model dua tingkat pada 900 siswa di 30 sekolah, meliputi dekomposisi varians, prediktor tingkat siswa/sekolah, dan random slope jam belajar.

### Berkas berubah (1)

- `A` `README.md` — Menambahkan README awal berbahasa Inggris yang menjelaskan analisis model campuran dua tingkat

---

## `3680612` (2026-10-08): Mengunggah dashboard HTML awal

Mengunggah dashboard HTML interaktif mandiri versi awal (`index.html`) untuk mengeksplorasi hasil analisis multilevel nilai matematika.

### Berkas berubah (1)

- `A` `index.html` — Mengunggah dashboard HTML mandiri awal dengan Chart.js dan gaya tertanam
