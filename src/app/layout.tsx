import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SmoothScrollProvider } from '@/components/navigation/SmoothScrollProvider';

export const metadata: Metadata = {
  title: 'SriSaiKiran K Tambalkar — AI/ML Engineer & Software Developer',
  description:
    'B.Tech CSE (AI/ML) student building intelligent systems, scalable software, cloud architecture, and end-to-end automation pipelines.',
  keywords: [
    'SriSaiKiran K Tambalkar',
    'AI/ML Engineer',
    'Software Developer',
    'Machine Learning',
    'Artificial Intelligence',
    'Cloud Architecture',
    'AWS',
    'Full Stack Engineering',
    'Next.js',
    'TypeScript',
    'Portfolio',
  ],
  authors: [{ name: 'SriSaiKiran K Tambalkar' }],
  creator: 'SriSaiKiran K Tambalkar',
  openGraph: {
    title: 'SriSaiKiran K Tambalkar — AI/ML Engineer & Software Developer',
    description:
      'B.Tech CSE (AI/ML) student building intelligent systems, scalable software, cloud architecture, and end-to-end automation pipelines.',
    type: 'website',
    locale: 'en_US',
    siteName: 'SriSaiKiran K Tambalkar Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SriSaiKiran K Tambalkar — AI/ML Engineer & Software Developer',
    description:
      'B.Tech CSE (AI/ML) student building intelligent systems, scalable software, cloud architecture, and end-to-end automation pipelines.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#050506',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#050506] text-[#f6f7f2] antialiased selection:bg-accent selection:text-black">
        {/* Subtle background technical grid & radial ambient glow */}
        <div className="fixed inset-0 pointer-events-none bg-technical-grid z-0 opacity-60" />
        <div className="fixed inset-0 pointer-events-none bg-radial-vignette z-0" />

        <SmoothScrollProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            {children}
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
