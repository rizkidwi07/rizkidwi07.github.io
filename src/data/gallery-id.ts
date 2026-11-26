export type Cap = { alt: string; caption: string };
export const captionsId: Record<string, Record<string, Cap>> = {
  'puskesmas-chatbot': {
    'chat-laptop.png': { alt: 'Percakapan WhatsApp dengan chatbot Puskesmas Cijagra Baru di laptop', caption: 'Chatbot menjawab pertanyaan uji tentang layanan, jadwal, dan prosedur.' },
    'chat-phone.png': { alt: 'Percakapan yang sama di ponsel', caption: 'Percakapan yang sama di ponsel.' },
    'confusion-matrix.png': { alt: 'Confusion matrix klasifikasi intent pada data uji', caption: 'Confusion matrix data uji untuk 7 intent: 293 dari 301 pertanyaan terklasifikasi benar.' },
    'intent-distribution.png': { alt: 'Jumlah pertanyaan per intent dalam dataset', caption: 'Jumlah pertanyaan per intent dalam dataset (1.505 pertanyaan).' },
  },
  'peka-toksin': {
    'app-home.jpg': { alt: 'Layar beranda Peka Toksin', caption: 'Layar beranda aplikasi Android.' },
    'app-detect-safe.jpg': { alt: 'Deteksi kamera yang menunjukkan jamur tidak terdeteksi', caption: 'Deteksi kamera langsung: jamur tidak terdeteksi, disertai skor keyakinan.' },
    'app-detect-mold.jpg': { alt: 'Deteksi kamera yang menunjukkan jamur hitam terdeteksi', caption: 'Deteksi kamera langsung: jamur hitam terdeteksi.' },
    'app-history.jpg': { alt: 'Layar riwayat deteksi', caption: 'Deteksi tersimpan beserta keyakinan dan waktunya.' },
    'confusion-matrix.png': { alt: 'Confusion matrix pada data validasi', caption: 'Confusion matrix validasi: 19 dari 1.528 gambar jamur terlewat, dan 345 dari 1.440 permukaan bersih ditandai sebagai jamur.' },
    'training-curves.png': { alt: 'Akurasi dan loss pelatihan serta validasi per epoch', caption: 'Kurva pelatihan selama 10 epoch. Akurasi validasi berfluktuasi sementara akurasi pelatihan terus naik.' },
  },
  'mlops-churn': {
    'prometheus.png': { alt: 'Grafik Prometheus untuk jumlah request TensorFlow Serving', caption: 'Grafik Prometheus untuk jumlah request ke cc-model yang disajikan di Railway, berstatus OK.' },
    'serving-metadata.png': { alt: 'Metadata model TensorFlow Serving di peramban', caption: 'Metadata model yang dikembalikan endpoint REST TensorFlow Serving yang aktif.' },
  },
  'news-classification': {
    'app.png': { alt: 'Aplikasi Streamlit yang mengklasifikasikan judul berita dan menampilkan probabilitas per kategori', caption: 'Aplikasi Streamlit: ketik judul berita dan dapatkan kategori prediksi beserta skor tiap kategori.' },
  },
  maha: {
    'app-gym.jpg': { alt: 'Layar aplikasi MAHA dengan rekomendasi olahraga', caption: 'Rekomendasi olahraga di aplikasi Android.' },
    'app-food.jpg': { alt: 'Layar aplikasi MAHA dengan rekomendasi makanan sehat', caption: 'Rekomendasi pola makan di aplikasi Android.' },
    'curves-exercises.png': { alt: 'Loss dan akurasi output olahraga per epoch', caption: 'Output olahraga: loss dan akurasi selama 50 epoch.' },
    'curves-diet.png': { alt: 'Loss dan akurasi output pola makan per epoch', caption: 'Output pola makan: loss dan akurasi selama 50 epoch.' },
  },
  'ecommerce-dashboard': {
    'dashboard.png': { alt: 'Dashboard Streamlit e-commerce dengan filter rentang waktu dan grafik kategori', caption: 'Dashboard langsung, dengan filter rentang waktu di sidebar.' },
    'rfm.png': { alt: 'Pelanggan terbaik berdasarkan recency, frequency, dan monetary', caption: 'Pelanggan teratas menurut tiap ukuran RFM.' },
  },
  'complaint-tweets': {
    'model-comparison.png': { alt: 'Akurasi uji 35 model klasik dengan dan tanpa SMOTE', caption: 'Akurasi uji dari 35 konfigurasi model klasik, dengan dan tanpa SMOTE.' },
    'class-distribution.png': { alt: 'Proporsi kelas pada dataset tweet', caption: 'Proporsi kelas: 0 = Keluhan, 1 = NotKR, 2 = Respon.' },
  },
  'shopee-sentiment': {
    'model-comparison.png': { alt: 'Akurasi latih dan uji tiga skema pemodelan', caption: 'Akurasi latih dan uji ketiga skema. MLP memakai pembagian 70/30.' },
  },
  'vegetable-classification': {
    'tflite-inference.png': { alt: 'Prediksi TensorFlow Lite pada foto sayuran', caption: 'Prediksi TensorFlow Lite pada gambar uji, dengan kelas prediksi dan kelas sebenarnya.' },
    'samples.png': { alt: 'Satu gambar contoh untuk tiap kelas sayuran', caption: 'Satu gambar contoh dari masing-masing dari 15 kelas.' },
    'training-curves.png': { alt: 'Akurasi dan loss pelatihan serta validasi', caption: 'Akurasi dan loss per epoch. Pelatihan berhenti saat akurasi validasi mencapai 95%.' },
    'confusion-matrix.png': { alt: 'Confusion matrix pada data uji', caption: 'Confusion matrix pada data uji.' },
  },
  'house-price': {
    'mse-comparison.png': { alt: 'Mean squared error KNN, AdaBoost, dan Random Forest pada data latih dan uji', caption: 'Mean squared error ketiga model pada data latih dan uji (dalam rupiah kuadrat).' },
    'price-by-location.png': { alt: 'Rata-rata harga rumah menurut lokasi', caption: 'Rata-rata harga menurut lokasi, beserta interval kepercayaan.' },
    'correlation.png': { alt: 'Matriks korelasi fitur numerik', caption: 'Matriks korelasi. Cicilan berkorelasi 1,0 dengan harga.' },
    'histograms.png': { alt: 'Histogram fitur numerik', caption: 'Sebaran fitur numerik.' },
  },
  'movie-recommender': {
    'rmse-curve.png': { alt: 'RMSE pelatihan dan validasi per epoch', caption: 'RMSE pelatihan terus turun sementara RMSE validasi datar.' },
    'collaborative-output.png': { alt: '10 rekomendasi teratas dari collaborative filtering untuk dua pengguna', caption: '10 rekomendasi teratas untuk dua pengguna.' },
    'content-based.png': { alt: 'Contoh film beserta genrenya', caption: 'Film dan genre yang dipakai model berbasis konten.' },
  },
  'financial-clustering': {
    'silhouette.png': { alt: 'Skor silhouette menurut jumlah klaster', caption: 'Skor silhouette menurut jumlah klaster; k = 2 paling tinggi.' },
    'pca-clusters.png': { alt: 'Dua klaster pada dua dimensi PCA', caption: 'Kedua klaster pada dua dimensi PCA.' },
  },
  'excel-bootcamp': {
    'dashboard.png': { alt: 'Dashboard Excel dengan slicer tahun, penjualan bulanan, kontribusi kategori, dan penjualan per wilayah', caption: 'Dashboard Excel akhir: slicer tahun, pencarian pelanggan, penjualan bulanan, kontribusi kategori, dan wilayah menurut segmen.' },
  },
};
