import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { RELEASE_DATE, calculateTimeLeft } from "@/constants/countdown";
import { STEAM_URL } from "@/constants/socials";

const SteamMark = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="shrink-0"
  >
    <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658a3.387 3.387 0 0 1 1.912-.59c.064 0 .127.003.19.008l2.861-4.142V8.91a4.528 4.528 0 0 1 4.524-4.524c2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.606 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012zm11.415-9.303a3.018 3.018 0 0 0-3.016-3.016 3.017 3.017 0 0 0-3.015 3.016 3.016 3.016 0 0 0 3.015 3.016 3.017 3.017 0 0 0 3.016-3.016zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.252 0-2.265-1.014-2.265-2.265z" />
  </svg>
);

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(RELEASE_DATE));

  useEffect(() => {
    const updateCountdown = () => {
      setTimeLeft(calculateTimeLeft(RELEASE_DATE));
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  if (timeLeft.isExpired) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <a
          href={STEAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-command-primary"
        >
          <SteamMark />
          <span>Play Free on Steam</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
        <span className="text-sm font-medium text-ink-muted">Free to play · Out now</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="inline-grid grid-cols-4 gap-2" role="timer" aria-live="off">
        {[
          { value: timeLeft.days, label: "Days" },
          { value: timeLeft.hours, label: "Hours" },
          { value: timeLeft.minutes, label: "Mins" },
          { value: timeLeft.seconds, label: "Secs" },
        ].map((unit) => (
          <div
            key={unit.label}
            className="ledger-panel px-3 py-2 min-w-[60px] text-center"
          >
            <div className="font-display font-bold text-2xl text-ink-paper tabular-nums">
              {pad(unit.value)}
            </div>
            <div className="text-xs font-semibold text-ink-paper-muted">{unit.label}</div>
          </div>
        ))}
      </div>

      <div>
        <a
          href={STEAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-command-primary"
        >
          <SteamMark />
          <span>Wishlist on Steam</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};

export default CountdownTimer;
