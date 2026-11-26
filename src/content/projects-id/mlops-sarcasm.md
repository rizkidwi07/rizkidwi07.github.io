---
title: "Pipeline TFX Deteksi Sarkasme"
summary: "Pipeline TFX yang memvalidasi, mentransformasi, melatih, mengevaluasi, dan mengemas pengklasifikasi sarkasme untuk TensorFlow Serving."
period: "Mar 2025"
role: "Pengembang tunggal"
metricLabel: "pipeline dari validasi hingga serving"
---
## Masalah

Sarkasme sulit bagi sistem sentimen karena maknanya bergantung pada konteks. Proyek ini membangun pengklasifikasi biner untuk tweet, dengan fokus pada pipeline di sekeliling model: memvalidasi data, mentransformasinya, melatih, mengevaluasi, dan menyajikan.

## Data

[Twitter Sarcastic Classification Dataset di Kaggle](https://www.kaggle.com/datasets/farhanch67/twitter-sracastic-classification-dataset/data). Saya membersihkannya dengan Pandas (kolom tak terpakai, nilai hilang, duplikat) dan membaginya 80/20 di dalam pipeline TFX.

## Pipeline

```
StatisticsGen → SchemaGen → ExampleValidator → Transform
→ Trainer → Evaluator (TFMA) → model resolution → TensorFlow Serving
```

Transform mengubah teks ke huruf kecil dan membangun lapisan text vectorization. Model meng-embed tiap tweet (16 dimensi), meneruskannya melalui lapisan dense berisi 64 dan 32 unit, lalu mengeluarkan probabilitas sigmoid. Model dilatih dengan Adam pada learning rate 0,01 dan early stopping. Repositori menyertakan Dockerfile untuk serving.

## Hasil

| Metrik | Latih | Validasi |
|---|---|---|
| Binary accuracy | 83,52% | 68,35% |
| Loss | 0,3759 | 1,1111 |

AUC validasi adalah 0,578. Pada data evaluasi, model memiliki 35 true negative, 78 false positive, dan 141 false negative.

## Keterbatasan

Ini adalah pengklasifikasi yang lemah. Akurasi validasi 68% dan AUC 0,58 menunjukkan bahwa model memisahkan kelas hanya sedikit lebih baik daripada tebakan, dan selisih loss menunjukkan overfitting. Sarkasme membutuhkan konteks yang tidak ditangkap model embedding kecil, dan model bahasa yang sudah dilatih sebelumnya akan menjadi langkah berikutnya. Nilai proyek ini ada pada pipeline yang dapat direproduksi, bukan pada kualitas modelnya.
