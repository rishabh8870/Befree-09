import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BeFree - Connect, Create, Experience',
  description: 'Join amazing events, connect with passionate communities, and create unforgettable experiences with BeFree.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: 'Inter, sans-serif' }}>{children}</body>
    </html>
  );
}