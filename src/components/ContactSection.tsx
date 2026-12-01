import { useState } from 'react';
import { MessageSquare, Mail, MapPin, Send, Phone, ArrowUpRight } from 'lucide-react';
import { getPortfolioData } from '../data/portfolioData';
import { useAppSettings } from '../context/AppSettingsContext';

export function ContactSection() {
  const [selectedTopic, setSelectedTopic] = useState('umum');
  const [customNote, setCustomNote] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { language } = useAppSettings();
  const { contactInfo } = getPortfolioData(language);
  const isId = language === 'id';

  const getWhatsappUrl = () => {
    let text = isId ? 'Halo Fajar Nur Kaviyar, ' : 'Hello Fajar Nur Kaviyar, ';
    if (selectedTopic === 'proyek') {
      text += isId
        ? 'saya tertarik berdiskusi mengenai proyek sistem informasi / pengembangan aplikasi.'
        : 'I would like to discuss your information systems / application development project.';
    } else if (selectedTopic === 'studi') {
      text += isId
        ? 'saya ingin berdiskusi mengenai studi di UNIKMA atau portofolio Anda.'
        : 'I would like to connect regarding your studies at UNIKMA or your portfolio.';
    } else if (selectedTopic === 'kolaborasi') {
      text += isId
        ? 'saya ingin mengajak kolaborasi atau ada tawaran kegiatan/pekerjaan.'
        : 'I would like to discuss a collaboration or internship/work opportunity.';
    } else {
      text += isId
        ? 'salam kenal! Saya melihat website portofolio Anda.'
        : 'nice to meet you! I just visited your portfolio website.';
    }

    if (customNote.trim()) {
      text += isId
        ? ` Catatan tambahan: ${customNote.trim()}`
        : ` Additional note: ${customNote.trim()}`;
    }

    return `https://wa.me/6287714442352?text=${encodeURIComponent(text)}`;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const topics = isId
    ? [
        { id: 'umum', label: '👋 Salam Kenal & Tanya Jawab' },
        { id: 'proyek', label: '💻 Tanya Proyek Perpustakaan' },
        { id: 'studi', label: '🎓 Perkuliahan UNIKMA / Sistem Informasi' },
        { id: 'kolaborasi', label: '🤝 Tawaran Magang & Kolaborasi' },
      ]
    : [
        { id: 'umum', label: '👋 Say Hello & General Inquiry' },
        { id: 'proyek', label: '💻 Ask About Library Project' },
        { id: 'studi', label: '🎓 UNIKMA Studies / Info Systems' },
        { id: 'kolaborasi', label: '🤝 Internship & Collaboration' },
      ];

  return (
    <section id="contact" className="py-20 border-t border-slate-200 dark:border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Judul Bagian */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5252] block mb-2">
            {isId ? 'Terhubung & Diskusi' : 'Connect & Discuss'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Hubungi Fajar Nur Kaviyar' : 'Contact Fajar Nur Kaviyar'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-white/60 mt-3 leading-relaxed">
            {isId
              ? 'Terbuka untuk diskusi akademik, kesempatan magang, kolaborasi pengembangan perangkat lunak, maupun pertukaran wawasan seputar teknologi.'
              : 'Open for academic discussions, internship opportunities, software development collaborations, and sharing insights about technology.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Kartu Kontak Langsung (Kiri) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Kartu WhatsApp */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0F1118] border border-slate-200 dark:border-white/5 hover:border-emerald-500/40 shadow-sm dark:shadow-none transition-all space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Phone className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  {isId ? 'Respon Cepat' : 'Fast Response'}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {isId ? 'WhatsApp Langsung' : 'Direct WhatsApp'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-white/50 mt-0.5">
                  {isId ? 'Buka percakapan chat WhatsApp tanpa perantara' : 'Start a direct WhatsApp conversation'}
                </p>
                <p className="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-2">
                  {contactInfo.phoneWhatsapp}
                </p>
              </div>

              <a
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-all shadow-md shadow-emerald-900/20"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{isId ? 'Buka Chat WhatsApp' : 'Open WhatsApp Chat'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Kartu Email */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0F1118] border border-slate-200 dark:border-white/5 hover:border-[#FF5252]/40 shadow-sm dark:shadow-none transition-all space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#FF5252]/10 border border-[#FF5252]/20 flex items-center justify-center text-[#FF5252]">
                  <Mail className="w-6 h-6" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-[11px] font-medium text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 px-2.5 py-1 rounded-full border border-slate-200 dark:border-white/10 transition-colors cursor-pointer"
                >
                  {copiedEmail
                    ? isId
                      ? 'Disalin ke Papan Klip!'
                      : 'Copied to Clipboard!'
                    : isId
                    ? 'Salin Email'
                    : 'Copy Email'}
                </button>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {isId ? 'Email Resmi' : 'Official Email'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-white/50 mt-0.5">
                  {isId ? 'Untuk korespondensi formal, tugas, atau kerja sama' : 'For formal correspondence, academic inquiries, or collaboration'}
                </p>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactInfo.email)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm font-mono font-medium text-slate-800 hover:text-[#FF5252] dark:text-white/90 dark:hover:text-[#FF5252] mt-2 truncate underline-offset-4 hover:underline transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>

              <div className="space-y-2">
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactInfo.email)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-white bg-gradient-to-r from-[#FF5252] to-[#FF3366] hover:brightness-110 rounded-xl transition-all shadow-lg shadow-[#FF5252]/20"
                >
                  <Mail className="w-4 h-4" />
                  <span>{isId ? 'Buka di Gmail Web' : 'Open in Gmail Web'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 text-[11px] font-medium text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white bg-slate-50 hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 rounded-lg transition-colors"
                >
                  <span>{isId ? 'Atau Buka Aplikasi Email Bawaan' : 'Or Open Default Email App'}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Kartu Wilayah Domisili */}
            <div className="p-5 rounded-2xl bg-white/80 dark:bg-[#0F1118]/60 border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-none flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <span className="text-slate-400 dark:text-white/40 block">
                  {isId ? 'Wilayah Domisili:' : 'Location:'}
                </span>
                <span className="text-slate-800 dark:text-white/90 font-medium">{contactInfo.locationGeneral}</span>
              </div>
            </div>

          </div>

          {/* Penyusun Pesan Cepat untuk WhatsApp (Kanan) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0F1118] border border-slate-200 dark:border-white/10 space-y-6 shadow-lg dark:shadow-xl">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 block mb-1">
                {isId ? 'Kirim Pesan Terformat' : 'Quick Formatted Message'}
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {isId ? 'Siapkan Pesan WhatsApp Otomatis' : 'Compose Automatic WhatsApp Message'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-white/60 mt-1">
                {isId
                  ? 'Pilih topik pesan yang ingin Anda sampaikan agar Fajar dapat langsung membalas sesuai konteks.'
                  : 'Select a conversation topic so Fajar can respond immediately with full context.'}
              </p>
            </div>

            {/* Pilihan Topik */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-700 dark:text-white/70 block">
                {isId ? 'Topik Percakapan:' : 'Conversation Topic:'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {topics.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTopic(item.id)}
                    className={`p-3 rounded-xl text-xs font-medium text-left border transition-all cursor-pointer ${
                      selectedTopic === item.id
                        ? 'bg-[#FF5252]/10 dark:bg-white/10 border-[#FF5252] text-slate-900 dark:text-white shadow-sm'
                        : 'bg-slate-50 dark:bg-white/[0.02] border-slate-200 dark:border-white/5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-white/60 dark:hover:text-white dark:hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Kotak Catatan Khusus */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-700 dark:text-white/70 block">
                {isId ? 'Pesan atau Catatan Tambahan (Opsional):' : 'Additional Message or Note (Optional):'}
              </label>
              <textarea
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder={
                  isId
                    ? 'Tulis pesan atau pertanyaan spesifik yang ingin disampaikan ke Fajar...'
                    : 'Write a specific message or question you would like to send to Fajar...'
                }
                rows={3}
                className="w-full rounded-xl bg-slate-50 dark:bg-[#0B0C10] border border-slate-200 dark:border-white/10 p-3.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-white/30 focus:outline-none focus:border-[#FF5252] transition-colors resize-none"
              />
            </div>

            {/* Tombol Pemicu WhatsApp */}
            <a
              href={getWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl transition-all shadow-lg shadow-emerald-900/25"
            >
              <Send className="w-4 h-4" />
              <span>{isId ? 'Kirimkan Langsung ke WhatsApp Fajar' : 'Send Directly to Fajar on WhatsApp'}</span>
            </a>

            <div className="text-[11px] text-slate-400 dark:text-white/40 text-center">
              {isId
                ? 'Akan membuka aplikasi WhatsApp resmi pada perangkat Anda dengan pesan yang telah disusun secara rapi.'
                : 'Opens the official WhatsApp application on your device with your pre-formatted message.'}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
