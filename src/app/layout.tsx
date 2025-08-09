
import type {Metadata} from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'InFlowCash - Your Personal AI Business Strategist',
  description: 'Connect with Natalie, your dedicated AI business strategist, for personalized consultation on business growth, strategies, and success planning.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-body antialiased`}>
        {children}
        <Script src="https://unpkg.com/@elevenlabs/convai-widget-embed" async type="text/javascript" />
      </body>
    </html>
  );
}
