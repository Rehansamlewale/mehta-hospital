import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Stethoscope } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionHeader from '../components/SectionHeader';
import IconMapper from '../components/IconMapper';
import SpecialtyDrawer from '../components/SpecialtyDrawer';
import { getSpecialties, getSpecialtyCategories } from '../data/specialties';
import { useLanguage } from '../context/LanguageContext';

export default function Specialties({ onBookClick }) {
  const { lang, t } = useLanguage();
  const specialties = getSpecialties(lang);
  const categories = getSpecialtyCategories(lang);

  const [search, setSearch] = useState('');
  const [categoryKey, setCategoryKey] = useState('All');
  const [activeSpecId, setActiveSpecId] = useState(null);

  const activeSpecialty = specialties.find((s) => s.id === activeSpecId) || null;

  const filtered = useMemo(() => {
    return specialties.filter((item) => {
      const matchesCat = categoryKey === 'All' || item.categoryKey === categoryKey;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.treatments.some((tr) => tr.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [specialties, search, categoryKey]);

  return (
    <PageTransition>
      <section className="medical-gradient-wash py-8 sm:py-16 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            badge={t('specialtiesPage.badge')}
            title={t('specialtiesPage.title')}
            subtitle={t('specialtiesPage.subtitle')}
          />

          {/* Search & Category Filter Controls */}
          <div className="mt-6 sm:mt-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4 rounded-2xl bg-white p-3 sm:p-4 shadow-card border border-slate-100">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('specialtiesPage.searchPlaceholder')}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-9 pr-3.5 py-2 sm:py-2.5 text-xs sm:text-sm focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-100"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {categories.map((cat) => {
                const active = categoryKey === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setCategoryKey(cat.key)}
                    className={`relative rounded-xl px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-sm font-semibold transition-colors ${
                      active ? 'text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="specialty-cat-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-navy-800 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-slate-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {filtered.length === 0 ? (
            <div className="rounded-3xl bg-white p-10 sm:p-12 text-center shadow-card border border-slate-100">
              <Stethoscope className="mx-auto h-10 w-10 text-slate-300" />
              <h3 className="mt-3 font-heading text-base sm:text-lg font-bold text-navy-800">
                {t('specialtiesPage.emptyTitle')}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                {t('specialtiesPage.emptySub')}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filtered.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.28, delay: (idx % 3) * 0.04 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setActiveSpecId(item.id)}
                  className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-card border border-slate-100 hover:border-royal-200 hover:shadow-soft transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-navy-50">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-navy-900/10 to-transparent" />
                      <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3">
                        <span className="rounded-full bg-white/95 backdrop-blur px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-bold text-navy-800 shadow-sm">
                          {item.category}
                        </span>
                      </div>
                      <div className="absolute bottom-2.5 left-3.5 sm:bottom-3 sm:left-4 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-white/95 text-royal-600 shadow-md group-hover:bg-royal-600 group-hover:text-white transition-colors">
                        <IconMapper name={item.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                    </div>

                    <div className="p-4 pb-1.5 sm:p-6 sm:pb-2">
                      <h3 className="font-heading text-[15px] sm:text-lg font-bold text-navy-800 group-hover:text-royal-600 transition-colors">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 sm:mt-2 text-[12.5px] sm:text-sm text-slate-600 leading-relaxed">
                        {item.tagline}
                      </p>

                      <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5">
                        {item.treatments.slice(0, 2).map((tr) => (
                          <span
                            key={tr}
                            className="rounded-lg bg-slate-50 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10.5px] sm:text-[11px] font-medium text-slate-600 border border-slate-100"
                          >
                            {tr}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mx-4 mb-4 mt-3 pt-3 sm:mx-6 sm:mb-6 sm:mt-4 sm:pt-4 border-t border-slate-100 flex items-center justify-between text-[11.5px] sm:text-xs font-bold text-royal-600">
                    <span>{t('specialtiesPage.viewBook')}</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <SpecialtyDrawer
        specialty={activeSpecialty}
        onClose={() => setActiveSpecId(null)}
        onBook={(opts) => onBookClick(opts)}
      />
    </PageTransition>
  );
}
