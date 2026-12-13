import type { ReactNode } from 'react';

interface SectionTitleProps {
  subtitle: string;
  title: string;
  children?: ReactNode;
  id?: string;
}

// Centered section heading: small uppercase accent label with an underline,
// a large light-weight title and an optional intro paragraph.
export default function SectionTitle({ subtitle, title, children, id }: SectionTitleProps) {
  return (
    <div className="mx-auto mb-14 max-w-4xl text-center" data-reveal>
      <span className="relative mb-6 inline-block text-sm font-normal uppercase tracking-[2px] text-accent after:absolute after:-bottom-2 after:left-1/2 after:h-px after:w-10 after:-translate-x-1/2 after:bg-accent">
        {subtitle}
      </span>
      <h2 id={id} className="mb-6 text-[2.5rem] font-light leading-tight tracking-[-1px] md:text-[3.25rem]">
        {title}
      </h2>
      {children && <div className="mx-auto max-w-3xl text-lg leading-relaxed text-ink/75 text-balance">{children}</div>}
    </div>
  );
}

// Pill label used above headings inside sections.
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-wide text-accent">
      {children}
    </span>
  );
}
