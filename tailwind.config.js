const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
    "./client/**/*.{js,jsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "#000000", // Pure black
        foreground: "#FFFFFF", // Pure white text
        primary: {
          DEFAULT: "#FFFFFF", // White
          foreground: "#000000",
        },
        secondary: {
          DEFAULT: "#111111", // Very dark gray
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#333333", // Dark gray accent
          foreground: "#FFFFFF",
        },
        destructive: {
          DEFAULT: "#FF0000", // Simple red
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#111111",
          foreground: "#888888",
        },
        popover: {
          DEFAULT: "#111111",
          foreground: "#FFFFFF",
        },
        card: {
          DEFAULT: "#111111",
          foreground: "#FFFFFF",
        },
        score: {
          excellent: "#00FF00", // Simple green
          good: "#FFFF00", // Simple yellow
          poor: "#FF0000", // Simple red
        },
      },
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0px",
        sm: "0px",
        md: "0px",
        lg: "0px",
      },
      boxShadow: {
        none: "none",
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
  plugins: [require("tailwindcss-animate")],
};

export default config;
