import Container from './Container';

interface SectionProps {
  children: React.ReactNode;
  variant?: 'default' | 'secondary' | 'dark' | 'accent' | 'contrast';
  py?: 'sm' | 'md' | 'lg' | 'xl';
  withBorder?: boolean;
  className?: string;
}

const variants = {
  default: 'bg-[#0f1b3d]',
  secondary: 'bg-[#0d1835]',
  dark: 'bg-[#05070f]',
  accent: 'bg-[#1e3a5f]',
  contrast: 'bg-gradient-to-br from-[#1e3a5f] to-[#0d1835]',
};

const spacing = {
  sm: 'py-10 sm:py-12',
  md: 'py-12 sm:py-16',
  lg: 'py-14 sm:py-16 lg:py-20',
  xl: 'py-16 sm:py-20 lg:py-24',
};

export default function Section({
  children,
  variant = 'default',
  py = 'lg',
  withBorder = false,
  className = '',
}: SectionProps) {
  return (
    <section
      className={`w-full ${variants[variant]} ${spacing[py]} ${
        withBorder ? 'border-b border-[#3b6fa0]/15' : ''
      } ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
