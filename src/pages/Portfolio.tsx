import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import Container from "@/components/Container";
import Section from "@/components/Section";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import PlaceholderVisual from "@/components/PlaceholderVisual";
import { projects, type ProjectItem } from "@/data/projects";

type Category = "Tous" | ProjectItem["category"];

const categories: Category[] = ["Tous", ...Array.from(new Set(projects.map((project) => project.category)))];

function ProjectCard({ project, delay, featured }: { project: ProjectItem; delay: number; featured: boolean }) {
  return (
    <Reveal delay={delay}>
      <Link to={`/portfolio/${project.id}`} className="group relative block h-full min-w-0 overflow-hidden rounded-2xl border border-[#3b6fa0]/15 bg-[#0d1835] transition-all duration-500 hover:border-[#3b6fa0]/50">
        <div className={`relative overflow-hidden ${featured ? "h-72 lg:h-80" : "h-52 lg:h-64"}`}>
          <img
            src={project.imgUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-80"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1835] via-[#0d1835]/40 to-transparent" />

          <div className="absolute inset-0 bg-[#1e3a5f]/0 group-hover:bg-[#1e3a5f]/75 transition-all duration-500 flex flex-col items-start justify-end p-4 sm:p-6 lg:p-8">
            <p className="font-manrope text-[#e8edf3]/80 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 translate-y-3 group-hover:translate-y-0 max-w-sm">
              {project.summary}
            </p>
          </div>

          <span className="absolute top-4 left-4 max-w-[calc(100%-5.5rem)] font-manrope text-[10px] tracking-widest uppercase text-[#3b6fa0] bg-[#0f1b3d]/80 px-2.5 py-1 sm:top-5 sm:left-5 sm:text-xs">
            {project.category}
          </span>
          <span className="absolute top-4 right-4 font-manrope text-xs text-[#e8edf3]/40 sm:top-5 sm:right-5">
            {project.year}
          </span>
          {project.isPlaceholder && (
            <span className="absolute bottom-4 left-4 right-4 w-fit max-w-[calc(100%-2rem)] font-manrope text-[10px] uppercase tracking-[0.18em] text-[#e8edf3]/65 border border-[#e8edf3]/20 bg-[#0f1b3d]/75 px-2.5 py-1 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[calc(100%-2.5rem)] sm:px-3">
              Données à valider
            </span>
          )}
        </div>

        <div className="p-5 sm:p-6 lg:p-8">
          <p className="font-manrope text-xs text-[#e8edf3]/35 mb-2 uppercase tracking-wider">{project.client}</p>
          <h3 className={`font-sora text-white font-semibold leading-snug mb-4 group-hover:text-[#3b6fa0] transition-colors duration-300 ${featured ? "text-xl lg:text-2xl" : "text-base lg:text-lg"}`}>
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="font-manrope text-xs text-[#e8edf3]/40 border border-[#3b6fa0]/20 px-2.5 py-0.5">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <ArrowUpRight size={20} className="text-[#3b6fa0]" />
        </div>
      </Link>
    </Reveal>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState<Category>("Tous");
  const filtered = active === "Tous" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden text-white flex flex-col">
      <PageMeta title="Réalisations — AYAS Digital" description="Découvrez les réalisations et projets en cours de validation pour AYAS Digital." />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="Nos réalisations"
          title="Études de cas et projets sélectionnés"
          description="Une sélection de projets et structures de cas à compléter avec les informations réelles validées. Les placeholders sont signalés clairement."
          variant="secondary"
          withAnimation
          visual={
            <PlaceholderVisual
              title="Galerie projets"
              caption="Les médias actuels servent de placeholders jusqu'à validation des captures et visuels client."
            />
          }
        />

        {/* Category Filter */}
        <Section py="md" variant="default" withBorder>
          <Container>
            <div className="flex min-w-0 items-center gap-0 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`font-manrope text-xs tracking-widest uppercase px-4 sm:px-6 py-3 border-b-2 transition-all duration-300 shrink-0 ${
                    active === cat
                      ? "border-[#3b6fa0] text-white"
                      : "border-transparent text-[#e8edf3]/40 hover:text-[#e8edf3]/70"
                  }`}
                >
                  {cat}
                </button>
              ))}
              <div className="ml-auto hidden sm:flex items-center">
                <span className="font-manrope text-xs text-[#e8edf3]/25">
                  {filtered.length} projet{filtered.length > 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </Container>
        </Section>

        {/* Projects Grid */}
        <Section py="lg">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} delay={i * 75} featured={i === 0} />
              ))}
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
