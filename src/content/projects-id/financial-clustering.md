---
title: "Clustering dan Klasifikasi Transaksi Bank"
summary: "Clustering K-Means pada transaksi bank, dilanjutkan klasifier Decision Tree dan Random Forest, dengan tinjauan jujur tentang arti klasternya."
period: "2026"
role: "Pengembang tunggal"
metricLabel: "skor silhouette, 2 klaster"
metricValue: "0,57"
---
## Masalah

Mengelompokkan transaksi bank ke dalam segmen, lalu melatih klasifier yang memprediksi segmennya. Ini adalah submission Dicoding, dan saya memakainya di sini untuk menunjukkan di mana metodenya gagal.

## Data

Dataset transaksi bank dengan 2.537 baris dan 16 kolom. Saya membuang baris dengan nilai hilang dan 21 duplikat, menghapus kolom ID, tanggal, dan alamat IP, meng-encode kolom kategorikal dengan label, menstandarkan kolom numerik, dan membuang outlier, sehingga tersisa 1.945 baris.

## Clustering

Elbow berbasis silhouette memilih k = 2 untuk K-Means (skor silhouette 0,572). Saya memakai PCA untuk memvisualisasikan klaster (980 dan 965 transaksi) dan menyimpan model dengan joblib.

## Klasifikasi

Saya melatih Decision Tree, Random Forest, dan Random Forest yang disetel dengan GridSearchCV (27 pengaturan, 5 lipatan) untuk memprediksi label klaster pada pembagian 80/20 (1.556 baris latih dan 389 baris uji). Ketiganya mencetak akurasi 100%.

## Apa yang sebenarnya ditangkap klaster

Kedua klaster hampir identik pada setiap fitur perilaku: rata-rata nominal transaksi 255,5 pada satu klaster dan 258,1 pada yang lain, dan rata-rata saldo akun 5.142 dan 5.059. Sebaran jenis transaksi, kanal, dan pekerjaan juga sama. Yang berbeda adalah kolom lokasi yang di-encode (rata-rata 10,7 dibanding 32,0). Kolom itu di-encode dengan label dan tidak diskalakan, sehingga rentang angkanya yang besar kemungkinan mendominasi perhitungan jarak. Klaster karena itu mencerminkan penomoran lokasi yang sembarang, bukan perilaku pelanggan.

## Keterbatasan dan langkah berikutnya

Akurasi klasifikasi 100% memang sudah diduga, karena labelnya berasal dari clustering pada fitur yang sama, sehingga tidak mengukur apa pun selain itu. Langkah berikutnya adalah one-hot encoding untuk lokasi, menskalakan semua fitur, dan mencoba nilai k serta algoritma lain sebelum menafsirkan segmen apa pun.
