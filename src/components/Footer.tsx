import { ArrowUp, Mail, Phone, Sparkles } from 'lucide-react';
import { getPortfolioData } from '../data/portfolioData';
import { useAppSettings } from '../context/AppSettingsContext';

interface FooterProps {
  onOpenGuide: () => void;
  onOpenCV: () => void;
}

export function Footer({ onOpenGuide, onOpenCV }: FooterProps) {
  const { language } = useAppSettings();
  const { contactInfo } = getPortfolioData(language);
  const isId = language === 'id';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-white/5 bg-white dark:bg-[#08090D] py-12 text-xs text-slate-500 dark:text-white/50 relative transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Baris Atas */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-base font-bold text-slate-900 dark:text-white tracking-tight">{contactInfo.name}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5252]"></span>
            </div>
            <p className="text-slate-600 dark:text-white/60">
              {isId ? 'Mahasiswa Sistem Informasi' : 'Information Systems Student'} &bull; {contactInfo.university}
            </p>
          </div>

          {/* Navigasi cepat dan pemicu panduan */}
          <div className="flex flex-wrap items-center justify-center gap-5 font-medium text-slate-600 dark:text-white/70">
            <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              {isId ? 'Tentang' : 'About'}
            </a>
            <a href="#experience" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              {isId ? 'Pengalaman' : 'Experience'}
            </a>
            <a href="#project" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              {isId ? 'Proyek' : 'Project'}
            </a>
            <a href="#skills" className="hover:text-slate-900 dark:hover:text-white transition-colors">
              {isId ? 'Keterampilan' : 'Skills'}
            </a>
            <button type="button" onClick={onOpenCV} className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
              {isId ? 'Daftar Riwayat Hidup (CV)' : 'Curriculum Vitae (CV)'}
            </button>
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800/50 rounded-full hover:bg-cyan-100 dark:hover:bg-cyan-900/50 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>{isId ? 'Panduan Kelola' : 'Guide'}</span>
            </button>
          </div>
        </div>

        {/* Baris Bawah */}
        <div className="pt-6 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 dark:text-white/40">
          <div>
            &copy; {new Date().getFullYear()} {contactInfo.name}.{' '}
            {isId
              ? 'Portofolio Personal Mahasiswa Sistem Informasi.'
              : 'Personal Portfolio of an Information Systems Student.'}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={contactInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1"
            >
              <Phone className="w-3 h-3" />
              <span>{contactInfo.phoneWhatsapp}</span>
            </a>
            <span>&bull;</span>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactInfo.email)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF5252] transition-colors flex items-center gap-1"
            >
              <Mail className="w-3 h-3" />
              <span>{contactInfo.email}</span>
            </a>
            <span>&bull;</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1 group cursor-pointer"
              title={isId ? 'Kembali ke atas' : 'Back to top'}
            >
              <span>{isId ? 'Atas' : 'Top'}</span>
              <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
