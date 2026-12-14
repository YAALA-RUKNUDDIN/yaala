import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const viewport: Viewport = {
  themeColor: '#06080b',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'YAALA — Designer × Developer × AI Builder',
  description:
    'Yaala Ruknuddin — multidisciplinary designer, frontend & AI/ML engineer building practical digital products, security tools, and brand systems.',
  keywords: [
    'Yaala',
    'Yaala Ruknuddin',
    'Design Engineer',
    'Product Designer',
    'Frontend Developer',
    'AI ML Engineer',
    'Q-GRAPHY',
    'Portfolio',
  ],
  authors: [{ name: 'Yaala Ruknuddin' }],
  creator: 'Yaala Ruknuddin',
  metadataBase: new URL('https://yaalaruknuddin.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yaalaruknuddin.vercel.app',
    title: 'YAALA — Designer × Developer × AI Builder',
    description:
      'I design products, write code, and build practical AI tools people can actually use.',
    siteName: 'YAALA',
    images: [
      {
        url: '/images/profile.jpg',
        width: 1200,
        height: 630,
        alt: 'YAALA — Designer × Developer × AI Builder',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YAALA — Designer × Developer × AI Builder',
    description:
      'I design products, write code, and build practical AI tools people can actually use.',
    images: ['/images/profile.jpg'],
  },
  icons: {
    icon: '/images/favicon.png',
    apple: '/images/logo-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-[#06080b] text-[#c3c9d1] selection:bg-[#e8ebef] selection:text-[#06080b] min-h-dvh">
        {children}
      </body>
    </html>
  );
}
