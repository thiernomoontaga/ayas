import { Layers3, Sparkles } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/Container';
import Section from '@/components/Section';
import PageHero from '@/components/PageHero';
import PageMeta from '@/components/PageMeta';
import CTASection from '@/components/CTASection';
import Card from '@/components/Card';
import Reveal from '@/components/Reveal';
import StaggerGroup from '@/components/StaggerGroup';
import SectionHeading from '@/components/SectionHeading';
import PlaceholderVisual from '@/components/PlaceholderVisual';

const innovationAreas = [
  {
    title: 'Facturation',
    description: 'Conception d\'outils de facturation adaptés aux processus métier et aux contraintes réglementaires.',
  },
  {
    title: 'E-commerce cloud',
    description: 'Plateformes commerciales évolutives, intégrées et prêtes pour les usages multi-canaux.',
  },
  {
    title: 'EdTech & LMS',
    description: 'Expériences d\'apprentissage numériques et plateformes de contenu adaptées à différents publics.',
  },
  {
    title: 'Outils métiers',
    description: 'Applications spécifiques conçues pour automatiser les opérations et améliorer la visibilité.',
  },
  {
    title: 'Tableaux de bord',
    description: 'Visualisation des données métiers et pilotage décisionnel.',
  },
  {
    title: 'Infrastructure cloud',
    description: 'Fondations techniques robustes pour héberger, sécuriser et faire évoluer les services.',
  },
];

export default function Innovation() {
  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden text-white flex flex-col">
      <PageMeta title="Innovation & SaaS — AYAS Digital" description="Exploration de solutions SaaS, outils métiers et innovations digitales par AYAS Digital." />
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="Innovation & SaaS"
          title="Explorer des pistes d'innovation avec un cadre technique solide."
          description="Nous accompagnons la conception de concepts et de solutions digitales à forte valeur métier, tout en garantissant une base technique fiable."
          variant="secondary"
          visual={
            <PlaceholderVisual
              title="Mockup produit SaaS"
              caption="Placeholder premium pour une future capture d'interface ou démonstration produit validée."
            />
          }
        />

        {/* Innovation Areas */}
        <Section py="lg">
          <Container>
            <div className="mb-12">
              <SectionHeading
                eyebrow="Domaines"
                title="Domaines d'exploration"
                subtitle="Des pistes structurées pour transformer une opportunité métier en produit exploitable."
              />
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              <StaggerGroup baseDelay={0} staggerDelay={75}>
                {innovationAreas.map((area) => (
                  <Card key={area.title} variant="default">
                    <div className="flex items-center gap-3 mb-4">
                      <Sparkles className="text-[#3b6fa0]" size={20} />
                      <h3 className="font-sora text-lg font-semibold">{area.title}</h3>
                    </div>
                    <p className="font-manrope text-[#e8edf3]/60 leading-relaxed">{area.description}</p>
                  </Card>
                ))}
              </StaggerGroup>
            </div>
          </Container>
        </Section>

        <Section variant="secondary" py="lg" withBorder>
          <Container>
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <Reveal>
                <PlaceholderVisual
                  title="Architecture SaaS"
                  caption="Schéma neutre à remplacer par un visuel d'architecture ou une capture produit réelle."
                />
              </Reveal>
              <Reveal delay={120}>
                <Card variant="default">
                  <p className="mb-3 font-manrope text-xs uppercase tracking-[0.3em] text-[#3b6fa0]">
                    Cadre de conception
                  </p>
                  <h2 className="mb-4 font-sora text-[clamp(1.8rem,3vw,2.5rem)] font-bold leading-tight">
                    Une innovation sobre, testable et prête à évoluer.
                  </h2>
                  <p className="font-manrope leading-relaxed text-[#e8edf3]/65">
                    Nous privilégions des prototypes compréhensibles, des socles techniques maintenables et des jalons qui permettent de décider sans masquer les inconnues.
                  </p>
                </Card>
              </Reveal>
            </div>
          </Container>
        </Section>

        {/* CTA */}
        <CTASection
          icon={<Layers3 size={28} />}
          eyebrow="Partenariat"
          title="Devenir partenaire"
          description="Nous développons des collaborations autour d'innovations concrètes, d'outils métiers et de services cloud."
          primaryAction={{ label: 'Nous contacter', href: '/contact' }}
        />
      </main>

      <Footer />
    </div>
  );
}
