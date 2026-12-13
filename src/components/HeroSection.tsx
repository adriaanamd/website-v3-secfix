import { useState } from "react";
import natoFrontline from "@/assets/screenshots/nato-frontline.jpg";
import coastalRoads from "@/assets/screenshots/coastal-roads.jpg";
import gameplay1 from "@/assets/gameplay-1.png";
import worldMap from "@/assets/world-map.png";
import CountdownTimer from "./CountdownTimer";

interface HeroScene {
  id: string;
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: "nato",
    label: "NATO Frontline",
    src: natoFrontline,
    alt: "War of Dots match with NATO corps unit counters clashing along a river canyon frontline",
    width: 1024,
    height: 576,
  },
  {
    id: "coastal",
    label: "Coastal Roads",
    src: coastalRoads,
    alt: "War of Dots coastal highway and town network under active Red and Blue frontline conflict",
    width: 1024,
    height: 576,
  },
  {
    id: "river",
    label: "River Crossing",
    src: gameplay1,
    alt: "War of Dots classic Red vs Blue unit battle along river bridges and highland ridges",
    width: 1920,
    height: 1080,
  },
  {
    id: "world",
    label: "World Map",
    src: worldMap,
    alt: "War of Dots full island theater map with mountains, forests, and winding rivers",
    width: 1000,
    height: 628,
  },
];

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scene = HERO_SCENES[activeIndex];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[78vh] min-h-[78dvh] md:min-h-[86vh] md:min-h-[86dvh] flex items-end overflow-hidden border-b-2 border-ink-border bg-surface-page"
    >
      <img
        src={scene.src}
        alt={scene.alt}
        width={scene.width}
        height={scene.height}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center block"
      />

      <div className="hero-map-scrim absolute inset-0 pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-10 md:pb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl space-y-5">
            <h1
              id="hero-heading"
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.1] text-ink uppercase text-balance"
            >
              War of Dots
            </h1>

            <p className="text-lg sm:text-xl text-ink/90 leading-relaxed max-w-[44ch]">
              Command infantry, tanks, and NATO counters along shifting frontlines, trade the war
              stock exchange, and take every enemy capital.
            </p>

            <div className="pt-1">
              <CountdownTimer />
            </div>
          </div>

          {/* Ink-bordered tab strip styled after the in-game MARKET | MAP | NATIONS bar */}
          <div
            className="grid grid-cols-2 sm:inline-flex bg-surface-paper border-2 border-ink-border rounded-sm overflow-hidden w-full sm:w-auto lg:self-end"
            role="tablist"
            aria-label="Hero battleground views"
          >
            {HERO_SCENES.map((item, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  type="button"
                  key={item.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(index)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs font-bold uppercase tracking-wide border-ink-border ${
                    index % 2 === 0 ? "border-r sm:border-r" : "sm:border-r"
                  } ${index < 2 ? "border-b sm:border-b-0" : ""} sm:last:border-r-0 ${
                    selected
                      ? "bg-ink-border text-ink"
                      : "bg-surface-paper text-ink-paper hover:bg-surface-paper-muted"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
