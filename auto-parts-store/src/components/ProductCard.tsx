'use client';

import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/lib/cart-context';
import { Star, Truck, Shield, RotateCcw, Headphones } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
      <Link href={`/product/${product.id}`}>
        <div className="aspect-video bg-gray-200 flex items-center justify-center">
          <span className="text-4xl">📦</span>
        </div>
      </Link>
      <div className="p-4">
        <p className="text-sm text-gray-500 mb-1">{product.category}</p>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">
            ({product.reviews})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md text-sm font-semibold transition"
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function TrustBadges() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <Truck className="h-12 w-12 mx-auto mb-3 text-blue-600" />
            <h3 className="font-semibold text-gray-900 mb-2">Free Shipping</h3>
            <p className="text-gray-600">On orders over $99</p>
          </div>
          <div className="text-center">
            <Shield className="h-12 w-12 mx-auto mb-3 text-blue-600" />
            <h3 className="font-semibold text-gray-900 mb-2">Quality Guaranteed</h3>
            <p className="text-gray-600">100% satisfaction</p>
          </div>
          <div className="text-center">
            <RotateCcw className="h-12 w-12 mx-auto mb-3 text-blue-600" />
            <h3 className="font-semibold text-gray-900 mb-2">Easy Returns</h3>
            <p className="text-gray-600">30-day return policy</p>
          </div>
          <div className="text-center">
            <Headphones className="h-12 w-12 mx-auto mb-3 text-blue-600" />
            <h3 className="font-semibold text-gray-900 mb-2">Expert Support</h3>
            <p className="text-gray-600">24/7 customer service</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CategoryCard({ category }: { category: { id: number; name: string; icon: string; href: string } }) {
  return (
    <Link
      href={category.href}
      className="group flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:bg-blue-50 transition"
    >
      <span className="text-4xl mb-3">{category.icon}</span>
      <span className="font-semibold text-gray-900 group-hover:text-blue-600">
        {category.name}
      </span>
    </Link>
  );
}
