import { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  duration?: number;
  className?: string;
}

export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  duration = 700,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getTransform = () => {
    if (!visible) {
      switch (direction) {
        case 'up':
          return 'translateY(24px)';
        case 'down':
          return 'translateY(-24px)';
        case 'left':
          return 'translateX(24px)';
        case 'right':
          return 'translateX(-24px)';
        case 'fade':
          return 'translateY(0)';
        default:
          return 'translateY(24px)';
      }
    }
    return 'translate(0)';
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: getTransform(),
        transition: `opacity ${duration}ms var(--ayas-ease) ${delay}ms, transform ${duration}ms var(--ayas-ease) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
