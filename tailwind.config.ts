import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1360px",
      },
    },
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Space Grotesk Fallback"', 'sans-serif'],
        sans: ['Manrope', '"Manrope Fallback"', 'system-ui', 'sans-serif'],
      },
      colors: {
        border: "var(--color-line-subtle)",
        input: "var(--color-line-input)",
        ring: "var(--color-focus-ring)",
        background: "var(--color-surface-page)",
        foreground: "var(--color-text-default)",
        surface: {
          page: "var(--color-surface-page)",
          sunken: "var(--color-surface-sunken)",
          card: "var(--color-surface-card)",
          raised: "var(--color-surface-raised)",
          header: "var(--color-surface-header)",
          paper: "var(--paper-bg)",
          "paper-muted": "var(--paper-muted)",
        },
        ink: {
          DEFAULT: "var(--color-text-default)",
          muted: "var(--color-text-muted)",
          accent: "var(--color-text-accent)",
          link: "var(--color-text-link)",
          paper: "var(--paper-ink)",
          "paper-muted": "var(--paper-ink-muted)",
          border: "var(--paper-border)",
        },
        brand: {
          DEFAULT: "var(--color-brand-500)",
          fill: "var(--color-brand-fill)",
          hover: "var(--color-brand-fill-hover)",
          pressed: "var(--color-brand-fill-pressed)",
          300: "var(--color-brand-300)",
          400: "var(--color-brand-400)",
          500: "var(--color-brand-500)",
        },
        faction: {
          blue: "var(--faction-blue)",
          red: "var(--faction-red)",
          city: "var(--faction-city)",
        },
        primary: {
          DEFAULT: "var(--color-brand-fill)",
          foreground: "var(--color-base-white)",
        },
        secondary: {
          DEFAULT: "var(--color-surface-card)",
          foreground: "var(--color-text-default)",
        },
        destructive: {
          DEFAULT: "var(--color-action-danger)",
          foreground: "var(--color-text-on-danger)",
        },
        muted: {
          DEFAULT: "var(--color-surface-sunken)",
          foreground: "var(--color-text-muted)",
        },
        accent: {
          DEFAULT: "var(--color-surface-raised)",
          foreground: "var(--color-text-default)",
        },
        popover: {
          DEFAULT: "var(--color-surface-card)",
          foreground: "var(--color-text-default)",
        },
        card: {
          DEFAULT: "var(--color-surface-card)",
          foreground: "var(--color-text-default)",
        },
      },
      borderRadius: {
        lg: "var(--radius-4)",
        md: "var(--radius-3)",
        sm: "var(--radius-2)",
        xs: "var(--radius-1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
