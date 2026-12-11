import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  HeartPulse,
} from 'lucide-react';
import { getHospitalInfo } from '../data/hospitalInfo';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ onBookClick }) {
  const { lang, t } = useLanguage();
  const hospitalInfo = getHospitalInfo(lang);
  const centers = t('footer.centers');

  return (
    <footer className="bg-navy-900 text-slate-200 pt-12 sm:pt-16 pb-24 sm:pb-8 border-t border-navy-700/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4 pb-10 sm:pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-3.5 sm:space-y-4">
            <div className="inline-block rounded-2xl bg-white p-2.5 sm:p-3 shadow-sm">
              <img
                src="/images/logo.png"
                alt={hospitalInfo.name}
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
              {t('footer.desc')}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-600/20 border border-teal-400/30 px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-teal-200">
              <ShieldCheck className="h-4 w-4 text-teal-400 shrink-0" />
              {t('footer.badge')}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm sm:text-base font-bold text-white mb-3.5 sm:mb-4">
              {t('footer.quickNav')}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {[
                { label: t('nav.home'), to: '/' },
                { label: t('footer.navAbout'), to: '/about' },
                { label: t('footer.navSpec'), to: '/specialties' },
                { label: t('footer.navFac'), to: '/facilities' },
                { label: t('footer.navDoc'), to: '/doctors' },
                { label: t('footer.navContact'), to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 text-teal-400" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Departments */}
          <div>
            <h3 className="font-heading text-sm sm:text-base font-bold text-white mb-3.5 sm:mb-4">
              {t('footer.centersTitle')}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              {Array.isArray(centers) &&
                centers.map((item, idx) => (
                  <li key={item} className={idx === 0 ? 'flex items-center gap-2' : ''}>
                    {idx === 0 && <HeartPulse className="h-4 w-4 text-teal-400 shrink-0" />}
                    {item}
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="space-y-3 text-xs sm:text-sm">
            <h3 className="font-heading text-sm sm:text-base font-bold text-white mb-3.5 sm:mb-4">
              {t('footer.reachTitle')}
            </h3>
            <div className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="h-4 w-4 text-teal-400 shrink-0 mt-1" />
              <span>
                {hospitalInfo.address.line1}, {hospitalInfo.address.line2}
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 text-emergency-500 shrink-0 mt-1" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-slate-400">
                  {t('footer.emergencyLabel')}
                </p>
                <a
                  href={`tel:${hospitalInfo.phones.emergencyRaw}`}
                  className="font-semibold text-white hover:text-teal-300"
                >
                  {hospitalInfo.phones.emergency}
                </a>
                <p className="text-xs text-slate-300 mt-0.5">
                  {t('footer.receptionLabel')} {hospitalInfo.phones.reception1} /{' '}
                  {hospitalInfo.phones.reception2}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Mail className="h-4 w-4 text-teal-400 shrink-0" />
              <span>{hospitalInfo.phones.email}</span>
            </div>
            <div className="flex items-start gap-2.5 text-slate-300">
              <Clock className="h-4 w-4 text-teal-400 shrink-0 mt-1" />
              <span>{hospitalInfo.timings.opd}</span>
            </div>
            <button
              type="button"
              onClick={() => onBookClick()}
              className="mt-2 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-700 transition-colors"
            >
              {t('footer.bookCta')}
            </button>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-slate-400 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {hospitalInfo.name}, {t('brand.cityState')}.{' '}
            {t('footer.rights')}
          </p>
          <p>
            {hospitalInfo.tagline} • {hospitalInfo.address.short}
          </p>
        </div>
      </div>
    </footer>
  );
}
