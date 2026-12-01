/** Tema Gutama. Setelah mengubah class di HTML, jalankan: npm run build:css */
module.exports = {
  content: ['./*.html', './produk/*.html', './admin/*.html', './assets/app.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Jost', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#18181B',      // teks & tombol utama
        body: '#3F3D39',     // teks paragraf
        muted: '#66625C',    // teks sekunder (6:1 di putih)
        paper: '#F5F2EC',    // latar hangat & latar foto
        line: '#E4DFD6',     // garis pemisah dekoratif
        field: '#8A857C',    // garis input & tombol (3,6:1 di putih)
        bata: { DEFAULT: '#9C3F26', dark: '#7E321E' }, // satu aksen brand
        wa: { DEFAULT: '#18794A', dark: '#11633B' },   // khusus tombol WhatsApp
        ok: { DEFAULT: '#1E7146', soft: '#E3F2E9' },
        warn: { DEFAULT: '#8A5300', soft: '#FCF0DA' },
        danger: { DEFAULT: '#B3261E', soft: '#FCE9E7' }
      }
    }
  }
};
