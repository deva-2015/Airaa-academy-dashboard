import { type ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
  noPad?: boolean;
}

export function Card({ children, className, noPad }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-surface border border-border-subtle rounded-xl mb-5',
        'transition-all duration-300 hover:border-brand hover:shadow-[0_8px_16px_rgba(108,99,255,0.1)]',
        !noPad && 'p-5',
        className,
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  right?: ReactNode;
}

export function CardHeader({ title, right }: CardHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-4 border-b border-border-subtle pb-4">
      <h3 className="text-base font-semibold text-text-heading">{title}</h3>
      {right}
    </div>
  );
}
