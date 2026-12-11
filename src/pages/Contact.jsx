import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Ambulance,
  Clock,
  CheckCircle2,
  CalendarCheck,
  Mail,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionHeader from '../components/SectionHeader';
import { getHospitalInfo } from '../data/hospitalInfo';
import { getSpecialties } from '../data/specialties';
import { getDoctors } from '../data/doctors';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { lang, t } = useLanguage();
  const hospitalInfo = getHospitalInfo(lang);
  const specialties = getSpecialties(lang);
  const doctors = getDoctors(lang);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    department: '',
    doctor: '',
    dateTime: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t('contactPage.errName');
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s+/g, ''))) {
      next.phone = t('contactPage.errPhone');
    }
    if (!form.department) next.department = t('contactPage.errDept');
    if (!form.dateTime) next.dateTime = t('contactPage.errDateTime');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <section className="medical-gradient-wash py-8 sm:py-16 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            badge={t('contactPage.badge')}
            title={t('contactPage.title')}
            subtitle={t('contactPage.subtitle')}
          />
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-slate-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {/* Left: Contact Info + Emergency Cards */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5">
              <div className="rounded-2xl bg-emergency-600 p-5 sm:p-6 text-white shadow-soft">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-white/20 shrink-0">
                    <Ambulance className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div>
                    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-emergency-100">
                      {t('contactPage.emergencyTitle')}
                    </p>
                    <a
                      href={`tel:${hospitalInfo.phones.emergencyRaw}`}
                      className="font-heading text-xl sm:text-2xl font-extrabold hover:underline"
                    >
                      {hospitalInfo.phones.emergency}
                    </a>
                  </div>
                </div>
                <p className="mt-3 text-xs text-emergency-100">
                  {t('contactPage.emergencyNote')}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5 sm:p-6 shadow-card border border-slate-100 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal-600 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-navy-800">
                      {t('contactPage.addressTitle')}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {hospitalInfo.name}
                      <br />
                      {hospitalInfo.address.line1}
                      <br />
                      {hospitalInfo.address.line2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-slate-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-navy-800">
                      {t('contactPage.receptionTitle')}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {t('contactPage.desk1')}{' '}
                      <a
                        href="tel:02332375105"
                        className="font-semibold text-navy-800 hover:text-royal-600"
                      >
                        {hospitalInfo.phones.reception1}
                      </a>
                      <br />
                      {t('contactPage.desk2')}{' '}
                      <a
                        href="tel:02332324106"
                        className="font-semibold text-navy-800 hover:text-royal-600"
                      >
                        {hospitalInfo.phones.reception2}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-slate-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-800 shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-navy-800">
                      {t('contactPage.timingsTitle')}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {hospitalInfo.timings.emergency}
                      <br />
                      {hospitalInfo.timings.opd}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 pt-3 border-t border-slate-100">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-navy-800">
                      {t('contactPage.emailTitle')}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">{hospitalInfo.phones.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Appointment Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-8 shadow-soft border border-slate-100">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center space-y-4"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                      <CheckCircle2 className="h-9 w-9" />
                    </div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy-800">
                      {t('contactPage.successTitle')}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                      {t('contactPage.successMsg1')} <strong>{form.name}</strong>.{' '}
                      {t('contactPage.successMsg2')} <strong>{form.phone}</strong>{' '}
                      {t('contactPage.successMsg3')} <strong>{form.department}</strong>{' '}
                      {t('contactPage.successMsg4')}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          phone: '',
                          department: '',
                          doctor: '',
                          dateTime: '',
                          message: '',
                        });
                      }}
                      className="rounded-xl bg-navy-800 px-6 py-3 text-sm font-semibold text-white hover:bg-royal-600 transition-colors"
                    >
                      {t('contactPage.bookAnother')}
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <div className="mb-5 sm:mb-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-3 py-1 text-[11px] sm:text-xs font-bold text-royal-600">
                        <CalendarCheck className="h-3.5 w-3.5" />
                        {t('contactPage.formBadge')}
                      </span>
                      <h2 className="mt-2 font-heading text-xl sm:text-2xl font-extrabold text-navy-800">
                        {t('contactPage.formTitle')}
                      </h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            {t('contactPage.patientName')}
                          </label>
                          <input
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder={t('contactPage.patientPlaceholder')}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                          />
                          {errors.name && (
                            <p className="mt-1 text-xs text-emergency-600">{errors.name}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            {t('contactPage.phoneLabel')}
                          </label>
                          <input
                            type="tel"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder={t('contactPage.phonePlaceholder')}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                          />
                          {errors.phone && (
                            <p className="mt-1 text-xs text-emergency-600">{errors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            {t('contactPage.deptLabel')}
                          </label>
                          <select
                            value={form.department}
                            onChange={(e) => setForm({ ...form, department: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                          >
                            <option value="">{t('contactPage.selectDept')}</option>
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
                            {t('contactPage.doctorLabel')}
                          </label>
                          <select
                            value={form.doctor}
                            onChange={(e) => setForm({ ...form, doctor: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                          >
                            <option value="">{t('contactPage.anySpecialist')}</option>
                            {doctors.map((d) => (
                              <option key={d.id} value={d.name}>
                                {d.name} ({d.department})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          {t('contactPage.dateTimeLabel')}
                        </label>
                        <input
                          type="datetime-local"
                          value={form.dateTime}
                          onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                        />
                        {errors.dateTime && (
                          <p className="mt-1 text-xs text-emergency-600">{errors.dateTime}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                          {t('contactPage.msgLabel')}
                        </label>
                        <textarea
                          rows={3}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder={t('contactPage.msgPlaceholder')}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-royal-600 focus:outline-none focus:ring-2 focus:ring-royal-100"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-800 to-royal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow hover:opacity-95 transition-all"
                      >
                        <CalendarCheck className="h-4 w-4" />
                        {t('contactPage.submitBtn')}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Embedded Google Maps */}
          <div className="mt-8 sm:mt-10 overflow-hidden rounded-2xl sm:rounded-3xl bg-white p-2.5 sm:p-3 shadow-soft border border-slate-100">
            <iframe
              title="Mehta Multi-speciality Hospital Location Map"
              src={hospitalInfo.address.mapEmbedUrl}
              className="h-64 sm:h-96 w-full rounded-xl sm:rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
