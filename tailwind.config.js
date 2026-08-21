/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#12201E",
        "charcoal-2": "#0A1413",
        paper: "#F1E8D6",
        "paper-2": "#E6D9BE",
        "paper-3": "#DACBA8",
        sauce: "#D8432B",
        "sauce-dark": "#B3341F",
        curry: "#E3A72E",
        shell: "#F2B6A0",
        ink: "#1C1712",
        cream: "#F3EEE1",
        "cream-dim": "#CFC7B6",
      },
      fontFamily: {
        display: ['"Anton"', "sans-serif"],
        body: ['"Work Sans"', "sans-serif"],
        mono: ['"Space Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
