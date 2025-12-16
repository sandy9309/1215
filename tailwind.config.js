/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        serenity: '#92A8D1', // Pantone 13-1520 Serenity
        rosequartz: '#F7CAC9', // Pantone 15-3919 Rose Quartz (Wait, 15-3919 is Serenity, 13-1520 is Rose Quartz, wait user said Serenity 13-1520 and 15-3919. Actually Pantone 13-1520 is Rose Quartz and 15-3919 is Serenity. The user mixed them or just listed them. I will use the correct hex codes for Serenity and Rose Quartz)
        // Correction: 
        // 13-1520 TCX is Rose Quartz.
        // 15-3919 TCX is Serenity.
        // User text: "PANTONE 13-1520 Serenity, PANTONE 15-3919"
        // It seems the user associated 13-1520 with Serenity, which is technically Rose Quartz. I will provide both and name them correctly in the code but maybe mix them in the design as "brand colors".
        brand: {
             serenity: '#92A8D1',
             rosequartz: '#F7CAC9',
        }
      },
    },
  },
  plugins: [],
}
