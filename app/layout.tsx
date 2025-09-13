import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DentalAI - Revolutionary Dental Diagnosis Platform',
  description: 'Advanced AI technology for precise dental diagnostics and optimized treatments. Join thousands of dental professionals using our platform.',
  keywords: 'dental AI, dental diagnosis, artificial intelligence, dental technology, radiology',
  authors: [{ name: 'DentalAI Team' }],
  openGraph: {
    title: 'DentalAI - Revolutionary Dental Diagnosis Platform',
    description: 'Advanced AI technology for precise dental diagnostics and optimized treatments.',
    type: 'website',
    siteName: 'DentalAI',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}