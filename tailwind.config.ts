import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        // Small-phone hook (iPhone SE / Galaxy Fold sit below this).
        xs: "400px",
        // Landscape phones and other short viewports.
        short: { raw: "(max-height: 500px)" },
        // Devices that can actually hover — used to gate cursor-only effects.
        hoverable: { raw: "(hover: hover) and (pointer: fine)" },
      },
      colors: {
        paper: {
          DEFAULT: "#FAF8F3", // warm off-white base
          soft: "#F3EFE7", // slightly deeper panel
          card: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#16130F", // near-black, warm
          soft: "#5C564D", // muted body text
          faint: "#6E685E", // captions / meta (darkened for AA contrast)
        },
        line: "#E7E1D6", // hairline borders
        clay: {
          DEFAULT: "#B5502B", // primary accent (travel / warm)
          dark: "#93401F",
        },
        sage: "#3F5A4C",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "44rem",
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        floaty: "floaty 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
