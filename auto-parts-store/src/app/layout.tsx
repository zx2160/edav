import { CartProvider } from '@/lib/cart-context';
import Header from '@/components/Header';
import "./globals.css";

export const metadata = {
  title: 'AutoParts Pro - Quality Auto Parts & Accessories',
  description: 'Find the perfect parts for your vehicle. Quality guaranteed with fast shipping.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>
          <Header />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
