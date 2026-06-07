import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      colors: {
        cream: "#FAF8F5",
        ink: "#0F0F0F",
        muted: "#6B6B6B",
        accent: "#C8A96E",
        border: "#E8E4DF",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        portfolio: {
          primary: "#C8A96E",
          secondary: "#0F0F0F",
          accent: "#C8A96E",
          neutral: "#6B6B6B",
          "base-100": "#FAF8F5",
          "base-200": "#F0ECE6",
          "base-300": "#E8E4DF",
          info: "#0F0F0F",
          success: "#4A7C59",
          warning: "#C8A96E",
          error: "#B85C5C",
        },
      },
    ],
    defaultTheme: "portfolio",
    logs: false,
  },
};

export default config;
