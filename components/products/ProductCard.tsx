import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/types';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(((product.compare_at_price! - product.price) / product.compare_at_price!) * 100)
    : 0;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <Link href={`/products/${product.slug}`}>
        <div className="relative h-64 overflow-hidden">
          {product.images && product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400">No image</span>
            </div>
          )}
          
          {hasDiscount && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
              -{discountPercentage}%
            </div>
          )}
          
          {product.is_new_arrival && (
            <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-md text-sm font-semibold">
              New
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-primary-600 line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
            {hasDiscount && (
              <span className="text-sm text-gray-500 line-through ml-2">
                ${product.compare_at_price}
              </span>
            )}
          </div>
          
          {product.stock_quantity < 10 && product.stock_quantity > 0 && (
            <span className="text-xs text-orange-600 font-semibold">
              Only {product.stock_quantity} left
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <button className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white py-2 px-4 rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
            <FiShoppingCart />
            Add to Cart
          </button>
          <button className="bg-primary-50 text-primary-600 p-2 rounded-lg hover:bg-primary-100 transition border border-primary-200">
            <FiHeart />
          </button>
        </div>
      </div>
    </div>
  );
}
