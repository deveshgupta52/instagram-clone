/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // future-ready
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    "bg-primary-500",
    "bg-primary-600",
    "bg-primary-700",
    "bg-primary-800",
    "bg-primary-900",
    "bg-brand",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['BrandFont', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        brand: ['BrandFont', 'sans-serif'],
      },
      colors: {

        brand: "var(--color-brand)",
        primary: {
          DEFAULT: "var(--color-primary)",
          900: "var(--color-primary-900)",
          800: "var(--color-primary-800)",
          700: "var(--color-primary-700)",
          600: "var(--color-primary-600)",
          500: "var(--color-primary-500)",
        },
      },
    },
  },
  plugins: [],
};