import React, { useEffect, useRef, useState } from 'react';

export default function SmoothImage({
  src,
  alt,
  className = '',
  eager = false,
  ...props
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(eager);

  useEffect(() => {
    if (eager) {
      setLoaded(true);
      return;
    }
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, eager]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      onLoad={() => setLoaded(true)}
      className={`${className} transition-opacity duration-200 will-change-transform [backface-visibility:hidden] [transform:translateZ(0)] ${
        loaded ? 'opacity-100' : 'opacity-0'
      }`}
      {...props}
    />
  );
}
