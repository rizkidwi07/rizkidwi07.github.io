---
title: "Chatbot WhatsApp Puskesmas"
summary: "Chatbot WhatsApp berbasis intent yang menjawab pertanyaan pasien di sebuah puskesmas."
period: "Mar – Agu 2026"
role: "Pengembang dan peneliti tunggal"
metricLabel: "akurasi intent, 7 intent"
metricValue: "97,34%"
---
## Masalah

Pasien Puskesmas Cijagra Baru terus menanyakan hal yang sama tentang jam buka, layanan, dan prosedur. Chatbot di WhatsApp, yang sudah dipakai pasien, bisa menjawabnya tanpa menambah beban kerja petugas.

## Data

Dataset berisi 1.505 pertanyaan sintetis yang disusun dari wawancara petugas dan poster layanan, dilabeli ke 7 intent. Datanya sintetis karena percakapan pasien yang sebenarnya tidak tersedia.

| Intent | Pertanyaan |
|---|---|
| Keluhan ringan (poli mana untuk suatu gejala) | 430 |
| Jadwal poli | 215 |
| Jam layanan dan jam buka | 195 |
| Layanan konseling | 185 |
| Syarat pendaftaran | 170 |
| Fallback (pertanyaan di luar cakupan) | 160 |
| Salam pembuka | 150 |

Saya membagi data 80:20 secara berstrata (1.204 latih dan 301 uji) dan memakai class weight seimbang, karena intent terbesar memiliki pertanyaan 2,9 kali lebih banyak daripada yang terkecil.

## Pendekatan

```
Pesan WhatsApp → Cloud API → webhook Flask → preprocessing teks
→ TF-IDF → klasifikasi intent SVM (One-vs-One)
→ cosine similarity memilih jawaban terbaik dalam intent → balasan
```

Preprocessing mengubah teks ke huruf kecil, menormalkan kata gaul dengan korpus 1.290 entri, menghapus stopword dengan tetap mempertahankan kata khas domain, dan melakukan stemming dengan stemmer Sastrawi yang disesuaikan. Grid search atas 36 pengaturan dengan validasi silang 5 lipatan (180 pelatihan) memilih TF-IDF dengan unigram dan bigram (1.736 fitur) serta SVM linear dengan C = 5. Model akhir memakai One-vs-One, yang melatih 21 klasifier berpasangan untuk 7 intent.

## Evaluasi

| Model | Akurasi | F1-macro |
|---|---|---|
| TF-IDF + SVM (One-vs-One) | 97,34% | 0,9721 |
| Complement Naive Bayes | 97,34% | 0,9702 |
| Random Forest | 92,69% | 0,9227 |

SVM mengklasifikasikan 293 dari 301 pertanyaan uji dengan benar. SVM dan Naive Bayes sama dalam akurasi, dan saya memilih SVM karena F1-macro dan F1 hasil validasi silangnya lebih tinggi. Pertanyaan konseling diklasifikasikan sempurna, dan jadwal poli menjadi intent terlemah (F1 0,93), kebanyakan tertukar dengan pertanyaan jam layanan.

Saya juga membandingkan pilihan desain. One-vs-One dan One-vs-Rest hasilnya sama (F1-macro 0,9721 dan 0,9728), unigram dan bigram hampir setara pada data uji (0,9733 dan 0,9721), tetapi kekuatan regularisasi sangat berpengaruh (F1-macro uji 0,897 pada C = 0,01 dibanding 0,972 pada C = 5).

Petugas puskesmas juga meninjau 30 jawaban chatbot: 24 dinilai sesuai (Cohen's kappa 0,77).

## Deployment

Chatbot berjalan lewat WhatsApp Cloud API dengan webhook Flask dan membalas dalam waktu kurang dari 3 detik.

## Keterbatasan dan langkah berikutnya

Data latih bersifat sintetis dan data uji berasal dari kumpulan sintetis yang sama, jadi angka 97% kemungkinan lebih tinggi daripada yang akan dihasilkan oleh cara bertanya pasien yang sebenarnya. Pengujian dengan pasien nyata adalah langkah berikutnya. Enam dari 30 jawaban yang ditinjau petugas tidak dinilai sesuai, yang menunjukkan masih ada ruang untuk memperbaiki cakupan dan kualitas jawaban.
