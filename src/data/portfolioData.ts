import { ContactInfo, EducationItem, ExperienceItem, ProjectItem, SkillItem, HobbyItem } from '../types/portfolio';
import type { LanguageCode } from '../context/AppSettingsContext';
import heroPortraitImg from '../assets/images/fajar_profil_asli.png';
import libraryAppImg from '../assets/images/fajar_project_perpus_asli.jpeg';
import advertisingWorkImg from '../assets/images/fajar_pkl_asli.jpeg';

export interface LocalizedPortfolioData {
  contactInfo: ContactInfo;
  heroBio: {
    greeting: string;
    name: string;
    fullName: string;
    role: string;
    shortSummary: string;
    locationBadge: string;
    defaultHeroImage: string;
  };
  educationList: EducationItem[];
  experienceList: ExperienceItem[];
  featuredProject: ProjectItem;
  skillsData: SkillItem[];
  hobbiesData: HobbyItem[];
}

const dataId: LocalizedPortfolioData = {
  contactInfo: {
    name: 'Fajar Nur Kaviyar',
    title: 'Mahasiswa Sistem Informasi & Pengembang Pemula',
    email: 'kforkaviyar@gmail.com',
    phoneWhatsapp: '0877 1444 2352',
    whatsappUrl: 'https://wa.me/6287714442352',
    locationGeneral: 'Majenang, Jawa Tengah, Indonesia',
    university: 'Universitas Komputama Majenang (UNIKMA)',
    schoolOrigin: 'SMK Farmasi Majenang',
  },
  heroBio: {
    greeting: 'Halo, Saya',
    name: 'Fajar',
    fullName: 'Fajar Nur Kaviyar',
    role: 'Mahasiswa Sistem Informasi & Pengembang Pemula',
    shortSummary:
      'Mahasiswa Program Studi Sistem Informasi di Universitas Komputama Majenang (UNIKMA) dengan ketertarikan mendalam pada teknologi, perancangan aplikasi desktop & basis data, serta dedikasi untuk terus belajar dan mengasah keterampilan di era digital.',
    locationBadge: 'Berdomisili di Majenang, Indonesia',
    defaultHeroImage: heroPortraitImg,
  },
  educationList: [
    {
      institution: 'Universitas Komputama Majenang (UNIKMA)',
      degreeOrMajor: 'S1 Program Studi Sistem Informasi',
      period: 'Pendidikan Saat Ini',
      location: 'Majenang, Cilacap',
      description:
        'Mendalami analisis kebutuhan sistem informasi, pemodelan basis data terstruktur, pemrograman aplikasi, serta penerapan teknologi informasi untuk mendukung efisiensi operasional organisasi.',
      highlights: [
        'Fokus studi pada analisis sistem dan perancangan basis data',
        'Aktif mengeksplorasi pemrograman dan arsitektur aplikasi',
        'Mengembangkan kemampuan pemecahan masalah melalui studi kasus nyata',
      ],
    },
    {
      institution: 'SMK Farmasi Majenang',
      degreeOrMajor: 'Pendidikan Menengah Kejuruan',
      period: 'Alumni',
      location: 'Majenang, Cilacap',
      description:
        'Menempuh pendidikan kejuruan yang menanamkan kedisiplinan, ketelitian, etika kerja profesional, dan kemampuan kerja sama tim yang solid.',
      highlights: [
        'Berhasil merancang dan membangun proyek aplikasi perpustakaan berbasis desktop',
        'Menyelesaikan Praktik Kerja Lapangan (PKL) dengan performa memuaskan',
        'Fondasi ketelitian dan tanggung jawab tinggi dalam menyelesaikan tugas',
      ],
    },
  ],
  experienceList: [
    {
      id: 'mulya-mediatama',
      title: 'Praktik Kerja Lapangan (PKL)',
      companyOrContext: 'CV. Mulya Mediatama Advertising',
      type: 'Pengalaman PKL',
      location: 'Majenang',
      description:
        'Mengikuti program Praktik Kerja Lapangan di industri percetakan dan media periklanan, mempelajari alur kerja riil produksi media promosi visual dari tahap pra-cetak hingga penyelesaian akhir.',
      activities: [
        'Melakukan proses penyelesaian akhir (finishing) spanduk/banner cetak dengan kerapian dan standar mutu yang ditentukan.',
        'Membantu proses penyelesaian akhir stiker promosi, pemotongan, dan pengemasan materi cetak.',
        'Mencoba membuat rancangan desain spanduk menggunakan perangkat lunak grafis CorelDRAW.',
        'Mengenal dan memahami siklus pengerjaan produk percetakan komersial dan materi promosi publik.',
      ],
      imageSrc: advertisingWorkImg,
    },
  ],
  featuredProject: {
    id: 'perpustakaan-desktop',
    title: 'Aplikasi Sistem Informasi Peminjaman Buku Perpustakaan',
    subtitle: 'Aplikasi Desktop Berbasis Windows untuk Digitalisasi Layanan Perpustakaan Sekolah',
    category: 'Aplikasi Desktop & Basis Data',
    period: 'Proyek Sekolah Menengah Kejuruan (SMK)',
    techStack: [
      'Visual Studio 2012',
      'Visual Basic .NET (VB.NET)',
      'Microsoft Access 2013',
      'Koneksi OLE DB / Kueri SQL',
      'Windows Forms / Laporan Terstruktur',
    ],
    description:
      'Aplikasi desktop ini dirancang dan dibangun secara mandiri ketika masih bersekolah di SMK untuk mengatasi pencatatan manual buku dan transaksi peminjaman di perpustakaan sekolah. Memanfaatkan Visual Studio 2012 dengan bahasa Visual Basic .NET serta Microsoft Access 2013 sebagai basis data relasional lokal yang ringan dan andal.',
    features: [
      {
        title: 'Autentikasi & Hak Akses Petugas',
        description:
          'Sistem masuk (login) dengan verifikasi akun petugas/admin perpustakaan untuk memastikan hanya personil berwenang yang dapat mengakses dan mengubah data inventaris serta transaksi.',
      },
      {
        title: 'Manajemen Data Buku (Tambah, Lihat, Ubah, Hapus / CRUD)',
        description:
          'Fitur Tambah, Lihat, Ubah, dan Hapus data buku lengkap dengan kode buku, judul, pengarang, penerbit, tahun terbit, dan ketersediaan stok di rak.',
      },
      {
        title: 'Pengelolaan Data Anggota / Siswa',
        description:
          'Pencatatan data siswa peminjam meliputi NISN, nama lengkap, kelas, jurusan, nomor kontak, serta riwayat buku yang sedang dipinjam.',
      },
      {
        title: 'Pencatatan Transaksi Peminjaman & Pengembalian',
        description:
          'Sistem pencatatan transaksi terintegrasi yang menghitung tanggal peminjaman, batas tanggal jatuh tempo pengembalian, status buku, dan verifikasi ketersediaan stok buku secara otomatis.',
      },
    ],
    databaseSchema: [
      {
        tableName: 'tbl_buku',
        fields: ['Kode_Buku (Kunci Utama / PK)', 'Judul_Buku', 'Pengarang', 'Penerbit', 'Tahun', 'Jumlah_Stok'],
        purpose: 'Menyimpan seluruh katalog buku dan jumlah eksemplar yang tersedia di perpustakaan.',
      },
      {
        tableName: 'tbl_siswa',
        fields: ['NISN (Kunci Utama / PK)', 'Nama_Siswa', 'Kelas', 'Jurusan', 'Status_Aktif'],
        purpose: 'Menampung data keanggotaan siswa peminjam yang sah.',
      },
      {
        tableName: 'tbl_peminjaman',
        fields: ['No_Pinjam (Kunci Utama / PK)', 'NISN (Kunci Tamu / FK)', 'Kode_Buku (Kunci Tamu / FK)', 'Tgl_Pinjam', 'Tgl_Kembali', 'Status'],
        purpose: 'Mencatat transaksi aktif dan histori sirkulasi buku sekolah.',
      },
      {
        tableName: 'tbl_admin',
        fields: ['ID_Admin (Kunci Utama / PK)', 'Username', 'Kata_Sandi', 'Nama_Lengkap'],
        purpose: 'Mengamankan data akun masuk petugas perpustakaan.',
      },
    ],
    screenshots: [
      {
        url: libraryAppImg,
        caption: 'Tangkapan layar asli struktur basis data tabel_buku di Microsoft Access dan antarmuka input data buku di Visual Studio 2012 (Form1.vb).',
      },
    ],
  },
  skillsData: [
    {
      name: 'Visual Basic .NET (VB.NET)',
      category: 'Bahasa & Basis Data',
      levelDescription:
        'Pemrograman desktop antarmuka Windows Forms, penanganan aksi (event handling), koneksi basis data OLE DB, dan logika alur sistem informasi.',
      iconName: 'Code2',
    },
    {
      name: 'Microsoft Access 2013',
      category: 'Bahasa & Basis Data',
      levelDescription:
        'Perancangan tabel relasional, kueri basis data SQL (SELECT, INSERT, UPDATE, DELETE), kunci utama (primary key), dan integrasi dengan aplikasi desktop.',
      iconName: 'Database',
    },
    {
      name: 'MySQL',
      category: 'Bahasa & Basis Data',
      levelDescription:
        'Pemahaman konsep RDBMS, pembuatan basis data, manipulasi data via kueri SQL, serta relasi kunci antar-tabel.',
      iconName: 'Server',
    },
    {
      name: 'Visual Studio 2012',
      category: 'Alat Pengembangan',
      levelDescription:
        'Lingkungan pengembangan terpadu (IDE) untuk perancangan antarmuka visual Windows Forms, uji kode (debugging), serta manajemen berkas solusi aplikasi.',
      iconName: 'Laptop',
    },
    {
      name: 'HTML & CSS (Tingkat Dasar)',
      category: 'Alat Pengembangan',
      levelDescription:
        'Memahami struktur dasar kerangka web (HTML5) dan penataan gaya tampilan sederhana (CSS3) untuk antarmuka halaman web. (Tingkat Dasar)',
      note: 'Kemampuan berada pada tingkat dasar yang sedang aktif dipelajari dan dikembangkan.',
      iconName: 'Globe',
    },
    {
      name: 'Microsoft Word',
      category: 'Perkantoran & Produktivitas',
      levelDescription:
        'Penyusunan dokumen formal, penulisan laporan praktikum, dokumentasi teknis sistem informasi, serta perapian tata letak dokumen.',
      iconName: 'FileText',
    },
  ],
  hobbiesData: [
    {
      title: 'Berenang',
      subtitle: 'Kesehatan Fisik & Disiplin Diri',
      description:
        'Aktivitas rutin untuk menjaga kebugaran tubuh, stamina, dan melatih ketahanan serta fokus mental dalam menjalani rutinitas akademik sehari-hari.',
      iconName: 'Activity',
      tag: 'Olahraga & Kesehatan',
    },
    {
      title: 'Teknologi & Pengembangan Aplikasi',
      subtitle: 'Eksplorasi & Logika Pemrograman',
      description:
        'Senang mempelajari perkembangan perangkat lunak terbaru, mengeksplorasi cara kerja sistem informasi modern, serta mencari tahu bagaimana teknologi dapat menyelesaikan masalah sehari-hari.',
      iconName: 'Cpu',
      tag: 'Eksplorasi Teknologi',
    },
    {
      title: 'Pengelolaan Keuangan & Pemahaman Finansial',
      subtitle: 'Aktivitas Pembelajaran Pribadi',
      description:
        'Mempunyai minat belajar pribadi untuk memahami cara mengelola anggaran secara teratur, mengenal konsep literasi keuangan dasar, dan mempelajari prinsip-prinsip instrumen investasi secara bertanggung jawab.',
      iconName: 'TrendingUp',
      tag: 'Literasi Keuangan Pribadi',
    },
  ],
};

const dataEn: LocalizedPortfolioData = {
  contactInfo: {
    name: 'Fajar Nur Kaviyar',
    title: 'Information Systems Student & Aspiring Developer',
    email: 'kforkaviyar@gmail.com',
    phoneWhatsapp: '0877 1444 2352',
    whatsappUrl: 'https://wa.me/6287714442352',
    locationGeneral: 'Majenang, Central Java, Indonesia',
    university: 'Universitas Komputama Majenang (UNIKMA)',
    schoolOrigin: 'SMK Farmasi Majenang',
  },
  heroBio: {
    greeting: "Hi, I'm",
    name: 'Fajar',
    fullName: 'Fajar Nur Kaviyar',
    role: 'Information Systems Student & Aspiring Developer',
    shortSummary:
      'An Information Systems undergraduate student at Universitas Komputama Majenang (UNIKMA) with a strong interest in technology, desktop application & database design, and a dedication to continuous learning and skill growth in the digital era.',
    locationBadge: 'Based in Majenang, Indonesia',
    defaultHeroImage: heroPortraitImg,
  },
  educationList: [
    {
      institution: 'Universitas Komputama Majenang (UNIKMA)',
      degreeOrMajor: 'Bachelor of Information Systems',
      period: 'Current Education',
      location: 'Majenang, Cilacap',
      description:
        'Studying information systems requirements analysis, structured database modeling, application programming, and the application of information technology to support organizational operational efficiency.',
      highlights: [
        'Focused on systems analysis and database design',
        'Actively exploring programming and application architecture',
        'Developing problem-solving skills through real-world case studies',
      ],
    },
    {
      institution: 'SMK Farmasi Majenang',
      degreeOrMajor: 'Vocational High School',
      period: 'Alumni',
      location: 'Majenang, Cilacap',
      description:
        'Completed vocational education that instilled discipline, attention to detail, professional work ethic, and strong teamwork abilities.',
      highlights: [
        'Successfully designed and built a desktop-based library application project',
        'Completed Field Work Practice (PKL) internship with satisfactory performance',
        'Built a strong foundation of thoroughness and accountability in completing tasks',
      ],
    },
  ],
  experienceList: [
    {
      id: 'mulya-mediatama',
      title: 'Field Work Practice (Internship / PKL)',
      companyOrContext: 'CV. Mulya Mediatama Advertising',
      type: 'Internship Experience',
      location: 'Majenang',
      description:
        'Participated in a Field Work Practice program in the printing and advertising media industry, learning real-world visual promotional media production workflows from pre-press to final finishing.',
      activities: [
        'Performed finishing processes on printed banners with neatness and established quality standards.',
        'Assisted with finishing promotional stickers, cutting, and packaging printed materials.',
        'Tried creating banner layout designs using CorelDRAW graphic design software.',
        'Learned and understood the production cycle of commercial printing products and public promotional materials.',
      ],
      imageSrc: advertisingWorkImg,
    },
  ],
  featuredProject: {
    id: 'perpustakaan-desktop',
    title: 'Library Book Borrowing Information System Application',
    subtitle: 'Windows-Based Desktop Application for School Library Service Digitalization',
    category: 'Desktop Application & Database',
    period: 'Vocational High School (SMK) Project',
    techStack: [
      'Visual Studio 2012',
      'Visual Basic .NET (VB.NET)',
      'Microsoft Access 2013',
      'OLE DB Connection / SQL Queries',
      'Windows Forms / Structured Reports',
    ],
    description:
      'This desktop application was independently designed and built during vocational high school to replace manual book recording and borrowing transactions in the school library. Built using Visual Studio 2012 with Visual Basic .NET and Microsoft Access 2013 as a lightweight, reliable local relational database.',
    features: [
      {
        title: 'Staff Authentication & Access Control',
        description:
          'A login system with library staff/admin account verification to ensure only authorized personnel can access and modify inventory and transaction records.',
      },
      {
        title: 'Book Data Management (Create, Read, Update, Delete / CRUD)',
        description:
          'Complete CRUD features for book data including book code, title, author, publisher, publication year, and shelf stock availability.',
      },
      {
        title: 'Member / Student Data Management',
        description:
          'Records borrower student details including NISN, full name, class, major, contact number, and history of currently borrowed books.',
      },
      {
        title: 'Borrowing & Return Transaction Logging',
        description:
          'An integrated transaction system tracking borrowing dates, return due dates, book status, and automatic stock availability verification.',
      },
    ],
    databaseSchema: [
      {
        tableName: 'tbl_buku',
        fields: ['Kode_Buku (Primary Key / PK)', 'Judul_Buku', 'Pengarang', 'Penerbit', 'Tahun', 'Jumlah_Stok'],
        purpose: 'Stores the entire book catalog and number of available copies in the library.',
      },
      {
        tableName: 'tbl_siswa',
        fields: ['NISN (Primary Key / PK)', 'Nama_Siswa', 'Kelas', 'Jurusan', 'Status_Aktif'],
        purpose: 'Stores registered borrowing student membership records.',
      },
      {
        tableName: 'tbl_peminjaman',
        fields: ['No_Pinjam (Primary Key / PK)', 'NISN (Foreign Key / FK)', 'Kode_Buku (Foreign Key / FK)', 'Tgl_Pinjam', 'Tgl_Kembali', 'Status'],
        purpose: 'Logs active transactions and school book circulation history.',
      },
      {
        tableName: 'tbl_admin',
        fields: ['ID_Admin (Primary Key / PK)', 'Username', 'Kata_Sandi', 'Nama_Lengkap'],
        purpose: 'Secures login account credentials for library staff.',
      },
    ],
    screenshots: [
      {
        url: libraryAppImg,
        caption: 'Original screenshot of the tabel_buku database structure in Microsoft Access and the book input interface in Visual Studio 2012 (Form1.vb).',
      },
    ],
  },
  skillsData: [
    {
      name: 'Visual Basic .NET (VB.NET)',
      category: 'Bahasa & Basis Data',
      levelDescription:
        'Desktop Windows Forms interface programming, event handling, OLE DB database connectivity, and information system workflow logic.',
      iconName: 'Code2',
    },
    {
      name: 'Microsoft Access 2013',
      category: 'Bahasa & Basis Data',
      levelDescription:
        'Relational table design, SQL database queries (SELECT, INSERT, UPDATE, DELETE), primary keys, and desktop application integration.',
      iconName: 'Database',
    },
    {
      name: 'MySQL',
      category: 'Bahasa & Basis Data',
      levelDescription:
        'Understanding RDBMS concepts, database creation, data manipulation via SQL queries, and inter-table key relationships.',
      iconName: 'Server',
    },
    {
      name: 'Visual Studio 2012',
      category: 'Alat Pengembangan',
      levelDescription:
        'Integrated development environment (IDE) for visual Windows Forms UI design, code debugging, and solution file management.',
      iconName: 'Laptop',
    },
    {
      name: 'HTML & CSS (Basic Level)',
      category: 'Alat Pengembangan',
      levelDescription:
        'Understanding basic web page markup (HTML5) and simple styling (CSS3) for web interfaces. (Basic Level)',
      note: 'Skills are at a foundational level and actively being studied and improved.',
      iconName: 'Globe',
    },
    {
      name: 'Microsoft Word',
      category: 'Perkantoran & Produktivitas',
      levelDescription:
        'Formal document drafting, lab/internship report writing, technical information system documentation, and document formatting.',
      iconName: 'FileText',
    },
  ],
  hobbiesData: [
    {
      title: 'Swimming',
      subtitle: 'Physical Health & Self-Discipline',
      description:
        'A regular activity to maintain physical fitness, stamina, and build endurance and mental focus for daily academic routines.',
      iconName: 'Activity',
      tag: 'Sports & Health',
    },
    {
      title: 'Technology & Application Development',
      subtitle: 'Exploration & Programming Logic',
      description:
        'Enjoy learning about the latest software developments, exploring how modern information systems work, and discovering how technology solves everyday problems.',
      iconName: 'Cpu',
      tag: 'Tech Exploration',
    },
    {
      title: 'Financial Management & Literacy',
      subtitle: 'Personal Learning Activity',
      description:
        'Have a personal learning interest in budgeting systematically, understanding foundational financial literacy concepts, and studying investment instrument principles responsibly.',
      iconName: 'TrendingUp',
      tag: 'Personal Finance Literacy',
    },
  ],
};

export function getPortfolioData(language: LanguageCode): LocalizedPortfolioData {
  return language === 'en' ? dataEn : dataId;
}

// Keep direct default exports for compatibility
export const contactInfo = dataId.contactInfo;
export const heroBio = dataId.heroBio;
export const educationList = dataId.educationList;
export const experienceList = dataId.experienceList;
export const featuredProject = dataId.featuredProject;
export const skillsData = dataId.skillsData;
export const hobbiesData = dataId.hobbiesData;
