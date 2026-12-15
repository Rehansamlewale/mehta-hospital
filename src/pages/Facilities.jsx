import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarCheck, Phone, CheckCircle2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SmoothImage from '../components/SmoothImage';
import SectionHeader from '../components/SectionHeader';
import IconMapper from '../components/IconMapper';
import { getFacilityTabs } from '../data/facilities';
import { getHospitalInfo } from '../data/hospitalInfo';
import { useLanguage } from '../context/LanguageContext';

export default function Facilities({ onBookClick }) {
  const { lang, t } = useLanguage();
  const facilityTabs = getFacilityTabs(lang);
  const hospitalInfo = getHospitalInfo(lang);

  const [activeTabId, setActiveTabId] = useState(facilityTabs[0].id);
  const currentTab = facilityTabs.find((tab) => tab.id === activeTabId) || facilityTabs[0];

  return (
    <PageTransition>
      <section className="medical-gradient-wash py-8 sm:py-16 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            badge={t('facilitiesPage.badge')}
            title={t('facilitiesPage.title')}
            subtitle={t('facilitiesPage.subtitle')}
          />

          {/* Interactive Tab Switcher */}
          <div className="mt-6 sm:mt-10 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {facilityTabs.map((tab) => {
              const active = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`relative inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 text-[11px] sm:text-sm font-semibold transition-colors ${
                    active
                      ? 'text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-royal-300 hover:text-navy-800'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="facilities-tab-pill"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                      className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-navy-800 to-royal-600 shadow-glow"
                    />
                  )}
                  <IconMapper name={tab.icon} className="relative z-10 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span className="relative z-10 sm:hidden">{tab.shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-slate-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentTab.id}-${lang}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="space-y-6 sm:space-y-10"
            >
              {/* Tab Overview Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-8 shadow-soft border border-slate-100">
                <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10.5px] sm:text-xs font-bold text-teal-700">
                    <IconMapper name={currentTab.icon} className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    {currentTab.label}
                  </span>
                  <h2 className="font-heading text-xl sm:text-3xl font-extrabold text-navy-800">
                    {currentTab.headline}
                  </h2>
                  <p className="text-[13px] sm:text-base text-slate-600 leading-relaxed">
                    {currentTab.description}
                  </p>
                  <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                    <button
                      type="button"
                      onClick={() => onBookClick()}
                      className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-gradient-to-r from-navy-800 to-royal-600 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-glow"
                    >
                      <CalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      {t('facilitiesPage.bookSlot')}
                    </button>
                    <a
                      href={`tel:${hospitalInfo.phones.emergencyRaw}`}
                      className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border border-emergency-200 bg-emergency-50 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold text-emergency-600 hover:bg-emergency-600 hover:text-white transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      {hospitalInfo.phones.emergency}
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-card bg-slate-50">
                    <SmoothImage
                      src={currentTab.image}
                      alt={currentTab.label}
                      eager
                      className="h-48 sm:h-72 w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {currentTab.highlights.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="rounded-2xl bg-white p-4 sm:p-6 shadow-card border border-slate-100 hover:border-royal-200 transition-all"
                  >
                    <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-royal-50 text-royal-600">
                      <IconMapper name={item.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <h3 className="mt-3 sm:mt-4 font-heading text-[15px] sm:text-lg font-bold text-navy-800">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-[12.5px] sm:text-sm text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                    <div className="mt-3 sm:mt-4 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-teal-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {t('facilitiesPage.availableInHouse')}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </PageTransition>
  );
}
