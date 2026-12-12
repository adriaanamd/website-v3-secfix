import { ArrowUpRight } from "lucide-react";
import discordPreview from "@/assets/discord-preview.png";
import { DISCORD_URL } from "@/constants/socials";

const DISCORD_TOPICS = [
  "Patch notes first from TeaAndPython (v0.3 hardware acceleration, v0.4 2v2 & replays)",
  "Matchmaking, Play Friend room codes, and community tournaments",
  "Custom maps, NATO unit skins, and modding help",
  "Balance feedback and bug reports",
];

const DiscordSection = () => {
  return (
    <section
      id="discord"
      aria-labelledby="discord-heading"
      className="bg-surface-sunken border-b-2 border-ink-border py-16 md:py-24"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h2
              id="discord-heading"
              className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink leading-[1.08] uppercase text-balance"
            >
              Join the Discord
            </h2>

            <p className="text-base text-ink-muted leading-relaxed max-w-[44ch]">
              Patch notes drop in Discord first, right alongside community maps, match replays, and
              weekend lobbies.
            </p>

            <ul className="space-y-3 border-t border-border pt-5">
              {DISCORD_TOPICS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink">
                  <span
                    className="w-2 h-2 rounded-xs bg-brand-400 mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-1">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-command-primary"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
                <span>Join Discord Server</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="lg:col-span-7 ledger-panel overflow-hidden">
            <img
              src={discordPreview}
              alt="War of Dots Discord announcement feed showing v0.3.0 hardware acceleration and v0.4.0 2v2 battle updates"
              width={1046}
              height={700}
              loading="lazy"
              className="w-full h-auto block"
            />
            <figcaption className="px-4 py-3 border-t-2 border-ink-border text-sm text-ink-paper-muted">
              Update announcements from Tea and Python in the Discord community
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default DiscordSection;
