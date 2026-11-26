import type { Lang } from './ui';

type L<T> = Record<Lang, T>;

export const skills: L<{ group: string; items: string }[]> = {
  en: [
    { group: 'Programming and data analysis', items: 'Python, SQL, Pandas, NumPy, Matplotlib, Seaborn, Streamlit, Microsoft Excel, Data Cleaning, Exploratory Data Analysis (EDA), Feature Engineering, RFM Analysis, Statistical Analysis, Data Visualization and Dashboards' },
    { group: 'Machine learning and deep learning', items: 'Scikit-learn, TensorFlow, Keras, Supervised and Unsupervised Learning, Regression, Classification, Clustering, K-Means, KNN, Random Forest, AdaBoost, Decision Tree, SVM, LSTM/BiLSTM, Recommender Systems, Predictive Modeling, Model Evaluation, Hyperparameter Tuning, basic GAN and Generative AI' },
    { group: 'Natural language processing', items: 'TF-IDF, Cosine Similarity, Text and Intent Classification, Sentiment Analysis, IndoBERT, Chatbots' },
    { group: 'Computer vision', items: 'CNN, Transfer Learning (MobileNetV2), TensorFlow Lite, TensorFlow.js' },
    { group: 'MLOps and model deployment', items: 'TFX, TensorFlow Transform, TFMA, Apache Beam, TensorFlow Serving, Docker, Prometheus, ML Pipelines, Model Deployment, Model Monitoring, Railway, Flask, REST API, Postman, Git/GitHub' },
    { group: 'Databases, web, and tools', items: 'MySQL, Laravel, PHP, Google Colab, Jupyter Notebook, VS Code, Android Studio' },
    { group: 'Professional skills', items: 'Analytical Thinking, Problem Solving, Collaboration, Communication, Attention to Detail, Continuous Learning, Technical Writing' },
  ],
  id: [
    { group: 'Pemrograman dan analisis data', items: 'Python, SQL, Pandas, NumPy, Matplotlib, Seaborn, Streamlit, Microsoft Excel, Data Cleaning, Exploratory Data Analysis (EDA), Feature Engineering, Analisis RFM, Analisis Statistik, Visualisasi Data dan Dashboard' },
    { group: 'Machine learning dan deep learning', items: 'Scikit-learn, TensorFlow, Keras, Supervised dan Unsupervised Learning, Regresi, Klasifikasi, Clustering, K-Means, KNN, Random Forest, AdaBoost, Decision Tree, SVM, LSTM/BiLSTM, Sistem Rekomendasi, Predictive Modeling, Evaluasi Model, Hyperparameter Tuning, dasar GAN dan Generative AI' },
    { group: 'Natural language processing', items: 'TF-IDF, Cosine Similarity, Klasifikasi Teks dan Intent, Analisis Sentimen, IndoBERT, Chatbot' },
    { group: 'Computer vision', items: 'CNN, Transfer Learning (MobileNetV2), TensorFlow Lite, TensorFlow.js' },
    { group: 'MLOps dan deployment model', items: 'TFX, TensorFlow Transform, TFMA, Apache Beam, TensorFlow Serving, Docker, Prometheus, ML Pipeline, Deployment Model, Monitoring Model, Railway, Flask, REST API, Postman, Git/GitHub' },
    { group: 'Basis data, web, dan tools', items: 'MySQL, Laravel, PHP, Google Colab, Jupyter Notebook, VS Code, Android Studio' },
    { group: 'Soft skill', items: 'Berpikir Analitis, Pemecahan Masalah, Kolaborasi, Komunikasi, Ketelitian, Pembelajar Berkelanjutan, Technical Writing' },
  ],
};

export const about: L<{ statement: string; paras: string[] }> = {
  en: {
    statement: 'I like taking a problem from raw data to something people actually use.',
    paras: [
      'Information Systems graduate from Universitas Komputer Indonesia (GPA 3.89, Magna Cum Laude) focused on data science, machine learning, and NLP.',
      'I care about the part after the notebook: deployment, validation with real users, and honest evaluation. My thesis chatbot was checked by health center staff, and my mold detection app is used by people in the village where we built it.',
      'I am open to entry-level and internship opportunities in Data Science, Machine Learning Engineering, and AI Engineering. I am willing to relocate and work on-site, hybrid, or remotely across Indonesia.',
    ],
  },
  id: {
    statement: 'Saya suka membawa masalah dari data mentah hingga menjadi sesuatu yang benar-benar dipakai orang.',
    paras: [
      'Lulusan Sistem Informasi Universitas Komputer Indonesia (IPK 3,89, Magna Cum Laude) yang berfokus pada data science, machine learning, dan NLP.',
      'Saya peduli pada bagian setelah notebook: deployment, validasi dengan pengguna nyata, dan evaluasi yang jujur. Chatbot skripsi saya dinilai oleh petugas puskesmas, dan aplikasi deteksi jamur saya dipakai warga desa tempat kami membangunnya.',
      'Saya terbuka untuk posisi entry-level dan magang di Data Science, Machine Learning Engineering, dan AI Engineering. Saya bersedia pindah domisili dan bekerja on-site, hybrid, atau remote di seluruh Indonesia.',
    ],
  },
};

export interface Role { title: string; org: string; note?: string; type: string; period: string; duration: string; place: string; bullets: string[]; tools?: string; highlight?: boolean }

export const experience: L<Role[]> = {
  en: [
    { title: 'UI/UX & System Design Intern', org: 'Diskominfo Jabar', note: 'West Java Provincial Office of Communication and Informatics', type: 'Internship', period: 'Aug 2025 – Sep 2025', duration: '2 mos', place: 'Bandung · Hybrid',
      bullets: ['Analyzed system requirements and designed user flows, wireframes, and high-fidelity interactive prototypes for an online gambling advertisement and website reporting system.', 'Designed two interface experiences for different user groups: public/community users and administrators.', 'Reviewed navigation and prototype interactions, presented design concepts, and incorporated feedback and revisions.'],
      tools: 'Figma, Requirements Analysis, User Flow Design, Wireframing, UI/UX Design, Prototyping' },
    { title: 'Machine Learning Intern', org: 'CODECRAFT INFOTECH', type: 'Internship', period: 'May 2025 – Jun 2025', duration: '2 mos', place: 'Remote',
      bullets: ['Developed a house price prediction workflow using the Ames Housing dataset, cleaning 1,460 records into 1,296 usable samples and selecting six features for model development.', 'Compared KNN Regressor, Random Forest, and AdaBoost using test Mean Squared Error (MSE), with Random Forest achieving the lowest test error among the evaluated models.', 'Performed customer segmentation on 200 Mall Customers records using K-Means clustering, selecting five clusters through the Elbow Method.', 'Visualized customer segments based on annual income and spending score to support customer behavior analysis.'],
      tools: 'Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, Google Colab, Joblib' },
    { title: 'Machine Learning Cohort', org: 'Bangkit Academy 2024 Batch 2', note: 'Led by Google, Tokopedia, Gojek, & Traveloka', type: 'Program', period: 'Sep 2024 – Dec 2024', duration: '4 mos', place: 'Indonesia', highlight: true,
      bullets: ['Selected as one of 4,000+ accepted students from 45,000+ applicants across Indonesia.', 'Completed 905 hours of industry-standard machine learning training (average score 87.50, 100% attendance) covering data processing, model development and evaluation, and deep learning.', 'Built MAHA, a gym and diet recommendation model, in a team capstone project (multi-output TensorFlow/Keras network converted to TensorFlow Lite).', 'Delivered an e-commerce data analysis project with a Streamlit dashboard that received a 5-star review.'] },
  ],
  id: [
    { title: 'UI/UX & System Design Intern', org: 'Diskominfo Jabar', note: 'Dinas Komunikasi dan Informatika Provinsi Jawa Barat', type: 'Magang', period: 'Agu 2025 – Sep 2025', duration: '2 bln', place: 'Bandung · Hybrid',
      bullets: ['Menganalisis kebutuhan sistem serta merancang user flow, wireframe, dan prototipe interaktif high-fidelity untuk sistem pelaporan iklan dan situs judi online.', 'Merancang dua pengalaman antarmuka untuk kelompok pengguna berbeda: masyarakat umum dan administrator.', 'Meninjau navigasi dan interaksi prototipe, mempresentasikan konsep desain, dan mengakomodasi masukan serta revisi.'],
      tools: 'Figma, Analisis Kebutuhan, User Flow Design, Wireframing, UI/UX Design, Prototyping' },
    { title: 'Machine Learning Intern', org: 'CODECRAFT INFOTECH', type: 'Magang', period: 'Mei 2025 – Jun 2025', duration: '2 bln', place: 'Remote',
      bullets: ['Mengembangkan alur prediksi harga rumah dengan dataset Ames Housing, membersihkan 1.460 data menjadi 1.296 sampel yang dapat dipakai dan memilih enam fitur untuk pemodelan.', 'Membandingkan KNN Regressor, Random Forest, dan AdaBoost berdasarkan Mean Squared Error (MSE) uji; Random Forest memberi galat uji terendah di antara model yang diuji.', 'Melakukan segmentasi pelanggan pada 200 data Mall Customers dengan K-Means, memilih lima klaster lewat metode Elbow.', 'Memvisualisasikan segmen pelanggan berdasarkan pendapatan tahunan dan skor belanja untuk mendukung analisis perilaku pelanggan.'],
      tools: 'Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, Google Colab, Joblib' },
    { title: 'Machine Learning Cohort', org: 'Bangkit Academy 2024 Batch 2', note: 'Dipimpin Google, Tokopedia, Gojek, & Traveloka', type: 'Program', period: 'Sep 2024 – Des 2024', duration: '4 bln', place: 'Indonesia', highlight: true,
      bullets: ['Terpilih sebagai salah satu dari 4.000+ mahasiswa yang diterima dari 45.000+ pendaftar di seluruh Indonesia.', 'Menuntaskan 905 jam pelatihan machine learning berstandar industri (nilai rata-rata 87,50, kehadiran 100%) yang mencakup pengolahan data, pengembangan dan evaluasi model, serta deep learning.', 'Membangun MAHA, model rekomendasi olahraga dan pola makan, dalam proyek capstone tim (jaringan saraf multi-output TensorFlow/Keras yang dikonversi ke TensorFlow Lite).', 'Menyelesaikan proyek analisis data e-commerce dengan dashboard Streamlit yang mendapat ulasan 5 bintang.'] },
  ],
};

export const education: L<{ school: string; degree: string; period: string; grade: string; honors: string; activities: string; thesis: string; coursework: string }> = {
  en: { school: 'Universitas Komputer Indonesia', degree: 'Bachelor of Information Systems', period: 'Sep 2022 – Aug 2026', grade: '3.89 / 4.00', honors: 'Sangat Terpuji (Magna Cum Laude)', activities: 'Himpunan Mahasiswa Sistem Informasi (Information, Communication, and Media Division)', thesis: 'A WhatsApp chatbot for information services at Puskesmas Cijagra Baru (NLP, SVM, TF-IDF, Flask).', coursework: 'Data Mining, Machine Learning, Advanced NLP, Database Systems, and Algorithms and Programming.' },
  id: { school: 'Universitas Komputer Indonesia', degree: 'S1 Sistem Informasi', period: 'Sep 2022 – Agu 2026', grade: '3,89 / 4,00', honors: 'Sangat Terpuji (Magna Cum Laude)', activities: 'Himpunan Mahasiswa Sistem Informasi (Divisi Informasi, Komunikasi, dan Media)', thesis: 'Chatbot WhatsApp untuk layanan informasi Puskesmas Cijagra Baru (NLP, SVM, TF-IDF, Flask).', coursework: 'Data Mining, Machine Learning, Advanced NLP, Sistem Basis Data, serta Algoritma dan Pemrograman.' },
};

export const orgs: L<{ title: string; org: string; period: string; text: string }[]> = {
  en: [
    { title: 'Member, Information, Communication, and Media Division', org: 'Himpunan Mahasiswa Sistem Informasi, UNIKOM', period: 'Dec 2024 – Nov 2025', text: 'Returned as a senior member contributing to publications, content design, and event documentation.' },
    { title: 'Vice Chair, Information, Communication, and Media Division', org: 'Himpunan Mahasiswa Sistem Informasi, UNIKOM', period: 'Nov 2023 – Dec 2024', text: 'Oversaw the planning and execution of communication and digital presence strategies, led a team producing promotional materials, event highlights, and social media campaigns, managed internal and external communications, and fostered collaboration between divisions. Named Best Board Member (Pengurus Terbaik) at the start of the term.' },
    { title: 'Member, Information, Communication, and Media Division', org: 'Himpunan Mahasiswa Sistem Informasi, UNIKOM', period: 'Feb 2023 – Nov 2023', text: 'Contributed to nine work programs by designing visual materials (logos, flyers, and banners) and documenting events through photos and videos, and maintained activity records and archives. Named Best Junior Member (Angkatan Muda Terbaik) at the end of the term.' },
  ],
  id: [
    { title: 'Anggota, Divisi Informasi, Komunikasi, dan Media', org: 'Himpunan Mahasiswa Sistem Informasi, UNIKOM', period: 'Des 2024 – Nov 2025', text: 'Kembali sebagai anggota senior yang berkontribusi pada publikasi, desain konten, dan dokumentasi acara.' },
    { title: 'Wakil Ketua, Divisi Informasi, Komunikasi, dan Media', org: 'Himpunan Mahasiswa Sistem Informasi, UNIKOM', period: 'Nov 2023 – Des 2024', text: 'Mengawasi perencanaan dan pelaksanaan strategi komunikasi dan kehadiran digital, memimpin tim yang membuat materi promosi, sorotan acara, dan kampanye media sosial, mengelola komunikasi internal dan eksternal, serta mendorong kolaborasi antardivisi. Dinobatkan sebagai Pengurus Terbaik di awal periode.' },
    { title: 'Anggota, Divisi Informasi, Komunikasi, dan Media', org: 'Himpunan Mahasiswa Sistem Informasi, UNIKOM', period: 'Feb 2023 – Nov 2023', text: 'Berkontribusi pada sembilan program kerja dengan mendesain materi visual (logo, flyer, dan banner) dan mendokumentasikan acara lewat foto dan video, serta menjaga catatan dan arsip kegiatan. Dinobatkan sebagai Angkatan Muda Terbaik di akhir periode.' },
  ],
};

export const papers: L<{ title: string; venue: string; role: string; doi: string }[]> = {
  en: [
    { title: 'Implementasi Aplikasi Peka Toksin Berbasis AI dalam Mitigasi Risiko Jamur Hitam di Desa Pamekaran', venue: 'KACANEGARA: Jurnal Pengabdian pada Masyarakat, Vol. 9 No. 3, 2026, pp. 467–476', role: 'First author (SINTA 4)', doi: '10.28989/kacanegara.v9i3.3514' },
    { title: 'Development of a CNN Application for Black Mold Detection with Management Information System', venue: '@is The Best, Vol. 10 No. 1, 2026, pp. 31–45', role: 'Third author (SINTA 4)', doi: '10.34010/aisthebest.v10i1.17909' },
  ],
  id: [
    { title: 'Implementasi Aplikasi Peka Toksin Berbasis AI dalam Mitigasi Risiko Jamur Hitam di Desa Pamekaran', venue: 'KACANEGARA: Jurnal Pengabdian pada Masyarakat, Vol. 9 No. 3, 2026, hlm. 467–476', role: 'Penulis pertama (SINTA 4)', doi: '10.28989/kacanegara.v9i3.3514' },
    { title: 'Development of a CNN Application for Black Mold Detection with Management Information System', venue: '@is The Best, Vol. 10 No. 1, 2026, hlm. 31–45', role: 'Penulis ketiga (SINTA 4)', doi: '10.34010/aisthebest.v10i1.17909' },
  ],
};

export interface Cert { name: string; by: string; date: string } // date: 'YYYY-MM' or 'YYYY'
export const certGroups: { title: L<string>; items: Cert[] }[] = [
  { title: { en: 'Professional certification and programs', id: 'Sertifikasi profesi dan program' }, items: [
    { name: 'Certified Associate Data Scientist (CADS)', by: 'Badan Nasional Sertifikasi Profesi (BNSP)', date: '2026-02' },
    { name: 'Machine Learning Cohort, 905 hours, full graduate', by: 'Bangkit Academy 2024 (Google, Tokopedia, Gojek, Traveloka)', date: '2024-12' },
    { name: 'English Proficiency Test, score 500', by: 'Universitas Komputer Indonesia', date: '2026-05' } ] },
  { title: { en: 'Machine learning and deep learning', id: 'Machine learning dan deep learning' }, items: [
    { name: 'Belajar Machine Learning Terapan', by: 'Dicoding Indonesia', date: '2025-03' },
    { name: 'Belajar Fundamental Deep Learning', by: 'Dicoding Indonesia', date: '2026-08' },
    { name: 'Belajar Machine Learning untuk Pemula', by: 'Dicoding Indonesia', date: '2026-06' },
    { name: 'Machine Learning Specialization', by: 'DeepLearning.AI', date: '2024-10' },
    { name: 'TensorFlow Developer Professional Certificate', by: 'DeepLearning.AI', date: '2024-11' },
    { name: 'Advanced Computer Vision with TensorFlow', by: 'DeepLearning.AI', date: '2024-11' },
    { name: 'Custom and Distributed Training with TensorFlow', by: 'DeepLearning.AI', date: '2024-11' },
    { name: 'Custom Models, Layers, and Loss Functions with TensorFlow', by: 'DeepLearning.AI', date: '2024-11' },
    { name: 'Structuring Machine Learning Projects', by: 'DeepLearning.AI', date: '2024-11' },
    { name: 'Linear Algebra for Machine Learning and Data Science', by: 'DeepLearning.AI', date: '2024-10' } ] },
  { title: { en: 'MLOps and deployment', id: 'MLOps dan deployment' }, items: [
    { name: 'Machine Learning Operations (MLOps)', by: 'Dicoding Indonesia', date: '2025-03' },
    { name: 'Device-based Models with TensorFlow Lite', by: 'DeepLearning.AI', date: '2024-11' },
    { name: 'Browser-based Models with TensorFlow.js', by: 'DeepLearning.AI', date: '2024-11' },
    { name: 'Data Pipelines with TensorFlow Data Services', by: 'DeepLearning.AI', date: '2024-11' } ] },
  { title: { en: 'Generative AI and AI agents', id: 'Generative AI dan AI agent' }, items: [
    { name: 'AI Agent for Data Analysis (final score 87.30)', by: 'IBM SkillsBuild University Education × Hacktiv8', date: '2026-07' },
    { name: 'Build Basic Generative Adversarial Networks (GANs)', by: 'DeepLearning.AI', date: '2024-12' },
    { name: 'Generative AI for Everyone', by: 'DeepLearning.AI', date: '2024-11' },
    { name: 'Belajar Penggunaan Generative AI', by: 'Dicoding Indonesia', date: '2025-06' },
    { name: 'AI Praktis untuk Produktivitas', by: 'Dicoding Indonesia', date: '2025-06' } ] },
  { title: { en: 'Data science and analytics', id: 'Data science dan analitik' }, items: [
    { name: 'Belajar Dasar Data Science', by: 'Dicoding Indonesia', date: '2026-06' },
    { name: 'Belajar Analisis Data dengan Python', by: 'Dicoding Indonesia', date: '2024-10' },
    { name: 'Belajar Dasar Structured Query Language (SQL)', by: 'Dicoding Indonesia', date: '2024-07' },
    { name: 'Belajar Dasar Visualisasi Data', by: 'Dicoding Indonesia', date: '2024-06' },
    { name: 'Fullstack Microsoft Excel, Basic to Advanced (Batch 18)', by: 'MySkill', date: '2024-05' } ] },
  { title: { en: 'Programming foundations', id: 'Dasar pemrograman' }, items: [
    { name: 'Crash Course on Python', by: 'Google', date: '2024-09' },
    { name: 'Using Python to Interact with the Operating System', by: 'Google', date: '2024-09' },
    { name: 'Memulai Pemrograman dengan Python', by: 'Dicoding Indonesia', date: '2024-07' },
    { name: 'Belajar Dasar Git dengan GitHub', by: 'Dicoding Indonesia', date: '2024-09' },
    { name: 'Pengenalan ke Logika Pemrograman (Programming Logic 101)', by: 'Dicoding Indonesia', date: '2024-09' },
    { name: 'Memulai Dasar Pemrograman untuk Menjadi Pengembang Software', by: 'Dicoding Indonesia', date: '2024-09' },
    { name: 'Belajar Dasar AI', by: 'Dicoding Indonesia', date: '2024-06' } ] },
];

export const techMarquee = ['Python', 'SQL', 'scikit-learn', 'TensorFlow', 'Keras', 'IndoBERT', 'TF-IDF', 'MobileNetV2', 'TensorFlow Lite', 'TFX', 'TensorFlow Serving', 'Docker', 'Prometheus', 'Flask', 'Streamlit', 'Pandas', 'Git'];
