import { useEffect, useRef, useState } from 'react';

interface StaggerGroupProps {
  children: React.ReactNode[];
  baseDelay?: number;
  staggerDelay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}

export default function StaggerGroup({
  children,
  baseDelay = 0,
  staggerDelay = 100,
  direction = 'up',
  className = '',
}: StaggerGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return new Array(children.length).fill(reduceMotion);
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleItems(new Array(children.length).fill(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleItems(new Array(children.length).fill(true));
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [children.length]);

  const getTransform = (index: number) => {
    if (!visibleItems[index]) {
      switch (direction) {
        case 'up':
          return 'translateY(24px)';
        case 'down':
          return 'translateY(-24px)';
        case 'left':
          return 'translateX(24px)';
        case 'right':
          return 'translateX(-24px)';
        default:
          return 'translateY(24px)';
      }
    }
    return 'translate(0)';
  };

  return (
    <div ref={ref} className={className}>
      {children.map((child, index) => (
        <div
          key={index}
          style={{
            opacity: visibleItems[index] ? 1 : 0,
            transform: getTransform(index),
            transition: `opacity 700ms var(--ayas-ease) ${baseDelay + index * staggerDelay}ms, transform 700ms var(--ayas-ease) ${baseDelay + index * staggerDelay}ms`,
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
