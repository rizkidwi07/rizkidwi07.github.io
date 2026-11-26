---
title: "Analisis E-commerce dan Dashboard"
summary: "Analisis RFM pada dataset e-commerce publik, diterbitkan sebagai dashboard Streamlit interaktif."
period: "Okt 2024"
role: "Pengembang tunggal"
metricLabel: "rating dari reviewer Dicoding"
metricValue: "5 bintang"
---
## Pertanyaan bisnis

1. Kategori produk mana yang memberi nilai penjualan terbanyak dan tersedikit?
2. Di mana pelanggan berada, menurut kota dan negara bagian?
3. Siapa pelanggan terbaik, menurut recency, frequency, dan monetary value (RFM)?

## Data

Dataset e-commerce publik dengan 99.441 pesanan, 112.650 item pesanan, 32.951 produk, dan 3.095 penjual. Pembersihan mencakup nilai hilang pada tabel pesanan dan produk serta mengubah kolom tanggal ke datetime.

## Temuan

- **Kategori:** kesehatan dan kecantikan (`beleza_saude`) memiliki total nilai penjualan tertinggi sekitar 1,26 juta, diikuti perlengkapan kamar tidur dan mandi (`cama_mesa_banho`, 1,22 juta) serta jam tangan dan hadiah (`relogios_presentes`, 1,21 juta). Asuransi dan jasa (`seguros_e_servicos`) paling rendah.
- **Lokasi:** kota São Paulo memiliki 15.540 dari 99.441 pelanggan (sekitar 16%), dan negara bagian São Paulo 41.746 (sekitar 42%). Rio de Janeiro kedua dengan 6.882 pelanggan.
- **Pengiriman:** rata-rata waktu pengiriman sekitar 12 hari.
- **Nilai pelanggan:** pada rentang tanggal bawaan dashboard, rata-rata pelanggan hanya memesan satu kali (frekuensi rata-rata 1,0), sehingga pembelian ulang jarang terjadi.

## Pendekatan

Data wrangling, EDA, dan visualisasi, lalu analisis RFM untuk meranking pelanggan. Hasilnya diterbitkan sebagai dashboard interaktif dengan filter rentang waktu.

## Keterbatasan

Peringkat kategori memakai total nilai penjualan, jadi mencerminkan harga sekaligus volume penjualan, bukan harga satuan. Datanya historis, sehingga dashboard tidak memiliki aliran data langsung.
