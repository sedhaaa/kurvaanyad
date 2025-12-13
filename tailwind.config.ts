import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      animation: {
        // Ez az új, menő animáció neve: 'blur-in'
        'blur-in': 'blurIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards', 
      },
      keyframes: {
        blurIn: {
          // Elmosódva (blur), átlátszóan és kicsit lejjebbről indul
          '0%': { opacity: '0', transform: 'translateY(20px)', filter: 'blur(10px)' },
          // Élesen és a helyén végzi
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;