import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Phone,
  CalendarCheck,
  MapPin,
  Clock,
  Ambulance,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Star,
  Activity,
  ScanLine,
  Sparkles,
} from 'lucide-react';
import { getHospitalInfo } from '../data/hospitalInfo';
import { getSpecialties } from '../data/specialties';
import { getDoctors } from '../data/doctors';
import { useLanguage } from '../context/LanguageContext';
import AnimatedCounter from '../components/AnimatedCounter';
import IconMapper from '../components/IconMapper';
import DoctorAvatar from '../components/DoctorAvatar';
import SectionHeader from '../components/SectionHeader';
import SpecialtyDrawer from '../components/SpecialtyDrawer';
import PageTransition from '../components/PageTransition';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const cardSpring = {
  type: 'spring',
  stiffness: 260,
  damping: 22,
};

export default function Home({ onBookClick }) {
  const { lang, t } = useLanguage();
  const hospitalInfo = getHospitalInfo(lang);
  const allSpecialties = getSpecialties(lang);
  const allDoctors = getDoctors(lang);

  const [selectedSpecId, setSelectedSpecId] = useState(null);
  const [ambulanceActive, setAmbulanceActive] = useState(false);

  const selectedSpecialty = allSpecialties.find((s) => s.id === selectedSpecId) || null;
  const featuredSpecialties = allSpecialties.filter((s) => s.featured).slice(0, 6);
  const featuredDoctors = allDoctors.filter((d) => d.isFeatured).slice(0, 3);
  const icuFeatures = t('home.icuFeatures');

  return (
    <PageTransition>
      {/* 1. Split Hero Section */}
      <section className="relative overflow-hidden medical-gradient-wash pt-5 pb-8 sm:pt-12 sm:pb-14">
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -16, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-royal-200/40 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 14, 0], scale: [1, 1.06, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-gold-200/40 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-8 lg:gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-4 sm:space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emergency-50 border border-emergency-200 px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[10.5px] sm:text-xs font-bold text-emergency-600">
                  <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emergency-600 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-emergency-600" />
                  </span>
                  {t('home.heroBadgeEmergency')}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-100 px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[10.5px] sm:text-xs font-bold text-teal-700">
                  <ShieldCheck className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  {t('brand.nabh')}
                </span>
              </div>

              <h1 className="font-heading text-[26px] leading-[1.2] sm:text-4xl lg:text-5xl font-extrabold text-navy-800 sm:leading-[1.14]">
                {t('home.heroTitlePrefix')}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-royal-600 via-teal-600 to-gold-600">
                  {t('home.heroTitleHighlight')}
                </span>{' '}
                {t('home.heroTitleSuffix')}
              </h1>

              <p className="text-[13px] leading-relaxed sm:text-lg text-slate-600 max-w-xl">
                {t('home.heroDesc1')} <strong>{t('home.heroDescIcu')}</strong>,{' '}
                <strong>{t('home.heroDescCt')}</strong>
                {t('home.heroDescMiddle')} <strong>{t('home.heroDescSchemes')}</strong>{' '}
                {t('home.heroDescEnd')}
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-row gap-2.5 sm:gap-3.5 pt-1">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => onBookClick()}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl bg-gradient-to-r from-navy-800 to-royal-600 px-3.5 py-3 sm:px-6 sm:py-4 text-xs sm:text-base font-semibold text-white shadow-glow hover:opacity-95 transition-all"
                >
                  <CalendarCheck className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                  <span>{t('home.bookOpdBtn')}</span>
                </motion.button>

                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={`tel:${hospitalInfo.phones.emergencyRaw}`}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl bg-emergency-600 px-3.5 py-3 sm:px-6 sm:py-4 text-xs sm:text-base font-semibold text-white shadow-lg shadow-emergency-600/20 hover:bg-emergency-700 transition-all"
                >
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                  <span>{t('home.helplineBtn')}</span>
                </motion.a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-1.5 pt-1 sm:pt-2 text-[11px] sm:text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-teal-600" />
                  {t('home.trustTpa')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-teal-600" />
                  {t('home.trustPatients')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-teal-600" />
                  {t('home.trustIntensivist')}
                </span>
              </div>
            </motion.div>

            {/* Right Visual + Integrated Readiness Bar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white p-2 sm:p-2.5 shadow-soft border border-emerald-100/80">
                <img
                  src="/images/hero-hospital.jpg"
                  alt={hospitalInfo.name}
                  className="h-52 sm:h-[430px] w-full rounded-xl sm:rounded-2xl object-cover"
                />
                <div className="absolute inset-x-2 sm:inset-x-2.5 bottom-2 sm:bottom-2.5 h-24 sm:h-36 rounded-b-xl sm:rounded-b-2xl bg-gradient-to-t from-navy-900/80 via-navy-900/30 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 gold-shimmer-badge rounded-xl sm:rounded-2xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 shadow-gold">
                  <p className="text-[9.5px] sm:text-[11px] font-extrabold uppercase tracking-wider text-navy-800">
                    {t('home.years42Title')}
                  </p>
                  <p className="text-[11px] sm:text-xs font-bold text-gold-600">
                    {t('home.years42Sub')}
                  </p>
                </div>

                {/* Integrated Live Readiness Bar */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="mt-2.5 sm:mt-0 sm:absolute sm:bottom-5 sm:left-5 sm:right-5 glass-card rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-soft"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-navy-800 text-gold-400 shrink-0">
                        <Activity className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-royal-700">
                            {t('home.liveCritical')}
                          </p>
                        </div>
                        <p className="font-heading text-xs sm:text-sm font-bold text-navy-800">
                          {t('home.liveIcuText')} •{' '}
                          {ambulanceActive ? t('home.ambulanceActive') : t('home.standbyDispatch')}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAmbulanceActive((prev) => !prev)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-800 px-3 py-2 text-[11px] sm:text-xs font-semibold text-white hover:bg-royal-600 transition-colors shrink-0"
                    >
                      <Ambulance className="h-3.5 w-3.5 text-gold-400" />
                      {t('home.checkTrauma')}
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Quick Info Strip */}
      <section className="relative z-10 mt-2 sm:mt-8 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 rounded-2xl bg-white p-4 sm:p-6 shadow-card border border-slate-100">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-royal-50 text-royal-600 shrink-0">
              <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div>
              <h3 className="font-heading text-[13px] sm:text-sm font-bold text-navy-800">
                {t('home.locTitle')}
              </h3>
              <p className="text-[11.5px] sm:text-sm text-slate-600 mt-0.5">
                {hospitalInfo.address.line1}, {hospitalInfo.address.line2}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 md:border-x md:border-slate-100 md:px-5">
            <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-emergency-50 text-emergency-600 shrink-0">
              <Ambulance className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div>
              <h3 className="font-heading text-[13px] sm:text-sm font-bold text-navy-800">
                {t('home.emergencyTitle')}
              </h3>
              <p className="text-[11.5px] sm:text-sm text-slate-600 mt-0.5">
                {t('home.helplineLabel')}{' '}
                <a
                  href={`tel:${hospitalInfo.phones.emergencyRaw}`}
                  className="font-bold text-emergency-600 hover:underline"
                >
                  {hospitalInfo.phones.emergency}
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 shrink-0">
              <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div>
              <h3 className="font-heading text-[13px] sm:text-sm font-bold text-navy-800">
                {t('home.opdTitle')}
              </h3>
              <p className="text-[11.5px] sm:text-sm text-slate-600 mt-0.5">
                {hospitalInfo.timings.opd}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stats Counter Bar */}
      <section className="py-8 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 rounded-2xl sm:rounded-3xl navy-hero-gradient p-4 sm:p-10 text-white shadow-soft">
            {hospitalInfo.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx}
                className="flex flex-col items-start sm:items-center sm:text-center p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10"
              >
                <div className="mb-2 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-white/15 text-teal-300">
                  <IconMapper name={stat.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="font-heading text-xl sm:text-4xl font-extrabold tracking-tight">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm text-slate-200 font-medium leading-snug">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core Specialties Preview */}
      <section className="py-10 sm:py-16 bg-slate-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            badge={t('home.specBadge')}
            title={t('home.specTitle')}
            subtitle={t('home.specSub')}
          />

          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {featuredSpecialties.map((item, i) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                whileHover={{ y: -6 }}
                transition={cardSpring}
                onClick={() => setSelectedSpecId(item.id)}
                className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-card border border-slate-100 hover:border-royal-200 hover:shadow-soft transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-navy-50">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/55 via-transparent to-transparent" />
                    <span className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 rounded-full bg-white/95 backdrop-blur px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-[11px] font-bold text-navy-800 shadow-sm">
                      {item.category}
                    </span>
                    <div className="absolute bottom-2.5 left-3.5 sm:bottom-3 sm:left-4 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-white/95 text-royal-600 shadow-md group-hover:bg-royal-600 group-hover:text-white transition-colors">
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
                  </div>
                </div>
                <div className="px-4 pb-4 pt-2 sm:px-6 sm:pb-6 sm:pt-3 inline-flex items-center gap-1.5 text-[11.5px] sm:text-xs font-bold text-royal-600">
                  {t('home.exploreTreatments')}{' '}
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 sm:mt-10 text-center">
            <Link
              to="/specialties"
              className="inline-flex items-center gap-2 rounded-xl sm:rounded-2xl bg-navy-800 px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-royal-600 transition-colors shadow-sm"
            >
              {t('home.viewAllSpec')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Critical Care & Diagnostics Spotlight */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-soft border border-slate-100">
                <img
                  src="/images/icu-ward.jpg"
                  alt={t('home.icuTitle')}
                  className="h-64 sm:h-[420px] w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 glass-card rounded-xl sm:rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10.5px] sm:text-xs font-bold text-teal-700 uppercase">
                      {t('home.icuCardLabel')}
                    </p>
                    <p className="font-heading text-xs sm:text-sm font-bold text-navy-800">
                      {t('home.icuCardTitle')}
                    </p>
                  </div>
                  <ScanLine className="h-5 w-5 sm:h-6 sm:w-6 text-royal-600 shrink-0" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-4 sm:space-y-5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-teal-700">
                {t('home.icuBadge')}
              </span>
              <h2 className="font-heading text-[22px] leading-snug sm:text-3xl lg:text-4xl font-extrabold text-navy-800 sm:leading-tight">
                {t('home.icuTitle')}
              </h2>
              <p className="text-[13px] sm:text-base text-slate-600 leading-relaxed">
                {t('home.icuDesc')}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 pt-1 sm:pt-2">
                {Array.isArray(icuFeatures) &&
                  icuFeatures.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm font-medium text-slate-700 border border-slate-100"
                    >
                      <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
              </div>

              <div className="pt-1 sm:pt-2">
                <Link
                  to="/facilities"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-royal-600 hover:text-navy-800 transition-colors"
                >
                  {t('home.exploreFacilities')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Lead Doctors Preview */}
      <section className="py-12 sm:py-20 bg-slate-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            badge={t('home.docBadge')}
            title={t('home.docTitle')}
            subtitle={t('home.docSub')}
          />

          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {featuredDoctors.map((doc, idx) => (
              <motion.div
                key={doc.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx}
                whileHover={{ y: -7 }}
                transition={cardSpring}
                className="group overflow-hidden rounded-2xl bg-white shadow-card border border-slate-100 hover:shadow-soft transition-all flex flex-col"
              >
                <div className="relative h-64 sm:h-auto sm:aspect-[3/4] overflow-hidden bg-slate-100">
                  <DoctorAvatar
                    src={doc.image}
                    name={doc.name}
                    initials={doc.initials}
                    department={doc.department}
                  />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="inline-block rounded-xl bg-white/90 backdrop-blur px-3 py-1 text-[10.5px] sm:text-[11px] font-bold text-navy-800 shadow-sm">
                      {doc.department}
                    </span>
                  </div>
                </div>
                <div className="p-4 sm:p-6 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-navy-800">
                      {doc.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs font-bold text-royal-600 mt-0.5">
                      {doc.qualifications}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-slate-700 mt-1">
                      {doc.designation}
                    </p>
                    <p className="text-[12px] sm:text-xs text-slate-500 mt-2 sm:mt-2.5 leading-relaxed">
                      {doc.bio}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onBookClick({ doctor: doc.name, department: doc.department })
                    }
                    className="mt-4 sm:mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-navy-800 hover:bg-navy-800 hover:text-white transition-colors"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    {t('home.bookAppointmentBtn')}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 sm:mt-10 text-center">
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 rounded-xl sm:rounded-2xl border border-navy-200 bg-white px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-navy-800 hover:bg-navy-800 hover:text-white transition-colors"
            >
              {t('home.viewAllDocs')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Insurance & Government Schemes Marquee */}
      <section className="py-10 sm:py-14 bg-white border-y border-slate-100 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-6 sm:mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-teal-700">
            <Sparkles className="h-3.5 w-3.5" />
            {t('home.insBadge')}
          </span>
          <h2 className="mt-2 font-heading text-[22px] sm:text-3xl font-extrabold text-navy-800">
            {t('home.insTitle')}
          </h2>
        </div>

        <div className="relative flex overflow-hidden">
          <div className="flex animate-marquee gap-3 sm:gap-4 whitespace-nowrap py-2">
            {[...hospitalInfo.insurancePartners, ...hospitalInfo.insurancePartners].map(
              (partner, index) => (
                <div
                  key={`${partner}-${index}`}
                  className="inline-flex items-center gap-2 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200/80 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-semibold text-navy-800 shadow-sm"
                >
                  <ShieldCheck className="h-4 w-4 text-teal-600 shrink-0" />
                  <span>{partner}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* 8. Patient Testimonials */}
      <section className="py-12 sm:py-20 bg-slate-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            badge={t('home.testBadge')}
            title={t('home.testTitle')}
            subtitle={t('home.testSub')}
          />

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {hospitalInfo.testimonials.map((item, i) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="rounded-2xl bg-white p-5 sm:p-6 shadow-card border border-slate-100 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 sm:mt-4 text-[13px] sm:text-sm text-slate-600 leading-relaxed italic">
                    “{item.quote}”
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-slate-100">
                  <p className="font-heading text-sm font-bold text-navy-800">{item.name}</p>
                  <p className="text-[11px] sm:text-xs text-slate-500">
                    {item.location} • {item.department}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final CTA Banner */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-2xl sm:rounded-3xl navy-hero-gradient p-6 sm:p-12 text-white shadow-soft flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10.5px] sm:text-xs font-bold text-teal-200">
                {t('home.ctaBadge')}
              </span>
              <h2 className="font-heading text-xl sm:text-3xl font-extrabold">
                {t('home.ctaTitle')}
              </h2>
              <p className="text-xs sm:text-base text-slate-200 leading-relaxed">
                {t('home.ctaDesc')}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 shrink-0 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => onBookClick()}
                className="inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-2xl bg-white px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-navy-800 hover:bg-teal-50 transition-colors"
              >
                <CalendarCheck className="h-4 w-4" />
                {t('home.bookAppointmentBtn')}
              </button>
              <a
                href={`tel:${hospitalInfo.phones.emergencyRaw}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-2xl bg-emergency-600 px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-emergency-700 transition-colors"
              >
                <Phone className="h-4 w-4" />
                {hospitalInfo.phones.emergency}
              </a>
            </div>
          </div>
        </div>
      </section>

      <SpecialtyDrawer
        specialty={selectedSpecialty}
        onClose={() => setSelectedSpecId(null)}
        onBook={(opts) => onBookClick(opts)}
      />
    </PageTransition>
  );
}
