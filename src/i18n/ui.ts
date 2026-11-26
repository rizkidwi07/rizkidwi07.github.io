export type Lang = 'en' | 'id';
export const langs: Lang[] = ['en', 'id'];

export const langOf = (pathname: string): Lang => (pathname === '/id' || pathname.startsWith('/id/') ? 'id' : 'en');
export const prefix = (l: Lang) => (l === 'id' ? '/id' : '');
export const homeHref = (l: Lang, hash = '') => `${prefix(l)}/${hash}`;
export const projectHref = (l: Lang, id: string) => `${prefix(l)}/projects/${id}/`;
export const altHref = (pathname: string, to: Lang) => {
  const bare = pathname === '/id' ? '/' : pathname.replace(/^\/id\//, '/');
  return to === 'id' ? `/id${bare}` : bare;
};

const months = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
};
/** 'YYYY-MM' -> 'Jun 2026' (localized) */
export const fmtMonth = (ym: string, l: Lang) => {
  const [y, m] = ym.split('-').map(Number);
  return `${months[l][m - 1]} ${y}`;
};

export const kindLabel: Record<Lang, Record<string, string>> = {
  en: { 'Thesis': 'Thesis', 'Funded community project': 'Funded community project', 'Course project': 'Course project', 'Team project': 'Team project', 'Capstone project': 'Capstone project', 'Bootcamp project': 'Bootcamp project' },
  id: { 'Thesis': 'Skripsi', 'Funded community project': 'Proyek pengabdian berpendanaan', 'Course project': 'Proyek kursus', 'Team project': 'Proyek tim', 'Capstone project': 'Proyek capstone', 'Bootcamp project': 'Proyek bootcamp' },
};
export const categoryLabel: Record<Lang, Record<string, string>> = {
  en: { 'NLP': 'NLP', 'Computer Vision': 'Computer Vision', 'MLOps': 'MLOps', 'Analytics': 'Analytics', 'Machine Learning': 'Machine Learning', 'Recommender Systems': 'Recommender Systems' },
  id: { 'NLP': 'NLP', 'Computer Vision': 'Computer Vision', 'MLOps': 'MLOps', 'Analytics': 'Analitik', 'Machine Learning': 'Machine Learning', 'Recommender Systems': 'Sistem Rekomendasi' },
};

export const ui = {
  en: {
    htmlLang: 'en',
    siteName: 'Rizki Dwi Sya’bana Nugraha',
    tag: 'Data, ML and AI portfolio',
    title: 'Rizki Dwi Sya’bana Nugraha | Data Scientist, ML Engineer, and AI Engineer',
    description: 'Data Scientist, Machine Learning Engineer, and AI Engineer building NLP, computer vision, and MLOps systems that get deployed and used.',
    nav: { work: 'Work', about: 'About', experience: 'Experience', credentials: 'Credentials', contact: 'Contact', cv: 'CV', menu: 'Menu', theme: 'Toggle dark mode', skip: 'Skip to content', language: 'Language' },
    hero: {
      folio: 'Portfolio 2026',
      status: 'Open to work · Jakarta, Bandung, Tangerang, Bogor · On-site, hybrid, or remote',
      roles: ['Data Scientist', 'Machine Learning Engineer', 'AI Engineer'],
      lead: 'I build ML and NLP systems that get deployed and used, from Indonesian-language chatbots to on-device computer vision and MLOps pipelines.',
      sub: 'Fresh graduate in Information Systems with hands-on experience in Indonesian NLP, mobile computer vision, and production-style ML pipelines.',
      ctaWork: 'View selected work', ctaCV: 'Download CV', ctaContact: 'Get in touch',
      specTitle: 'At a glance', specBased: 'Based in', specBasedV: 'Bandung, Indonesia', specFocus: 'Focus', specFocusV: 'NLP, computer vision, MLOps', specDegree: 'Degree', specDegreeV: 'B.Info. Systems, GPA 3.89', specStatus: 'Status', specStatusV: 'Open to work',
      photoAlt: 'Portrait of Rizki Dwi Sya’bana Nugraha',
    },
    stats: [
      { v: 52, s: '', l: 'residents using Peka Toksin' },
      { v: 2, s: '', l: 'journal articles published' },
      { v: 905, s: ' h', l: 'Bangkit ML cohort, full graduate' },
      { v: 14, s: '', l: 'projects with case studies' },
    ],
    sec: {
      work: { n: '01', label: 'Selected work', title: 'Systems that reached real users' },
      all: { n: '02', label: 'All projects', title: 'Fourteen projects, each with its limits stated' },
      about: { n: '03', label: 'About', title: 'From raw data to something people actually use' },
      experience: { n: '04', label: 'Experience', title: 'Internships, a cohort, and student leadership' },
      credentials: { n: '05', label: 'Credentials', title: 'Publications and certifications' },
      contact: { n: '06', label: 'Contact', title: 'Let’s build something that gets used' },
    },
    work: { open: 'Read the case study', metric: 'Key result' },
    all: { filterAll: 'All', filterLabel: 'Filter projects', count: (n: number) => `${n} projects`, colProject: 'Project', colArea: 'Area', colType: 'Type', colYear: 'Year', colResult: 'Result' },
    about: { skills: 'Capabilities', roleLine: 'Open to entry-level and internship roles in Data Science, Machine Learning Engineering, and AI Engineering.' },
    exp: { experience: 'Experience', education: 'Education', orgs: 'Organizations', tools: 'Tools', grade: 'Grade', honors: 'Honors', thesis: 'Thesis', activities: 'Activities and societies', coursework: 'Relevant coursework' },
    cred: { papers: 'Publications', paperNote: 'Both papers come from the Peka Toksin community service project.', certs: 'Certifications and training', certNote: 'Grouped by topic, most relevant first.', items: (n: number) => `${n} items`, doi: 'DOI' },
    contact: { lead: 'I am open to entry-level and internship opportunities in Data Science, Machine Learning Engineering, and AI Engineering. I am willing to relocate and work on-site, hybrid, or remotely across Indonesia.', email: 'Send an email', cv: 'Download CV', where: 'Where', whereV: 'Bandung, West Java, Indonesia', open: 'Open to', openV: 'Jakarta, Bandung, Tangerang, Bogor', mode: 'Work mode', modeV: 'On-site, hybrid, or remote' },
    footer: { built: 'Built with Astro. Designed and written by Rizki.', top: 'Back to top' },
    cs: { back: 'All projects', type: 'Type', role: 'Role', stack: 'Stack', github: 'GitHub repository', demo: 'Live demo', how: 'How it works', visuals: 'Screenshots and visuals', swipe: 'Swipe sideways to see the whole diagram.', prev: 'Previous', next: 'Next', toc: 'On this page', result: 'Key result', noRepo: 'No public repository' },
  },
  id: {
    htmlLang: 'id',
    siteName: 'Rizki Dwi Sya’bana Nugraha',
    tag: 'Portofolio Data, ML, dan AI',
    title: 'Rizki Dwi Sya’bana Nugraha | Data Scientist, ML Engineer, dan AI Engineer',
    description: 'Data Scientist, Machine Learning Engineer, dan AI Engineer yang membangun sistem NLP, computer vision, dan MLOps yang benar-benar dipakai.',
    nav: { work: 'Karya', about: 'Tentang', experience: 'Pengalaman', credentials: 'Kredensial', contact: 'Kontak', cv: 'CV', menu: 'Menu', theme: 'Ganti mode gelap', skip: 'Lompat ke konten', language: 'Bahasa' },
    hero: {
      folio: 'Portofolio 2026',
      status: 'Terbuka untuk kerja · Jakarta, Bandung, Tangerang, Bogor · On-site, hybrid, atau remote',
      roles: ['Data Scientist', 'Machine Learning Engineer', 'AI Engineer'],
      lead: 'Saya membangun sistem ML dan NLP yang benar-benar di-deploy dan dipakai, dari chatbot berbahasa Indonesia hingga computer vision di perangkat dan pipeline MLOps.',
      sub: 'Lulusan Sistem Informasi dengan pengalaman langsung di NLP bahasa Indonesia, computer vision mobile, dan pipeline ML bergaya produksi.',
      ctaWork: 'Lihat karya pilihan', ctaCV: 'Unduh CV', ctaContact: 'Hubungi saya',
      specTitle: 'Sekilas', specBased: 'Domisili', specBasedV: 'Bandung, Indonesia', specFocus: 'Fokus', specFocusV: 'NLP, computer vision, MLOps', specDegree: 'Pendidikan', specDegreeV: 'S1 Sistem Informasi, IPK 3,89', specStatus: 'Status', specStatusV: 'Terbuka untuk kerja',
      photoAlt: 'Potret Rizki Dwi Sya’bana Nugraha',
    },
    stats: [
      { v: 52, s: '', l: 'warga memakai Peka Toksin' },
      { v: 2, s: '', l: 'artikel jurnal terbit' },
      { v: 905, s: ' jam', l: 'kohort ML Bangkit, lulusan penuh' },
      { v: 14, s: '', l: 'proyek dengan studi kasus' },
    ],
    sec: {
      work: { n: '01', label: 'Karya pilihan', title: 'Sistem yang sampai ke pengguna nyata' },
      all: { n: '02', label: 'Semua proyek', title: 'Empat belas proyek, masing-masing dengan batasannya' },
      about: { n: '03', label: 'Tentang', title: 'Dari data mentah menjadi sesuatu yang benar-benar dipakai' },
      experience: { n: '04', label: 'Pengalaman', title: 'Magang, kohort, dan kepemimpinan mahasiswa' },
      credentials: { n: '05', label: 'Kredensial', title: 'Publikasi dan sertifikasi' },
      contact: { n: '06', label: 'Kontak', title: 'Mari bangun sesuatu yang dipakai' },
    },
    work: { open: 'Baca studi kasus', metric: 'Hasil utama' },
    all: { filterAll: 'Semua', filterLabel: 'Saring proyek', count: (n: number) => `${n} proyek`, colProject: 'Proyek', colArea: 'Bidang', colType: 'Jenis', colYear: 'Tahun', colResult: 'Hasil' },
    about: { skills: 'Kemampuan', roleLine: 'Terbuka untuk posisi entry-level dan magang di Data Science, Machine Learning Engineering, dan AI Engineering.' },
    exp: { experience: 'Pengalaman', education: 'Pendidikan', orgs: 'Organisasi', tools: 'Tools', grade: 'IPK', honors: 'Predikat', thesis: 'Skripsi', activities: 'Kegiatan dan organisasi', coursework: 'Mata kuliah terkait' },
    cred: { papers: 'Publikasi', paperNote: 'Kedua artikel berasal dari proyek pengabdian masyarakat Peka Toksin.', certs: 'Sertifikasi dan pelatihan', certNote: 'Dikelompokkan per topik, yang paling relevan di depan.', items: (n: number) => `${n} item`, doi: 'DOI' },
    contact: { lead: 'Saya terbuka untuk posisi entry-level dan magang di Data Science, Machine Learning Engineering, dan AI Engineering. Saya bersedia pindah domisili dan bekerja on-site, hybrid, atau remote di seluruh Indonesia.', email: 'Kirim email', cv: 'Unduh CV', where: 'Domisili', whereV: 'Bandung, Jawa Barat, Indonesia', open: 'Terbuka di', openV: 'Jakarta, Bandung, Tangerang, Bogor', mode: 'Mode kerja', modeV: 'On-site, hybrid, atau remote' },
    footer: { built: 'Dibangun dengan Astro. Dirancang dan ditulis oleh Rizki.', top: 'Kembali ke atas' },
    cs: { back: 'Semua proyek', type: 'Jenis', role: 'Peran', stack: 'Stack', github: 'Repositori GitHub', demo: 'Demo langsung', how: 'Cara kerjanya', visuals: 'Tangkapan layar dan visual', swipe: 'Geser ke samping untuk melihat seluruh diagram.', prev: 'Sebelumnya', next: 'Berikutnya', toc: 'Di halaman ini', result: 'Hasil utama', noRepo: 'Belum ada repositori publik' },
  },
} as const;
