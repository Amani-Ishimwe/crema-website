/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FDFBF7", // Cream/Bone
        primary: "#2C1810", // Deep Espresso
        secondary: "#D4C5B0", // Soft Beige
        accent: "#C2A88F", // Muted Gold/Clay
        surface: "#FFFFFF",
        "primary-foreground": "#FFFFFF",
      },
      fontFamily: {
        sans: ['Satoshi', 'sans-serif'],
        serif: ['Satoshi', 'sans-serif'], // User requested Satoshi for ALL text
        display: ['Satoshi', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
