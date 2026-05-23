import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // cosmic void — near-black with a deep blue undertone
        void: {
          950: "#04040a",
          900: "#070710",
          800: "#0c0c18",
          700: "#13132a",
          600: "#1c1c3c",
          500: "#272750",
        },
        // synthesis gold — the centre where opposites meet
        gold: {
          600: "#c79325",
          500: "#e8b53d",
          400: "#f5cb5c",
          300: "#ffe09a",
          200: "#ffeec4",
        },
        // pole A — cyan / structure / order / spacetime / physical
        flux: {
          600: "#1796b4",
          500: "#33cfe8",
          400: "#7fe6f5",
        },
        // pole B — rose-magenta / freedom / probability / digital / mind
        plasm: {
          600: "#cf3a86",
          500: "#ff5d9e",
          400: "#ff93c2",
        },
        // tertiary — violet, for intelligence / information layers
        iris: {
          600: "#6f53e6",
          500: "#9b7cff",
          400: "#bda6ff",
        },
        ink: {
          50: "#f6f4fb",
          100: "#e9e5f3",
          300: "#b6b0cc",
          500: "#7d7896",
        },
      },
      fontFamily: {
        display: ['"Sora"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Spectral"', "ui-serif", "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Serif SC"', "serif"],
        zhsans: ['"Noto Sans SC"', "sans-serif"],
      },
      boxShadow: {
        panel: "inset 0 1px 0 rgba(245,203,92,0.07), 0 24px 64px -30px rgba(0,0,0,0.95)",
        glow: "0 0 48px -10px rgba(245,203,92,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
