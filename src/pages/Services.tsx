import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import Container from "@/components/Container";
import Section from "@/components/Section";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import PlaceholderVisual from "@/components/PlaceholderVisual";

const services = [
  {
    id: "cloud",
    label: "Solutions cloud",
    shortLabel: "Cloud",
    headline: "Architecture cloud d'entreprise",
    tagline: "Concevoir pour l'échelle. Construire pour la résilience.",
    description:
      "AYAS Digital conçoit des environnements cloud prêts à l'emploi dès le lancement. Nous allons au-delà du simple lift-and-shift pour proposer une transformation cloud-native orientée coût, sécurité et performance à l'échelle de l'entreprise.",
    img_url: "https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_60d3d18d96_1f9baf49e387b20f.png",
    deliverables: [
      "Évaluation de readiness cloud",
      "Conception d'architecture multi-cloud et hybride",
      "Infrastructure as Code (Terraform, Pulumi)",
      "Cadre FinOps et gouvernance des coûts",
      "Évaluation de sécurité et architecture Zero Trust",
      "Mise en place d'un Cloud Centre of Excellence (CCoE)",
    ],
    platforms: ["AWS", "Google Cloud", "Microsoft Azure", "Kubernetes", "Terraform"],
    stats: [
      { value: "À valider", label: "réduction moyenne des coûts" },
      { value: "À valider", label: "SLA de disponibilité atteint" },
      { value: "À valider", label: "migrations cloud livrées" },
    ],
  },
  {
    id: "ai",
    label: "IA & stratégie data",
    shortLabel: "IA/Data",
    headline: "Intelligence IA & data",
    tagline: "Des données brutes à un avantage stratégique.",
    description:
      "Nous concevons l'infrastructure analytique et les systèmes intelligents qui permettent aux entreprises de passer d'un reporting réactif à une prise de décision prédictive et autonome. De la data mesh aux pipelines ML en production, nous créons des solutions durables.",
    img_url: "https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_604ca679a3_0cb5fa62b9cc5396.png",
    deliverables: [
      "Stratégie d'entreprise data & gouvernance",
      "Architecture Data Mesh & Data Lake",
      "Ingénierie de plateformes ML (MLOps)",
      "Intégration LLM & pipelines RAG",
      "Infrastructure d'analytique en temps réel",
      "Cadre IA responsable & conformité",
    ],
    platforms: ["Databricks", "Snowflake", "dbt", "Kafka", "Vertex AI", "SageMaker"],
    stats: [
      { value: "À valider", label: "réduction moyenne du risque de défaut" },
      { value: "À valider", label: "inférences ML par jour" },
      { value: "À valider", label: "amélioration de la précision diagnostique" },
    ],
  },
  {
    id: "transformation",
    label: "Transformation numérique",
    shortLabel: "Transformation",
    headline: "Programmes de transformation numérique",
    tagline: "Stratégie. Exécution. Résultat mesurable.",
    description:
      "Nous pilotons des programmes de transformation numérique de bout en bout — en prenant en charge la gestion de programme, la livraison technologique et le changement organisationnel. Nous nous intégrons à votre structure et assumons la responsabilité des résultats, pas seulement des livrables.",
    img_url: "https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_1736ce63ca_b0e8136fd78c87fe.png",
    deliverables: [
      "Évaluation du niveau de maturité numérique",
      "Développement de feuille de route technologique",
      "Programme de modernisation du patrimoine existant",
      "Livraison Agile à grande échelle",
      "Sélection de fournisseurs & accompagnement achats",
      "Conseil en gestion du changement exécutif",
    ],
    platforms: ["SAFe", "TOGAF", "AWS", "Azure", "Jira", "Confluence"],
    stats: [
      { value: "À valider", label: "chiffre d'affaires débloqué" },
      { value: "À valider", label: "taux de livraison de programmes" },
      { value: "À valider", label: "ROI moyen en 24 mois" },
    ],
  },
  {
    id: "architecture",
    label: "Architecture d'entreprise",
    shortLabel: "Architecture",
    headline: "Architecture d'entreprise et solutions",
    tagline: "Concevoir des systèmes pensés pour durer des décennies.",
    description:
      "Une bonne architecture est invisible lorsqu'elle fonctionne — et catastrophique lorsqu'elle échoue. AYAS Digital conçoit les systèmes, APIs et patterns d'intégration qui créent des fondations techniques durables et extensibles pour l'entreprise moderne.",
    img_url: "https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_1ac8c955e5_ea3b49c496d5a410.png",
    deliverables: [
      "Revue d'architecture d'entreprise",
      "Stratégie et conception d'API (REST, GraphQL, gRPC)",
      "Décomposition en microservices",
      "Architecture orientée événements (Kafka, SNS)",
      "Ingénierie de plateforme d'intégration (iPaaS)",
      "Standards et gouvernance technologiques",
    ],
    platforms: ["Domain-Driven Design", "OpenAPI", "AsyncAPI", "Kong", "Apigee", "MuleSoft"],
    stats: [
      { value: "À valider", label: "intégrations tierces livrées" },
      { value: "À valider", label: "appels API traités quotidiennement" },
      { value: "À valider", label: "systèmes hérités unifiés sur une seule plateforme" },
    ],
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <div className="min-h-screen bg-[#0f1b3d] overflow-x-hidden text-white flex flex-col">
      <PageMeta title="Services — AYAS Digital" description="Découvrez les services de conseil, développement, régie et innovation proposés par AYAS Digital." />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="Ce que nous proposons"
          title="Capacités de services"
          description="Quatre disciplines intégrées qui couvrent l'ensemble du spectre de la transformation numérique d'entreprise. Sélectionnez une capacité pour découvrir comment nous la livrons."
          variant="secondary"
          withAnimation
          visual={
            <PlaceholderVisual
              title="Cartographie des capacités"
              caption="Visuel de synthèse à remplacer par un schéma de services validé."
            />
          }
        />

        {/* Service Navigator */}
        <Section py="lg">
          <Container>
            <div className="flex min-w-0 flex-col lg:flex-row gap-0 lg:gap-12">
              {/* Sidebar Tabs */}
              <div className="w-full lg:w-72 xl:w-80 shrink-0 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible border-b lg:border-b-0 lg:border-r border-[#3b6fa0]/20 pb-1 lg:pb-0 mb-8 lg:mb-0 lg:pr-12 gap-0">
                {services.map((svc) => (
                  <button
                    key={svc.id}
                    onClick={() => setActiveService(svc)}
                    className={`group flex min-w-0 items-center justify-between text-left px-0 py-5 border-b lg:border-b border-t-0 border-[#3b6fa0]/10 transition-all duration-300 shrink-0 w-auto lg:w-full pr-4 lg:pr-0 ${
                      activeService.id === svc.id ? "border-[#3b6fa0]/40" : ""
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <div
                        className={`w-0.5 h-8 transition-all duration-300 ${
                          activeService.id === svc.id ? "bg-[#3b6fa0]" : "bg-transparent"
                        }`}
                      />
                      <span
                        className={`font-sora text-xs sm:text-sm font-medium transition-colors duration-300 whitespace-nowrap ${
                          activeService.id === svc.id
                            ? "text-white"
                            : "text-[#e8edf3]/40 group-hover:text-[#e8edf3]/70"
                        }`}
                      >
                        <span className="hidden lg:inline">{svc.label}</span>
                        <span className="lg:hidden">{svc.shortLabel}</span>
                      </span>
                    </div>
                    <ChevronRight
                      size={14}
                      className={`transition-all duration-300 shrink-0 hidden lg:block ${
                        activeService.id === svc.id
                          ? "text-[#3b6fa0] translate-x-1"
                          : "text-transparent group-hover:text-[#3b6fa0]/40"
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Content Panel */}
              <div className="flex-1 min-w-0" key={activeService.id}>
                <Reveal delay={0}>
                  {/* Image */}
                  <div className="w-full h-48 sm:h-52 lg:h-64 overflow-hidden mb-8 sm:mb-10 relative rounded-2xl">
                    <img
                      src={activeService.img_url}
                      alt={activeService.headline}
                      className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0f1b3d] via-transparent to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f1b3d] via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                      <span className="font-sora font-bold text-white text-xs sm:text-sm tracking-wider uppercase opacity-80">
                        {activeService.headline}
                      </span>
                    </div>
                  </div>

                  {/* Tagline */}
                  <p className="font-sora text-[#3b6fa0] text-xs tracking-[0.18em] sm:tracking-widest uppercase mb-3">{activeService.tagline}</p>

                  {/* Headline */}
                  <h2 className="font-sora text-[clamp(1.75rem,3vw,2.75rem)] font-bold text-white mb-6 leading-tight">
                    {activeService.headline}
                  </h2>

                  {/* Description */}
                  <p className="font-manrope text-[#e8edf3]/60 text-base leading-relaxed mb-10 max-w-2xl">
                    {activeService.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-[#3b6fa0]/15 mb-10">
                    {activeService.stats.map((stat, i) => (
                      <div
                        key={i}
                        className={`px-6 py-6 ${i < activeService.stats.length - 1 ? "border-b border-[#3b6fa0]/15 sm:border-b-0 sm:border-r" : ""}`}
                      >
                        <div className="font-sora text-xl md:text-2xl font-bold text-white mb-1">{stat.value}</div>
                        <div className="font-manrope text-xs text-[#e8edf3]/40 uppercase tracking-wider">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                    {/* Deliverables */}
                    <div>
                      <h4 className="font-sora text-xs tracking-widest uppercase text-[#3b6fa0] mb-5">Ce que nous livrons</h4>
                      <ul className="flex flex-col gap-3">
                        {activeService.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <CheckCircle2 size={14} className="text-[#3b6fa0] mt-0.5 shrink-0" />
                            <span className="font-manrope text-sm text-[#e8edf3]/65">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-sora text-xs tracking-widest uppercase text-[#3b6fa0] mb-5">Plateformes et frameworks</h4>
                      <div className="flex flex-wrap gap-2 mb-10">
                        {activeService.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="font-manrope text-xs text-[#e8edf3]/50 border border-[#3b6fa0]/25 px-3 py-1.5 hover:border-[#3b6fa0]/50 hover:text-[#e8edf3]/80 transition-all duration-200"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>

                      <Link
                        to={`/services/${activeService.id}`}
                        className="group flex w-full items-center justify-center gap-3 bg-[#3b6fa0] px-5 py-3.5 text-center font-sora text-xs uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#1e3a5f] sm:w-fit sm:px-6 sm:tracking-widest"
                      >
                        Voir les projets associés
                        <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </Container>
        </Section>

        {/* Process Section */}
        <Section variant="secondary" py="lg" withBorder>
          <Container>
            <div className="mb-14">
              <SectionHeading
                eyebrow="Notre approche"
                title="Comment nous intervenons"
                subtitle="Un rythme de mission commun pour cadrer, livrer et transmettre sans diluer les responsabilités."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
              {[
                {
                  step: "01",
                  title: "Diagnostic",
                  desc: "Un diagnostic structuré de votre patrimoine technologique, de vos équipes et de vos objectifs stratégiques.",
                },
                {
                  step: "02",
                  title: "Stratégie",
                  desc: "Une feuille de route détaillée avec des investissements par phases, des échéanciers ajustés au risque et des KPI clairs.",
                },
                {
                  step: "03",
                  title: "Livraison",
                  desc: "Des équipes d'ingénierie intégrées à votre organisation — responsables des résultats attendus.",
                },
                {
                  step: "04",
                  title: "Transition",
                  desc: "Un transfert de connaissances structuré, une documentation solide et un accompagnement continu pour pérenniser les gains.",
                },
              ].map((phase, i) => (
                <Reveal key={i} delay={i * 100}>
                  <div className="border-t border-[#3b6fa0]/20 pt-8 pb-8 pr-0 sm:pr-6 lg:pr-10">
                    <span className="font-sora text-[#3b6fa0]/30 text-2xl font-bold block mb-4">{phase.step}</span>
                    <h3 className="font-sora text-white text-lg font-semibold mb-3">{phase.title}</h3>
                    <p className="font-manrope text-[#e8edf3]/50 text-sm leading-relaxed">{phase.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>

        {/* CTA */}
        <CTASection
          eyebrow="Prochaines étapes"
          title="Échangez avec nous autour de votre programme."
          description="Nos responsables rencontrent directement les CTO, CDO et CIO pour aligner les résultats avant toute mission."
          primaryAction={{ label: 'Planifier un échange de cadrage', href: '/contact' }}
          variant="contrast"
        />
      </main>

      <Footer />
    </div>
  );
}
