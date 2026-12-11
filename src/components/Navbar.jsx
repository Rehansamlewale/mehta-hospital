import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Phone, CalendarCheck, Menu, X, ShieldCheck, Clock, MapPin, Globe } from 'lucide-react';
import { getHospitalInfo } from '../data/hospitalInfo';
import { languageOptions } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ onBookClick }) {
  const { lang, setLang, t } = useLanguage();
  const hospitalInfo = getHospitalInfo(lang);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const navLinks = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.specialties'), to: '/specialties' },
    { label: t('nav.facilities'), to: '/facilities' },
    { label: t('nav.doctors'), to: '/doctors' },
    { label: t('nav.contact'), to: '/contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Mobile Compact Trust & Language Strip */}
      <div className="bg-navy-800 text-white text-[10.5px] md:hidden">
        <div className="mx-auto flex items-center justify-between px-3.5 py-1.5">
          <span className="inline-flex items-center gap-1 font-semibold text-teal-100">
            <ShieldCheck className="h-3 w-3 text-gold-400" />
            {t('brand.legacyShort')}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-200">
            <Clock className="h-3 w-3 text-teal-300" />
            {t('brand.icuTraumaShort')}
          </span>
        </div>
      </div>

      {/* Desktop Top Trust & Emergency Bar */}
      <div className="bg-navy-800 text-white text-xs hidden md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 font-medium text-teal-100">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-400" />
              {t('brand.nabhFull')}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-royal-100" />
              {hospitalInfo.address.short}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <Clock className="h-3.5 w-3.5 text-teal-300" />
              {t('nav.icuAmbulance24')}
            </span>

            {/* Desktop Language Switcher */}
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center gap-0.5 rounded-full bg-white/10 p-0.5 border border-white/15"
            >
              <Globe className="h-3 w-3 text-gold-400 ml-1.5 mr-0.5" />
              {languageOptions.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold transition-all ${
                    lang === opt.code
                      ? 'bg-white text-navy-800 shadow-sm'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <a
              href={`tel:${hospitalInfo.phones.emergencyRaw}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-emergency-600 px-3 py-0.5 font-semibold text-white hover:bg-emergency-700 transition-colors"
            >
              <Phone className="h-3 w-3 animate-pulse" />
              {t('nav.emergencyPrefix')} {hospitalInfo.phones.emergency}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Glassmorphic Navbar */}
      <nav
        className={`glass-nav border-b transition-all duration-300 ${
          scrolled
            ? 'border-slate-200/80 py-2 sm:py-2.5 shadow-soft'
            : 'border-slate-100 py-2.5 sm:py-3.5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-3.5 sm:px-6">
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src="/images/logo.png"
              alt={hospitalInfo.name}
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-9 sm:h-11' : 'h-10 sm:h-12'
              }`}
            />
          </Link>

          {/* Desktop Nav Links with Fluid Active Pill */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={`relative rounded-xl px-3 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-navy-800'
                      : 'text-slate-600 hover:text-navy-800'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-royal-100/80 border border-royal-200/70 -z-10"
                    />
                  )}
                  {item.label}
                </NavLink>
              );
            })}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${hospitalInfo.phones.emergencyRaw}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emergency-100 bg-emergency-50 px-3 py-2 text-xs font-bold text-emergency-600 hover:bg-emergency-600 hover:text-white transition-all whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5" />
              {t('nav.helpline24')}
            </a>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => onBookClick()}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-navy-800 to-royal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-glow hover:opacity-95 transition-all whitespace-nowrap"
            >
              <CalendarCheck className="h-4 w-4" />
              {t('nav.bookAppointment')}
            </motion.button>
          </div>

          {/* Mobile Controls: Compact Language Switcher + SOS + Hamburger */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <div
              role="group"
              aria-label="Mobile language selector"
              className="inline-flex items-center rounded-xl bg-slate-100 p-0.5 border border-slate-200"
            >
              {languageOptions.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`rounded-lg px-1.5 py-1 text-[10px] font-bold transition-all ${
                    lang === opt.code
                      ? 'bg-navy-800 text-white shadow-sm'
                      : 'text-slate-600 hover:text-navy-800'
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>

            <a
              href={`tel:${hospitalInfo.phones.emergencyRaw}`}
              aria-label="Call 24/7 Emergency"
              className="inline-flex items-center gap-1 rounded-xl bg-emergency-600 px-2.5 py-1.5 text-[11px] font-bold text-white shadow-sm"
            >
              <Phone className="h-3 w-3 animate-pulse" />
              {t('nav.sos')}
            </a>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-800"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Silky Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] w-full origin-left bg-gradient-to-r from-navy-800 via-royal-600 to-gold-500"
      />

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden border-b border-slate-200 bg-white/95 backdrop-blur-xl shadow-soft"
          >
            <div className="space-y-1 px-3.5 py-3">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-royal-50 text-royal-600'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-2.5 flex flex-col gap-2 border-t border-slate-100 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookClick();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-800 to-royal-600 px-4 py-2.5 text-[13px] font-semibold text-white shadow-glow"
                >
                  <CalendarCheck className="h-4 w-4" />
                  {t('nav.bookAppointment')}
                </button>
                <a
                  href={`tel:${hospitalInfo.phones.emergencyRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emergency-50 border border-emergency-200 px-4 py-2 text-xs font-bold text-emergency-600"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {t('nav.emergencyPrefix')} {hospitalInfo.phones.emergency}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
