import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { screenshots } from "@/constants/screenshotsgp";

const GameplaySection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = screenshots[currentIndex];

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % screenshots.length);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevSlide();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
    }
  };

  return (
    <section
      id="gameplay"
      aria-labelledby="gameplay-heading"
      className="bg-surface-page border-b-2 border-ink-border py-16 md:py-24"
    >
      <div
        className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8"
        onKeyDown={handleKeyDown}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-xl">
            <h2
              id="gameplay-heading"
              className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink uppercase"
            >
              Inside the war room
            </h2>
            <p className="text-base text-ink-muted">
              Real captures from battles, the Stock Exchange, the Nations ledger, and the community
              map browser.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-sm font-semibold text-ink-muted tabular-nums mr-1">
              {currentIndex + 1} of {screenshots.length}
            </span>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous game screenshot"
              className="btn-command-paper !min-h-[44px] !w-11 !p-0"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next game screenshot"
              className="btn-command-paper !min-h-[44px] !w-11 !p-0"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Ink-bordered ledger frame matching the game UI */}
        <div className="ledger-panel overflow-hidden">
          <div className="aspect-video bg-surface-sunken">
            <img
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              className="w-full h-full object-cover block"
            />
          </div>

          <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t-2 border-ink-border bg-surface-paper">
            <h3 className="font-display font-bold text-lg text-ink-paper uppercase">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base text-ink-paper-muted">{current.caption}</p>
          </div>
        </div>

        {/* 8-item thumbnail selector */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 mt-4"
          role="tablist"
          aria-label="Game screens and battles"
        >
          {screenshots.map((shot, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                type="button"
                key={shot.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setCurrentIndex(index)}
                className={`text-left rounded-sm overflow-hidden border-2 ${
                  isActive
                    ? "border-brand-400 bg-surface-paper text-ink-paper"
                    : "border-ink-border bg-surface-card text-ink-muted opacity-80 hover:opacity-100"
                }`}
              >
                <div className="aspect-video bg-surface-sunken">
                  <img
                    src={shot.src}
                    alt={shot.title}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="px-2 py-1.5 text-xs font-semibold truncate">{shot.title}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GameplaySection;
