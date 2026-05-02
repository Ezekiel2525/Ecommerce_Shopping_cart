/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html", // This tells Tailwind to look for HTML files directly in your 'Tailwind CLI' folder
    // If you later add JavaScript files that use Tailwind classes, you'd add paths here too.
    "./js./*.main.js"
  ],
  theme: {
    extend: {
      colors: {
        "bookmark-purple": "#5267DF",
        "bookmark-red": "#FA5959",
        "bookmark-blue": "#242A45",
        "bookmark-gray": "#9194A2",
        "bookmark-white": "#F7F7F7",
      },
      keyframes: {
        'open-menu': {
            '0%' : { transform : 'scaleY(0)' },
            '80%' : { transform : 'scaleY(1.2)' },
            '100%' : { transform : 'scaleY(1)' },
        },
      },
      animation: {
        'open-menu': 'open-menu 0.5s ease-in-out forwards',
      }
    },
    container: {
      center: true,
      padding: "1rem",
      screens: {
        lg: "1200px",
        xl: "1200px",
        "2xl": "1200px",
      },
    },
  },
  plugins: [],
}

