---
title: "Klasifikasi Judul Berita Bandung Raya"
summary: "Pengklasifikasi yang mengelompokkan judul berita Indonesia ke empat kategori, dengan aplikasi web yang menampilkan skor tiap kategori."
period: "Jul 2026"
role: "NLP dan machine learning: pengumpulan data, pemodelan, dan ekspor model"
metricLabel: "akurasi uji, empat kategori"
---
## Masalah

Mengelompokkan judul berita Indonesia secara otomatis ke empat kategori: Berita Umum, Lifestyle, Pendidikan dan Inspirasi, serta Teknologi dan Bisnis.

## Data dan pipeline

Saya membangun modelnya dari awal sampai akhir, mulai dari mencari dan mengumpulkan data: 3.591 judul berita yang di-scrape dari sebuah portal berita Bandung Raya. Saya menggabungkan 12 kategori asli portal menjadi empat kategori yang lebih luas. Teks dibersihkan, di-stemming dengan Sastrawi, dan divektorisasi dengan TF-IDF memakai unigram dan bigram. Model diekspor sebagai file `.pkl` dan disajikan di aplikasi Streamlit yang dibuat bersama tim.

## Model dan evaluasi

SVM linear (LinearSVC) dengan strategi One-vs-One, disetel dengan GridSearchCV (36 kombinasi parameter, validasi silang 5 lipatan) dan dievaluasi pada 719 judul uji.

| Kategori | Skor F1 |
|---|---|
| Lifestyle | 0,90 |
| Teknologi dan Bisnis | 0,83 |
| Berita Umum | 0,81 |
| Pendidikan dan Inspirasi | 0,77 |

Akurasi uji keseluruhan 84%, dengan F1-macro 0,83.

## Deployment

Aplikasi Streamlit tempat kamu mengetik judul berita dan mendapat kategori prediksi beserta skor tiap kategori. Aplikasi ini juga memiliki halaman statistik model.

## Keterbatasan

Pendidikan dan Inspirasi adalah kategori terlemah (F1 0,77) dan tumpang tindih dengan yang lain. Hanya ada empat kategori kasar dan satu sumber berita, jadi model mungkin tidak menggeneralisasi ke media lain. SVM linear tidak menghasilkan probabilitas, sehingga skor di aplikasi adalah skor keputusan yang dinormalisasi dengan softmax dan sebaiknya dibaca sebagai keyakinan relatif, bukan probabilitas terkalibrasi.
