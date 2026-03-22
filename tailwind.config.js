/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      colors: {
        sidebar: '#1e293b',
        sidebarHover: '#334155',
        sidebarActiveBg: 'rgba(255, 255, 255, 0.1)',
        mainBg: '#f1f5f9',
      },
    },
  },
  plugins: [],
}
