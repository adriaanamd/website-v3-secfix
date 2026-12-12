import { ArrowUpRight } from "lucide-react";
import { YOUTUBE_FEATURED_VIDEO_URL, YOUTUBE_CHANNEL_URL } from "@/constants/socials";

const YoutubeSection = () => {
  return (
    <section
      id="youtube"
      aria-labelledby="youtube-heading"
      className="bg-surface-page border-b-2 border-ink-border py-16 md:py-24"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="ledger-panel overflow-hidden">
              <div className="aspect-video bg-surface-sunken">
                <iframe
                  width="100%"
                  height="100%"
                  src={YOUTUBE_FEATURED_VIDEO_URL}
                  title="War of Dots Gameplay & Development Showcase"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full border-0 block"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <h2
              id="youtube-heading"
              className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink leading-[1.08] uppercase text-balance"
            >
              Watch a full match unfold
            </h2>
            <p className="text-base text-ink-muted leading-relaxed max-w-[42ch]">
              Check out gameplay devlogs, engine updates, and match highlights on TeaAndPython&apos;s
              YouTube channel.
            </p>

            <div className="pt-1">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-command-paper"
              >
                <span>@TeaAndPython on YouTube</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YoutubeSection;
