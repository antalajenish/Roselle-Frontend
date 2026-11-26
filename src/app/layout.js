import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import StoreProvider from '@/store/StoreProvider';

const sfPro = localFont({
  src: [
    {
      path: './fonts/SFPRODISPLAYTHINITALIC.otf',
      weight: '100',
      style: 'italic',
    },
    {
      path: './fonts/SFPRODISPLAYULTRALIGHTITALIC.otf',
      weight: '200',
      style: 'italic',
    },
    {
      path: './fonts/SFPRODISPLAYLIGHTITALIC.otf',
      weight: '300',
      style: 'italic',
    },
    {
      path: './fonts/SFPRODISPLAYREGULAR.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/SFPRODISPLAYMEDIUM.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/SFPRODISPLAYBOLD.otf',
      weight: '600',
      style: 'normal',
    },
    {
      path: './fonts/SFPRODISPLAYSEMIBOLDITALIC.otf',
      weight: '600',
      style: 'italic',
    },
    {
      path: './fonts/SFPRODISPLAYBOLD.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: './fonts/SFPRODISPLAYHEAVYITALIC.otf',
      weight: '800',
      style: 'italic',
    },
    {
      path: './fonts/SFPRODISPLAYBLACKITALIC.otf',
      weight: '900',
      style: 'italic',
    },
  ],
  variable: '--font-sf-pro',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Rosélle – Creative Agency',
    template: '%s | Rosélle',
  },
  description:
    'Rosélle combines strategy, design and technology to breathe life into your brand. Partner with us to grow on any platform.',
};

export const viewport = {
  themeColor: '#f8f5f0',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sfPro.variable}>
      <body suppressHydrationWarning className={sfPro.className}>
        <StoreProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}

