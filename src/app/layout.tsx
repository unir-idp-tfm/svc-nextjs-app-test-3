import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'nextjs-app-test-3',
  description: "NextJS APP TEST 3",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
