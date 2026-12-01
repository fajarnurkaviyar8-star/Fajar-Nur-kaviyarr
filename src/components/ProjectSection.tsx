import { useState } from 'react';
import { getPortfolioData } from '../data/portfolioData';
import { useAppSettings } from '../context/AppSettingsContext';
import { 
  Database, KeyRound, BookOpen, Users, 
  ArrowLeftRight, Image as ImageIcon, Terminal
} from 'lucide-react';

export function ProjectSection() {
  const [activeTab, setActiveTab] = useState<'ringkasan' | 'fitur' | 'basisdata' | 'tampilan'>('ringkasan');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const { language } = useAppSettings();
  const { featuredProject } = getPortfolioData(language);
  const projectScreenshot = featuredProject.screenshots[0].url;
  const isId = language === 'id';

  return (
    <section id="project" className="py-20 border-t border-slate-200 dark:border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Judul Bagian */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5252] block mb-2">
            {isId ? 'Proyek Unggulan SMK' : 'Featured Vocational Project'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Sistem Informasi Perpustakaan Desktop' : 'Desktop Library Information System'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-white/60 mt-3 leading-relaxed">
            {isId
              ? 'Perancangan dan implementasi aplikasi desktop Windows berbasis Visual Studio 2012 dan basis data Microsoft Access 2013 untuk digitalisasi peminjaman buku.'
              : 'Design and implementation of a Windows desktop application built with Visual Studio 2012 and Microsoft Access 2013 database for library book borrowing digitalization.'}
          </p>
        </div>

        {/* Wadah Proyek Unggulan */}
        <div className="rounded-3xl bg-white dark:bg-[#0F1118] border border-slate-200 dark:border-white/10 overflow-hidden shadow-lg dark:shadow-2xl">
          
          {/* Bagian Atas / Tajuk Proyek */}
          <div className="p-6 md:p-8 border-b border-slate-200 dark:border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-50 to-transparent dark:from-white/[0.02] dark:to-transparent">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-white/50 mb-2">
                <span className="text-[#FF5252] font-semibold">{featuredProject.category}</span>
                <span>&bull;</span>
                <span>{featuredProject.period}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {featuredProject.title}
              </h3>
              <p className="text-xs sm:text-sm text-cyan-700 dark:text-cyan-400 font-medium mt-1">
                {featuredProject.subtitle}
              </p>
            </div>
          </div>

          {/* Tab Navigasi Interaktif */}
          <div className="px-6 border-b border-slate-200 dark:border-white/5 bg-slate-50/80 dark:bg-[#0B0C10]/50 flex items-center gap-2 overflow-x-auto py-2">
            <button
              type="button"
              onClick={() => setActiveTab('ringkasan')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'ringkasan'
                  ? 'bg-white dark:bg-white/10 text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-transparent'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-white/60 dark:text-white/50 dark:hover:text-white dark:hover:bg-white/5'
              }`}
            >
              {isId ? 'Ringkasan & Arsitektur' : 'Overview & Architecture'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('fitur')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'fitur'
                  ? 'bg-white dark:bg-white/10 text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-transparent'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-white/60 dark:text-white/50 dark:hover:text-white dark:hover:bg-white/5'
              }`}
            >
              {isId ? 'Fitur Utama (CRUD & Masuk)' : 'Key Features (CRUD & Login)'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('basisdata')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'basisdata'
                  ? 'bg-white dark:bg-white/10 text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-transparent'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-white/60 dark:text-white/50 dark:hover:text-white dark:hover:bg-white/5'
              }`}
            >
              {isId ? 'Skema Basis Data Access 2013' : 'Access 2013 Database Schema'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tampilan')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'tampilan'
                  ? 'bg-white dark:bg-white/10 text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-transparent'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-white/60 dark:text-white/50 dark:hover:text-white dark:hover:bg-white/5'
              }`}
            >
              {isId ? 'Tampilan Antarmuka (GUI)' : 'Visual Interface (GUI)'}
            </button>
          </div>

          {/* Konten Tab */}
          <div className="p-6 md:p-8">
            
            {/* TAB 1: RINGKASAN */}
            {activeTab === 'ringkasan' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="space-y-3">
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {isId ? 'Latar Belakang & Tujuan Proyek' : 'Project Background & Objectives'}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-white/75 leading-relaxed">
                      {featuredProject.description}
                    </p>
                  </div>

                  {/* Lencana Teknologi */}
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-semibold text-slate-400 dark:text-white/40 uppercase tracking-wider block">
                      {isId ? 'Teknologi & Lingkungan Pengembangan:' : 'Tech Stack & Development Environment:'}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {featuredProject.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Sorotan Teknis */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white mb-1">
                        <Terminal className="w-3.5 h-3.5 text-[#FF5252]" />
                        <span>Visual Studio 2012</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-white/60">
                        {isId
                          ? 'Kerangka kerja .NET Windows Forms untuk antarmuka pengguna yang cepat dan responsif pada sistem operasi Windows.'
                          : '.NET Windows Forms framework for a fast and responsive user interface on Windows operating systems.'}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white mb-1">
                        <Database className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                        <span>MS Access 2013</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-white/60">
                        {isId
                          ? 'Berkas basis data relasional (.accdb) dengan konektor OLE DB untuk penyimpanan lokal yang praktis tanpa memerlukan server eksternal.'
                          : 'Relational database file (.accdb) with OLE DB connector for practical local storage without requiring an external server.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pratinjau Tangkapan Layar */}
                <div className="lg:col-span-5">
                  <div 
                    onClick={() => setIsLightboxOpen(true)}
                    className="relative group cursor-pointer rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#0B0C10] shadow-md dark:shadow-xl"
                  >
                    <img
                      src={projectScreenshot}
                      alt={isId ? 'Pratinjau Antarmuka Aplikasi Peminjaman Buku' : 'Library Borrowing Application UI Preview'}
                      referrerPolicy="no-referrer"
                      className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95 group-hover:brightness-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-xs font-semibold text-white backdrop-blur-sm">
                      <ImageIcon className="w-4 h-4 text-[#FF5252]" />
                      <span>{isId ? 'Klik untuk Memperbesar' : 'Click to Enlarge'}</span>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-[#11131C] border-t border-slate-200 dark:border-white/5 text-[11px] text-slate-500 dark:text-white/50 truncate">
                      {featuredProject.screenshots[0].caption}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: FITUR */}
            {activeTab === 'fitur' && (
              <div className="space-y-6">
                <div className="max-w-2xl">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {isId ? '4 Fitur Utama Aplikasi' : '4 Core Application Features'}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-white/60 mt-1">
                    {isId
                      ? 'Dirancang untuk mencakup seluruh siklus operasional administrasi perpustakaan sekolah secara efisien.'
                      : 'Designed to cover the complete operational cycle of school library administration efficiently.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {featuredProject.features.map((feature, fIdx) => {
                    const icons = [KeyRound, BookOpen, Users, ArrowLeftRight];
                    const IconComponent = icons[fIdx % icons.length];
                    return (
                      <div
                        key={fIdx}
                        className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 transition-all space-y-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-[#FF5252]/10 border border-[#FF5252]/20 flex items-center justify-center text-[#FF5252]">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                            {feature.title}
                          </h5>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: BASIS DATA */}
            {activeTab === 'basisdata' && (
              <div className="space-y-6">
                <div className="max-w-2xl">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {isId ? 'Struktur Relasional Basis Data (Microsoft Access 2013)' : 'Relational Database Structure (Microsoft Access 2013)'}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-white/60 mt-1">
                    {isId
                      ? 'Struktur tabel normalisasi untuk menjamin integritas data referensial antar transaksi dan data utama.'
                      : 'Normalized table structure ensuring referential data integrity across transactions and master records.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {featuredProject.databaseSchema.map((tbl, tIdx) => (
                    <div
                      key={tIdx}
                      className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0B0C10] border border-slate-200 dark:border-white/10 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Database className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                          <span className="text-sm font-bold font-mono text-slate-900 dark:text-white">{tbl.tableName}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 dark:text-white/40 uppercase">
                          {isId ? 'Tabel Basis Data' : 'Database Table'}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-white/60">
                        {tbl.purpose}
                      </p>

                      <div className="pt-2 border-t border-slate-200 dark:border-white/5">
                        <span className="text-[10px] font-semibold text-slate-400 dark:text-white/40 block mb-1.5 uppercase tracking-wider">
                          {isId ? 'Kolom / Atribut:' : 'Columns / Attributes:'}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {tbl.fields.map((field, fIdx) => (
                            <span
                              key={fIdx}
                              className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                                field.includes('(Kunci Utama') || field.includes('(Primary Key')
                                  ? 'bg-[#FF5252]/15 text-[#D92D20] dark:bg-[#FF5252]/20 dark:text-[#FF8E8E] border border-[#FF5252]/30'
                                  : field.includes('(Kunci Tamu') || field.includes('(Foreign Key')
                                  ? 'bg-cyan-100 text-cyan-800 border border-cyan-300 dark:bg-cyan-900/30 dark:text-cyan-300 dark:border-cyan-700/40'
                                  : 'bg-white dark:bg-white/5 text-slate-700 dark:text-white/70 border border-slate-200 dark:border-transparent'
                              }`}
                            >
                              {field}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: TAMPILAN ANTARMUKA */}
            {activeTab === 'tampilan' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {isId ? 'Pratinjau Antarmuka Visual' : 'Visual Interface Preview'}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-white/60 mt-1">
                    {isId
                      ? 'Tangkapan layar asli antarmuka Windows desktop dan struktur basis data aplikasi.'
                      : 'Original screenshot of the Windows desktop interface and application database structure.'}
                  </p>
                </div>

                <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#0B0C10] shadow-md dark:shadow-xl">
                  <div className="p-3 bg-slate-50 dark:bg-[#13151F] border-b border-slate-200 dark:border-white/5 flex items-center justify-between text-xs text-slate-600 dark:text-white/60">
                    <span className="font-mono text-slate-800 dark:text-white/80">
                      {isId ? 'Perpustakaan - FormUtama.vb [Aktif Berjalan]' : 'LibraryApp - Form1.vb [Running]'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      className="text-cyan-700 hover:text-cyan-600 dark:text-cyan-400 dark:hover:text-cyan-300 font-medium cursor-pointer"
                    >
                      {isId ? 'Buka Layar Penuh' : 'Open Fullscreen'}
                    </button>
                  </div>
                  <img
                    src={projectScreenshot}
                    alt={isId ? 'Antarmuka Sistem Informasi Perpustakaan' : 'Library Information System Interface'}
                    referrerPolicy="no-referrer"
                    className="w-full object-cover max-h-[480px] cursor-pointer"
                    onClick={() => setIsLightboxOpen(true)}
                  />
                  <div className="p-4 bg-white dark:bg-[#0F1118] text-xs text-slate-600 dark:text-white/60 flex items-center justify-between gap-2">
                    <span>{featuredProject.screenshots[0].caption}</span>
                    <span className="text-slate-400 dark:text-white/40 shrink-0">
                      {isId ? 'Resolusi Tinggi' : 'High Resolution'}
                    </span>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Lightbox / Layar Penuh */}
      {isLightboxOpen && (
        <div 
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="absolute -top-10 right-0 text-white/80 hover:text-white text-sm font-medium flex items-center gap-1 cursor-pointer"
            >
              <span>{isId ? 'Tutup' : 'Close'}</span>
              <span>&times;</span>
            </button>
            <img
              src={projectScreenshot}
              alt={isId ? 'Tangkapan Layar Penuh' : 'Fullscreen Screenshot'}
              className="max-h-[80vh] w-auto rounded-xl object-contain border border-white/20 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="text-xs text-white/80 mt-3 text-center">
              {featuredProject.screenshots[0].caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
