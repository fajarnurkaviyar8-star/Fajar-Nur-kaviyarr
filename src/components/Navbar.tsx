import { useState } from 'react';
import { Mail, MessageSquare, Menu, X, FileText, Sparkles, Sun, Moon, Languages } from 'lucide-react';
import { getPortfolioData } from '../data/portfolioData';
import { useAppSettings } from '../context/AppSettingsContext';

interface NavbarProps {
  onOpenCV: () => void;
  onOpenGuide: () => void;
}

export function Navbar({ onOpenCV, onOpenGuide }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme, language, setLanguage } = useAppSettings();
  const { contactInfo } = getPortfolioData(language);

  const isId = language === 'id';

  const navLabels = {
    about: isId ? 'Tentang' : 'About',
    experience: isId ? 'Pengalaman' : 'Experience',
    project: isId ? 'Proyek' : 'Project',
    skills: isId ? 'Keterampilan' : 'Skills',
    hobbies: isId ? 'Minat' : 'Interests',
    contact: isId ? 'Kontak' : 'Contact',
    viewCv: isId ? 'Lihat CV' : 'View CV',
    viewCvPdf: isId ? 'Lihat CV (PDF)' : 'View CV (PDF)',
    contactBtn: isId ? 'Hubungi' : 'Contact',
    guide: isId ? 'Panduan' : 'Guide',
    emailTitle: isId ? 'Kirim Email ke Fajar' : 'Send Email to Fajar',
    openNav: isId ? 'Buka menu navigasi' : 'Toggle navigation menu',
    lightLabel: isId ? 'Terang' : 'Light',
    darkLabel: isId ? 'Gelap' : 'Dark',
    themeLabel: isId ? 'Tampilan Tema' : 'Theme Mode',
    langLabel: isId ? 'Pilih Bahasa' : 'Language',
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/85 dark:bg-[#0B0C10]/85 border-b border-slate-200/80 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zona 1: Logo Nama Fajar */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#hero"
            className="flex items-center gap-1.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            <span>Fajar</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5252]"></span>
          </a>
          <span className="text-xs text-slate-300 dark:text-white/30 hidden xl:inline">|</span>
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactInfo.email)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 dark:text-white/50 dark:hover:text-white/80 transition-colors whitespace-nowrap"
            title={navLabels.emailTitle}
          >
            <Mail className="w-3.5 h-3.5 text-[#FF5252]" />
            <span className="truncate max-w-[190px]">{contactInfo.email}</span>
          </a>
        </div>

        {/* Zona 2: Tautan Navigasi Satu Baris */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-600 dark:text-white/60">
          <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
            {navLabels.about}
          </a>
          <a href="#experience" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
            {navLabels.experience}
          </a>
          <a href="#project" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
            {navLabels.project}
          </a>
          <a href="#skills" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
            {navLabels.skills}
          </a>
          <a href="#hobbies" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
            {navLabels.hobbies}
          </a>
          <a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap">
            {navLabels.contact}
          </a>
        </nav>

        {/* Zona 3: Pemilih Tema, Bahasa, & Tombol Aksi Utama */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Pemilih Bahasa (ID / EN) - langsung bisa diklik */}
          <div
            role="group"
            aria-label={navLabels.langLabel}
            className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10"
          >
            <button
              type="button"
              onClick={() => setLanguage('id')}
              className={`px-2 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                language === 'id'
                  ? 'bg-[#FF5252] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white'
              }`}
              title="Bahasa Indonesia"
              aria-pressed={language === 'id'}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                language === 'en'
                  ? 'bg-[#FF5252] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white'
              }`}
              title="English"
              aria-pressed={language === 'en'}
            >
              EN
            </button>
          </div>

          {/* Pemilih Mode Terang / Gelap - langsung bisa diklik */}
          <div
            role="group"
            aria-label={navLabels.themeLabel}
            className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md transition-all cursor-pointer ${
                theme === 'light'
                  ? 'bg-white text-amber-600 shadow-sm border border-slate-200/80'
                  : 'text-slate-500 hover:text-slate-900 dark:text-white/55 dark:hover:text-white'
              }`}
              title={isId ? 'Aktifkan Mode Terang' : 'Switch to Light Mode'}
              aria-pressed={theme === 'light'}
            >
              <Sun className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{navLabels.lightLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#1B1F2E] text-cyan-300 shadow-sm border border-white/10'
                  : 'text-slate-500 hover:text-slate-900 dark:text-white/55 dark:hover:text-white'
              }`}
              title={isId ? 'Aktifkan Mode Gelap' : 'Switch to Dark Mode'}
              aria-pressed={theme === 'dark'}
            >
              <Moon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{navLabels.darkLabel}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCV}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-white/90 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 rounded-lg transition-all whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#FF5252]" />
            <span>{navLabels.viewCv}</span>
          </button>

          <a
            href={contactInfo.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-[#FF5252] to-[#FF3366] rounded-lg hover:shadow-lg hover:shadow-[#FF5252]/25 hover:brightness-110 active:scale-95 transition-all whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{navLabels.contactBtn}</span>
          </a>

          {/* Tombol menu seluler */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 dark:text-white/70 dark:hover:text-white rounded-lg focus:outline-none cursor-pointer"
            aria-label={navLabels.openNav}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu dropdown tampilan seluler */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0F1117] border-b border-slate-200 dark:border-white/10 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-1.5 text-sm font-medium text-slate-700 dark:text-white/70">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
            >
              {isId ? 'Tentang Fajar' : 'About Fajar'}
            </a>
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
            >
              {isId ? 'Pengalaman Kerja & PKL' : 'Work & Internship Experience'}
            </a>
            <a
              href="#project"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
            >
              {isId ? 'Proyek Aplikasi Perpustakaan' : 'Library Application Project'}
            </a>
            <a
              href="#skills"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
            >
              {isId ? 'Keterampilan Teknis' : 'Technical Skills'}
            </a>
            <a
              href="#hobbies"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
            >
              {isId ? 'Minat & Hobi' : 'Interests & Hobbies'}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white"
            >
              {isId ? 'Kontak & WhatsApp' : 'Contact & WhatsApp'}
            </a>
          </div>

          {/* Kontrol Tema & Bahasa Lengkap untuk Mobile */}
          <div className="pt-3 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-white/40 flex items-center gap-1.5">
                {theme === 'dark' ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
                {navLabels.themeLabel}
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    theme === 'light'
                      ? 'bg-amber-50 border-amber-400 text-amber-700'
                      : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>{navLabels.lightLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-[#1B1F2E] border-cyan-400/50 text-cyan-300'
                      : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{navLabels.darkLabel}</span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-white/40 flex items-center gap-1.5">
                <Languages className="w-3 h-3" />
                {navLabels.langLabel}
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setLanguage('id')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    language === 'id'
                      ? 'bg-[#FF5252] border-[#FF5252] text-white'
                      : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60'
                  }`}
                >
                  <span>Indonesia</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    language === 'en'
                      ? 'bg-[#FF5252] border-[#FF5252] text-white'
                      : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60'
                  }`}
                >
                  <span>English</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCV();
              }}
              className="flex-1 inline-flex justify-center items-center gap-1.5 py-2 px-3 text-xs font-medium text-slate-800 dark:text-white bg-slate-100 dark:bg-white/10 rounded-lg hover:bg-slate-200 dark:hover:bg-white/15 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#FF5252]" />
              {navLabels.viewCvPdf}
            </button>
            <a
              href={contactInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex justify-center items-center gap-1.5 py-2 px-3 text-xs font-semibold text-white bg-gradient-to-r from-[#FF5252] to-[#FF3366] rounded-lg"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              {navLabels.contactBtn}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenGuide();
              }}
              className="inline-flex justify-center items-center gap-1.5 py-2 px-3 text-xs font-medium text-slate-700 dark:text-white/80 bg-slate-100 dark:bg-white/5 rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 cursor-pointer"
              title={navLabels.guide}
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              {navLabels.guide}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
