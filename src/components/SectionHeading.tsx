import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
  withAnimation?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  alignment = 'left',
  withAnimation = true,
}: SectionHeadingProps) {
  const alignmentClass =
    alignment === 'center' ? 'text-center' : 'text-left';

  const content = (
    <div className={`${alignmentClass} ${alignment === 'center' ? 'mx-auto max-w-2xl' : ''}`}>
      {eyebrow && (
        <div className={`flex items-center gap-3 mb-4 ${alignment === 'center' ? 'justify-center' : ''}`}>
          <div className="w-8 h-px bg-[#3b6fa0]" />
          <p className="font-manrope text-xs uppercase tracking-[0.3em] text-[#3b6fa0]">
            {eyebrow}
          </p>
        </div>
      )}
      <h2 className="font-sora text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="font-manrope text-lg text-[#e8edf3]/65 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );

  if (withAnimation) {
    return (
      <Reveal direction="up" delay={0}>
        {content}
      </Reveal>
    );
  }

  return content;
}
