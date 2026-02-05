/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          main: "#0b0f1a",
          card: "#12172a",
          hover: "#1a2040",
        },
        primary: {
          DEFAULT: "#6c7cff",
          hover: "#7f8cff",
        },
        text: {
          main: "#ffffff",
          muted: "#9ca3af",
        },
      },
      borderRadius: {
        md: "12px",
        lg: "16px",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.4)",
        glow: "0 15px 35px rgba(108,124,255,0.45)",
      },
    },
  },
  plugins: [],
};
