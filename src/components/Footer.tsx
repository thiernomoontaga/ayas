import { Link } from "react-router-dom";

const sitemap = [
  {
    title: "Entreprise",
    links: [
      { label: "À propos", path: "/about" },
      { label: "Innovation & SaaS", path: "/innovation" },
      { label: "Contact", path: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Conseil", path: "/services" },
      { label: "Développement", path: "/services" },
      { label: "Équipes augmentées", path: "/services" },
      { label: "Innovation", path: "/innovation" },
    ],
  },
  {
    title: "Réalisations",
    links: [
      { label: "Réalisations", path: "/portfolio" },
      { label: "À valider", path: "/portfolio" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "contact@ayas.digital", path: "mailto:contact@ayas.digital" },
      { label: "Politique de confidentialité", path: "/privacy-policy" },
      { label: "Mentions légales", path: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f1b3d] border-t border-[#3b6fa0]/20">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Main Footer Grid */}
        <div className="py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7">
                <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7">
                  <rect width="14" height="14" fill="#3b6fa0" />
                  <rect x="18" width="14" height="14" fill="#1e3a5f" />
                  <rect y="18" width="14" height="14" fill="#1e3a5f" />
                  <rect x="18" y="18" width="14" height="14" fill="#3b6fa0" opacity="0.6" />
                </svg>
              </div>
              <span className="font-sora font-semibold text-white tracking-widest text-xs uppercase">
                AYAS<span className="text-[#3b6fa0]">.</span>Digital
              </span>
            </div>
            <p className="font-manrope text-[#e8edf3]/50 text-xs leading-relaxed max-w-xs lg:max-w-[180px]">
              Partenaire technique africain pour construire, sécuriser et faire évoluer les produits numériques.
            </p>
            <div className="pt-2">
              <p className="font-manrope text-[#e8edf3]/30 text-xs leading-relaxed">
                contact@ayas.digital
              </p>
            </div>
          </div>

          {/* Sitemap */}
          {sitemap.map((section) => (
            <div key={section.title} className="flex flex-col gap-5">
              <h4 className="font-sora text-xs tracking-widest uppercase text-[#3b6fa0] font-medium">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="font-manrope text-xs text-[#e8edf3]/50 hover:text-[#e8edf3] transition-colors duration-300 break-words"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[#3b6fa0]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-manrope text-[#e8edf3]/25 text-xs">
            © {new Date().getFullYear()} AYAS Digital. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/privacy-policy" className="font-manrope text-xs text-[#e8edf3]/25 hover:text-[#e8edf3]/60 transition-colors duration-300">Politique de confidentialité</Link>
            <Link to="/terms" className="font-manrope text-xs text-[#e8edf3]/25 hover:text-[#e8edf3]/60 transition-colors duration-300">Mentions légales</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
