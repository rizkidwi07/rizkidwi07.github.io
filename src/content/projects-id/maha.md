---
title: "MAHA: Rekomendasi Olahraga dan Pola Makan"
summary: "Jaringan saraf multi-output yang merekomendasikan rencana olahraga dan pola makan di dalam aplikasi kesehatan mobile."
period: "Sep – Des 2024"
role: "Machine learning engineer dalam tim beranggotakan tujuh orang"
metricLabel: "orang: 3 ML, 2 Cloud, 2 Mobile"
---
## Masalah

Merekomendasikan rencana olahraga dan pola makan yang sesuai dengan profil pengguna, di dalam aplikasi kesehatan mobile yang dibuat tim tujuh orang (3 Machine Learning, 2 Cloud Computing, 2 Mobile Development).

## Data

[Gym and Diet Recommendation dataset di Kaggle](https://www.kaggle.com/datasets/manohar025/gym-and-diet-recommendation) memiliki 14.553 baris berisi jenis kelamin, usia, tinggi, berat, hipertensi, diabetes, serta olahraga dan pola makan yang direkomendasikan. Tidak ada nilai hilang atau duplikat. Saya meng-encode kolom kategorikal, menstandarkan kolom numerik, dan membagi data 80:20 (11.642 baris latih dan 2.911 baris uji).

## Bagian saya

Persiapan data, EDA, dan seleksi fitur, lalu jaringan saraf multi-output TensorFlow/Keras yang saya konversi ke TensorFlow Lite untuk tim Android. Integrasi Android dikerjakan tim Mobile Development.

## Model

Enam fitur input masuk ke tiga lapisan dense bersama (128, 64, dan 32 unit, dengan dropout 30%), yang bercabang ke dua output softmax: olahraga (5 kelas) dan pola makan (10 kelas). Dilatih dengan Adam selama 50 epoch.

## Hasil

| Output | Akurasi uji |
|---|---|
| Rekomendasi olahraga (5 kelas) | 99,28% |
| Rekomendasi pola makan (10 kelas) | 90,97% |

## Keterbatasan

Di dalam dataset, profil tubuh yang sama muncul satu kali untuk setiap kombinasi hipertensi dan diabetes, yang menunjukkan bahwa rekomendasinya mengikuti aturan tetap. Akurasi karena itu menunjukkan bahwa model mempelajari aturan dataset, bukan bahwa nasihatnya tervalidasi secara klinis. Data uji juga dipakai sebagai data validasi selama pelatihan, jadi tidak ada data uji yang sepenuhnya terpisah.
