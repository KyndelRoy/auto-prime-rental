import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        electric: "#3E6AE1",
        white: "#FFFFFF",
        ash: "#F4F4F4",
        carbon: "#171A20",
        graphite: "#393C41",
        pewter: "#5C5E62",
        fog: "#8E8E8E",
        cloud: "#EEEEEE",
        silver: "#D0D1D2"
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial", "sans-serif"],
        text: ["var(--font-text)", "Arial", "sans-serif"]
      },
      transitionTimingFunction: {
        tesla: "cubic-bezier(0.5, 0, 0, 0.75)"
      },
      transitionDuration: {
        tesla: "330ms"
      }
    }
  },
  plugins: []
};

export default config;
