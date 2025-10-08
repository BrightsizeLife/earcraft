import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Earcraft - Musical Ear Training',
  description: 'Customizable ear training app with notes and intervals',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
