
import type {Metadata} from 'next';
import './globals.css';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-headline' })


export const metadata: Metadata = {
  title: 'InFlowCash',
  description: 'Your personal business coach for turning ideas into income, growing your business, and creating passive income streams.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${plusJakartaSans.variable} font-body antialiased`} suppressHydrationWarning>
        {children}
        <elevenlabs-convai agent-id="agent_9601k1vj4ffqf6dafbzgk46e5yqe"></elevenlabs-convai>
        <script src="https://unpkg.com/@elevenlabs/convai-widget-embed" async type="text/javascript"></script>
      </body>
    </html>
  );
}
