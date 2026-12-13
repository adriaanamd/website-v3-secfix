import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Gamepad2, Map as MapIcon, Palette } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  tutorialSections,
  customizationSections,
  skinCustomizationSections,
  type ManualStep,
} from "@/constants/howto";
import { GUIDE_URL, MODDING_URL, SKIN_URL } from "@/constants/socials";

type TutorialTab = "howto" | "customize" | "skin";

interface TabConfig {
  id: TutorialTab;
  label: string;
  subtitle: string;
  icon: typeof Gamepad2;
  steps: ManualStep[];
  externalTitle: string;
  externalDomain: string;
  externalDesc: string;
  externalUrl: string;
}

const TABS: TabConfig[] = [
  {
    id: "howto",
    label: "How to Play",
    subtitle: "Win conditions, infantry vs. armor, amphibious crossings, and city upkeep math.",
    icon: Gamepad2,
    steps: tutorialSections,
    externalTitle: "Complete Field Guide",
    externalDomain: "docs.google.com",
    externalDesc: "Read the full community doc covering advanced flanking and economy timings.",
    externalUrl: GUIDE_URL,
  },
  {
    id: "customize",
    label: "Map Editor",
    subtitle: "Build custom terrains, river crossings, unit spawns, and city economies.",
    icon: MapIcon,
    steps: customizationSections,
    externalTitle: "Map Modding Video Walkthrough",
    externalDomain: "youtube.com",
    externalDesc: "Watch the step-by-step video walkthrough for building and testing custom maps.",
    externalUrl: MODDING_URL,
  },
  {
    id: "skin",
    label: "Unit Skins",
    subtitle: "Create custom 200x200 infantry, tank, or NATO skins across all three damage states.",
    icon: Palette,
    steps: skinCustomizationSections,
    externalTitle: "WOD Skin Templates & Assets",
    externalDomain: "github.com/PixelG-t/wodskin",
    externalDesc: "Download the reference PSD/PNG templates and naming guide from the community repo.",
    externalUrl: SKIN_URL,
  },
];

const Tutorial = () => {
  const [activeTab, setActiveTab] = useState<TutorialTab>("howto");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const currentTab = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const handleTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveTab(TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="min-h-screen min-h-[100dvh] bg-surface-page text-ink flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        <section className="bg-surface-sunken border-b-2 border-ink-border py-12 md:py-16">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink transition-colors duration-150 mb-6"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to overview</span>
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="space-y-3">
                <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-ink uppercase">
                  Tutorial &amp; modding guide
                </h1>
                <p className="text-base sm:text-lg text-ink-muted max-w-[54ch]">
                  {currentTab.subtitle}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Tutorial chapters"
                className="inline-flex flex-wrap bg-surface-paper border-2 border-ink-border rounded-sm overflow-hidden self-start lg:self-end"
              >
                {TABS.map((tab, index) => {
                  const Icon = tab.icon;
                  const selected = tab.id === activeTab;
                  return (
                    <button
                      type="button"
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      id={`tab-${tab.id}`}
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`panel-${tab.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-bold uppercase tracking-wide border-r border-ink-border last:border-r-0 ${
                        selected
                          ? "bg-ink-border text-ink"
                          : "bg-surface-paper text-ink-paper hover:bg-surface-paper-muted"
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          id={`panel-${currentTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentTab.id}`}
          className="py-12 md:py-16"
        >
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-border">
            {currentTab.steps.map((step, index) => (
              <article
                key={`${currentTab.id}-${step.title}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-12 first:pt-2 items-start"
              >
                <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-24">
                  <div className="text-sm font-bold uppercase tracking-wider text-brand-300 tabular-nums">
                    Step {index + 1} of {currentTab.steps.length}
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink uppercase">
                    {step.title}
                  </h2>
                  <p className="text-base text-ink-muted leading-relaxed max-w-[48ch]">
                    {step.content}
                  </p>
                </div>

                <div className="lg:col-span-7 ledger-panel overflow-hidden">
                  <img
                    src={step.image}
                    alt={`${step.title} diagram`}
                    width={step.width}
                    height={step.height}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="w-full h-auto block"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-surface-sunken border-y-2 border-ink-border py-14">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="ledger-panel p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-[56ch]">
                <h2 className="font-display font-bold text-2xl text-ink-paper uppercase">
                  {currentTab.externalTitle}
                </h2>
                <p className="text-sm sm:text-base text-ink-paper-muted">
                  {currentTab.externalDesc} ({currentTab.externalDomain})
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <a
                  href={currentTab.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-command-primary"
                >
                  <span>Open Reference</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link to="/" className="btn-command-paper">
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Return Home</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Tutorial;
