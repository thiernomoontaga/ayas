import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'interactive' | 'metric' | 'profile' | 'project';
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

const baseStyles =
  'ayas-card min-w-0 p-5 sm:p-6 md:p-7';

const variants = {
  default: baseStyles,
  interactive: `${baseStyles} ayas-card-hover cursor-pointer`,
  metric: `${baseStyles} text-center`,
  profile: `${baseStyles} flex flex-col`,
  project: `${baseStyles} overflow-hidden group`,
};

export default function Card({
  children,
  variant = 'default',
  className = '',
  hoverable = false,
  onClick,
}: CardProps) {
  return (
    <div
      className={`${variants[variant]} ${hoverable ? 'ayas-card-hover' : ''} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          onClick();
        }
      }}
    >
      {children}
    </div>
  );
}
