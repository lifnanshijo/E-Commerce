import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { FiShoppingBag, FiHeart } from 'react-icons/fi';
import { formatINR } from '@/lib/utils/currency';
import WishlistActions from '@/components/products/WishlistActions';
import { getSafeImageUrl } from '@/lib/utils/image';

export default async function WishlistPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login?redirect=/wishlist');
  }

  const { data: wishlistItems } = await supabase
    .from('wishlists')
    .select(`
      *,
      product:products(*)
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <FiHeart className="text-3xl text-red-500 fill-current" />
        <h1 className="text-3xl font-bold">My Wishlist</h1>
        {wishlistItems && wishlistItems.length > 0 && (
          <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}
          </span>
        )}
      </div>

      {wishlistItems && wishlistItems.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map((item: any) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <Link href={`/products/${item.product.slug}`}>
                <div className="relative h-48">
                  {item.product.images && item.product.images[0] ? (
                    <Image
                      src={getSafeImageUrl(item.product.images[0])}
                      alt={item.product.name}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400">No image</span>
                    </div>
                  )}
                  {item.product.stock_quantity === 0 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>
              </Link>
              <div className="p-4">
                <Link href={`/products/${item.product.slug}`}>
                  <h3 className="font-semibold text-gray-800 mb-2 hover:text-primary-600 line-clamp-2">
                    {item.product.name}
                  </h3>
                </Link>
                <p className="text-xl font-bold text-gray-900 mb-3">{formatINR(item.product.price)}</p>

                {item.product.stock_quantity > 0 && item.product.stock_quantity < 10 && (
                  <p className="text-xs text-orange-600 font-semibold mb-3">
                    Only {item.product.stock_quantity} left in stock!
                  </p>
                )}

                <WishlistActions
                  wishlistItemId={item.id}
                  productId={item.product.id}
                  productName={item.product.name}
                  price={item.product.price}
                  stockQuantity={item.product.stock_quantity}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <FiHeart className="text-6xl text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-6">Save your favorite items here!</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition"
          >
            <FiShoppingBag />
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
}
