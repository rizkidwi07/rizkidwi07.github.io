---
title: "Sistem Rekomendasi Film Indonesia"
summary: "Rekomendasi berbasis konten dan collaborative filtering pada katalog 1.272 film Indonesia."
period: "Mar 2025"
role: "Pengembang tunggal"
metricLabel: "berbasis konten dan collaborative filtering"
metricValue: "2 metode"
---
## Masalah

Dengan begitu banyak film yang tersedia, penonton kesulitan menemukan yang cocok. Proyek ini membangun dua sistem rekomendasi untuk film Indonesia, satu berdasarkan kemiripan film dan satu berdasarkan rating pengguna.

## Data

[Database film Indonesia di Kaggle](https://www.kaggle.com/datasets/haryodwi/database-film-indonesia/data) (dari IMDb) memiliki 1.272 film unik di 16 genre, dengan rating dari 1,2 hingga 9,4. Dataset ini tidak memiliki ID pengguna, jadi saya menambahkan kolom `user_id`. Nilai hilang dibuang, genre diseragamkan, dan data dibagi 80/20.

## Pendekatan

- **Content-based filtering:** TF-IDF pada genre dan cosine similarity untuk meranking film yang mirip.
- **Collaborative filtering:** matrix factorization dengan embedding pengguna dan film, dot product ditambah bias, dan output sigmoid, dilatih selama 100 epoch dengan RMSE sebagai metrik.

## Hasil

Untuk film drama sebagai kueri, kelima rekomendasi berbasis konten juga berupa drama. Untuk model collaborative, daftar 10 teratas tiap pengguna mencampur genre dan memuat judul dari genre yang dinilai tinggi oleh pengguna. Pada kurva pelatihan, RMSE latih turun hingga sekitar 0,02 sementara RMSE validasi datar di dekat 0,20.

## Keterbatasan

Penggunanya sintetis, karena dataset tidak memiliki ID pengguna, jadi model collaborative tidak bisa mempelajari selera yang sebenarnya. RMSE validasi yang datar di samping RMSE latih yang turun berarti model menghafal rating latih dan tidak menggeneralisasi. Pemeriksaan berbasis konten (5 dari 5 drama) hanya memastikan bahwa pencocokan genre berfungsi, karena kemiripan memang didefinisikan oleh genre. Evaluasi yang sebenarnya membutuhkan rating pengguna nyata dan metrik ranking.
