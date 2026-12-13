'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={label}
      tabIndex={visible ? 0 : -1}
      className={`floating-ui fixed right-6 bottom-24 z-[60] flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-black/40 transition-all duration-300 hover:bg-accent-hover ${visible ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-3'}`}
    >
      <ArrowUp size={20} aria-hidden />
    </button>
  );
}
