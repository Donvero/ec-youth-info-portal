import './globals.css';
import SessionProvider from '@/components/providers/SessionProvider';
import { Inter, Montserrat } from 'next/font/google';

export const metadata = {
  title: 'Eastern Cape Youth Information Portal',
  description: 'Human Potential Engine for Eastern Cape Youth',
};

const inter = Inter({ subsets: ['latin'] });
const montserrat = Montserrat({ subsets: ['latin'], weight: '700' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.className} min-h-screen`}>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
