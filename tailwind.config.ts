import type { Config } from 'tailwindcss';

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#2563EB",
          slate: "#0F172A"
        }
      },
      boxShadow: {
        glass: "0 10px 30px rgba(15,23,42,0.12)"
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
} satisfies Config;
