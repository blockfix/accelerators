import type { Metadata } from 'next';
import './globals.css';
import { site } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.name}`
  },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    images: [{ url: '/favicon.svg' }],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const plausible = process.env.PLAUSIBLE_DOMAIN as string | undefined;
  return (
    <html lang="en">
      <head>
        {plausible ? <script defer data-domain={plausible} src="https://plausible.io/js/script.js" /> : null}
        {/* Schema */}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "accelerators.club",
              "url": site.url
            })
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
