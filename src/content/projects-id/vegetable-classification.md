---
title: "Klasifikasi Gambar Sayuran"
summary: "CNN yang dilatih dari nol untuk mengenali 15 sayuran, diekspor sebagai SavedModel, TensorFlow Lite, dan TensorFlow.js."
period: "Agu 2026"
role: "Pengembang tunggal"
metricLabel: "akurasi uji, 15 kelas"
metricValue: "97,76%"
---
## Masalah

Mengklasifikasikan foto 15 jenis sayuran dengan jaringan konvolusi yang dibangun dari nol, lalu mengekspornya untuk dipakai di server, mobile, dan peramban.

## Data

[Vegetable Image Dataset di Kaggle](https://www.kaggle.com/datasets/misrakahmed/vegetable-image-dataset) memiliki 21.000 gambar dalam 15 kelas seimbang. Saya menggabungkan subset aslinya lalu membaginya lagi 80/10/10 menjadi data latih, validasi, dan uji.

## Model

CNN Sequential dengan empat blok Conv2D, batch normalization, dan max pooling, diikuti global average pooling dan output dense. Inputnya gambar 128 × 128 yang diskalakan di dalam model. Callback yang dipakai adalah EarlyStopping, ReduceLROnPlateau, ModelCheckpoint, dan penghentian khusus ketika akurasi validasi melewati 95%.

## Hasil

| Data | Akurasi |
|---|---|
| Latih | 98,46% |
| Uji | 97,76% |

Confusion matrix data uji hampir seluruhnya diagonal. Pelatihan berjalan selama 7 epoch sebelum target 95% menghentikannya.

## Ekspor

Model disimpan sebagai SavedModel, model TensorFlow Lite beserta file label, dan model TensorFlow.js, dan saya memeriksa prediksi TensorFlow Lite pada gambar contoh.

## Keterbatasan

Gambarnya kebanyakan satu sayuran, jadi akurasi pada pemandangan yang ramai, campuran produk, atau pencahayaan tidak biasa belum diuji. Akurasi validasi pada epoch awal tidak stabil sebelum akhirnya membaik, yang lazim terjadi pada jaringan yang dilatih dari nol.
