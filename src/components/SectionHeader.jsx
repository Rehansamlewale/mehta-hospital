import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({
  badge,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto';
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className={`max-w-2xl ${alignment}`}
    >
      {badge && (
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] sm:text-xs font-bold uppercase tracking-wider ${
            light
              ? 'bg-white/15 text-teal-200 border border-white/20'
              : 'bg-royal-50 text-royal-600 border border-royal-100'
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`mt-2.5 sm:mt-3 font-heading text-[22px] leading-snug sm:text-3xl lg:text-4xl font-extrabold tracking-tight ${
          light ? 'text-white' : 'text-navy-800'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 sm:mt-3 text-[13px] leading-relaxed sm:text-base ${
            light ? 'text-slate-200' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
