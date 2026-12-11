import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ArrowRight, Award, HeartPulse, BedDouble } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SPLASH_KEY = 'mehta_splash_seen_v4';

export default function SplashScreen({ onComplete }) {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(SPLASH_KEY);
    } catch {
      return true;
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(SPLASH_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    if (onComplete) onComplete();
  };

  useEffect(() => {
    if (!visible) {
      if (onComplete) onComplete();
      return;
    }
    const timer = setTimeout(() => {
      dismiss();
    }, 2500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F7FBF9] to-[#FFFBF2] px-5 text-slate-800"
        >
          {/* Fresh Airy Pastel Ambient Glow Orbs */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.8, 0.55] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 sm:h-[440px] sm:w-[440px] rounded-full bg-teal-100/70 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.1, 1], opacity: [0.55, 0.75, 0.55] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 sm:h-[440px] sm:w-[440px] rounded-full bg-amber-100/75 blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.6, 0.4] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-1/3 right-1/4 h-64 w-64 rounded-full bg-cyan-50/80 blur-3xl"
          />

          {/* Subtle Light Dot Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.35] bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px]"
          />

          {/* Top-right Skip Button */}
          <motion.button
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            type="button"
            onClick={dismiss}
            className="absolute top-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md hover:bg-white hover:text-slate-900 transition-colors"
          >
            {t('splash.skip')} <ArrowRight className="h-3.5 w-3.5 text-amber-500" />
          </motion.button>

          {/* Center Custom Light Brand Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-md flex-col items-center text-center"
          >
            {/* Heritage Pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50/90 px-3.5 py-1 text-[10.5px] sm:text-xs font-bold uppercase tracking-widest text-amber-800 shadow-sm"
            >
              <Award className="h-3.5 w-3.5 text-amber-500" />
              {t('brand.est1985')}
            </motion.div>

            {/* Custom Vector Crest + Orbital Rings */}
            <div className="relative flex items-center justify-center mb-6 h-32 w-32 sm:h-36 sm:w-36">
              <motion.svg
                viewBox="0 0 140 140"
                className="absolute inset-0 h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="70"
                  cy="70"
                  r="65"
                  fill="none"
                  stroke="rgba(217, 119, 6, 0.38)"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                />
              </motion.svg>

              <motion.div
                aria-hidden="true"
                animate={{ scale: [0.96, 1.08, 0.96], opacity: [0.55, 0.2, 0.55] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-2 rounded-full border border-teal-300/60"
              />

              <motion.div
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-3xl border border-amber-200/80 bg-white shadow-soft"
              >
                <svg viewBox="0 0 80 80" className="h-14 w-14 sm:h-16 sm:w-16" fill="none">
                  <motion.path
                    d="M40 8 L66 18 V38 C66 55 54 66 40 72 C26 66 14 55 14 38 V18 L40 8 Z"
                    stroke="url(#crestLightGrad)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.path
                    d="M40 25 V51 M27 38 H53"
                    stroke="#0F766E"
                    strokeWidth="4.8"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 0.35, duration: 0.65, ease: 'easeOut' }}
                  />
                  <motion.circle
                    cx="40"
                    cy="38"
                    r="2.8"
                    fill="#F59E0B"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.75, type: 'spring', stiffness: 300 }}
                  />
                  <defs>
                    <linearGradient id="crestLightGrad" x1="14" y1="8" x2="66" y2="72" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#0D9488" />
                      <stop offset="55%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#0F766E" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            </div>

            {/* Brand Title & Tagline */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.45 }}
              className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              {t('brand.mehta')}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-700 via-teal-600 to-amber-600">
                {t('brand.multiSpeciality')}
              </span>{' '}
              {t('brand.hospital')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.45 }}
              className="mt-1.5 text-xs sm:text-sm font-medium tracking-wide text-slate-600"
            >
              {t('brand.tagline')} • {t('brand.cityState')}
            </motion.p>

            {/* Animated ECG Heartbeat Pulse Line */}
            <div className="my-4 w-56 sm:w-64">
              <svg viewBox="0 0 260 32" className="w-full h-7 overflow-visible" fill="none">
                <motion.path
                  d="M0 16 H75 L88 16 L96 5 L106 27 L116 3 L125 24 L133 16 H260"
                  stroke="url(#ecgLightGrad)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.35 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 0.25, duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
                />
                <defs>
                  <linearGradient id="ecgLightGrad" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0D9488" stopOpacity="0.3" />
                    <stop offset="45%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Light Pastel Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.45 }}
              className="flex flex-wrap items-center justify-center gap-2 text-[10.5px] sm:text-xs font-semibold"
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-amber-800 border border-amber-200/80">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
                {t('brand.nabh')}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-teal-800 border border-teal-200/80">
                <BedDouble className="h-3.5 w-3.5 text-teal-600" />
                {t('brand.icu22')}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-rose-700 border border-rose-200/80">
                <HeartPulse className="h-3.5 w-3.5 text-rose-500" />
                {t('brand.emergency24')}
              </span>
            </motion.div>

            {/* Fresh Teal-to-Gold Progress Bar */}
            <div className="mt-5 h-1.5 w-56 sm:w-64 overflow-hidden rounded-full bg-slate-200/80 border border-slate-200">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-teal-500 via-amber-400 to-teal-600"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
