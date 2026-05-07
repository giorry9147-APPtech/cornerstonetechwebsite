import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
});

export const metadata = {
  title: 'Cornerstone Tech — Built to last',
  description:
    'Cornerstone Tech designs and develops scalable web applications, automations, and digital systems for modern businesses.',
  metadataBase: new URL('https://cornerstone.tech'),
  openGraph: {
    title: 'Cornerstone Tech — Built to last',
    description:
      'Scalable software, automations, and digital systems for modern businesses.',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="font-sans bg-white text-ink antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
