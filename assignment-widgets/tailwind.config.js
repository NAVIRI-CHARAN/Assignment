/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        pageBg: "#0f1014",
        panelBg: "#15171b",
        panelAccent: "#0ea5ff"
      },
      boxShadow: {
        panel: '0 6px 18px rgba(0,0,0,0.6)',
      },
      borderRadius: {
        'lg12': '12px'
      }
    },
  },
  plugins: [],
}
