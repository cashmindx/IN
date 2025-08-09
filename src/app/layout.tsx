import type {Metadata} from 'next';
import './globals.css';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { AuthProvider } from '@/providers/auth-provider';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-headline' })


export const metadata: Metadata = {
  title: 'InFlowCash',
  description: 'Business consultation providing personalized strategies.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${plusJakartaSans.variable} font-body antialiased`} suppressHydrationWarning>
        <AuthProvider>
          {children}
        </AuthProvider>
        {/* @ts-ignore */}
        <elevenlabs-convai agent-id="agent_9601k1vj4ffqf6dafbzgk46e5yqe"></elevenlabs-convai>
        <Script src="https://unpkg.com/@elevenlabs/convai-widget-embed" async type="text/javascript"></Script>
      </body>
    </html>
  );
}
