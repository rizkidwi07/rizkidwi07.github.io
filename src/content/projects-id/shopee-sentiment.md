---
title: "Analisis Sentimen Ulasan Aplikasi Shopee"
summary: "Mengumpulkan dan melabeli 12.818 ulasan berbahasa Indonesia, lalu membandingkan IndoBERT, BiLSTM, dan MLP dengan TF-IDF."
period: "Agu 2026"
role: "Pengembang tunggal: scraping, pelabelan, pemodelan"
metricLabel: "akurasi uji IndoBERT, 3 kelas"
metricValue: "90,72%"
---
## Masalah

Mengklasifikasikan ulasan aplikasi Shopee dari Google Play Store sebagai negatif, netral, atau positif, dan membandingkan tiga pendekatan pemodelan untuk teks bahasa Indonesia.

## Data

Saya men-scrape sendiri 13.111 ulasan, seimbang di seluruh rating bintang (sekitar 2.000 hingga 2.900 per rating). Teksnya melewati case folding, pembersihan, normalisasi kata gaul, penghapusan stopword (dengan mempertahankan kata negasi), dan stemming Sastrawi.

Labelnya hibrida. Leksikon sentimen bahasa Indonesia InSet menandai ulasan dengan sedikit kata bersentimen sebagai netral, dan rating bintang menentukan positif atau negatif untuk sisanya. Setelah membuang ulasan yang ambigu, tersisa 12.818: 7.790 negatif (61%), 4.024 netral (31%), dan 1.004 positif (8%). Saya memakai class weight untuk menangani ketimpangan.

## Model dan hasil

| Skema | Pembagian | Akurasi latih | Akurasi uji |
|---|---|---|---|
| IndoBERT (fine-tuning) | 80/20 | 99,75% | 90,72% |
| BiLSTM dengan word embedding | 80/20 | 94,28% | 86,74% |
| MLP dengan TF-IDF (1–2 gram) | 70/30 | 96,67% | 82,94% |

Skor F1 IndoBERT adalah 0,93 untuk negatif, 0,92 untuk netral, dan 0,63 untuk positif (F1-macro 0,83). Saya juga menjalankan model pada empat kalimat tulisan tangan, dan ia mengembalikan label yang masuk akal (negatif, netral, positif, dan negatif).

## Keterbatasan

Labelnya berasal dari leksikon dan rating bintang, jadi akurasi mengukur kesesuaian dengan aturan pelabelan itu, bukan dengan penilaian manusia. Ulasan positif hanya 8% dari data dan menjadi kelas yang lemah (precision 0,69, recall 0,58). Selisih antara akurasi latih 99,75% dan akurasi uji 90,72% menunjukkan overfitting, dan MLP memakai pembagian yang berbeda (70/30), sehingga ketiga skema tidak sepenuhnya sebanding.
