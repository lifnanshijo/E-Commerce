import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { FiTrash2, FiShoppingBag } from 'react-icons/fi';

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
    .eq('user_id', user.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

      {wishlistItems && wishlistItems.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map((item: any) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <Link href={`/products/${item.product.slug}`}>
                <div className="relative h-48">
                  {item.product.images && item.product.images[0] ? (
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-400">No image</span>
                    </div>
                  )}
                </div>
              </Link>
              <div className="p-4">
                <Link href={`/products/${item.product.slug}`}>
                  <h3 className="font-semibold text-gray-800 mb-2 hover:text-primary-600">
                    {item.product.name}
                  </h3>
                </Link>
                <p className="text-xl font-bold text-gray-900 mb-3">${item.product.price}</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition flex items-center justify-center gap-2">
                    <FiShoppingBag />
                    Add to Cart
                  </button>
                  <button className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-200 transition">
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-4">Your wishlist is empty</p>
          <Link
            href="/products"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700"
          >
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
}
