import './globals.css';
import './seed-awakening.css';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Noto_Sans_JP } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/organisms/Header';
import { Footer } from '@/components/organisms/Footer';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-noto-sans-jp',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Software Engineer Nishiyu Portfolio',
  description: 'Professional portfolio showcasing software engineering projects and skills',
  authors: [{ name: 'Yuta Nishio' }],
  keywords: ['software engineer', 'portfolio', 'developer', 'projects'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        {/* 静的 HTML の初回描画より前に、起動画面の表示を決める。 */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (location.pathname === '/' && !sessionStorage.getItem('seed-booted')) {
              sessionStorage.setItem('seed-booted', '1');
              if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
                document.documentElement.dataset.boot = '';
            }
          } catch {}
        ` }} />
      </head>
      <body
        className={`${inter.variable} ${notoSansJP.variable} ${jetbrainsMono.variable} font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
