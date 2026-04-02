/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-surface": "#e4e1e9",
        "surface-container-low": "#1b1b20",
        "surface-variant": "#35343a",
        "primary-container": "#4d8eff",
        "primary": "#adc6ff",
        "on-primary-container": "#00285d",
        "surface-container-lowest": "#0e0e13",
        "on-error": "#690005",
        "on-primary-fixed-variant": "#004395",
        "tertiary": "#c7c5d5",
        "error": "#ffb4ab",
        "background": "#131318",
        "inverse-surface": "#e4e1e9",
        "on-error-container": "#ffdad6",
        "surface-container-highest": "#35343a",
        "on-tertiary-fixed-variant": "#464553",
        "on-secondary-fixed-variant": "#5516be",
        "on-secondary": "#3c0091",
        "on-secondary-fixed": "#23005c",
        "surface-container-high": "#2a292f",
        "secondary-fixed": "#e9ddff",
        "on-tertiary": "#2f2f3c",
        "surface-container": "#1f1f25",
        "inverse-on-surface": "#303036",
        "tertiary-fixed": "#e3e0f2",
        "secondary-fixed-dim": "#d0bcff",
        "on-background": "#e4e1e9",
        "error-container": "#93000a",
        "inverse-primary": "#005ac2",
        "surface-bright": "#39383e",
        "tertiary-container": "#918f9f",
        "on-secondary-container": "#c4abff",
        "outline": "#8c909f",
        "surface": "#131318",
        "on-tertiary-fixed": "#1a1a26",
        "secondary": "#d0bcff",
        "primary-fixed-dim": "#adc6ff",
        "on-primary": "#002e6a",
        "surface-tint": "#adc6ff",
        "tertiary-fixed-dim": "#c7c5d5",
        "on-primary-fixed": "#001a42",
        "on-tertiary-container": "#292935",
        "outline-variant": "#424754",
        "surface-dim": "#131318",
        "on-surface-variant": "#c2c6d6",
        "primary-fixed": "#d8e2ff",
        "secondary-container": "#571bc1"
      },
      fontFamily: {
        "headline": ["Manrope"],
        "body": ["Inter"],
        "label": ["Inter"]
      },
      animation: {
        'aurora': 'aurora 20s infinite linear',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out infinite 2s',
        'float-slow': 'float 10s ease-in-out infinite 1s',
      },
      keyframes: {
        aurora: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(5%, 5%) scale(1.1)' },
          '66%': { transform: 'translate(-5%, 2%) scale(0.9)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}