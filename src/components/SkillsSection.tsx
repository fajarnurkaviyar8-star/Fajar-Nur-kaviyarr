import { Code2, Database, Server, Laptop, Globe, FileText } from 'lucide-react';
import { getPortfolioData } from '../data/portfolioData';
import { useAppSettings } from '../context/AppSettingsContext';

export function SkillsSection() {
  const { language } = useAppSettings();
  const { skillsData } = getPortfolioData(language);
  const isId = language === 'id';

  const getCategoryLabel = (category: string) => {
    if (isId) return category;
    switch (category) {
      case 'Bahasa & Basis Data':
        return 'Languages & Databases';
      case 'Alat Pengembangan':
        return 'Development Tools';
      case 'Perkantoran & Produktivitas':
        return 'Office & Productivity';
      default:
        return category;
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#FF5252]" />;
      case 'Database':
        return <Database className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />;
      case 'Server':
        return <Server className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'Laptop':
        return <Laptop className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-sky-600 dark:text-sky-400" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      default:
        return <Code2 className="w-5 h-5 text-slate-800 dark:text-white" />;
    }
  };

  return (
    <section id="skills" className="py-20 border-t border-slate-200 dark:border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Judul Bagian */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5252] block mb-2">
            {isId ? 'Kompetensi Nyata' : 'Real Competencies'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Keterampilan Teknis & Perangkat Lunak' : 'Technical & Software Skills'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-white/60 mt-3 leading-relaxed">
            {isId
              ? 'Daftar keterampilan dan perangkat lunak yang dikuasai secara riil dan objektif, tanpa penilaian persentase fiktif, disajikan dengan deskripsi kapabilitas praktis.'
              : 'An objective list of technical and software skills mastered in practice, without arbitrary percentage bars, presented with clear capability descriptions.'}
          </p>
        </div>

        {/* Kisi Kartu Keterampilan */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillsData.map((skill, index) => {
            const lowerName = skill.name.toLowerCase();
            const isBasic = lowerName.includes('dasar') || lowerName.includes('basic');

            return (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-white dark:bg-[#0F1118] border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 shadow-sm dark:shadow-none transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  {/* Baris atas kartu */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                      {getIcon(skill.iconName)}
                    </div>
                    
                    <span className="text-[11px] text-slate-400 dark:text-white/40 tracking-wider">
                      {getCategoryLabel(skill.category)}
                    </span>
                  </div>

                  {/* Judul Keterampilan */}
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#FF5252] transition-colors">
                    {skill.name}
                  </h3>

                  {/* Deskripsi Kapabilitas */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-white/70 leading-relaxed">
                    {skill.levelDescription}
                  </p>
                </div>

                {/* Status Penguasaan Bawah */}
                <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
                  {isBasic ? (
                    <span className="text-amber-600 dark:text-amber-300/90 font-medium text-[11px]">
                      &bull; {isId ? 'Tingkat Dasar (Fondasi)' : 'Basic Level (Foundation)'}
                    </span>
                  ) : (
                    <span className="text-emerald-600 dark:text-emerald-400/90 font-medium text-[11px]">
                      &bull; {isId ? 'Penggunaan Praktis' : 'Practical Application'}
                    </span>
                  )}
                  <span className="text-slate-400 dark:text-white/30 text-[11px]">
                    {isId ? 'Kompetensi Nyata' : 'Verified Skill'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Catatan Transparansi */}
        <div className="mt-8 p-4 rounded-xl bg-white/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 text-xs text-slate-500 dark:text-white/50 text-center max-w-2xl mx-auto">
          {isId
            ? 'Seluruh keterampilan di atas disajikan sesuai dengan penggunaan riil dalam kegiatan akademik di Universitas Komputama Majenang (UNIKMA) serta proyek aplikasi yang telah diselesaikan.'
            : 'All skills listed above reflect real academic usage at Universitas Komputama Majenang (UNIKMA) and completed application projects.'}
        </div>

      </div>
    </section>
  );
}
