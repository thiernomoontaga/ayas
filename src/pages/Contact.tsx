import { useState } from 'react';
import { ArrowRight, Clock, Mail, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/Container';
import PageHero from '@/components/PageHero';
import PageMeta from '@/components/PageMeta';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import Card from '@/components/Card';
import CTASection from '@/components/CTASection';
import PlaceholderVisual from '@/components/PlaceholderVisual';
import { Button } from '@/components/ui/button';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden text-white flex flex-col">
      <PageMeta title="Contact — AYAS Digital" description="Contactez AYAS Digital pour discuter de votre projet." />
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="Contact"
          title="Parlons de votre projet"
          description="Envoyez-nous vos demandes, questions ou besoins spécifiques. Nous vous recontacterons dans les meilleurs délais."
          variant="secondary"
          withAnimation
          visual={
            <PlaceholderVisual
              title="Point de contact"
              caption="Composition visuelle légère pour accompagner le formulaire sans ajouter de média générique."
            />
          }
        />

        {/* Contact Form Section */}
        <Section py="lg">
          <Container size="narrow">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Reveal delay={0}>
                  <div>
                    <label htmlFor="name" className="block font-manrope text-sm font-medium text-[#e8edf3] mb-2">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full rounded-xl border border-[#3b6fa0]/20 bg-[#0d1835] px-4 py-3 font-manrope text-[#e8edf3] transition-colors duration-300 hover:border-[#3b6fa0]/50 focus:border-[#3b6fa0] focus:outline-none"
                      placeholder="Votre nom"
                    />
                  </div>
                </Reveal>

                <Reveal delay={50}>
                  <div>
                    <label htmlFor="email" className="block font-manrope text-sm font-medium text-[#e8edf3] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full rounded-xl border border-[#3b6fa0]/20 bg-[#0d1835] px-4 py-3 font-manrope text-[#e8edf3] transition-colors duration-300 hover:border-[#3b6fa0]/50 focus:border-[#3b6fa0] focus:outline-none"
                      placeholder="votre@email.com"
                    />
                  </div>
                </Reveal>
              </div>

              <Reveal delay={100}>
                <div>
                  <label htmlFor="subject" className="block font-manrope text-sm font-medium text-[#e8edf3] mb-2">
                    Sujet
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full rounded-xl border border-[#3b6fa0]/20 bg-[#0d1835] px-4 py-3 font-manrope text-[#e8edf3] transition-colors duration-300 hover:border-[#3b6fa0]/50 focus:border-[#3b6fa0] focus:outline-none"
                    placeholder="Objet de votre message"
                  />
                </div>
              </Reveal>

              <Reveal delay={150}>
                <div>
                  <label htmlFor="message" className="block font-manrope text-sm font-medium text-[#e8edf3] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="w-full resize-none rounded-xl border border-[#3b6fa0]/20 bg-[#0d1835] px-4 py-3 font-manrope text-[#e8edf3] transition-colors duration-300 hover:border-[#3b6fa0]/50 focus:border-[#3b6fa0] focus:outline-none"
                    placeholder="Décrivez votre demande..."
                  />
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="flex flex-col gap-4">
                  <Button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full"
                  >
                    {status === 'loading' ? 'Envoi en cours...' : 'Envoyer le message'}
                    <ArrowRight size={15} />
                  </Button>
                  
                  {status === 'success' && (
                    <p className="text-center text-[#3b6fa0] font-manrope text-sm">
                      ✓ Message envoyé avec succès !
                    </p>
                  )}
                  
                  {status === 'error' && (
                    <p className="text-center text-red-400 font-manrope text-sm">
                      Erreur lors de l'envoi. Veuillez réessayer.
                    </p>
                  )}
                </div>
              </Reveal>
            </form>
          </Container>
        </Section>

        {/* Info Cards */}
        <Section variant="secondary" py="lg" withBorder>
          <Container>
            <div className="grid gap-6 md:grid-cols-3">
              <Reveal delay={0}>
                <Card variant="default">
                  <MapPin className="mb-4 text-[#3b6fa0]" size={22} />
                  <h3 className="font-sora text-lg font-semibold mb-3">Adresse</h3>
                  <p className="font-manrope text-[#e8edf3]/70 text-sm">À compléter</p>
                </Card>
              </Reveal>

              <Reveal delay={100}>
                <Card variant="default">
                  <Mail className="mb-4 text-[#3b6fa0]" size={22} />
                  <h3 className="font-sora text-lg font-semibold mb-3">Email</h3>
                  <p className="font-manrope text-[#e8edf3]/70 text-sm">contact@ayas.digital</p>
                </Card>
              </Reveal>

              <Reveal delay={200}>
                <Card variant="default">
                  <Clock className="mb-4 text-[#3b6fa0]" size={22} />
                  <h3 className="font-sora text-lg font-semibold mb-3">Disponibilité</h3>
                  <p className="font-manrope text-[#e8edf3]/70 text-sm">Sur rendez-vous</p>
                </Card>
              </Reveal>
            </div>
          </Container>
        </Section>

        <CTASection
          eyebrow="Cadrage"
          title="Préparer un échange utile dès le premier contact."
          description="Ajoutez le contexte, vos contraintes et vos objectifs prioritaires pour accélérer la qualification."
          primaryAction={{ label: 'Découvrir nos services', href: '/services' }}
          secondaryAction={{ label: 'Voir nos réalisations', href: '/portfolio' }}
          variant="contrast"
        />
      </main>

      <Footer />
    </div>
  );
}
