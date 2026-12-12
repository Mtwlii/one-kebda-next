import type { Metadata, Viewport } from 'next';
import { Cairo } from 'next/font/google';
import { RESTAURANT, SITE_URL } from '@/lib/config';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700', '800', '900'],
  display: 'swap',
  variable: '--font-cairo',
});

const description =
  'منيو واحد كبدة – ميت غمر، شارع بورسعيد – بجوار الغول. اطلب أونلاين من خلال الويب سايت: ساندوتشات الكبدة والسجق والحواوشي والبوكسات والمكرونة. يومياً من 2 الظهر لحد 2 بعد منتصف الليل.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'واحد كبدة | ONE KEBDA — اطلب أونلاين',
  description,
  applicationName: RESTAURANT.name,
  openGraph: {
    type: 'website',
    siteName: `${RESTAURANT.name} | ${RESTAURANT.nameEn}`,
    title: 'واحد كبدة | ONE KEBDA — اطلب أونلاين',
    description,
    url: SITE_URL,
    locale: 'ar_EG',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'واحد كبدة | ONE KEBDA — اطلب أونلاين',
    description,
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#FFDD00',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        <div className="checker" aria-hidden="true" />
        {children}
        <div className="checker checkerBottom" aria-hidden="true" />
      </body>
    </html>
  );
}
