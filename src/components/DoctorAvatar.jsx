import React, { useState } from 'react';
import { Stethoscope } from 'lucide-react';

export default function DoctorAvatar({
  src,
  name,
  initials = 'MD',
  department = '',
  className = '',
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-navy-50 via-royal-50 to-teal-50 text-navy-800 ${className}`}
      >
        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#059669_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-soft border border-navy-100 text-2xl font-bold font-heading text-navy-800">
          {initials}
        </div>
        <div className="relative z-10 mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-teal-700 shadow-sm">
          <Stethoscope className="h-3.5 w-3.5" />
          {department || 'Specialist Consultant'}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-105 ${className}`}
    />
  );
}
