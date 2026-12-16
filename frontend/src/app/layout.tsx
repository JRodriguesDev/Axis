import './globals.css';
import { Toaster } from '@/components/ui/toast';
import { Metadata } from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';

export const metadata: Metadata = {
  title: {
    default: 'Axis',
    template: '%s | Axis',
  },
  description: 'Plataforma financeira inteligente com IA',
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo.svg',
    apple: '/logo.svg',
  },
};

const fontSans = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
});

const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${fontSans.variable} ${fontMono.variable} dark`}>
      <body className="min-h-full flex flex-col dark">{children}</body>
      <Toaster />
    </html>
  );
}
