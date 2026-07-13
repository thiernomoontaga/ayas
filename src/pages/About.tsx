import { ShieldCheck, Sparkles, Users } from 'lucide-react';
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
import { teamMembers } from '@/data/team';

export default function About() {
  const values = [
    { icon: ShieldCheck, title: 'Rigueur', copy: 'Méthodes claires, qualité de livraison et gouvernance.' },
    { icon: Sparkles, title: 'Innovation', copy: 'Approche pragmatique sur les technologies émergentes.' },
    { icon: Users, title: 'Engagement', copy: 'Accompagnement proche et collaboration transparente.' },
  ];

  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden text-white flex flex-col">
      <PageMeta title="À propos — AYAS Digital" description="Découvrez l'approche, les valeurs et l'équipe fondatrice d'AYAS Digital." />
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="À propos"
          title="Un partenaire technique africain pour construire, sécuriser et faire évoluer vos produits numériques."
          description="AYAS Digital s'appuie sur la rigueur, la transparence et la réactivité pour accompagner les entreprises dans leurs projets de transformation numérique."
          variant="secondary"
          visual={
            <PlaceholderVisual
              title="Portrait d'équipe"
              caption="Emplacement réservé pour une photographie réelle de l'équipe ou des fondateurs."
            />
          }
        />

        {/* Mission & Vision */}
        <Section py="lg">
          <Container>
            <div className="grid gap-8 md:grid-cols-2">
              <Reveal delay={0}>
                <Card variant="default">
                  <h3 className="font-sora text-2xl font-semibold mb-4">Mission</h3>
                  <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                    Livrer rapidement des solutions numériques robustes, sécurisées, maintenables et adaptées aux objectifs métier.
                  </p>
                </Card>
              </Reveal>
              <Reveal delay={100}>
                <Card variant="default">
                  <h3 className="font-sora text-2xl font-semibold mb-4">Vision</h3>
                  <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                    Créer des systèmes techniques durables qui soutiennent la croissance des organisations sans compromettre leur sécurité ni leur agilité.
                  </p>
                </Card>
              </Reveal>
            </div>
          </Container>
        </Section>

        {/* Values */}
        <Section variant="secondary" py="lg" withBorder>
          <Container>
            <div className="mb-12">
              <SectionHeading
                eyebrow="Principes"
                title="Nos valeurs"
                subtitle="Un cadre de travail clair pour garder la qualité visible, même dans les projets complexes."
              />
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <StaggerGroup
                baseDelay={0}
                staggerDelay={100}
              >
                {values.map((value) => (
                  <Card key={value.title} variant="default">
                    <value.icon className="text-[#3b6fa0] mb-4" size={24} />
                    <h3 className="font-sora text-lg font-semibold mb-2">{value.title}</h3>
                    <p className="font-manrope text-[#e8edf3]/60 text-sm leading-relaxed">{value.copy}</p>
                  </Card>
                ))}
              </StaggerGroup>
            </div>
          </Container>
        </Section>

        {/* Team */}
        <Section py="lg">
          <Container>
            <div className="mb-12">
              <SectionHeading
                eyebrow="Équipe"
                title="Fondateurs"
                subtitle="Les profils sont conservés comme contenus à compléter lorsque les informations officielles seront validées."
              />
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              <StaggerGroup baseDelay={0} staggerDelay={150}>
                {teamMembers.map((member) => (
                  <Card key={member.name} variant="profile">
                    <div className="mb-6 aspect-[4/3] rounded-2xl border border-dashed border-[#3b6fa0]/25 bg-[#1e3a5f]/20 p-5">
                      <div className="flex h-full items-end">
                        <p className="font-manrope text-xs uppercase tracking-[0.24em] text-[#e8edf3]/40">
                          Portrait réel à ajouter
                        </p>
                      </div>
                    </div>
                    <p className="font-sora text-[#3b6fa0] text-xs uppercase tracking-[0.25em] mb-3">
                      {member.role}
                    </p>
                    <h3 className="font-sora text-xl font-semibold mb-3">{member.name}</h3>
                    <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">{member.summary}</p>
                    {member.isPlaceholder && (
                      <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#e8edf3]/40">Profil à compléter</p>
                    )}
                  </Card>
                ))}
              </StaggerGroup>
            </div>
          </Container>
        </Section>

        {/* CTA */}
        <CTASection
          eyebrow="Écosystème"
          title="ETP4Africa"
          description="Partenaire ou écosystème à compléter avec les informations officielles disponibles."
          primaryAction={{ label: 'Nous contacter', href: '/contact' }}
        />
      </main>

      <Footer />
    </div>
  );
}
