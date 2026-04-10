'use client';

import { useParams } from 'next/navigation';
import { featuredProducts } from '@/lib/data';
import { useCart } from '@/lib/cart-context';
import Link from 'next/link';
import { ArrowLeft, Star, Truck, Shield, RotateCcw } from 'lucide-react';

export default function ProductPage() {
  const params = useParams();
  const productId = parseInt(params.id as string);
  const { addToCart } = useCart();

  const product = featuredProducts.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link href="/categories" className="text-blue-600 hover:text-blue-700">
            Browse Categories →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/categories" className="inline-flex items-center text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Categories
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="bg-white rounded-lg p-8 flex items-center justify-center">
            <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center w-full max-w-md">
              <span className="text-8xl">📦</span>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-blue-600 font-semibold mb-2">{product.category}</p>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">{product.reviews} reviews</span>
              </div>
            </div>

            <div className="text-4xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </div>

            {product.partNumber && (
              <p className="text-sm text-gray-500">Part Number: {product.partNumber}</p>
            )}

            {product.brand && (
              <p className="text-sm text-gray-500">Brand: {product.brand}</p>
            )}

            <p className="text-gray-700 leading-relaxed">
              {product.description || 'High-quality automotive part designed for optimal performance and durability.'}
            </p>

            {product.inStock ? (
              <button
                onClick={() => addToCart(product)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-semibold text-lg transition"
              >
                Add to Cart
              </button>
            ) : (
              <button
                disabled
                className="w-full bg-gray-400 text-white py-4 rounded-lg font-semibold text-lg cursor-not-allowed"
              >
                Out of Stock
              </button>
            )}

            {/* Trust Signals */}
            <div className="border-t pt-6 space-y-4">
              <div className="flex items-center gap-3">
                <Truck className="h-6 w-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Free Shipping</p>
                  <p className="text-sm text-gray-600">On orders over $99</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Quality Guaranteed</p>
                  <p className="text-sm text-gray-600">100% satisfaction guarantee</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-6 w-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Easy Returns</p>
                  <p className="text-sm text-gray-600">30-day return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
