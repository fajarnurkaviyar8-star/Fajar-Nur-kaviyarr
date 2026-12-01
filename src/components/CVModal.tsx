import { useState } from 'react';
import { Printer, Download, Check, X, Mail, Phone, MapPin } from 'lucide-react';
import { getPortfolioData } from '../data/portfolioData';
import { useAppSettings } from '../context/AppSettingsContext';
import { downloadCVAsPdf } from '../utils/generateCVPdf';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CVModal({ isOpen, onClose }: CVModalProps) {
  const { language } = useAppSettings();
  const { contactInfo, educationList, experienceList, featuredProject, skillsData, hobbiesData } =
    getPortfolioData(language);
  const isId = language === 'id';
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    downloadCVAsPdf(language);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="cv-print-backdrop fixed inset-0 z-50 overflow-y-auto bg-black/75 dark:bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6">
      
      {/* Wadah Modal */}
      <div className="cv-print-modal relative w-full max-w-4xl bg-white dark:bg-[#11131B] border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Bilah Kontrol Atas (Disembunyikan saat dicetak ke kertas) */}
        <div className="no-print p-4 bg-slate-50 dark:bg-[#181B26] border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5252]"></span>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
              {isId ? 'Daftar Riwayat Hidup (CV)' : 'Curriculum Vitae (CV)'} &mdash; {contactInfo.name}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Tombol Unduh File PDF Langsung */}
            <button
              type="button"
              onClick={handleDownloadPdf}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white rounded-lg shadow-md transition-all cursor-pointer ${
                downloaded
                  ? 'bg-emerald-600'
                  : 'bg-gradient-to-r from-[#FF5252] to-[#FF3366] hover:brightness-110 active:scale-95'
              }`}
              title={isId ? 'Unduh langsung file PDF CV Anda' : 'Directly download your CV as a PDF file'}
            >
              {downloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
              <span>
                {downloaded
                  ? isId
                    ? 'PDF Terunduh!'
                    : 'PDF Downloaded!'
                  : isId
                  ? 'Unduh PDF'
                  : 'Download PDF'}
              </span>
            </button>

            {/* Tombol Cetak Standar A4 */}
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-white bg-white hover:bg-slate-100 dark:bg-white/10 dark:hover:bg-white/15 border border-slate-300 dark:border-white/15 rounded-lg transition-all cursor-pointer"
              title={isId ? 'Cetak CV sesuai standar kertas A4' : 'Print CV in standard A4 format'}
            >
              <Printer className="w-3.5 h-3.5 text-[#FF5252]" />
              <span>{isId ? 'Cetak' : 'Print'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-500 hover:text-slate-900 dark:text-white/60 dark:hover:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 transition-colors cursor-pointer"
              title={isId ? 'Tutup formulir CV' : 'Close CV view'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Konten CV Siap Cetak */}
        <div className="cv-print-body overflow-y-auto p-6 sm:p-10 text-slate-800 dark:text-white/90 space-y-7 bg-white dark:bg-[#0D0F15] print:bg-white print:text-black print:p-0">
          
          {/* Kepala Dokumen CV */}
          <div className="border-b border-slate-200 dark:border-white/10 print:border-black/25 pb-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white print:text-black">
                  {contactInfo.name}
                </h1>
                <p className="text-sm font-semibold text-[#FF5252] print:text-neutral-800 mt-1">
                  {isId ? 'Mahasiswa Sistem Informasi' : 'Information Systems Student'} &bull; {contactInfo.university}
                </p>
              </div>

              {/* Data Kontak */}
              <div className="text-xs space-y-1 text-slate-600 dark:text-white/70 print:text-neutral-800">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#FF5252] print:text-black" />
                  <span>{contactInfo.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 print:text-black" />
                  <span>{contactInfo.phoneWhatsapp}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 print:text-black" />
                  <span>{contactInfo.locationGeneral}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 1. Profil Singkat */}
          <div className="space-y-2 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF5252] print:text-black border-b border-slate-200 dark:border-white/10 print:border-black/25 pb-1">
              {isId ? 'Ringkasan Profil' : 'Profile Summary'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-white/80 print:text-neutral-800 leading-relaxed">
              {isId
                ? 'Mahasiswa aktif Program Studi Sistem Informasi di Universitas Komputama Majenang (UNIKMA) dengan latar belakang kejuruan dari SMK Farmasi Majenang. Memiliki ketertarikan tinggi pada pemrograman desktop, struktur basis data relasional, dan pengembangan sistem otomasi. Memiliki pengalaman kerja nyata dalam industri percetakan dan media periklanan melalui Praktik Kerja Lapangan (PKL) di CV. Mulya Mediatama Advertising yang menanamkan kedisiplinan kerja, ketelitian teknis, etos kerja tinggi, dan kerja sama tim.'
                : 'Active Information Systems undergraduate student at Universitas Komputama Majenang (UNIKMA) with a vocational background from SMK Farmasi Majenang. Passionate about desktop programming, relational database design, and automation system development. Possesses real industry experience in printing and advertising media through Field Work Practice (PKL) at CV. Mulya Mediatama Advertising, instilling strong work discipline, technical precision, work ethic, and teamwork.'}
            </p>
          </div>

          {/* 2. Riwayat Pendidikan */}
          <div className="space-y-3 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF5252] print:text-black border-b border-slate-200 dark:border-white/10 print:border-black/25 pb-1">
              {isId ? 'Riwayat Pendidikan' : 'Education History'}
            </h2>
            <div className="space-y-3">
              {educationList.map((edu, idx) => (
                <div key={idx} className="space-y-1 break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 dark:text-white print:text-black text-sm">{edu.institution}</span>
                    <span className="text-slate-500 dark:text-white/50 print:text-neutral-600">{edu.period} &bull; {edu.location}</span>
                  </div>
                  <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 print:text-neutral-800">{edu.degreeOrMajor}</p>
                  <p className="text-xs text-slate-600 dark:text-white/70 print:text-neutral-700 leading-relaxed">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Pengalaman Kerja (PKL) */}
          <div className="space-y-3 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF5252] print:text-black border-b border-slate-200 dark:border-white/10 print:border-black/25 pb-1">
              {isId ? 'Pengalaman Kerja & Praktik Lapangan' : 'Work & Field Practice Experience'}
            </h2>
            <div className="space-y-4">
              {experienceList.map((exp) => (
                <div key={exp.id} className="space-y-1.5 break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 dark:text-white print:text-black text-sm">{exp.companyOrContext}</span>
                    <span className="text-slate-500 dark:text-white/50 print:text-neutral-600">{exp.location}</span>
                  </div>
                  <p className="text-xs font-semibold text-[#FF5252] print:text-neutral-800">{exp.title} ({exp.type})</p>
                  <p className="text-xs text-slate-600 dark:text-white/70 print:text-neutral-700 leading-relaxed">{exp.description}</p>
                  <ul className="list-disc list-inside text-xs text-slate-600 dark:text-white/70 print:text-neutral-700 space-y-0.5 pt-1">
                    {exp.activities.map((act, aIdx) => (
                      <li key={aIdx}>{act}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Proyek yang Pernah Dibuat */}
          <div className="space-y-3 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF5252] print:text-black border-b border-slate-200 dark:border-white/10 print:border-black/25 pb-1">
              {isId ? 'Proyek Sistem Informasi' : 'Information Systems Project'}
            </h2>
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs">
                <span className="font-bold text-slate-900 dark:text-white print:text-black text-sm">{featuredProject.title}</span>
                <span className="text-slate-500 dark:text-white/50 print:text-neutral-600">{featuredProject.period}</span>
              </div>
              <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400 print:text-neutral-800">
                {isId ? 'Teknologi:' : 'Technologies:'} Visual Studio 2012, Visual Basic .NET (VB.NET), Microsoft Access 2013
              </p>
              <p className="text-xs text-slate-600 dark:text-white/70 print:text-neutral-700 leading-relaxed">
                {featuredProject.description}
              </p>
              <div className="pt-1">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-white/50 print:text-neutral-600 block mb-1">
                  {isId ? 'Fitur Utama:' : 'Key Features:'}
                </span>
                <ul className="list-disc list-inside text-xs text-slate-600 dark:text-white/70 print:text-neutral-700 space-y-0.5">
                  {featuredProject.features.map((f, fIdx) => (
                    <li key={fIdx}>
                      <strong>{f.title}:</strong> {f.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 5. Keterampilan Teknis */}
          <div className="space-y-3 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF5252] print:text-black border-b border-slate-200 dark:border-white/10 print:border-black/25 pb-1">
              {isId ? 'Keterampilan Teknis' : 'Technical Skills'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {skillsData.map((s, idx) => (
                <div key={idx} className="p-2.5 rounded bg-slate-50 dark:bg-white/[0.03] print:bg-neutral-100 border border-slate-200 dark:border-white/5 print:border-neutral-300">
                  <span className="font-bold text-slate-900 dark:text-white print:text-black block">{s.name}</span>
                  <span className="text-slate-600 dark:text-white/60 print:text-neutral-700 text-[11px]">{s.levelDescription}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Minat & Hobi */}
          <div className="space-y-2 break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#FF5252] print:text-black border-b border-slate-200 dark:border-white/10 print:border-black/25 pb-1">
              {isId ? 'Minat & Hobi' : 'Interests & Hobbies'}
            </h2>
            <div className="space-y-1 text-xs text-slate-700 dark:text-white/75 print:text-neutral-800">
              {hobbiesData.map((h, idx) => (
                <div key={idx}>
                  <strong>{h.title}:</strong> {h.description}
                </div>
              ))}
            </div>
          </div>

          {/* Catatan Petunjuk */}
          <div className="no-print pt-4 text-center text-xs text-slate-400 dark:text-white/40">
            {isId ? (
              <>
                Klik tombol <strong className="text-slate-800 dark:text-white">Unduh PDF</strong> untuk mengunduh file PDF secara langsung, atau klik <strong className="text-slate-800 dark:text-white">Cetak</strong> untuk mencetak dokumen CV sesuai standar kertas A4.
              </>
            ) : (
              <>
                Click <strong className="text-slate-800 dark:text-white">Download PDF</strong> to save your CV file directly, or click <strong className="text-slate-800 dark:text-white">Print</strong> to print in standard A4 format.
              </>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
