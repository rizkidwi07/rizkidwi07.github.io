---
title: "Peka Toksin"
summary: "Aplikasi Android yang mendeteksi jamur hitam lewat kamera ponsel, dibangun bersama dan untuk warga Desa Pamekaran."
period: "Jul – Sep 2025"
role: "Machine learning engineer dan pengembang Android"
metricLabel: "warga telah memakai aplikasi"
---
## Masalah

Warga Desa Pamekaran menilai jamur hitam hanya dengan mata dan belum tahu seberapa berbahayanya. Mereka membutuhkan cara cepat untuk memeriksa permukaan dengan ponsel yang sudah mereka miliki.

## Data

Modelnya adalah klasifikasi biner dengan dua kelas: jamur hitam dan bukan jamur hitam. Dataset berisi 7.557 gambar latih dan 2.968 gambar validasi. Tim mengumpulkan foto lapangan di desa dan menggabungkannya dengan koleksi gambar publik.

## Pendekatan

Klasifikasi MobileNetV2 yang sudah dilatih pada ImageNet, di-fine-tune pada gambar 224 × 224 dengan transfer learning. Flip acak, rotasi, dan zoom menambah variasi gambar latih, dan class weight yang dihitung dari distribusi data latih mengoreksi ketimpangan kelas. Model dilatih selama 10 epoch lalu dikonversi ke TensorFlow Lite agar berjalan di ponsel.

## Evaluasi

| Metrik | Hasil validasi |
|---|---|
| Akurasi | 88% |
| Recall jamur hitam | 0,99 (1.509 dari 1.528 ditemukan) |
| Precision jamur hitam | 0,81 |
| Recall bukan jamur | 0,76 (1.095 dari 1.440 benar) |

Model ini condong ke arah menangkap jamur: hanya 19 dari 1.528 gambar jamur yang terlewat. Harganya adalah alarm palsu, dengan 345 dari 1.440 permukaan bersih (24%) ditandai sebagai jamur.

## Deployment

Saya membangun aplikasinya secara menyeluruh: integrasi model, desain UI/UX, dan pengemasan APK. Aplikasi memiliki riwayat deteksi dan panduan tindakan, dan dipakai oleh warga serta Karang Taruna. 52 pengguna telah login dan memakainya.

## Dampak

Proyek ini mendapat pendanaan nasional PKM-PM 2025 dari Kementerian Pendidikan Tinggi, Sains, dan Teknologi dan menghasilkan dua artikel jurnal.

## Keterbatasan

Akurasi validasi bergerak antara sekitar 81% dan 89% dari epoch ke epoch sementara akurasi latih naik hingga 97%, jadi model sedikit overfit dan angka 88% bersifat perkiraan. Tidak ada data uji terpisah, sehingga hasil diukur pada data validasi saja. Pada riwayat deteksi aplikasi, skor keyakinan berada di sekitar 63–68%, jadi aplikasi menyatakan keyakinan sedang, bukan tinggi. Aplikasi ini adalah alat bantu penyaringan yang memberi tahu warga kapan perlu memeriksa lebih dekat, bukan pengganti uji laboratorium.
