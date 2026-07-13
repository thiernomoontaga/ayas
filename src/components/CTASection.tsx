import { ArrowRight } from 'lucide-react';
import Container from './Container';
import Reveal from './Reveal';
import { Button } from './ui/button';

interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryAction: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  icon?: React.ReactNode;
  variant?: 'default' | 'contrast' | 'accent';
}

const variants = {
  default: 'rounded-3xl border border-[#3b6fa0]/20 bg-gradient-to-br from-[#1e3a5f] to-[#0d1835]',
  contrast: 'rounded-3xl border border-[#3b6fa0]/20 bg-[#0d1835]',
  accent: 'rounded-3xl border border-[#3b6fa0]/30 bg-gradient-to-r from-[#1e3a5f] via-[#0d1835] to-[#0d1835]',
};

export default function CTASection({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  icon,
  variant = 'default',
}: CTASectionProps) {
  return (
    <section className="w-full py-16 md:py-20">
      <Container>
        <Reveal>
          <div className={`relative overflow-hidden p-5 sm:p-8 md:p-10 lg:p-12 flex min-w-0 flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10 ${variants[variant]}`}>
            <div className="ayas-grid absolute inset-0 opacity-25" />
            <div className="flex-1 min-w-0 flex items-start gap-4">
              {icon && <div className="text-[#3b6fa0] flex-shrink-0">{icon}</div>}
              <div className="relative min-w-0">
                {eyebrow && (
                  <p className="font-manrope text-xs uppercase tracking-[0.3em] text-[#3b6fa0] mb-2">
                    {eyebrow}
                  </p>
                )}
                <h2 className="font-sora text-2xl md:text-3xl font-semibold mb-2 md:mb-3">
                  {title}
                </h2>
                {description && (
                  <p className="font-manrope text-[#e8edf3]/65 max-w-2xl leading-relaxed">
                    {description}
                  </p>
                )}
              </div>
            </div>

            <div className="relative flex w-full min-w-0 flex-col sm:w-auto sm:flex-row sm:flex-wrap gap-3 flex-shrink-0">
              <Button asChild variant="primary">
                <a href={primaryAction.href} className="w-full sm:w-auto">
                  {primaryAction.label}
                  <ArrowRight size={15} className="flex-shrink-0" />
                </a>
              </Button>
              {secondaryAction && (
                <Button asChild variant="outline">
                  <a href={secondaryAction.href} className="w-full sm:w-auto">
                    {secondaryAction.label}
                    <ArrowRight size={15} className="flex-shrink-0" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
