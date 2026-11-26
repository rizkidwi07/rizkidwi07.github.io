---
title: "Pipeline MLOps Prediksi Churn"
summary: "Pipeline ML bergaya produksi untuk churn pelanggan, dari pelatihan TFX hingga endpoint serving yang dipantau."
period: "Mar 2025"
role: "Pengembang tunggal"
metricLabel: "pipeline disajikan dan dipantau"
---
## Masalah

Churn, yaitu pelanggan yang berhenti berlangganan, adalah tantangan besar bagi layanan berlangganan seperti Netflix. Tujuannya memprediksi apakah pelanggan akan berhenti dari keterlibatan, kebiasaan menonton, dan data akunnya, serta menyajikan model itu seperti tim produksi, bukan sebagai notebook.

## Data

Netflix Engagement Dataset memiliki 3.500 pelanggan dan 16 kolom, seperti lama berlangganan, skor kepuasan, durasi menonton harian, riwayat pembayaran, paket, dan promosi yang dipakai. Sekitar 11% pelanggan churn, sehingga labelnya tidak seimbang. Lama berlangganan memiliki hubungan linear terkuat dengan churn (korelasi -0,37).

## Pipeline

```
Data mentah → TensorFlow Transform → pelatihan → evaluasi TFMA
→ TensorFlow Serving (Docker, Railway) → Prometheus
```

Preprocessing meng-encode fitur kategorikal, menormalkan fitur numerik, memilih fitur yang paling relevan, dan membagi data 80:20 menjadi data latih dan uji.

## Model

Jaringan saraf dengan tiga lapisan tersembunyi dense (ReLU) dan output sigmoid yang menghasilkan probabilitas churn.

## Evaluasi

Model dievaluasi dengan binary accuracy.

| Data | Binary accuracy |
|---|---|
| Latih | 100% |
| Validasi | 99% |

## Deployment dan monitoring

Model disajikan sebagai `cc-model` lewat TensorFlow Serving di Railway. Prometheus mencatat jumlah request yang diterima layanan beserta statusnya.

## Keterbatasan

Hanya akurasi yang dilaporkan. Karena sekitar 89% pelanggan tidak churn, model yang selalu menebak "tidak churn" akan mendapat skor mendekati 89%, sehingga precision dan recall pada kelas churn akan memberi gambaran yang lebih lengkap. Akurasi latih 100% pada 3.500 baris juga menjadi tanda untuk memeriksa overfitting. Ini adalah proyek kursus pada dataset publik, jadi tidak ada traffic nyata, deteksi drift, atau siklus pelatihan ulang. Menambahkannya adalah langkah berikutnya yang wajar.
