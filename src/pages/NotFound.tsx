import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import PlaceholderVisual from "@/components/PlaceholderVisual";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User tried to access a missing page:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden text-white flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center pt-32 pb-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="text-center lg:text-left">
            <Reveal direction="up" delay={0}>
              <div className="mb-8">
                <h1 className="font-sora text-[clamp(3rem,10vw,5rem)] font-bold text-[#3b6fa0] leading-none mb-2">
                  404
                </h1>
                <div className="w-20 h-1 bg-[#3b6fa0] mx-auto lg:mx-0 mb-6" />
              </div>
            </Reveal>

            <Reveal direction="up" delay={100}>
              <p className="font-manrope text-2xl md:text-3xl font-semibold mb-4">
                Désolé, cette page n'existe pas.
              </p>
            </Reveal>

            <Reveal direction="up" delay={200}>
              <p className="font-manrope text-lg text-[#e8edf3]/65 mb-8 max-w-xl mx-auto lg:mx-0">
                La page <span className="font-mono text-[#3b6fa0]">{location.pathname}</span>{" "}
                n'a pas pu être trouvée. Vous pouvez revenir à l'accueil ou explorer nos services.
              </p>
            </Reveal>

            <Reveal direction="up" delay={300}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild variant="primary">
                  <Link to="/">Retour à l'accueil</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/services">Découvrir nos services</Link>
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <PlaceholderVisual
              title="Route introuvable"
              caption="La page demandée n'est pas disponible dans l'arborescence actuelle."
            />
          </Reveal>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
