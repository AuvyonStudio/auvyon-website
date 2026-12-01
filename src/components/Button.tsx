import { type ButtonHTMLAttributes, type ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
  href?: string;
}

const base =
  'group inline-flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian disabled:opacity-50 disabled:cursor-not-allowed';

const variants: Record<Variant, string> = {
  primary:
    'px-7 py-3.5 bg-silver text-obsidian font-medium hover:bg-white hover:shadow-[0_0_30px_-6px_rgba(229,231,235,0.4)]',
  secondary:
    'px-7 py-3.5 border border-white/15 text-silver bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05] backdrop-blur-sm',
  ghost: 'px-2 py-1 text-steel-300 hover:text-silver',
};

export default function Button({ variant = 'primary', children, className = '', ...rest }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
