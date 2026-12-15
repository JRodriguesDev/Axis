import './globals.css';
import { Toaster } from '@/components/ui/toast';

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-br">
      <body className="min-h-full flex flex-col dark">{children}</body>
      <Toaster />
    </html>
  );
}
