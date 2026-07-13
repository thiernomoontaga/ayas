import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navigationLinks } from "@/data/navigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0f1b3d]/95 backdrop-blur-md border-b border-[#3b6fa0]/20"
          : "bg-transparent"
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex min-w-0 items-center justify-between gap-4 h-16 lg:h-18">
        {/* Logo */}
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3 group">
          <div className="w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
              <rect width="14" height="14" fill="#3b6fa0" />
              <rect x="18" width="14" height="14" fill="#1e3a5f" />
              <rect y="18" width="14" height="14" fill="#1e3a5f" />
              <rect x="18" y="18" width="14" height="14" fill="#3b6fa0" opacity="0.6" />
            </svg>
          </div>
          <span className="font-sora font-semibold text-white tracking-widest text-xs uppercase sm:text-sm">
            AYAS<span className="text-[#3b6fa0]">.</span>Digital
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-10">
          {navigationLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-manrope text-xs tracking-widest uppercase transition-all duration-300 relative group ${
                location.pathname === link.path
                  ? "text-white"
                  : "text-[#e8edf3]/60 hover:text-white"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-[#3b6fa0] transition-all duration-300 ${
                  location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            to="/contact"
            className="font-sora text-xs tracking-widest uppercase px-4 xl:px-6 py-2.5 border border-[#3b6fa0] text-[#e8edf3] hover:bg-[#3b6fa0] hover:text-white transition-all duration-300"
          >
            Contactez-nous
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white p-2 shrink-0"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Ouvrir le menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        aria-hidden={!mobileOpen}
        className={`lg:hidden fixed left-0 right-0 top-16 max-h-[calc(100svh-4rem)] overflow-y-auto bg-[#0f1b3d]/98 backdrop-blur-md border-t border-[#3b6fa0]/20 transition-all duration-500 ${
          mobileOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col px-4 sm:px-6 py-6 gap-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]" aria-label="Navigation mobile">
          {navigationLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-manrope text-xs tracking-widest uppercase ${
                location.pathname === link.path ? "text-white" : "text-[#e8edf3]/60"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="font-sora text-xs tracking-widest uppercase px-5 py-3 border border-[#3b6fa0] text-[#e8edf3] text-center mt-2"
          >
            Contactez-nous
          </Link>
        </nav>
      </div>
    </header>
  );
}
