import type { Metadata, Viewport } from 'next';
import '@fontsource/dm-serif-display/latin-ext.css';
import '@fontsource/dm-serif-display/latin.css';
import '@fontsource-variable/hanken-grotesk/index.css';
import '@fontsource/red-hat-mono/500.css';
import './globals.css';
import { Footer, Header, Reveal } from '@/components/chrome';
import { BASE, LANG_BOOT, NIGHT_BOOT } from '@/lib/base';

export const metadata: Metadata = {
  metadataBase: new URL('https://thepeerscollective.com'),
  title: { default: 'Pod Lampą, klinika weterynaryjna w Krakowie', template: '%s, Pod Lampą' },
  description: 'Klinika weterynaryjna na Podgórzu. Przychodnia codziennie 8–22, potem dyżur nocny. Każdą procedurę opisujemy krok po kroku, a opiekun zostaje przy stole.',
  icons: { icon: `${BASE}/favicon.svg` },
  openGraph: { title: 'Pod Lampą, klinika weterynaryjna', description: 'Każdego pacjenta oglądamy pod lampą.', images: [`${BASE}/img/szyld.webp`] },
};
export const viewport: Viewport = { themeColor: '#1E2A3A', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: NIGHT_BOOT + LANG_BOOT }} /></head>
      <body>
        <a className="skip" href="#main">Przejdź do treści</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
