// Thème Tailwind partagé par toutes les pages (chargé après le CDN Tailwind).
tailwind.config = {
  theme: {
    extend: {
      colors: {
        cream: '#FFF5F6',
        beige: '#FFE4EA',
        warm: '#F5A6B8',
        pink: '#E8729A',
        'pink-dark': '#D45C84',
        dark: '#4A3540',
        'brand-text': '#5C3D4E',
        'text-light': '#8B6B7A',
        offwhite: '#FFFAF9',
        rose: '#E87FA0',
        lavender: '#EDD5F5',
        peach: '#FFD5C8',
        mint: '#D4F0E7',
      },
      fontFamily: {
        heading: ['Newsreader', 'Georgia', 'serif'],
        script: ['Newsreader', 'Georgia', 'serif'],
        body: ['Figtree', 'Helvetica Neue', 'sans-serif'],
      },
      borderRadius: {
        'cosy': '1.5rem',
      },
    },
  },
}
