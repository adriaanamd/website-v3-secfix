import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { warSystems } from "@/constants/aboutpage";

const AboutSection = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-surface-sunken border-b-2 border-ink-border py-16 md:py-24"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-border">
          <div className="space-y-3 max-w-2xl">
            <h2
              id="about-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-ink leading-[1.06] uppercase text-balance"
            >
              Grand strategy stripped to the essentials
            </h2>
            <p className="text-base sm:text-lg text-ink-muted max-w-[54ch]">
              Frontline micro, city upkeep math, live wartime markets, and community maps without
              hours of spreadsheet bloat.
            </p>
          </div>

          <Link
            to="/tutorial"
            className="btn-command-paper shrink-0 self-start md:self-end"
          >
            <span>Open Tutorial</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-border">
          {warSystems.map((system, index) => {
            const imageFirst = index % 2 === 1;
            return (
              <article
                key={system.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-12 md:py-16 items-center"
              >
                <div
                  className={`lg:col-span-5 space-y-4 ${
                    imageFirst ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight uppercase">
                    {system.title}
                  </h3>
                  <p className="text-base sm:text-lg text-ink leading-relaxed max-w-[46ch]">
                    {system.summary}
                  </p>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-[46ch]">
                    {system.detail}
                  </p>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="ledger-panel overflow-hidden">
                    <img
                      src={system.image}
                      alt={system.alt}
                      width={system.width}
                      height={system.height}
                      loading="lazy"
                      className="w-full h-auto object-cover block"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
