import '@/fonts/fonts.css';
import localFont from 'next/font/local';

/**
 * The game's two typefaces: Fraunces for headings, Inter for everything else.
 * The files are in src/fonts, so a build never contacts Google Fonts.
 *
 * These two hold basic Latin and are preloaded. fonts.css adds the other
 * characters under the same family names (letter case does not matter in CSS),
 * and the fallbacks named here.
 * `next/font` needs every option written out in the call.
 */
export const fraunces = localFont({
  src: '../fonts/fraunces-latin.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-display',
  fallback: ['Fraunces Fallback'],
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'Fraunces' },
    { prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  ],
});

export const inter = localFont({
  src: '../fonts/inter-latin.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--font-ui',
  fallback: ['Inter Fallback'],
  adjustFontFallback: false,
  declarations: [
    { prop: 'font-family', value: 'Inter' },
    { prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
  ],
});
