import type { DiagramSpec } from './diagrams';

export const diagramsId: Record<string, DiagramSpec> = {
  'puskesmas-chatbot': {
    title: 'Arsitektur chatbot WhatsApp Puskesmas',
    description: 'Pelatihan: dataset 1.505 pertanyaan melewati preprocessing dan TF-IDF menuju SVM One-vs-One yang disimpan sebagai model. Runtime: pesan pasien masuk ke webhook Flask lewat WhatsApp Cloud API, diproses dan diubah menjadi vektor, SVM memprediksi intent, lalu cosine similarity memilih jawaban yang dikirim kembali dalam waktu kurang dari 3 detik.',
    lanes: [
      { label: 'Pelatihan (offline)', nodes: [
        { title: ['Dataset pertanyaan'], sub: ['1.505 pertanyaan,', '7 intent'] },
        { title: ['Preprocessing'], sub: ['Slang, stopword,', 'stemming Sastrawi'] },
        { title: ['TF-IDF'], sub: ['Unigram + bigram,', '1.736 fitur'] },
        { title: ['SVM One-vs-One'], sub: ['C = 5, grid search', '5 lipatan'] },
        { title: ['Model tersimpan'], sub: ['Akurasi 97,34% pada', '301 pertanyaan uji'], accent: true },
      ] },
      { label: 'Runtime (tiap pesan)', nodes: [
        { title: ['Pasien di', 'WhatsApp'], sub: ['Bertanya dengan', 'bahasa sehari-hari'] },
        { title: ['Cloud API + Flask'], sub: ['WhatsApp Cloud API', 'ke webhook Flask'] },
        { title: ['Preprocess + TF-IDF'], sub: ['Langkah sama', 'seperti pelatihan'] },
        { title: ['SVM intent'], sub: ['Memprediksi satu dari', '7 intent'] },
        { title: ['Jawaban + balasan'], sub: ['Cosine similarity memilih', 'jawaban, di bawah 3 dtk'], accent: true },
      ] },
    ],
    links: [{ from: [0, 4], to: [1, 3], label: 'memuat model' }],
  },
  'peka-toksin': {
    title: 'Arsitektur aplikasi Android Peka Toksin',
    description: 'Pelatihan: foto lapangan dan gambar publik diaugmentasi dan dipakai untuk fine-tuning MobileNetV2, divalidasi dengan akurasi 88% dan recall jamur 0,99, lalu dikonversi ke TensorFlow Lite. Di ponsel: frame kamera diproses model TensorFlow Lite yang mengembalikan jamur terdeteksi atau aman beserta skor keyakinan, disimpan ke riwayat, dengan panduan tindakan bagi warga.',
    lanes: [
      { label: 'Pelatihan (offline)', nodes: [
        { title: ['Dataset gambar'], sub: ['Foto lapangan + gambar', 'publik, 2 kelas'] },
        { title: ['Augmentasi'], sub: ['Flip, rotasi, zoom,', 'class weight'] },
        { title: ['MobileNetV2'], sub: ['Transfer learning,', 'input 224 × 224'] },
        { title: ['Validasi'], sub: ['Akurasi 88%,', 'recall jamur 0,99'] },
        { title: ['TensorFlow Lite'], sub: ['Model dikonversi', 'untuk ponsel'], accent: true },
      ] },
      { label: 'Di ponsel (aplikasi Android)', nodes: [
        { title: ['Frame kamera'], sub: ['Warga mengarahkan', 'ponsel ke permukaan'] },
        { title: ['Model TFLite'], sub: ['Berjalan di dalam aplikasi'] },
        { title: ['Hasil'], sub: ['Jamur atau aman, dengan', 'skor keyakinan'] },
        { title: ['Riwayat deteksi'], sub: ['Tersimpan dengan', 'waktu dan keyakinan'] },
        { title: ['Panduan tindakan'], sub: ['Langkah selanjutnya', 'untuk warga'], accent: true },
      ] },
    ],
    links: [{ from: [0, 4], to: [1, 1], label: 'dibundel di aplikasi' }],
  },
  'mlops-churn': {
    title: 'Arsitektur pipeline MLOps prediksi churn',
    description: 'Pipeline: data keterlibatan Netflix ditransformasi dengan TensorFlow Transform, dipakai melatih jaringan saraf, dievaluasi dengan TFMA, lalu disimpan sebagai model. Serving: klien mengirim request REST ke TensorFlow Serving yang berjalan di Docker pada Railway dan mengembalikan probabilitas churn, sementara Prometheus mencatat jumlah request dan statusnya.',
    lanes: [
      { label: 'Pipeline (TFX)', nodes: [
        { title: ['Data keterlibatan'], sub: ['Dataset Netflix,', '3.500 pelanggan'] },
        { title: ['TensorFlow', 'Transform'], sub: ['Encode kategori,', 'normalisasi angka'] },
        { title: ['Jaringan saraf'], sub: ['3 lapisan dense,', 'output sigmoid'] },
        { title: ['Evaluasi TFMA'], sub: ['Binary accuracy:', '99% validasi'] },
        { title: ['Model tersimpan'], sub: ['Siap disajikan'], accent: true },
      ] },
      { label: 'Serving dan monitoring', nodes: [
        { title: ['Request klien'], sub: ['Panggilan REST dengan', 'fitur pelanggan'] },
        { title: ['TensorFlow Serving'], sub: ['Docker di Railway,', 'mengembalikan prob. churn'], accent: true },
        { title: ['Prometheus'], sub: ['Mencatat jumlah request', 'dan statusnya'] },
      ] },
    ],
    links: [{ from: [0, 4], to: [1, 1], label: 'di-deploy' }],
  },
};
