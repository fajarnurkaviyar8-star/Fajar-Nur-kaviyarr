import { X, BookOpen, Image as ImageIcon, Edit3, CheckCircle2, FolderTree } from 'lucide-react';
import { useAppSettings } from '../context/AppSettingsContext';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GuideModal({ isOpen, onClose }: GuideModalProps) {
  const { language } = useAppSettings();
  const isId = language === 'id';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 dark:bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-3xl bg-white dark:bg-[#11131B] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Kepala Modal */}
        <div className="p-5 bg-slate-50 dark:bg-[#181B26] border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isId ? 'Panduan Penggunaan & Pembaruan Portofolio' : 'Portfolio Usage & Update Guide'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-white/50">
                {isId
                  ? 'Petunjuk praktis untuk Fajar Nur Kaviyar (Mahasiswa Sistem Informasi)'
                  : 'Practical guide for Fajar Nur Kaviyar (Information Systems Student)'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-slate-900 dark:text-white/60 dark:hover:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer"
            title={isId ? 'Tutup dialog' : 'Close dialog'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Isi Panduan */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-700 dark:text-white/80">
          
          {/* Bagian 1: Foto Terpasang Permanen */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0B0C10] border border-slate-200 dark:border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <ImageIcon className="w-4 h-4 text-[#FF5252]" />
              <h4>{isId ? '1. Aset Foto Asli Terpasang Permanen' : '1. Authentic Photos Embedded Permanently'}</h4>
            </div>
            <p className="text-slate-600 dark:text-white/70 leading-relaxed">
              {isId
                ? 'Seluruh foto asli (foto profil formal, dokumentasi PKL di CV. Mulya Mediatama Advertising, dan tangkapan layar aplikasi perpustakaan) telah tertanam permanen di folder aset proyek sehingga tampil konsisten di seluruh perangkat.'
                : 'All authentic photos (formal profile portrait, PKL internship documentation at CV. Mulya Mediatama Advertising, and the library application screenshot) are permanently bundled in the project assets folder for consistent display across all devices.'}
            </p>
          </div>

          {/* Bagian 2: Memperbarui Informasi CV & Data Diri */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0B0C10] border border-slate-200 dark:border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Edit3 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h4>{isId ? '2. Memperbarui Informasi CV dan Teks Website' : '2. Updating CV & Website Content'}</h4>
            </div>
            <p className="text-slate-600 dark:text-white/70 leading-relaxed">
              {isId ? (
                <>
                  Seluruh teks bahasa Indonesia maupun Inggris, riwayat pendidikan, pengalaman kerja, daftar keahlian, dan kontak tersentralisasi di dalam <strong>SATU berkas data utama</strong>:
                </>
              ) : (
                <>
                  All Indonesian and English text, education history, work experience, skills, and contact details are centralized in <strong>ONE primary data file</strong>:
                </>
              )}
            </p>
            <div className="p-3 bg-white dark:bg-white/5 rounded-xl font-mono text-xs text-slate-800 dark:text-white/90 border border-slate-200 dark:border-white/10">
              📁 src/data/portfolioData.ts
            </div>
          </div>

          {/* Bagian 3: Mengunduh CV sebagai PDF */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0B0C10] border border-slate-200 dark:border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <h4>{isId ? '3. Fitur Unduh CV dalam Format PDF' : '3. Download CV as PDF'}</h4>
            </div>
            <p className="text-slate-600 dark:text-white/70 leading-relaxed">
              {isId ? (
                <>
                  Fitur CV PDF telah diprogram dengan standar cetak resmi. Cukup klik tombol <strong>"Lihat CV"</strong> pada navigasi atas atau <strong>"Buka & Unduh CV Lengkap ↓"</strong> di bagian biodata, lalu tekan tombol <strong>"Cetak / Unduh PDF"</strong> dan pilih <em>"Simpan sebagai PDF (Save as PDF)"</em>.
                </>
              ) : (
                <>
                  The PDF CV feature is formatted for clean printing. Click <strong>"View CV"</strong> in the top navigation or <strong>"Open & Download Full CV ↓"</strong> in the profile section, then click <strong>"Print / Download PDF"</strong> and choose <em>"Save as PDF"</em>.
                </>
              )}
            </p>
          </div>

          {/* Bagian 4: Struktur Berkas Proyek */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0B0C10] border border-slate-200 dark:border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <FolderTree className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h4>{isId ? '4. Struktur Berkas Proyek yang Rapi' : '4. Clean Project Structure'}</h4>
            </div>
            <pre className="p-3 bg-slate-900 text-slate-100 dark:bg-black/60 dark:text-white/80 rounded-xl font-mono text-[11px] overflow-x-auto">
{`src/
├── assets/images/          <-- ${isId ? 'Berkas foto asli profil, PKL, dan aplikasi' : 'Authentic profile, PKL, and app images'}
├── context/
│   └── AppSettingsContext.tsx <-- ${isId ? 'Pengatur tema (Gelap/Terang) & bahasa (ID/EN)' : 'Theme (Dark/Light) & language (ID/EN) state'}
├── data/
│   └── portfolioData.ts    <-- ${isId ? 'Pusat data diri, pengalaman, proyek, dan CV (ID/EN)' : 'Centralized bilingual portfolio & CV data'}
├── components/             <-- ${isId ? 'Seluruh komponen tampilan responsif' : 'Responsive UI components'}
└── App.tsx                 <-- ${isId ? 'Komponen utama perakit aplikasi' : 'Main application wrapper'}`}
            </pre>
          </div>

        </div>

        {/* Tombol Bawah */}
        <div className="p-4 bg-slate-50 dark:bg-[#181B26] border-t border-slate-200 dark:border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-800 dark:text-white bg-slate-200 hover:bg-slate-300 dark:bg-white/10 dark:hover:bg-white/20 rounded-xl transition-colors cursor-pointer"
          >
            {isId ? 'Mengerti & Tutup Panduan' : 'Got It & Close Guide'}
          </button>
        </div>

      </div>
    </div>
  );
}
