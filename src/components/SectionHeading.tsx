import { type ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';

interface SectionHeadingProps {
  label: string;
  title: ReactNode;
  intro?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  intro,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const isCenter = align === 'center';

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${
        isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'
      } ${className}`}
    >
      <div className={`flex items-center gap-3 ${isCenter ? 'justify-center' : ''}`}>
        <span className="h-px w-8 bg-steel-500/50" />
        <span className="font-mono text-[11px] uppercase tracking-ultra text-steel-400">
          {label}
        </span>
      </div>
      <h2 className="mt-6 font-display text-3xl font-bold leading-[1.08] tracking-tighter text-silver sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {intro && (
        <p className={`mt-6 text-base leading-relaxed text-steel-300 sm:text-lg ${isCenter ? 'mx-auto' : ''} max-w-2xl`}>
          {intro}
        </p>
      )}
    </div>
  );
}
