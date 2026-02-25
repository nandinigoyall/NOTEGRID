/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // iska mtlb hai k ye sare files tailwind css k classes ko scan krengy aur unme jo classes use hui hain unko include krengy
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}