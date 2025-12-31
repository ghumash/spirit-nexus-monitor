import type { Metadata } from 'next';
import { Providers } from './providers';
import '../shared/styles/globals.scss';

export const metadata: Metadata = {
  title: 'Spirit Nexus Monitor',
  description: 'Real-time anomaly monitoring dashboard',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
