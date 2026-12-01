import { useState } from 'react';
import { ArrowDownRight, MessageSquare, Mail, Phone, ExternalLink } from 'lucide-react';
import { getPortfolioData } from '../data/portfolioData';
import { useAppSettings } from '../context/AppSettingsContext';

interface HeroProps {
  onOpenCV: () => void;
  onOpenChat: () => void;
}

export function Hero({ onOpenCV, onOpenChat }: HeroProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { language } = useAppSettings();
  const { contactInfo, heroBio } = getPortfolioData(language);
  const isId = language === 'id';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="hero" className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden py-12 md:py-16">
      {/* Latar belakang halus & aksen geometris neon */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Pendaran aura di tengah */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/15 via-[#FF5252]/10 to-transparent dark:from-cyan-900/10 dark:via-[#FF5252]/10 rounded-full blur-3xl opacity-60" />

        {/* Cincin geometris neon cyan dan coral di kanan atas */}
        <div className="absolute top-12 right-8 md:top-20 md:right-24 lg:right-36 w-36 h-36 opacity-80 dark:opacity-75 hidden sm:block">
          <svg viewBox="0 0 160 160" className="w-full h-full fill-none">
            <circle cx="65" cy="65" r="45" stroke="#06B6D4" strokeWidth="2.5" strokeDasharray="3 0" className="animate-pulse" style={{ animationDuration: '4s' }} />
            <circle cx="95" cy="55" r="32" stroke="#FF5252" strokeWidth="2" strokeOpacity="0.85" />
            <circle cx="128" cy="92" r="7.5" fill="#06B6D4" filter="drop-shadow(0 0 8px #22D3EE)" />
          </svg>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          
          {/* KOLOM KIRI: Sapaan & Tombol Aksi Utama */}
          <div className="lg:col-span-4 flex flex-col justify-center order-2 lg:order-1 text-center lg:text-left">
            <div className="space-y-4">
              <span className="text-sm font-medium tracking-wider uppercase text-slate-500 dark:text-white/50 block">
                {isId ? 'Portofolio Personal' : 'Personal Portfolio'}
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                <span>{heroBio.greeting}</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5252] via-[#FF6B6B] to-[#FF8E53]">
                  {heroBio.name}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-700 dark:text-white/70 font-medium">
                {heroBio.role}
              </p>

              <p className="text-xs sm:text-sm text-slate-500 dark:text-white/50">
                {contactInfo.university}
              </p>

              <div className="pt-2 flex flex-wrap gap-3 justify-center lg:justify-start">
                <a
                  href="#project"
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#FF5252] to-[#FF3366] rounded-full shadow-lg shadow-[#FF5252]/20 hover:shadow-[#FF5252]/40 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  <span>{isId ? 'Lihat Proyek' : 'View Project'}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href={contactInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-white/80 bg-white hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 rounded-full transition-all shadow-sm dark:shadow-none"
                >
                  <MessageSquare className="w-4 h-4 text-[#FF5252]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Tombol pintasan kontak langsung di kiri bawah */}
            <div className="pt-8 lg:pt-12 flex items-center justify-center lg:justify-start gap-4">
              <a
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={isId ? 'Hubungi via WhatsApp' : 'Contact via WhatsApp'}
                className="w-9 h-9 rounded-full bg-white hover:bg-emerald-50 dark:bg-white/5 dark:hover:bg-emerald-500/20 border border-slate-200 dark:border-white/10 hover:border-emerald-500/40 flex items-center justify-center text-slate-600 hover:text-emerald-600 dark:text-white/70 dark:hover:text-emerald-400 transition-all shadow-sm dark:shadow-none"
              >
                <Phone className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                title={isId ? 'Salin Alamat Email' : 'Copy Email Address'}
                className="w-9 h-9 rounded-full bg-white hover:bg-rose-50 dark:bg-white/5 dark:hover:bg-rose-500/20 border border-slate-200 dark:border-white/10 hover:border-[#FF5252]/40 flex items-center justify-center text-slate-600 hover:text-[#FF5252] dark:text-white/70 dark:hover:text-[#FF5252] transition-all relative shadow-sm dark:shadow-none cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                {copiedEmail && (
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] bg-slate-900 text-white px-2 py-0.5 rounded border border-white/20 whitespace-nowrap">
                    {isId ? 'Disalin!' : 'Copied!'}
                  </span>
                )}
              </button>

              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactInfo.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                title={isId ? 'Buka di Gmail Web' : 'Open in Gmail Web'}
                className="w-9 h-9 rounded-full bg-white hover:bg-cyan-50 dark:bg-white/5 dark:hover:bg-cyan-500/20 border border-slate-200 dark:border-white/10 hover:border-cyan-400/40 flex items-center justify-center text-slate-600 hover:text-cyan-600 dark:text-white/70 dark:hover:text-cyan-400 transition-all shadow-sm dark:shadow-none"
              >
                <ExternalLink className="w-4 h-4" />
              </a>

              <span className="text-xs text-slate-400 dark:text-white/30 pl-1 hidden sm:inline">
                {contactInfo.phoneWhatsapp}
              </span>
            </div>
          </div>

          {/* KOLOM TENGAH: Foto Profil */}
          <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
            <div className="relative group w-64 sm:w-72 md:w-80 aspect-[3/4] max-w-full">
              {/* Pendaran lampu latar halus */}
              <div className="absolute inset-0 -m-3 bg-gradient-to-b from-[#FF5252]/15 via-transparent to-cyan-500/15 rounded-2xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity" />

              {/* Wadah foto dengan bingkai halus */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-[#0F1016] shadow-xl dark:shadow-2xl">
                <img
                  src={heroBio.defaultHeroImage}
                  alt={isId ? 'Foto Profil Fajar Nur Kaviyar' : 'Profile Photo of Fajar Nur Kaviyar'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top filter brightness-95 contrast-105 transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradasi pudar halus di bawah */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 via-transparent dark:from-[#0B0C10] dark:via-[#0B0C10]/60 to-transparent pointer-events-none" />
              </div>

              {/* Label nama di bagian bawah foto */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white/95 dark:bg-[#12141C]/90 backdrop-blur-md border border-slate-200 dark:border-white/10 px-3.5 py-1 rounded-full text-center whitespace-nowrap shadow-lg">
                <span className="text-xs font-medium text-slate-800 dark:text-white/90">Fajar Nur Kaviyar</span>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: Ringkasan Biodata & Unduh CV */}
          <div className="lg:col-span-4 flex flex-col justify-center order-3 text-center lg:text-left space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5252]">
                {isId ? 'Profil & Latar Belakang' : 'Profile & Background'}
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-1">
                {heroBio.locationBadge}
              </h2>
              <p className="text-xs sm:text-sm text-cyan-700 dark:text-cyan-400 font-medium mt-0.5">
                {isId ? 'Alumni SMK Farmasi Majenang • Mahasiswa UNIKMA' : 'SMK Farmasi Majenang Alumni • UNIKMA Student'}
              </p>
            </div>

            <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed">
              {heroBio.shortSummary}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={onOpenCV}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-white/90 hover:text-[#FF5252] transition-colors py-1 cursor-pointer"
              >
                <span className="underline underline-offset-4 decoration-slate-300 dark:decoration-white/30 group-hover:decoration-[#FF5252]">
                  {isId ? 'Buka & Unduh CV Lengkap' : 'Open & Download Full CV'}
                </span>
                <span className="text-base group-hover:translate-y-0.5 transition-transform">&darr;</span>
              </button>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-white/5 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-slate-500 dark:text-white/45">
              <span>{isId ? 'Sistem Informasi' : 'Information Systems'}</span>
              <span>&bull;</span>
              <span>{isId ? 'Aplikasi Desktop' : 'Desktop Applications'}</span>
              <span>&bull;</span>
              <span>{isId ? 'Basis Data Relasional' : 'Relational Databases'}</span>
            </div>
          </div>

        </div>
      </div>

      {/* Tombol mengambang "KIRIM PESAN" di pojok kanan bawah */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          type="button"
          onClick={onOpenChat}
          className="group flex items-center gap-2.5 px-4 py-2 bg-white/95 hover:bg-slate-50 dark:bg-[#141722]/90 dark:hover:bg-[#1C2030] backdrop-blur-md border border-slate-200 dark:border-white/10 hover:border-[#FF5252]/40 rounded-full shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
          title={isId ? 'Kirim Pesan WhatsApp Langsung ke Fajar' : 'Send Direct WhatsApp Message to Fajar'}
        >
          <span className="text-xs font-bold tracking-wider uppercase text-slate-800 dark:text-white/90 group-hover:text-[#FF5252] dark:group-hover:text-white">
            {isId ? 'Kirim Pesan' : 'Send Message'}
          </span>
          <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#FF5252] to-[#FF3366] flex items-center justify-center text-white text-xs shadow-sm">
            <MessageSquare className="w-3.5 h-3.5" />
          </span>
        </button>
      </div>
    </section>
  );
}
