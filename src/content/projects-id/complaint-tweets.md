---
title: "Klasifikasi Tweet Warga: ML Klasik vs IndoBERT"
summary: "Membandingkan 35 konfigurasi model klasik, jaringan rekuren, dan IndoBERT hasil fine-tuning pada tweet bahasa Indonesia yang dibagi menjadi tiga kelas."
period: "2026"
role: "NLP dan machine learning, dalam tim"
metricLabel: "akurasi uji IndoBERT, 3 kelas"
metricValue: "88,4%"
---
## Masalah

Mengklasifikasikan tweet berbahasa Indonesia ke tiga kelas: Keluhan, Respon, dan NotKR (selain keduanya). Pertanyaan yang ingin kami jawab adalah seberapa jauh model klasik bisa melangkah dibandingkan jaringan saraf dan model bahasa Indonesia yang sudah dilatih sebelumnya.

## Data

Dataset berisi 7.527 tweet, dan 5.091 tersisa setelah dibersihkan (4.072 untuk pelatihan dan 1.019 untuk pengujian). Dua kelas berukuran hampir sama dan satu kelas lebih kecil: sekitar 45% Keluhan, 43% NotKR, dan 12% Respon.

## Pendekatan

1. **Model klasik:** SVM, Naive Bayes, Logistic Regression, KNN, dan Random Forest, masing-masing pada tujuh representasi teks (CountVectorizer dan TF-IDF dengan unigram, bigram, dan gabungan, ditambah word embedding). Totalnya 35 konfigurasi model, masing-masing diuji dengan dan tanpa SMOTE.
2. **Jaringan saraf:** RNN, LSTM, dan BiLSTM.
3. **IndoBERT:** di-fine-tune untuk tugas tiga kelas.

## Hasil

| Model | F1-macro |
|---|---|
| SVM + CountVectorizer unigram (klasik terbaik) | 0,81 |
| RNN | 0,67 |
| LSTM | 0,83 |
| BiLSTM | 0,37 |
| IndoBERT (fine-tuning) | 0,89 |

IndoBERT mencapai akurasi 88,4% pada data uji 1.019 tweet, dengan skor F1 0,89 untuk Keluhan, 0,86 untuk NotKR, dan 0,93 untuk Respon.

Temuan dari 35 konfigurasi klasik:

- Unigram mengungguli bigram, TF-IDF, dan word embedding, dan bigram saja secara konsisten paling buruk.
- SMOTE menurunkan skor F1 pada sekitar 63% model. Kelasnya sudah cukup seimbang, dan sampel sintetis pada vektor jarang tidak membantu.
- Random Forest overfit berat di semua konfigurasi, dan Naive Bayes memiliki selisih terkecil antara akurasi latih dan uji.

## Keterbatasan

Model dievaluasi pada pembagian data uji yang terpisah (1.019 tweet untuk IndoBERT dan 986 untuk jaringan rekuren), jadi perbandingannya bersifat indikatif, bukan tepat. Skor BiLSTM (0,37) jauh di bawah LSTM (0,83), yang kemungkinan menunjukkan konfigurasi yang belum disetel, bukan batas arsitekturnya. Kami tidak mengukur keandalan anotasi, dan skor bergantung padanya.
