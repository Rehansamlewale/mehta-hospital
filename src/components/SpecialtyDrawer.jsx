import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, CalendarCheck, ArrowRight } from 'lucide-react';
import IconMapper from './IconMapper';
import { useLanguage } from '../context/LanguageContext';

export default function SpecialtyDrawer({ specialty, onClose, onBook }) {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {specialty && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[75] flex justify-end bg-navy-900/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-lg overflow-y-auto bg-white p-5 sm:p-8 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 sm:pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-royal-50 text-royal-600 shrink-0">
                    <IconMapper name={specialty.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-[10.5px] sm:text-[11px] font-semibold text-teal-700">
                      {specialty.category} • {t('specialtiesPage.deptLabel')}
                    </span>
                    <h3 className="mt-1 font-heading text-lg sm:text-xl font-bold text-navy-800">
                      {specialty.name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close specialty details"
                  className="rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200 hover:text-navy-800 shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 sm:mt-6 space-y-4 sm:space-y-5">
                {specialty.image && (
                  <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-card">
                    <img
                      src={specialty.image}
                      alt={specialty.name}
                      className="h-44 sm:h-48 w-full object-cover"
                    />
                  </div>
                )}
                <p className="text-xs sm:text-sm font-medium text-royal-600">{specialty.tagline}</p>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  {specialty.description}
                </p>

                <div className="rounded-2xl bg-slate-50 p-4 sm:p-5 border border-slate-100">
                  <h4 className="font-heading text-xs sm:text-sm font-bold text-navy-800 mb-3">
                    {t('specialtiesPage.keyTreatments')}
                  </h4>
                  <ul className="space-y-2">
                    {specialty.treatments.map((tr) => (
                      <li key={tr} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                        <span>{tr}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-navy-50/70 p-4 border border-navy-100 text-xs text-navy-800">
                  <strong>{t('specialtiesPage.cashlessNote')}</strong>{' '}
                  {t('specialtiesPage.cashlessDesc')}
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  const dept = specialty.name;
                  onClose();
                  onBook({ department: dept });
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-800 to-royal-600 px-5 py-3.5 text-sm font-semibold text-white shadow-glow hover:opacity-95 transition-all"
              >
                <CalendarCheck className="h-4 w-4" />
                {t('specialtiesPage.bookConsultation')}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
