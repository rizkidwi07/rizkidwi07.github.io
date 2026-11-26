---
title: "Prediksi Harga Rumah Bandung"
summary: "Membandingkan regressor KNN, Random Forest, dan AdaBoost pada data listing rumah dari 27 wilayah Bandung."
period: "Des 2024"
role: "Pengembang tunggal"
metricLabel: "KNN, Random Forest, AdaBoost dibandingkan"
metricValue: "3 model"
---
## Masalah

Pembeli dan penjual jarang memiliki informasi harga yang transparan. Tujuannya memperkirakan harga rumah di Bandung dari lokasi dan ukurannya, serta melihat fitur mana yang paling berpengaruh.

## Data

[Dataset rumah Bandung di Kaggle](https://www.kaggle.com/datasets/khaleeel347/harga-rumah-seluruh-kecamatan-di-kota-bandung) di-scrape dari Rumah123 pada Maret 2024. Isinya 7.611 listing dan 11 kolom di 27 lokasi. Setelah menangani nilai hilang, jumlah nol yang tidak valid, duplikat, dan outlier (metode IQR), tersisa 3.751 listing.

Persiapan mencakup memperbaiki tipe data, one-hot encoding untuk status dan lokasi, standarisasi fitur numerik, dan pembagian latih/uji 90/10. Tipe properti (satu nilai di setiap baris) dan nama rumah (3.701 nilai unik) tidak memberi sinyal yang berguna, jadi keduanya dibuang.

## Temuan dari EDA

- Harga miring ke kanan, dan sebagian besar rumah berharga di bawah Rp 2 miliar.
- Luas tanah dan luas bangunan berkorelasi kuat dengan harga (0,79 dan 0,78).
- Rata-rata harga sangat berbeda antarwilayah, jadi lokasi penting.

## Model dan hasil

KNN (10 tetangga), Random Forest (50 pohon, kedalaman 16), dan AdaBoost (learning rate 0,05), dibandingkan dengan mean squared error. Random Forest memiliki error terendah pada data latih maupun uji, dan KNN tertinggi, seperti terlihat di grafik. Errornya dalam rupiah kuadrat, yang membuat angka mentahnya sulit dibaca.

## Keterbatasan

Cicilan bulanan berkorelasi 1,0 dengan harga, jadi nilainya hampir persis sebanding dengan harga. Memakainya sebagai input membocorkan jawaban, dan error yang rendah kemungkinan terlalu dibesar-besarkan. Menjalankan ulang model tanpa kolom itu akan menunjukkan daya prediksi yang sebenarnya. Harganya adalah harga listing, bukan harga jual akhir, dan melaporkan RMSE atau persentase error lebih mudah ditafsirkan daripada rupiah kuadrat.
