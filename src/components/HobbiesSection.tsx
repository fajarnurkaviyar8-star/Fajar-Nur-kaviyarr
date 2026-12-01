import { Activity, Cpu, TrendingUp } from 'lucide-react';
import { getPortfolioData } from '../data/portfolioData';
import { useAppSettings } from '../context/AppSettingsContext';

export function HobbiesSection() {
  const { language } = useAppSettings();
  const { hobbiesData } = getPortfolioData(language);
  const isId = language === 'id';

  const getHobbyIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity':
        return <Activity className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-[#FF5252]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />;
      default:
        return <Activity className="w-6 h-6 text-slate-800 dark:text-white" />;
    }
  };

  return (
    <section id="hobbies" className="py-20 border-t border-slate-200 dark:border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5252] block mb-2">
            {isId ? 'Aktivitas & Ketertarikan' : 'Activities & Interests'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Minat & Hobi Personal' : 'Personal Interests & Hobbies'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-white/60 mt-3 leading-relaxed">
            {isId
              ? 'Keseimbangan antara kebugaran fisik, eksplorasi dunia rekayasa perangkat lunak, dan literasi finansial sebagai sarana pertumbuhan diri berkelanjutan.'
              : 'Balancing physical fitness, exploring software engineering, and personal financial literacy for continuous self-growth.'}
          </p>
        </div>

        {/* 3 Columns Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hobbiesData.map((hobby, index) => (
            <div
              key={index}
              className="p-7 rounded-2xl bg-white dark:bg-[#0F1118] border border-slate-200 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 shadow-sm dark:shadow-none transition-all duration-300 flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getHobbyIcon(hobby.iconName)}
                  </div>
                  <span className="text-xs text-slate-400 dark:text-white/40 font-medium">
                    {hobby.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#FF5252] transition-colors">
                    {hobby.title}
                  </h3>
                  <p className="text-xs text-cyan-700 dark:text-cyan-400 font-medium mt-0.5">
                    {hobby.subtitle}
                  </p>
                </div>

                <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed">
                  {hobby.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs text-slate-400 dark:text-white/40">
                <span>{isId ? 'Pengembangan Diri' : 'Personal Growth'}</span>
                <span>&bull;</span>
                <span>{isId ? 'Aktivitas Positif' : 'Positive Habit'}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
