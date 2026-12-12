import { Link } from "react-router-dom";
import {
  YOUTUBE_CHANNEL_URL,
  DISCORD_URL,
  STEAM_URL,
  BUY_ME_COFFEE_URL,
} from "@/constants/socials";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-sunken py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-border">
          <div className="space-y-1.5">
            <Link
              to="/"
              className="font-display font-bold text-lg tracking-tight uppercase text-ink hover:text-brand-300 transition-colors duration-150"
            >
              War of Dots
            </Link>
            <p className="text-sm text-ink-muted">
              Military grand-strategy RTS by TeaAndPython. Free on Steam.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
            <Link to="/tutorial" className="text-ink-muted hover:text-ink transition-colors duration-150 py-1">
              Tutorial
            </Link>
            <a
              href={STEAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-ink transition-colors duration-150 py-1"
            >
              Steam
            </a>
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-ink transition-colors duration-150 py-1"
            >
              Discord
            </a>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-ink transition-colors duration-150 py-1"
            >
              YouTube
            </a>
            <a
              href={BUY_ME_COFFEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-ink transition-colors duration-150 py-1"
            >
              Buy Me a Coffee
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-ink-muted">
          <p className="tabular-nums">&copy; {year} War of Dots. All rights reserved.</p>
          <p>Made with help from CuriosAnt, Tjdog19, and Thalanas.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
