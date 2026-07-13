import { useParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/Container';
import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';
import PageMeta from '@/components/PageMeta';
import Card from '@/components/Card';
import Reveal from '@/components/Reveal';
import Section from '@/components/Section';
import SectionHeading from '@/components/SectionHeading';
import PlaceholderVisual from '@/components/PlaceholderVisual';
import { projects } from '@/data/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0f1b3d] text-white">
        <Header />
        <main className="pt-32 pb-24 px-6 text-center">Projet introuvable.</main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden text-white flex flex-col">
      <PageMeta title={`${project.title} — AYAS Digital`} description={project.summary} />
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="Réalisation"
          title={project.title}
          description={project.summary}
          variant="secondary"
          withAnimation
          visual={
            <PlaceholderVisual
              title="Visuel de cas client"
              caption="Placeholder à remplacer par une capture, une photo projet ou un média validé."
            />
          }
        />

        <Section variant="secondary" py="md" withBorder>
          <Container>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ['Secteur', project.category || 'À préciser'],
                ['Statut média', 'Placeholder temporaire'],
                ['Contenu', 'À compléter avec données validées'],
              ].map(([label, value]) => (
                <Reveal key={label}>
                  <Card variant="metric" className="h-full">
                    <p className="mb-2 font-manrope text-xs uppercase tracking-[0.25em] text-[#3b6fa0]">{label}</p>
                    <p className="font-sora text-lg font-semibold text-white">{value}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        {/* Context & Objectives */}
        <Section py="lg">
          <Container>
            <div className="mb-12">
              <SectionHeading
                eyebrow="Lecture projet"
                title="Contexte et objectifs"
                subtitle="Une structure prête à recevoir les informations réelles du projet, sans créer de faux résultats."
              />
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              <Reveal delay={0}>
                <Card variant="default">
                  <h2 className="font-sora text-2xl font-semibold mb-4">Contexte</h2>
                  <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                    Ce détail de projet est conçu comme un modèle éditorial à compléter avec les informations réelles et validées.
                  </p>
                </Card>
              </Reveal>
              <Reveal delay={100}>
                <Card variant="default">
                  <h2 className="font-sora text-2xl font-semibold mb-4">Objectifs</h2>
                  <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                    Clarifier les besoins métier, sécuriser la livraison et préparer une évolution technique durable.
                  </p>
                </Card>
              </Reveal>
            </div>
          </Container>
        </Section>

        {/* Solution */}
        <Section variant="secondary" py="lg" withBorder>
          <Container>
            <Reveal delay={0}>
              <Card variant="default" className="lg:p-10">
                <h2 className="font-sora text-2xl font-semibold mb-4">Solution</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  Une approche pragmatique mêlant conseil, architecture, développement et accompagnement de bout en bout.
                </p>
              </Card>
            </Reveal>
          </Container>
        </Section>

        <Section py="lg">
          <Container>
            <div className="mb-12">
              <SectionHeading
                eyebrow="Galerie"
                title="Médias à compléter"
                subtitle="Ces cadres gardent le rythme visuel de la page en attendant les assets réels."
              />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Reveal>
                <PlaceholderVisual title="Capture produit" caption="À remplacer avant production." />
              </Reveal>
              <Reveal delay={100}>
                <PlaceholderVisual title="Schéma d'architecture" caption="À remplacer avant production." />
              </Reveal>
            </div>
          </Container>
        </Section>

        {/* CTA */}
        <CTASection
          eyebrow="CTA"
          title="Vous avez un besoin comparable ?"
          description="Nous pouvons préparer une structure de mission adaptée à votre contexte."
          primaryAction={{ label: 'Prendre contact', href: '/contact' }}
        />
      </main>

      <Footer />
    </div>
  );
}
