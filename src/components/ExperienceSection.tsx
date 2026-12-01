import { CheckCircle2, Building2, Layers, Sparkles } from 'lucide-react';
import { getPortfolioData } from '../data/portfolioData';
import { useAppSettings } from '../context/AppSettingsContext';

export function ExperienceSection() {
  const { language } = useAppSettings();
  const { experienceList } = getPortfolioData(language);
  const exp = experienceList[0];
  const isId = language === 'id';

  return (
    <section id="experience" className="py-20 border-t border-slate-200 dark:border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Judul Bagian */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5252] block mb-2">
            {isId ? 'Pengalaman Riil' : 'Real Experience'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Praktik Kerja Lapangan (PKL)' : 'Field Work Practice (Internship / PKL)'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-white/60 mt-3 leading-relaxed">
            {isId
              ? 'Pengalaman nyata di industri periklanan dan percetakan yang membentuk kedisiplinan kerja, ketelitian teknis, dan pemahaman alur produksi media promosi secara langsung.'
              : 'Hands-on experience in the advertising and printing industry that shaped work discipline, technical precision, and direct understanding of promotional media production workflows.'}
          </p>
        </div>

        {/* Kartu Showcase Pengalaman Tunggal PKL */}
        <div className="rounded-3xl bg-white dark:bg-[#0F1118] border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/15 overflow-hidden shadow-lg dark:shadow-2xl transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            
            {/* Sisi Kiri: Foto Dokumentasi PKL */}
            <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[280px] lg:min-h-full overflow-hidden bg-slate-200 dark:bg-[#181B26]">
              <img
                src={exp.imageSrc}
                alt={exp.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-95 hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none lg:bg-gradient-to-r lg:from-transparent lg:to-black/40 dark:lg:to-[#0F1118]/80" />

              {/* Lencana Jenis Pengalaman */}
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-black/75 backdrop-blur-md border border-white/15 shadow-md">
                  <Building2 className="w-3.5 h-3.5 text-[#FF5252]" />
                  <span>{exp.type}</span>
                </span>
              </div>

              {/* Keterangan Lokasi Bawah */}
              <div className="absolute bottom-3 left-4 right-4">
                <span className="text-xs text-white/90 block font-medium drop-shadow-md">
                  {exp.companyOrContext} &bull; {exp.location}
                </span>
              </div>
            </div>

            {/* Sisi Kanan: Uraian Aktivitas & Kompetensi Industri */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-400 mb-1">
                    <Layers className="w-3.5 h-3.5" />
                    <span>
                      {isId ? 'Industri Percetakan & Media Periklanan' : 'Printing & Advertising Media Industry'}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {exp.title} &mdash; {exp.companyOrContext}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-white/50 mt-1">
                    {isId ? 'Wilayah Penugasan:' : 'Placement Area:'} {exp.location}, Cilacap
                  </p>
                </div>

                <p className="text-sm text-slate-600 dark:text-white/75 leading-relaxed">
                  {exp.description}
                </p>

                {/* Daftar Aktivitas Peran Nyata */}
                <div className="pt-2 border-t border-slate-200 dark:border-white/5 space-y-3">
                  <span className="text-xs font-semibold text-slate-400 dark:text-white/40 uppercase tracking-wider block">
                    {isId ? 'Aktivitas & Peran Nyata Selama PKL:' : 'Key Activities & Responsibilities:'}
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {exp.activities.map((act, actIdx) => (
                      <li
                        key={actIdx}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/5 flex items-start gap-2.5 text-xs text-slate-700 dark:text-white/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#FF5252] shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tag Keterampilan yang Dilatih */}
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-white/70 border border-slate-200 dark:border-white/5">
                    {isId ? 'Finishing Spanduk / Banner' : 'Banner Finishing'}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-white/70 border border-slate-200 dark:border-white/5">
                    {isId ? 'Finishing Stiker Promosi' : 'Promotional Sticker Finishing'}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-white/70 border border-slate-200 dark:border-white/5">
                    {isId ? 'Desain Spanduk CorelDRAW' : 'CorelDRAW Banner Design'}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-white/70 border border-slate-200 dark:border-white/5">
                    {isId ? 'Standar Mutu Percetakan' : 'Print Quality Standards'}
                  </span>
                </div>
              </div>

              {/* Tanda Otentik Footer */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/5 text-[11px] text-slate-400 dark:text-white/40 flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  {isId ? 'Pengalaman Praktik Kerja Lapangan Resmi Terverifikasi' : 'Verified Official Field Work Practice Experience'}
                </span>
                <span>{isId ? 'Alumni SMK Farmasi Majenang' : 'SMK Farmasi Majenang Alumni'}</span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
