import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CalendarCheck, CheckCircle2, Phone } from 'lucide-react';
import { getSpecialties } from '../data/specialties';
import { getDoctors } from '../data/doctors';
import { getHospitalInfo } from '../data/hospitalInfo';
import { useLanguage } from '../context/LanguageContext';

export default function BookingModal({
  isOpen,
  onClose,
  preselectedDoctor = '',
  preselectedDepartment = '',
}) {
  const { lang, t } = useLanguage();
  const specialties = getSpecialties(lang);
  const doctors = getDoctors(lang);
  const hospitalInfo = getHospitalInfo(lang);
  const slots = t('booking.slots');

  const [form, setForm] = useState({
    name: '',
    phone: '',
    department: preselectedDepartment || '',
    doctor: preselectedDoctor || '',
    date: '',
    timeSlot: slots[0],
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrors({});
      setForm((prev) => ({
        ...prev,
        department: preselectedDepartment || prev.department,
        doctor: preselectedDoctor || prev.doctor,
        timeSlot: slots[0],
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, preselectedDoctor, preselectedDepartment, lang]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t('booking.errName');
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s+/g, ''))) {
      next.phone = t('booking.errPhone');
    }
    if (!form.department) next.department = t('booking.errDept');
    if (!form.date) next.date = t('booking.errDate');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-900/60 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-5 sm:p-8 shadow-2xl border border-slate-100"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 sm:right-5 sm:top-5 rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200 hover:text-navy-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy-800">
                  {t('booking.doneTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  {t('booking.doneThank')}{' '}
                  <span className="font-semibold text-navy-800">{form.name}</span>.{' '}
                  {t('booking.doneCoord')}{' '}
                  <span className="font-semibold">{form.department}</span>{' '}
                  {t('booking.doneSlotFor')} <span className="font-semibold">{form.date}</span>{' '}
                  {t('booking.doneOn')} <span className="font-semibold">{form.phone}</span>.
                </p>
                <div className="rounded-2xl bg-slate-50 p-4 text-xs text-slate-600 border border-slate-200/70">
                  {t('booking.doneUrgent')}{' '}
                  <a
                    href={`tel:${hospitalInfo.phones.emergencyRaw}`}
                    className="font-bold text-emergency-600 underline"
                  >
                    {hospitalInfo.phones.emergency}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 inline-flex items-center justify-center rounded-xl bg-navy-800 px-6 py-3 text-sm font-semibold text-white hover:bg-royal-600 transition-colors"
                >
                  {t('booking.doneBtn')}
                </button>
              </div>
            ) : (
              <>
                <div className="mb-5 sm:mb-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-3 py-1 text-[11px] sm:text-xs font-semibold text-royal-600">
                    <CalendarCheck className="h-3.5 w-3.5" />
                    {t('booking.badge')}
                  </span>
                  <h3 className="mt-2 font-heading text-xl sm:text-2xl font-bold text-navy-800">
                    {t('booking.title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    {hospitalInfo.address.short}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t('booking.nameLabel')}
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder={t('booking.namePlaceholder')}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                      />
                      {errors.name && <p className="mt-1 text-xs text-emergency-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t('booking.phoneLabel')}
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder={t('booking.phonePlaceholder')}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-emergency-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t('booking.deptLabel')}
                      </label>
                      <select
                        value={form.department}
                        onChange={(e) => setForm({ ...form, department: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                      >
                        <option value="">{t('booking.selectDept')}</option>
                        {specialties.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      {errors.department && (
                        <p className="mt-1 text-xs text-emergency-600">{errors.department}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t('booking.doctorLabel')}
                      </label>
                      <select
                        value={form.doctor}
                        onChange={(e) => setForm({ ...form, doctor: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                      >
                        <option value="">{t('booking.anyDoc')}</option>
                        {doctors.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name} ({d.department})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t('booking.dateLabel')}
                      </label>
                      <input
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                      />
                      {errors.date && <p className="mt-1 text-xs text-emergency-600">{errors.date}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {t('booking.slotLabel')}
                      </label>
                      <select
                        value={form.timeSlot}
                        onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                      >
                        {Array.isArray(slots) &&
                          slots.map((slot) => (
                            <option key={slot}>{slot}</option>
                          ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {t('booking.notesLabel')}
                    </label>
                    <textarea
                      rows={2}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder={t('booking.notesPlaceholder')}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                    <a
                      href={`tel:${hospitalInfo.phones.emergencyRaw}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emergency-600 hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {t('booking.emergencyLink')} {hospitalInfo.phones.emergency}
                    </a>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-800 to-royal-600 px-6 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-95 transition-all"
                    >
                      {t('booking.confirmBtn')}
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
