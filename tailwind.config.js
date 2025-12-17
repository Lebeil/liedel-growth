/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-charcoal': '#262C2D',
        'off-white': '#F7F7F7',
        'soft-blue': '#7DA9E3',
        'primary-background': '#D0E1F5',
        'card-background': '#F7F7F7',
        'text-primary': '#262C2D',
        'text-secondary': '#6E6E6E',
        'accent': '#7DA9E3',
      },
      borderRadius: {
        'sm': '12px',
        'md': '24px',
        'lg': '32px',
        'pill': '9999px',
      },
      boxShadow: {
        'card': '0 20px 40px rgba(0,0,0,0.05)',
        'floating': '0 10px 20px rgba(0,0,0,0.1)',
      },
      fontFamily: {
        'jakarta': ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
