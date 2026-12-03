/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    // Mismos cortes que Tailwind por defecto (640/768/1024/1280/1536px),
    // expresados en em para que respeten el tamaño de fuente del navegador.
    screens: {
      sm: "40em",
      md: "48em",
      lg: "64em",
      xl: "80em",
      "2xl": "96em",
    },
    extend: {},
  },
  plugins: [],
};
