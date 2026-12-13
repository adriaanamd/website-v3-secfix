import { ArrowUpRight } from "lucide-react";
import creatorProfile from "@/assets/creator-profile.png";
import { BUY_ME_COFFEE_URL, YOUTUBE_CHANNEL_URL, STEAM_URL } from "@/constants/socials";

const CreatorSection = () => {
  return (
    <section
      id="creator"
      aria-labelledby="creator-heading"
      className="bg-surface-page border-b-2 border-ink-border py-16 md:py-24"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Developer panel */}
          <div className="lg:col-span-7 ledger-panel p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
            <img
              src={creatorProfile}
              alt="TeaAndPython avatar"
              width={599}
              height={599}
              loading="lazy"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-sm object-cover border-2 border-ink-border shrink-0"
            />

            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-ink-paper-muted">
                  Created by
                </p>
                <h2
                  id="creator-heading"
                  className="font-display font-bold text-2xl sm:text-3xl text-ink-paper uppercase mt-0.5"
                >
                  TeaAndPython
                </h2>
              </div>

              <p className="text-base text-ink-paper-muted leading-relaxed max-w-[46ch]">
                Solo developer behind War of Dots, focused on fast military strategy, live market
                mechanics, and open map &amp; skin modding for the community.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-command-paper !min-h-[40px] !py-2 !px-4 text-xs"
                >
                  <span>YouTube</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={STEAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-ink-paper hover:text-brand-fill underline underline-offset-4 py-2"
                >
                  Steam Store Page
                </a>
              </div>
            </div>
          </div>

          {/* Support panel */}
          <div
            id="donate"
            className="lg:col-span-5 bg-surface-card border-2 border-ink-border rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-300">
                Support development
              </p>
              <h3 className="font-display font-bold text-2xl text-ink uppercase">
                Always free to play
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                War of Dots is free on Steam. If you&apos;d like to help cover server costs, maps,
                and new game modes, you can back TeaAndPython directly.
              </p>
            </div>

            <div>
              <a
                href={BUY_ME_COFFEE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-command-primary w-full sm:w-auto"
              >
                <span>Support on Buy Me a Coffee</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreatorSection;
