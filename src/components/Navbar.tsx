import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { STEAM_URL } from "@/constants/socials";

const BrandEmblem = () => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 26 26"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <rect x="1" y="1" width="24" height="24" rx="2" fill="#EEF1F4" stroke="#0C0E0C" strokeWidth="2" />
    <path d="M5 21L21 5" stroke="#0C0E0C" strokeWidth="2" />
    <circle cx="8" cy="8.5" r="3.2" fill="#1D5FD6" stroke="#0C0E0C" strokeWidth="1.2" />
    <circle cx="18" cy="17.5" r="3.2" fill="#D92D20" stroke="#0C0E0C" strokeWidth="1.2" />
    <circle cx="13" cy="13" r="2.1" fill="#F5D90A" stroke="#0C0E0C" strokeWidth="1" />
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const navLinks = [
    { label: "In-Game", to: "/#gameplay" },
    { label: "Systems", to: "/#about" },
    { label: "Tutorial", to: "/tutorial", isRoute: true },
    { label: "Community", to: "/#discord" },
  ];

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="relative md:sticky md:top-0 z-40 bg-surface-sunken border-b-2 border-ink-border">
        {/* Signature Blue vs Red tug-of-war line from the game HUD */}
        <div className="flex h-1 w-full" aria-hidden="true">
          <div className="w-1/2 bg-faction-blue" />
          <div className="w-1/2 bg-faction-red" />
        </div>

        <nav
          aria-label="Primary navigation"
          className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="inline-flex items-center gap-3 text-ink hover:text-brand-300 transition-colors duration-150 min-h-[44px]"
            >
              <BrandEmblem />
              <span className="font-display font-bold text-lg tracking-tight uppercase">
                War of Dots
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = link.isRoute && pathname.startsWith("/tutorial");
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-sm font-semibold uppercase tracking-wide py-2 border-b-2 transition-colors duration-150 ${
                      isActive
                        ? "text-ink border-brand-400"
                        : "text-ink-muted border-transparent hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <a
                href={STEAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-command-primary !min-h-[40px] !py-2 !px-4 text-xs"
              >
                <span>Play on Steam</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-border text-ink hover:bg-surface-card transition-colors duration-150"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>

          {isOpen && (
            <div
              id="mobile-nav-drawer"
              className="md:hidden py-4 border-t border-border space-y-1"
            >
              {navLinks.map((link) => {
                const isActive = link.isRoute && pathname.startsWith("/tutorial");
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between px-3 py-3 rounded-sm text-base font-semibold uppercase tracking-wide transition-colors duration-150 ${
                      isActive
                        ? "bg-surface-card text-ink border-l-2 border-brand-400"
                        : "text-ink-muted hover:text-ink hover:bg-surface-card"
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}

              <div className="pt-3">
                <a
                  href={STEAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-command-primary w-full"
                >
                  <span>Play Free on Steam</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
};

export default Navbar;
