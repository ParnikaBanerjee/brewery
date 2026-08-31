// app/layout.js
import { Bebas_Neue, Inter } from 'next/font/google'; // pick your actual typefaces
import './globals.css';
import CustomCursor from '@/components/CustomCursor';

const display = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-display' });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

<CustomCursor/>
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}