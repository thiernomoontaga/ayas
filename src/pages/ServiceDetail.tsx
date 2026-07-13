import { useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/Container';
import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';
import PageMeta from '@/components/PageMeta';
import Card from '@/components/Card';
import Reveal from '@/components/Reveal';
import StaggerGroup from '@/components/StaggerGroup';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import PlaceholderVisual from '@/components/PlaceholderVisual';
import { services } from '@/data/services';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((item) => item.id === slug);

  if (!service) {
    return (
      <div className="min-h-screen bg-[#0f1b3d] text-white">
        <Header />
        <main className="pt-32 pb-24 px-6 text-center">Service introuvable.</main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden text-white flex flex-col">
      <PageMeta title={`${service.headline} — AYAS Digital`} description={service.description} />
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="Service"
          title={service.headline}
          description={service.description}
          variant="secondary"
          withAnimation
          visual={
            <PlaceholderVisual
              title={service.headline}
              caption="Visuel métier à remplacer par un schéma ou une capture validée pour ce service."
            />
          }
        />

        {/* Problems & Deliverables */}
        <Section py="lg">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
              <Reveal delay={0}>
                <Card variant="default" className="h-full">
                  <h2 className="font-sora text-2xl font-semibold mb-4">Problématique</h2>
                  <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                    Les équipes ont besoin d'un cadre technique clair pour livrer rapidement sans compromettre la qualité, la sécurité ou l'évolutivité.
                  </p>
                </Card>
              </Reveal>
              <Reveal delay={100}>
                <Card variant="default" className="h-full">
                  <h2 className="font-sora text-2xl font-semibold mb-4">Prestations</h2>
                  <ul className="space-y-3">
                    {service.deliverables.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="text-[#3b6fa0] mt-1 flex-shrink-0" size={16} />
                        <span className="font-manrope text-[#e8edf3]/70 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </div>
          </Container>
        </Section>

        {/* Benefits Grid */}
        <Section variant="secondary" py="lg" withBorder>
          <Container>
            <div className="mb-12">
              <SectionHeading
                eyebrow="Détails"
                title="Détails de service"
                subtitle="Les éléments ci-dessous structurent la mission sans inventer de promesses non validées."
              />
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <StaggerGroup baseDelay={0} staggerDelay={100}>
                <Card variant="default">
                  <h3 className="font-sora text-lg font-semibold mb-3">Bénéfices</h3>
                  <ul className="space-y-2 text-sm text-[#e8edf3]/70">
                    {service.benefits?.slice(0, 3).map((benefit) => (
                      <li key={benefit} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 shrink-0 text-[#3b6fa0]" size={14} />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card variant="default">
                  <h3 className="font-sora text-lg font-semibold mb-3">Collaboration</h3>
                  <ul className="space-y-2 text-sm text-[#e8edf3]/70">
                    {service.collaborationModels?.slice(0, 3).map((model) => (
                      <li key={model} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 shrink-0 text-[#3b6fa0]" size={14} />
                        <span>{model}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card variant="default">
                  <h3 className="font-sora text-lg font-semibold mb-3">Clients</h3>
                  <ul className="space-y-2 text-sm text-[#e8edf3]/70">
                    {service.clients?.slice(0, 3).map((client) => (
                      <li key={client} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 shrink-0 text-[#3b6fa0]" size={14} />
                        <span>{client}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </StaggerGroup>
            </div>
          </Container>
        </Section>

        {/* CTA */}
        <CTASection
          eyebrow="Exemple de mission"
          title="Mission de cadrage et livraison"
          description="Un accompagnement structuré qui combine analyse, conception, exécution et transition vers une exploitation durable."
          primaryAction={{ label: 'Demander un devis', href: '/contact' }}
        />
      </main>

      <Footer />
    </div>
  );
}
