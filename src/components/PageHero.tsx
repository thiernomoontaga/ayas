import { ArrowRight } from 'lucide-react';
import Container from './Container';
import Reveal from './Reveal';
import { Button } from './ui/button';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  visual?: React.ReactNode;
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  variant?: 'default' | 'secondary' | 'dark';
  withAnimation?: boolean;
}

const variants = {
  default: 'bg-[#0d1835] border-b border-[#3b6fa0]/15',
  secondary: 'bg-[#05070f] border-b border-[#3b6fa0]/10',
  dark: 'bg-[#050a15] border-b border-[#3b6fa0]/15',
};

export default function PageHero({
  eyebrow,
  title,
  description,
  visual,
  primaryAction,
  secondaryAction,
  variant = 'default',
  withAnimation = true,
}: PageHeroProps) {
  return (
    <section className={`relative w-full overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 md:pb-20 ${variants[variant]}`}>
      <div className="ayas-grid absolute inset-0 opacity-45" />
      <div className="absolute right-0 top-0 hidden h-full w-[44%] bg-[#1e3a5f]/20 lg:block" />
      <Container>
        <div className="relative grid min-w-0 gap-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-10">
          <div className="max-w-3xl min-w-0">
            {withAnimation ? (
              <Reveal delay={0}>
                {eyebrow && (
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-px bg-[#3b6fa0]" />
                    <p className="font-manrope text-xs uppercase tracking-[0.3em] text-[#3b6fa0]">
                      {eyebrow}
                    </p>
                  </div>
                )}
              </Reveal>
            ) : (
              eyebrow && (
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-px bg-[#3b6fa0]" />
                  <p className="font-manrope text-xs uppercase tracking-[0.3em] text-[#3b6fa0]">
                    {eyebrow}
                  </p>
                </div>
              )
            )}

            {withAnimation ? (
              <Reveal delay={100}>
                <h1 className="font-sora text-[clamp(1.85rem,10vw,3.5rem)] font-bold leading-tight mb-4 md:mb-6">
                  {title}
                </h1>
              </Reveal>
            ) : (
              <h1 className="font-sora text-[clamp(1.85rem,10vw,3.5rem)] font-bold leading-tight mb-4 md:mb-6">
                {title}
              </h1>
            )}

            {description &&
              (withAnimation ? (
                <Reveal delay={200}>
                  <p className="font-manrope text-lg text-[#e8edf3]/65 leading-relaxed max-w-2xl mb-6 md:mb-8">
                    {description}
                  </p>
                </Reveal>
              ) : (
                <p className="font-manrope text-lg text-[#e8edf3]/65 leading-relaxed max-w-2xl mb-6 md:mb-8">
                  {description}
                </p>
              ))}

            {(primaryAction || secondaryAction) && (
              <div className="flex min-w-0 flex-col sm:flex-row sm:flex-wrap gap-4 pt-2">
                {primaryAction &&
                  (withAnimation ? (
                    <Reveal delay={300}>
                      <Button asChild variant="primary">
                        <a href={primaryAction.href}>
                          {primaryAction.label}
                          <ArrowRight size={15} />
                        </a>
                      </Button>
                    </Reveal>
                  ) : (
                    <Button asChild variant="primary">
                      <a href={primaryAction.href}>{primaryAction.label}</a>
                    </Button>
                  ))}

                {secondaryAction &&
                  (withAnimation ? (
                    <Reveal delay={400}>
                      <Button asChild variant="outline">
                        <a href={secondaryAction.href}>
                          {secondaryAction.label}
                          <ArrowRight size={15} />
                        </a>
                      </Button>
                    </Reveal>
                  ) : (
                    <Button asChild variant="outline">
                      <a href={secondaryAction.href}>{secondaryAction.label}</a>
                    </Button>
                  ))}
              </div>
            )}
          </div>

          {visual && (
            <div className="hidden lg:flex items-center justify-center">
              {withAnimation ? <Reveal delay={300}>{visual}</Reveal> : visual}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
