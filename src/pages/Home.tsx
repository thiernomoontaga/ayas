import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { sectors, trustLogos, collaborationModels } from "@/data/insights";
import { projects } from "@/data/projects";

const stats = [
  { value: "À valider", label: "Années d’expérience" },
  { value: "À valider", label: "impact économique documenté" },
  { value: "À valider", label: "rétention client" },
  { value: "À valider", label: "clients accompagnés" },
];

const capabilities = [
  {
    index: "01",
    title: "Infrastructure cloud",
    description:
      "Concevoir des plateformes cloud résilientes et scalables sur AWS, GCP et Azure — adaptées aux charges de travail d’entreprise et aux exigences de conformité.",
  },
  {
    index: "02",
    title: "IA & stratégie data",
    description:
      "Des data lakes aux pipelines de machine learning en production. Nous concevons l’infrastructure analytique qui transforme les données brutes en véritable avantage stratégique.",
  },
  {
    index: "03",
    title: "Transformation numérique",
    description:
      "Gestion de programmes de bout en bout des changements pilotés par la technologie — de la modernisation des systèmes hérités au développement de plateformes greenfield.",
  },
  {
    index: "04",
    title: "Architecture d’entreprise",
    description:
      "Intégration inter-systèmes, stratégie d’API et conception de microservices qui préservent l’évolutivité de votre patrimoine technologique.",
  },
];

const selectedWork = projects.slice(0, 3);

function FadeSection({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <Reveal delay={delay} className={className}>{children}</Reveal>;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden">
      <PageMeta title="AYAS Digital — Conseil et développement logiciel" description="AYAS Digital accompagne les entreprises dans la transformation numérique, le développement logiciel, le cloud et la cybersécurité." />
      <Header />

      {/* ── HERO ── */}
      <section className="relative min-h-[100svh] flex items-center pt-16">
        {/* Background geometric */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Grid lines */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(59,111,160,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(59,111,160,0.08) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
          {/* Right geometric panel */}
          <div className="absolute top-0 right-0 w-full lg:w-[45%] h-full bg-[#1e3a5f]/30" />
          <div className="absolute top-1/4 right-4 w-24 h-24 border border-[#3b6fa0]/30 rotate-45 opacity-35 sm:right-8 sm:w-40 sm:h-40 lg:right-20 lg:opacity-50" />
          <div className="absolute top-1/3 right-10 w-16 h-16 border border-[#3b6fa0]/20 rotate-12 opacity-30 sm:right-16 sm:w-24 sm:h-24 lg:right-36 lg:opacity-40" />
          <div className="absolute bottom-1/4 right-2 w-36 h-36 border border-[#3b6fa0]/10 -rotate-12 opacity-25 sm:right-4 sm:w-64 sm:h-64 lg:right-12 lg:opacity-30" />
          {/* Abstract lines */}
          <svg className="absolute right-0 top-0 w-full lg:w-[50%] h-full opacity-20" viewBox="0 0 600 800" fill="none" preserveAspectRatio="xMidYMid slice">
            <line x1="0" y1="200" x2="600" y2="400" stroke="#3b6fa0" strokeWidth="0.5" />
            <line x1="0" y1="400" x2="600" y2="200" stroke="#3b6fa0" strokeWidth="0.5" />
            <line x1="300" y1="0" x2="300" y2="800" stroke="#3b6fa0" strokeWidth="0.5" />
            <circle cx="300" cy="400" r="150" stroke="#3b6fa0" strokeWidth="0.5" />
            <circle cx="300" cy="400" r="250" stroke="#1e3a5f" strokeWidth="1" />
            <rect x="150" y="250" width="300" height="300" stroke="#3b6fa0" strokeWidth="0.5" strokeDasharray="8 8" />
          </svg>
        </div>

        <div className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 grid min-w-0 grid-cols-1 lg:grid-cols-[60%_40%] gap-10 lg:gap-0 items-center py-20 sm:py-24 lg:py-0">
          {/* Left: Typography */}
          <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
            <FadeSection delay={100}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-px bg-[#3b6fa0]" />
                <span className="font-manrope text-xs tracking-widest uppercase text-[#3b6fa0]">
                  Transformation numérique
                </span>
              </div>
            </FadeSection>

            <FadeSection delay={200}>
              <h1 className="font-sora text-[clamp(2.15rem,13vw,5.5rem)] font-bold leading-[1.05] tracking-tight text-white">
                Nous construisons l’<span className="text-[#3b6fa0]">infrastructure</span>{" "}
                de l’entreprise de demain
              </h1>
            </FadeSection>

            <FadeSection delay={350}>
              <p className="font-manrope text-[#e8edf3]/65 text-base sm:text-lg leading-relaxed max-w-[520px]">
                AYAS Digital accompagne les directions techniques et métiers pour concevoir et livrer des transformations numériques critiques. Stratégie, ingénierie et exécution — réunies.
              </p>
            </FadeSection>

            <FadeSection delay={480}>
              <div className="flex w-full min-w-0 flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 sm:gap-5 pt-2">
                <Link
                  to="/services"
                  className="group flex w-full items-center justify-center gap-3 bg-[#3b6fa0] px-5 py-4 text-center font-sora text-xs uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#1e3a5f] sm:w-auto sm:px-8 sm:text-sm"
                >
                  Explorer les services
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/portfolio"
                  className="font-manrope text-sm text-[#e8edf3]/60 hover:text-white transition-colors duration-300 flex items-center justify-center sm:justify-start gap-2"
                >
                  Voir les études de cas
                  <ChevronRight size={14} />
                </Link>
              </div>
            </FadeSection>
          </div>

          {/* Right: Abstract Visual */}
          <div className="hidden lg:flex items-center justify-center relative h-[500px]">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Large square */}
              <div className="absolute w-72 h-72 border border-[#3b6fa0]/40 rotate-12" />
              <div className="absolute w-56 h-56 border border-[#3b6fa0]/25 -rotate-6" />
              {/* Inner accent block */}
              <div className="relative w-32 h-32 bg-[#1e3a5f] border border-[#3b6fa0]/60 flex items-center justify-center">
                <div className="w-16 h-16 bg-[#3b6fa0]/30 border border-[#3b6fa0]" />
              </div>
              {/* Corner accents */}
              <div className="absolute top-8 right-8 w-4 h-4 bg-[#3b6fa0]" />
              <div className="absolute bottom-12 left-12 w-3 h-3 bg-[#3b6fa0]/60" />
              <div className="absolute top-20 left-16 w-2 h-2 bg-white/20" />
              {/* Label */}
              <div className="absolute bottom-20 right-6 text-right">
                <p className="font-sora text-xs tracking-widest uppercase text-[#3b6fa0]/60">AYAS Digital</p>
                <p className="font-manrope text-xs text-[#e8edf3]/30">Est. 2010</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 opacity-40 sm:flex lg:bottom-10">
          <div className="w-px h-12 bg-gradient-to-b from-[#3b6fa0] to-transparent animate-pulse" />
          <span className="font-manrope text-[10px] tracking-widest uppercase text-[#e8edf3]/50">Défilement</span>
        </div>
      </section>

      {/* ── TRUST BAND ── */}
      <section className="bg-[#1e3a5f]/40 border-t border-b border-[#3b6fa0]/15">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-8">
          <FadeSection>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <p className="font-manrope text-xs uppercase tracking-[0.3em] text-[#3b6fa0]">Références à valider</p>
              <div className="flex flex-wrap gap-3">
                {trustLogos.map((logo) => (
                  <span key={logo.name} className="rounded-full border border-[#3b6fa0]/20 px-4 py-2 text-sm text-[#e8edf3]/70">
                    {logo.name}
                  </span>
                ))}
              </div>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-[#1e3a5f]/40 border-t border-b border-[#3b6fa0]/15">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-[#3b6fa0]/20">
          {stats.map((stat, i) => (
            <FadeSection key={i} delay={i * 100} className="flex flex-col gap-2 px-0 lg:px-10 first:pl-0">
              <span className="font-sora text-[clamp(1.65rem,9vw,3rem)] font-bold text-white">{stat.value}</span>
              <span className="font-manrope text-xs text-[#e8edf3]/50 uppercase tracking-wider">{stat.label}</span>
            </FadeSection>
          ))}
        </div>
      </section>

      {/* ── ABOUT / SECTORS ── */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-24 lg:py-32 grid min-w-0 gap-8 sm:gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <FadeSection>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-[#3b6fa0]" />
            <span className="font-manrope text-xs tracking-widest uppercase text-[#3b6fa0]">À propos</span>
          </div>
          <h2 className="font-sora text-[clamp(2rem,3.3vw,2.7rem)] font-bold text-white max-w-xl mb-6">
            Un accompagnement technique sérieux pour des organisations en transformation.
          </h2>
          <p className="font-manrope text-[#e8edf3]/65 text-base leading-relaxed max-w-2xl">
            AYAS Digital aide les startups, PME et directions techniques à construire des produits numériques robustes, sécurisés et évolutifs.
          </p>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-manrope text-sm text-[#3b6fa0] hover:text-white transition-colors duration-300">
            En savoir plus <ArrowRight size={14} />
          </Link>
        </FadeSection>

        <FadeSection delay={120}>
          <div className="rounded-2xl sm:rounded-3xl border border-[#3b6fa0]/15 bg-[#0d1835]/80 p-5 sm:p-8">
            <h3 className="font-sora text-xl font-semibold text-white mb-6">Secteurs d’activité</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {sectors.map((sector) => (
                <div key={sector} className="rounded-2xl border border-[#3b6fa0]/15 bg-[#1e3a5f]/25 px-4 py-3 text-sm text-[#e8edf3]/70">
                  {sector}
                </div>
              ))}
            </div>
          </div>
        </FadeSection>
      </section>

      {/* ── CAPABILITIES ── */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-24 lg:py-32">
        <FadeSection>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-[#3b6fa0]" />
            <span className="font-manrope text-xs tracking-widest uppercase text-[#3b6fa0]">Ce que nous faisons</span>
          </div>
          <h2 className="font-sora text-[clamp(1.85rem,10vw,3rem)] font-bold text-white max-w-xl mb-12 sm:mb-16">
            Quatre disciplines. Une seule vision stratégique.
          </h2>
        </FadeSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {capabilities.map((cap, i) => (
            <FadeSection key={i} delay={i * 80} className="group">
              <div className="border-t border-[#3b6fa0]/20 py-10 px-0 md:pr-12 hover:border-[#3b6fa0]/50 transition-colors duration-300 cursor-default">
                <div className="flex min-w-0 items-start gap-4 sm:gap-6">
                  <span className="font-sora text-[#3b6fa0]/40 text-sm font-light mt-1 shrink-0">{cap.index}</span>
                  <div>
                    <h3 className="font-sora text-white text-xl font-semibold mb-3 group-hover:text-[#3b6fa0] transition-colors duration-300">
                      {cap.title}
                    </h3>
                    <p className="font-manrope text-[#e8edf3]/55 text-sm leading-relaxed">{cap.description}</p>
                    <Link
                      to="/services"
                      className="mt-5 inline-flex items-center gap-2 font-manrope text-xs text-[#3b6fa0]/60 group-hover:text-[#3b6fa0] transition-colors duration-300 uppercase tracking-wider"
                    >
                      En savoir plus <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </section>

      {/* ── COLLABORATION MODELS ── */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pb-16 sm:pb-24 lg:pb-32">
        <FadeSection>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-[#3b6fa0]" />
            <span className="font-manrope text-xs tracking-widest uppercase text-[#3b6fa0]">Méthodes de collaboration</span>
          </div>
          <h2 className="font-sora text-[clamp(2rem,3.3vw,2.7rem)] font-bold text-white max-w-xl mb-10">
            Des modes d’engagement adaptés à chaque contexte.
          </h2>
        </FadeSection>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {collaborationModels.map((model, index) => (
            <FadeSection key={model} delay={index * 80}>
              <div className="rounded-2xl border border-[#3b6fa0]/15 bg-[#0d1835]/80 p-6 h-full">
                <p className="font-sora text-[#3b6fa0] text-sm uppercase tracking-[0.2em] sm:tracking-[0.25em] mb-3">0{index + 1}</p>
                <h3 className="font-sora text-lg font-semibold text-white mb-3">{model}</h3>
                <p className="font-manrope text-[#e8edf3]/60 text-sm leading-relaxed">
                  Approche flexible pour la mise en œuvre de projets ponctuels, continus ou de long terme.
                </p>
              </div>
            </FadeSection>
          ))}
        </div>
      </section>

      {/* ── SELECTED WORK ── */}
      <section className="bg-[#0d1835] py-24 lg:py-32">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <FadeSection>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-px bg-[#3b6fa0]" />
                  <span className="font-manrope text-xs tracking-widest uppercase text-[#3b6fa0]">Nos réalisations</span>
                </div>
                <h2 className="font-sora text-[clamp(2rem,3.5vw,3rem)] font-bold text-white">Projets sélectionnés</h2>
              </div>
              <Link
                to="/portfolio"
                className="font-manrope text-sm text-[#3b6fa0] hover:text-white transition-colors duration-300 flex items-center gap-2 group"
              >
                Voir tous les projets
                <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </FadeSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {selectedWork.map((work, i) => (
              <FadeSection key={i} delay={i * 100}>
                <Link to={`/portfolio/${work.id}`} className="group block relative overflow-hidden bg-[#1e3a5f]/30 border border-[#3b6fa0]/15 hover:border-[#3b6fa0]/40 transition-all duration-500">
                  <div className="relative overflow-hidden h-56">
                    <img
                      src={work.imgUrl}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70 group-hover:opacity-90"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1b3d] via-[#0f1b3d]/20 to-transparent" />
                    <div className="absolute inset-0 bg-[#1e3a5f]/0 group-hover:bg-[#1e3a5f]/70 transition-all duration-500 flex items-center justify-center">
                      <span className="font-sora text-xs tracking-widest uppercase text-white opacity-0 group-hover:opacity-100 transition-opacity duration-400 border border-white/40 px-3 py-2 sm:px-4">
                        Voir le projet
                      </span>
                    </div>
                    <span className="absolute top-4 left-4 max-w-[calc(100%-2rem)] font-manrope text-[10px] tracking-widest uppercase text-[#3b6fa0] bg-[#0f1b3d]/80 px-2.5 py-1 sm:text-xs sm:px-3">
                      {work.category}
                    </span>
                    {work.isPlaceholder && (
                      <span className="absolute bottom-4 left-4 right-4 w-fit max-w-[calc(100%-2rem)] font-manrope text-[10px] uppercase tracking-[0.16em] text-[#e8edf3]/70 border border-[#e8edf3]/20 bg-[#0f1b3d]/75 px-2.5 py-1 sm:right-auto sm:px-3 sm:tracking-[0.2em]">
                        Données à valider
                      </span>
                    )}
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="font-manrope text-xs text-[#e8edf3]/35 mb-2">{work.client} · {work.year}</p>
                    <h3 className="font-sora text-white text-base font-semibold leading-snug group-hover:text-[#3b6fa0] transition-colors duration-300">
                      {work.title}
                    </h3>
                  </div>
                </Link>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <CTASection
        eyebrow="Prochaines étapes"
        title="Prêt à lancer votre transformation ?"
        description="Nos responsables sont disponibles pour un échange discret sur vos besoins de programme."
        primaryAction={{ label: "Planifier un échange", href: "/contact" }}
        secondaryAction={{ label: "Voir les réalisations", href: "/portfolio" }}
        variant="accent"
      />

      <Footer />
    </div>
  );
}
