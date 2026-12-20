import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { buildMetadata, personSchema, siteConfig } from '@/lib/seo';
import { getMdxEntries } from '@/lib/mdx';



export const metadata: Metadata = buildMetadata({
  title: siteConfig.title,
  description: siteConfig.description
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const showBlog = getMdxEntries('blog').length >= 3;

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Navbar showBlog={showBlog} />
        <main>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <Analytics />
      </body>
    </html>
  );
}
