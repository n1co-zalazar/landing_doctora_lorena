/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medicalDark: '#2D4386',
        medicalMint: '#45C4D6',
        medicalMid: '#008790',
        medicalDeep: '#2D4386',
        medicalPlum: '#1F336E',
        medicalSoft: '#94D5D6',
        medicalSlate: '#567C85',
        medicalBg: '#F2FAFB',
        medicalCardBg: '#FFFFFF',
      },
    },
  },
  plugins: [],
}