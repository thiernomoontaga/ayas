interface ContainerProps {
  children: React.ReactNode;
  size?: 'default' | 'narrow' | 'wide' | 'full';
  className?: string;
}

const sizes = {
  narrow: 'max-w-[960px]',
  default: 'max-w-[1440px]',
  wide: 'max-w-[1600px]',
  full: 'w-full',
};

export default function Container({
  children,
  size = 'default',
  className = '',
}: ContainerProps) {
  return (
    <div className={`w-full min-w-0 ${sizes[size]} mx-auto px-4 sm:px-6 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
