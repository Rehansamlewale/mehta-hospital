import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Clock, Award, Search } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionHeader from '../components/SectionHeader';
import DoctorAvatar from '../components/DoctorAvatar';
import { getDoctors } from '../data/doctors';
import { useLanguage } from '../context/LanguageContext';

export default function Doctors({ onBookClick }) {
  const { lang, t } = useLanguage();
  const doctors = getDoctors(lang);

  const [selectedDeptId, setSelectedDeptId] = useState('all');
  const [query, setQuery] = useState('');

  const departmentFilters = useMemo(() => {
    const map = new Map();
    doctors.forEach((d) => {
      if (!map.has(d.departmentId)) {
        map.set(d.departmentId, d.department);
      }
    });
    return [
      { id: 'all', label: t('doctorsPage.allDepts') },
      ...Array.from(map.entries()).map(([id, label]) => ({ id, label })),
    ];
  }, [doctors, t]);

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      const matchesDept = selectedDeptId === 'all' || doc.departmentId === selectedDeptId;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.department.toLowerCase().includes(q) ||
        doc.qualifications.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [doctors, selectedDeptId, query]);

  return (
    <PageTransition>
      <section className="medical-gradient-wash py-8 sm:py-16 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            badge={t('doctorsPage.badge')}
            title={t('doctorsPage.title')}
            subtitle={t('doctorsPage.subtitle')}
          />

          <div className="mt-6 sm:mt-8 rounded-2xl bg-white p-3 sm:p-4 shadow-card border border-slate-100 space-y-3 sm:space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('doctorsPage.searchPlaceholder')}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3.5 py-2 sm:py-2.5 text-xs sm:text-sm focus:border-royal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-100"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {departmentFilters.map((dept) => {
                const active = selectedDeptId === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setSelectedDeptId(dept.id)}
                    className={`relative rounded-xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-semibold transition-colors ${
                      active ? 'text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="doctors-dept-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-navy-800 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{dept.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-slate-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredDoctors.map((doc, idx) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.28, delay: (idx % 4) * 0.04 }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-2xl bg-white shadow-card border border-slate-100 hover:shadow-soft transition-all flex flex-col"
              >
                <div className="relative h-64 sm:h-auto sm:aspect-[3/4] overflow-hidden bg-slate-100">
                  <DoctorAvatar
                    src={doc.image}
                    name={doc.name}
                    initials={doc.initials}
                    department={doc.department}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-navy-800/85 backdrop-blur px-2.5 py-1 text-[10px] font-bold text-white">
                      <Award className="h-3 w-3 text-teal-300" />
                      {doc.experience}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="inline-block rounded-xl bg-white/95 backdrop-blur px-3 py-1 text-[10.5px] sm:text-[11px] font-bold text-navy-800 shadow-sm">
                      {doc.department}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-navy-800">
                      {doc.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs font-bold text-royal-600 mt-0.5">
                      {doc.qualifications}
                    </p>
                    <p className="text-xs font-semibold text-slate-700 mt-1">{doc.designation}</p>
                    <p className="text-[11.5px] sm:text-xs text-slate-500 mt-2 leading-relaxed">
                      {doc.bio}
                    </p>

                    <div className="mt-3 flex items-start gap-1.5 text-[11px] text-slate-500 bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                      <Clock className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{doc.timings}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onBookClick({ doctor: doc.name, department: doc.department })
                    }
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-800 to-royal-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:opacity-95 transition-opacity"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    {t('doctorsPage.bookAppointment')}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
