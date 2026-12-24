import { Suspense } from 'react';
import './globals.css';
import { Inter } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CartProvider } from '@/context/CartContext';
import AuthProvider from '@/components/providers/AuthProvider';
import PwaInstallPrompt from '@/components/pwa/PwaInstallPrompt';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'] });

export const viewport = {
  themeColor: '#4F46E5',
};

export const metadata = {
  title: 'Pankaj Automobiles - Your One-Stop Shop',
  description:
    'Pankaj Automobiles is your one-stop destination for daily essentials and automobile solutions. Shop quality products and book expert automobile services.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Pankaj Auto',
  },
  icons: {
    apple: '/icons/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <CartProvider>
            <Suspense fallback={<div className="h-16 bg-white shadow-sm" />}>
              <Navbar />
            </Suspense>
            <main className="min-h-screen">{children}</main>
            <Footer />
            <PwaInstallPrompt />
            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
              }}
            />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
