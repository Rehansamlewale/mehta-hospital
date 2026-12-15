import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  HeartHandshake,
  Target,
  CheckCircle2,
  BedDouble,
  Wind,
  UserCheck,
  CalendarCheck,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SmoothImage from '../components/SmoothImage';
import SectionHeader from '../components/SectionHeader';
import { getHospitalInfo } from '../data/hospitalInfo';
import { useLanguage } from '../context/LanguageContext';

export default function About({ onBookClick }) {
  const { lang, t } = useLanguage();
  const hospitalInfo = getHospitalInfo(lang);
  const nabhPoints = t('about.nabhPoints');
  const infraItems = t('about.infraItems');
  const infraIcons = [BedDouble, Wind, UserCheck];

  return (
    <PageTransition>
      {/* Page Hero */}
      <section className="medical-gradient-wash py-8 sm:py-20 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full gold-shimmer-badge px-3 py-1 text-[10.5px] sm:text-xs font-bold text-navy-800 shadow-sm">
                <Award className="h-3.5 w-3.5 text-gold-600" />
                {t('about.badge')}
              </span>
              <h1 className="font-heading text-[24px] leading-snug sm:text-4xl lg:text-5xl font-extrabold text-navy-800 sm:leading-tight">
                {t('about.title')}
              </h1>
              <p className="text-[13px] sm:text-base text-slate-600 leading-relaxed">
                {t('about.descPrefix')} <strong>{hospitalInfo.name}</strong> {t('about.descAnd')}{' '}
                <strong>{hospitalInfo.subBrand}</strong> {t('about.descSuffix')}
              </p>
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 sm:gap-3 pt-1">
                <div className="rounded-xl sm:rounded-2xl bg-white px-3 py-2.5 sm:px-4 sm:py-3 shadow-card border border-slate-100">
                  <p className="font-heading text-base sm:text-xl font-extrabold text-navy-800">
                    {hospitalInfo.patientsTreated}
                  </p>
                  <p className="text-[10px] sm:text-xs text-slate-500">{t('about.statPatients')}</p>
                </div>
                <div className="rounded-xl sm:rounded-2xl bg-white px-3 py-2.5 sm:px-4 sm:py-3 shadow-card border border-slate-100">
                  <p className="font-heading text-base sm:text-xl font-extrabold text-teal-600">
                    NABH
                  </p>
                  <p className="text-[10px] sm:text-xs text-slate-500">{t('about.statNabh')}</p>
                </div>
                <div className="rounded-xl sm:rounded-2xl bg-white px-3 py-2.5 sm:px-4 sm:py-3 shadow-card border border-slate-100">
                  <p className="font-heading text-base sm:text-xl font-extrabold text-royal-600">
                    {t('brand.icu22')}
                  </p>
                  <p className="text-[10px] sm:text-xs text-slate-500">{t('about.statIcu')}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white p-2 sm:p-2.5 shadow-soft border border-slate-100">
                <SmoothImage
                  src="/images/hospital-lobby.jpg"
                  alt={hospitalInfo.name}
                  eager
                  className="h-56 sm:h-[390px] w-full rounded-xl sm:rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & NABH Quality */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            badge={t('about.purposeBadge')}
            title={t('about.purposeTitle')}
            subtitle={t('about.purposeSub')}
          />

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-slate-50 p-5 sm:p-7 border border-slate-100"
            >
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-royal-600 text-white">
                <Target className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <h3 className="mt-4 font-heading text-lg sm:text-xl font-bold text-navy-800">
                {t('about.visionTitle')}
              </h3>
              <p className="mt-2 text-[13px] sm:text-sm text-slate-600 leading-relaxed">
                {t('about.visionDesc')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="rounded-2xl bg-slate-50 p-5 sm:p-7 border border-slate-100"
            >
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-teal-600 text-white">
                <HeartHandshake className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <h3 className="mt-4 font-heading text-lg sm:text-xl font-bold text-navy-800">
                {t('about.missionTitle')}
              </h3>
              <p className="mt-2 text-[13px] sm:text-sm text-slate-600 leading-relaxed">
                {t('about.missionDesc')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="rounded-2xl bg-navy-800 p-5 sm:p-7 text-white shadow-soft"
            >
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-white/15 text-teal-300">
                <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <h3 className="mt-4 font-heading text-lg sm:text-xl font-bold">
                {t('about.nabhTitle')}
              </h3>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-200">
                {Array.isArray(nabhPoints) &&
                  nabhPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-teal-300 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Infrastructure & ICU Highlights */}
      <section className="py-12 sm:py-16 bg-slate-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-3 py-1 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-royal-600">
                {t('about.infraBadge')}
              </span>
              <h2 className="font-heading text-[22px] sm:text-3xl font-extrabold text-navy-800">
                {t('about.infraTitle')}
              </h2>
              <p className="text-[13px] sm:text-base text-slate-600 leading-relaxed">
                {t('about.infraDesc')}
              </p>

              <div className="space-y-3 pt-1">
                {Array.isArray(infraItems) &&
                  infraItems.map((item, idx) => {
                    const Icon = infraIcons[idx] || BedDouble;
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-3.5 rounded-2xl bg-white p-4 shadow-card border border-slate-100"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600 shrink-0">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="font-heading text-[13.5px] sm:text-sm font-bold text-navy-800">
                            {item.title}
                          </h4>
                          <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
              </div>

              <button
                type="button"
                onClick={() => onBookClick()}
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-navy-800 to-royal-600 px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-semibold text-white shadow-glow"
              >
                <CalendarCheck className="h-4 w-4" />
                {t('about.scheduleVisitBtn')}
              </button>
            </div>

            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl bg-white p-2 sm:p-2.5 shadow-soft border border-slate-100">
                <SmoothImage
                  src="/images/42-years-banner.jpg"
                  alt={hospitalInfo.name}
                  className="w-full rounded-xl sm:rounded-2xl object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <SmoothImage
                  src="/images/icu-ward.jpg"
                  alt="ICU Ward"
                  className="h-32 sm:h-40 w-full rounded-xl sm:rounded-2xl object-cover shadow-card"
                />
                <SmoothImage
                  src="/images/hero-hospital.jpg"
                  alt="Hospital Exterior"
                  className="h-32 sm:h-40 w-full rounded-xl sm:rounded-2xl object-cover shadow-card"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
