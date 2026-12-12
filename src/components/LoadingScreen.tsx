import { useEffect, useState } from "react";
import redDot from "@/assets/red-dot.png";
import blueDot from "@/assets/blue-dot.png";
import oliveHaze from "@/assets/screenshots/olive-haze.png";

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setProgress(100);
      const quickDone = setTimeout(onComplete, 200);
      return () => clearTimeout(quickDone);
    }

    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          exitTimer = setTimeout(() => {
            setIsExiting(true);
            doneTimer = setTimeout(onComplete, 300);
          }, 180);
          return 100;
        }
        return Math.min(prev + 14 + Math.random() * 14, 100);
      });
    }, 85);

    return () => {
      clearInterval(timer);
      if (exitTimer) clearTimeout(exitTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(onComplete, 150);
  };

  return (
    <div
      role="status"
      aria-label="Loading War of Dots"
      className={`fixed inset-0 z-[100] bg-surface-page flex flex-col items-center justify-center px-6 transition-opacity duration-200 overflow-hidden ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Actual in-game olive battlefield gradient backdrop */}
      <img
        src={oliveHaze}
        alt=""
        aria-hidden="true"
        width={32}
        height={18}
        className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
      />

      <div className="relative z-10 ledger-panel p-7 sm:p-8 max-w-sm w-full flex flex-col items-center gap-6">
        {/* Blue vs Red front clash */}
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
            <span className="text-faction-blue">Blue</span>
            <span className="font-display text-sm text-ink-paper">War of Dots</span>
            <span className="text-faction-red">Red</span>
          </div>

          <div className="relative h-3 w-full bg-surface-paper-muted border-2 border-ink-border overflow-hidden flex">
            <div
              className="h-full bg-faction-blue transition-[width] duration-150 ease-out"
              style={{ width: `${Math.round(progress / 2)}%` }}
            />
            <div className="flex-1" />
            <div
              className="h-full bg-faction-red transition-[width] duration-150 ease-out"
              style={{ width: `${Math.round(progress / 2)}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-center gap-5 py-1">
          <img src={blueDot} alt="" width={200} height={200} aria-hidden="true" className="w-8 h-8" />
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <polygon
              points="12,2 14.9,8.3 21.8,9.1 16.7,13.9 18.1,20.7 12,17.3 5.9,20.7 7.3,13.9 2.2,9.1 9.1,8.3"
              fill="#F5D90A"
              stroke="#0C0E0C"
              strokeWidth="1.5"
            />
          </svg>
          <img src={redDot} alt="" width={200} height={200} aria-hidden="true" className="w-8 h-8" />
        </div>

        <div className="w-full flex items-center justify-between text-xs font-semibold text-ink-paper-muted tabular-nums border-t border-ink-border/20 pt-3">
          <span>{progress < 100 ? "Loading theater..." : "Ready"}</span>
          <span>{Math.round(progress)}%</span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="text-xs font-bold uppercase tracking-wider text-ink-paper-muted hover:text-ink-paper underline underline-offset-4 py-1 px-2 min-h-[44px]"
        >
          Skip
        </button>
      </div>
    </div>
  );
};

export default LoadingScreen;
