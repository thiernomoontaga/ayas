import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/Container';
import Section from '@/components/Section';
import PageHero from '@/components/PageHero';
import PageMeta from '@/components/PageMeta';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden text-white flex flex-col">
      <PageMeta title="Politique de confidentialité — AYAS Digital" description="Politique de confidentialité et traitement des données personnelles par AYAS Digital." />
      <Header />
      
      <main className="flex-1">
        <PageHero
          eyebrow="Informations légales"
          title="Politique de confidentialité"
          description="Chez AYAS Digital, la protection de vos données personnelles est une priorité absolue."
          variant="secondary"
        />

        {/* Content */}
        <Section py="lg">
          <Container size="narrow">
            <div className="prose prose-invert max-w-none space-y-8">
              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">1. Responsable du traitement</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  AYAS Digital — contact@ayas.digital — est responsable du traitement de vos données personnelles collectées via ce site.
                </p>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">2. Données collectées</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed mb-4">
                  Lors de la soumission du formulaire de contact, nous collectons :
                </p>
                <ul className="font-manrope text-[#e8edf3]/65 leading-relaxed space-y-2 ml-6">
                  <li>• Nom et prénom</li>
                  <li>• Adresse e-mail</li>
                  <li>• Entreprise et fonction</li>
                  <li>• Numéro de téléphone (optionnel)</li>
                  <li>• Message et contexte du projet</li>
                </ul>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">3. Utilisation des données</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  Vos données sont utilisées exclusivement pour :
                </p>
                <ul className="font-manrope text-[#e8edf3]/65 leading-relaxed space-y-2 ml-6 mt-4">
                  <li>• Traiter votre demande de contact</li>
                  <li>• Vous envoyer des informations pertinentes</li>
                  <li>• Vous contacter pour un suivi ou un rendez-vous</li>
                  <li>• Améliorer notre service</li>
                </ul>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">4. Durée de conservation</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  Les données collectées sont conservées pendant la durée nécessaire au traitement de votre demande, soit en général 12 mois, sauf obligation légale contraire.
                </p>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">5. Vos droits</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed mb-4">
                  Conformément au RGPD, vous disposez des droits suivants :
                </p>
                <ul className="font-manrope text-[#e8edf3]/65 leading-relaxed space-y-2 ml-6 mt-4">
                  <li>• Droit d'accès à vos données</li>
                  <li>• Droit de rectification</li>
                  <li>• Droit à l'oubli (suppression)</li>
                  <li>• Droit à la portabilité</li>
                  <li>• Droit d'opposition</li>
                </ul>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed mt-4">
                  Pour exercer ces droits, contactez-nous à contact@ayas.digital.
                </p>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">6. Sécurité des données</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  AYAS Digital implémente des mesures de sécurité appropriées pour protéger vos données contre l'accès, la modification, la divulgation ou la destruction non autorisée.
                </p>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">7. Modifications de cette politique</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  Cette politique peut être mise à jour à tout moment. Vous serez informé de tout changement significatif par e-mail ou par une notification sur le site.
                </p>
              </div>

              <div className="pt-6 mt-12 border-t border-[#3b6fa0]/15">
                <p className="font-manrope text-[#e8edf3]/50 text-sm">
                  Dernière mise à jour: 2025
                </p>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
