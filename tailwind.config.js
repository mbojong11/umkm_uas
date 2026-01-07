module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Warm terracotta trust, Indonesian heritage confidence
        primary: {
          50: "#FDF8F4", // terracotta-50
          100: "#F9EDE1", // terracotta-100
          200: "#F2D9C3", // terracotta-200
          300: "#E8C0A0", // terracotta-300
          400: "#D59D73", // terracotta-400
          500: "#C17B47", // terracotta-500
          600: "#A86238", // terracotta-600
          700: "#8B4E2D", // terracotta-700
          800: "#6F3E24", // terracotta-800
          900: "#5A321E", // terracotta-900
          DEFAULT: "#C17B47", // terracotta-500
        },
        // Secondary Colors - Digital reliability, professional growth signal
        secondary: {
          50: "#F4F8FB", // ocean-50
          100: "#E6F0F6", // ocean-100
          200: "#C8DFEC", // ocean-200
          300: "#9BC5DB", // ocean-300
          400: "#67A3C7", // ocean-400
          500: "#4284B0", // ocean-500
          600: "#2B5D7A", // ocean-600
          700: "#254E68", // ocean-700
          800: "#224157", // ocean-800
          900: "#20384A", // ocean-900
          DEFAULT: "#2B5D7A", // ocean-600
        },
        // Accent Colors - Batik gold highlights, celebration moments
        accent: {
          50: "#FEFBF3", // gold-50
          100: "#FDF4E1", // gold-100
          200: "#FAE6C1", // gold-200
          300: "#F5D396", // gold-300
          400: "#EFBC5F", // gold-400
          500: "#E6A635", // gold-500
          600: "#D18B1F", // gold-600
          700: "#AE6F1A", // gold-700
          800: "#8D571C", // gold-800
          900: "#74481B", // gold-900
          DEFAULT: "#E6A635", // gold-500
        },
        // Background Colors
        background: "#FDFCFA", // warm-white
        surface: "#F7F5F2", // warm-gray-50
        // Text Colors
        text: {
          primary: "#2C2825", // warm-gray-800
          secondary: "#6B6560", // warm-gray-500
        },
        // Status Colors
        success: {
          50: "#F3F8F5", // forest-50
          100: "#E3F0E7", // forest-100
          200: "#C2DFCB", // forest-200
          300: "#94C7A4", // forest-300
          400: "#5FA577", // forest-400
          500: "#4A7C59", // forest-500
          600: "#3D6548", // forest-600
          700: "#32523C", // forest-700
          800: "#2B4232", // forest-800
          900: "#25372B", // forest-900
          DEFAULT: "#4A7C59", // forest-600
        },
        warning: {
          50: "#FFFBF0", // amber-50
          100: "#FEF3E0", // amber-100
          200: "#FCE4C1", // amber-200
          300: "#F9CE96", // amber-300
          400: "#F5B05A", // amber-400
          500: "#F19B2F", // amber-500
          600: "#D4841C", // amber-600
          700: "#B16818", // amber-700
          800: "#8F5319", // amber-800
          900: "#76451A", // amber-900
          DEFAULT: "#D4841C", // amber-600
        },
        error: {
          50: "#FDF4F4", // red-50
          100: "#FAE6E6", // red-100
          200: "#F3CCCC", // red-200
          300: "#E9A5A5", // red-300
          400: "#DC7373", // red-400
          500: "#CC5A56", // red-500
          600: "#B85450", // red-600
          700: "#984441", // red-700
          800: "#7D3936", // red-800
          900: "#683330", // red-900
          DEFAULT: "#B85450", // red-600
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        source: ["Source Sans 3", "sans-serif"],
        accent: ["Crimson Text", "serif"],
        sans: ["Source Sans 3", "sans-serif"],
      },
      fontSize: {
        hero: ["3.5rem", { lineHeight: "1.1", fontWeight: "700" }],
        display: ["2.5rem", { lineHeight: "1.2", fontWeight: "600" }],
        heading: ["2rem", { lineHeight: "1.3", fontWeight: "600" }],
        subheading: ["1.5rem", { lineHeight: "1.4", fontWeight: "500" }],
        body: ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
        small: ["0.875rem", { lineHeight: "1.5", fontWeight: "400" }],
      },
      boxShadow: {
        warm: "0 4px 12px rgba(193, 123, 71, 0.08)",
        "warm-lg": "0 8px 24px rgba(193, 123, 71, 0.08)",
        "warm-button": "0 2px 4px rgba(193, 123, 71, 0.12)",
        ocean: "0 4px 12px rgba(43, 93, 122, 0.08)",
        "ocean-button": "0 2px 4px rgba(43, 93, 122, 0.12)",
      },
      animation: {
        "fade-in": "fadeIn 400ms ease-out forwards",
        "fade-in-up": "fadeInUp 400ms ease-out forwards",
        "bounce-gentle": "bounceGentle 300ms ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        bounceGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-2px)" },
        },
      },
      transitionDuration: {
        300: "300ms",
        400: "400ms",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
