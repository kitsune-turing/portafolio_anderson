import { Playfair_Display, Outfit, Noto_Serif_SC, Pixelify_Sans } from 'next/font/google';

export const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
  preload: true,
});

export const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-outfit',
  display: 'swap',
  preload: true,
});

export const notoSC = Noto_Serif_SC({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-noto-sc',
  display: 'swap',
  preload: false,
});

export const pixelifySans = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-pixel',
  display: 'swap',
  preload: false,
});
