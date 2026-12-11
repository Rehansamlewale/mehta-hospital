import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, MessageCircle, CalendarPlus } from 'lucide-react';
import { getHospitalInfo } from '../data/hospitalInfo';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingActions({ onBookClick }) {
  const { lang, t } = useLanguage();
  const hospitalInfo = getHospitalInfo(lang);

  return (
    <>
      {/* Sleek Mobile Native-Style Bottom Action Dock (< 640px) */}
      <div className="fixed bottom-2.5 inset-x-3 z-40 sm:hidden">
        <div className="glass-card rounded-2xl p-1.5 shadow-soft border border-navy-100/80 grid grid-cols-3 gap-1.5">
          <a
            href={`tel:${hospitalInfo.phones.emergencyRaw}`}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-emergency-600 py-2.5 px-2 text-white shadow-sm active:scale-95 transition-transform"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
            <PhoneCall className="h-3.5 w-3.5 shrink-0" />
            <span className="text-[11px] font-bold truncate">{t('floating.emergencyShort')}</span>
          </a>

          <a
            href={`https://wa.me/${hospitalInfo.phones.whatsapp}?text=${encodeURIComponent(
              t('floating.waMessage')
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-gold-500 py-2.5 px-2 text-white shadow-sm active:scale-95 transition-transform"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span className="text-[11px] font-bold truncate">{t('floating.whatsapp')}</span>
          </a>

          <button
            type="button"
            onClick={() => onBookClick()}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-navy-800 py-2.5 px-2 text-white shadow-sm active:scale-95 transition-transform"
          >
            <CalendarPlus className="h-3.5 w-3.5 shrink-0" />
            <span className="text-[11px] font-bold truncate">{t('floating.bookOpd')}</span>
          </button>
        </div>
      </div>

      {/* Desktop / Tablet Floating Action Pills (>= 640px) */}
      <div className="hidden sm:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-2">
        <motion.a
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          href={`tel:${hospitalInfo.phones.emergencyRaw}`}
          className="group flex items-center gap-2 rounded-full bg-emergency-600 px-3.5 py-2.5 text-white shadow-lg shadow-emergency-600/30 hover:bg-emergency-700 transition-all"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
          </span>
          <PhoneCall className="h-3.5 w-3.5" />
          <span className="text-xs font-bold tracking-wide">{t('floating.emergencyFull')}</span>
        </motion.a>

        <div className="flex items-center gap-2">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href={`https://wa.me/${hospitalInfo.phones.whatsapp}?text=${encodeURIComponent(
              t('floating.waMessage')
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Appointment"
            className="flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-2.5 text-white shadow-gold hover:bg-gold-600 transition-all"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span className="text-xs font-bold">{t('floating.whatsapp')}</span>
          </motion.a>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => onBookClick()}
            className="flex items-center gap-1.5 rounded-full bg-navy-800 px-3.5 py-2.5 text-white shadow-lg shadow-navy-800/30 hover:bg-royal-600 transition-all"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            <span className="text-xs font-bold">{t('floating.bookOpd')}</span>
          </motion.button>
        </div>
      </div>
    </>
  );
}
