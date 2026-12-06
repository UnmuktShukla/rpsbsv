import {Bodoni_Moda, Inter, Tiro_Devanagari_Hindi} from 'next/font/google';

export const bodoni_moda = Bodoni_Moda({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
});

export const inter = Inter({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
});

// Used only for the school motto (शिक्षा संस्कार समर्पण) in Devanagari
export const tiro_devanagari = Tiro_Devanagari_Hindi({
    subsets: ['devanagari', 'latin'],
    weight: '400',
});
