import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Container from '@/components/Container';
import Section from '@/components/Section';
import PageHero from '@/components/PageHero';
import PageMeta from '@/components/PageMeta';

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden text-white flex flex-col">
      <PageMeta title="Mentions légales — AYAS Digital" description="Informations légales et conditions d'utilisation du site AYAS Digital." />
      <Header />
      
      <main className="flex-1">
        <PageHero
          eyebrow="Informations légales"
          title="Mentions légales"
          description="Informations d'identification et conditions générales d'utilisation du site."
          variant="secondary"
        />

        {/* Content */}
        <Section py="lg">
          <Container size="narrow">
            <div className="prose prose-invert max-w-none space-y-8">
              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">1. Informations légales</h2>
                <div className="font-manrope text-[#e8edf3]/65 leading-relaxed space-y-3">
                  <p><strong className="text-[#e8edf3]">Nom de la structure:</strong> AYAS Digital</p>
                  <p><strong className="text-[#e8edf3]">Forme juridique:</strong> À compléter</p>
                  <p><strong className="text-[#e8edf3]">Siège social:</strong> À compléter</p>
                  <p><strong className="text-[#e8edf3]">Contact:</strong> contact@ayas.digital</p>
                </div>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">2. Responsable du site</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  Le site est édité par AYAS Digital, représentée par ses fondateurs.
                </p>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">3. Conditions d'utilisation</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed mb-4">
                  L'accès et l'utilisation de ce site sont soumis aux conditions suivantes:
                </p>
                <ul className="font-manrope text-[#e8edf3]/65 leading-relaxed space-y-2 ml-6 mt-4">
                  <li>• Le contenu du site est fourni à titre informatif</li>
                  <li>• Les utilisateurs acceptent de ne pas utiliser le site de manière contraire à la loi</li>
                  <li>• Les liens externes ne sont pas sous notre contrôle</li>
                  <li>• Nous nous réservons le droit de modifier le site à tout moment</li>
                </ul>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">4. Propriété intellectuelle</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  Tous les contenus du site (textes, images, logos, graphiques) sont la propriété d'AYAS Digital ou de ses partenaires et sont protégés par la loi sur les droits d'auteur. Toute reproduction sans autorisation est interdite.
                </p>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">5. Limitation de responsabilité</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  AYAS Digital ne peut être tenu responsable des dommages directs ou indirects résultant de l'accès ou de l'utilisation de ce site, y compris les pertes de profit, les interruptions d'activité ou les erreurs de données.
                </p>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">6. Liens externes</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  Les liens externes présents sur ce site sont fournis à titre informatif uniquement. AYAS Digital n'endosse pas nécessairement le contenu des sites tiers.
                </p>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">7. Données personnelles</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  Pour plus d'informations sur le traitement de vos données personnelles, consultez notre <a href="/privacy-policy" className="text-[#3b6fa0] hover:underline">politique de confidentialité</a>.
                </p>
              </div>

              <div>
                <h2 className="font-sora text-2xl font-semibold mb-4">8. Droit applicable et juridiction</h2>
                <p className="font-manrope text-[#e8edf3]/65 leading-relaxed">
                  Ces mentions légales sont régies par le droit français. En cas de litige, les tribunaux français seront compétents.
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
