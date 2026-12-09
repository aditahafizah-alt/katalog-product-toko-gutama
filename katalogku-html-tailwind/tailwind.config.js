/** Tema Gutama. Setelah mengubah class di HTML, jalankan: npm run build:css */
module.exports = {
  content: ["./*.html", "./produk/*.html", "./admin/*.html", "./assets/app.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Jost", "system-ui", "sans-serif"],
      },

      colors: {
        ink: "#292D29",
        body: "#454B45",
        muted: "#737970",
        paper: "#F5F3EB",
        line: "#E3E6DF",
        field: "#A9B5A6",

        // Warna utama Gutama
        bata: {
          DEFAULT: "#526B57",
          dark: "#3E5543",
          soft: "#E9EEE6",
        },

        // Tombol WhatsApp
        wa: {
          DEFAULT: "#25D366",
          dark: "#1DA851",
        },

        // Warna aksen
        ok: {
          DEFAULT: "#718775",
          soft: "#E5ECE4",
        },

        warn: {
          DEFAULT: "#A47B42",
          soft: "#F5EEDC",
        },

        danger: {
          DEFAULT: "#B3261E",
          soft: "#FCE9E7",
        },
      },
    },
  },
};
