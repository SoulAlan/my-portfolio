'use client';

import { useEffect, useState } from 'react';

// Types and deletes each phrase in turn. Screen readers get the full list once.
export default function Typed({ items }: { items: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(items[0] ?? '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const word = items[index];
    let delay = deleting ? 35 : 75;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === '') delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % items.length);
      } else setText(word.slice(0, deleting ? text.length - 1 : text.length + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, items]);

  return (
    <>
      <span className="sr-only">{items.join(', ')}</span>
      <span aria-hidden className="border-b-2 border-accent pb-0.5 tracking-wide text-accent">{text}</span>
      <span aria-hidden className="typed-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[3px] bg-accent" />
    </>
  );
}
