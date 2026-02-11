import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/products/ProductCard';

export default async function OffersPage() {
  const supabase = await createClient();

  // Get products with discounts (compare_at_price > price)
  const { data: products, error } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('status', 'active')
    .not('compare_at_price', 'is', null)
    .order('created_at', { ascending: false });

  // Filter products where compare_at_price > price
  const discountedProducts = products?.filter(
    (product: any) => product.compare_at_price > product.price
  );

  // Get active coupons
  const { data: coupons } = await supabase
    .from('coupons')
    .select('*')
    .eq('is_active', true)
    .gte('valid_until', new Date().toISOString())
    .order('discount_value', { ascending: false });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Special Offers & Deals</h1>
        <p className="text-gray-600 mt-2">Save big with our exclusive discounts</p>
      </div>

      {/* Coupons Section */}
      {coupons && coupons.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Available Coupons</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {coupons.map((coupon: any) => (
              <div key={coupon.id} className="bg-gradient-to-r from-primary-500 to-primary-700 text-white p-6 rounded-lg shadow-lg">
                <div className="text-3xl font-bold mb-2">{coupon.code}</div>
                <p className="text-lg mb-2">
                  {coupon.discount_type === 'percentage'
                    ? `${coupon.discount_value}% OFF`
                    : `$${coupon.discount_value} OFF`}
                </p>
                <p className="text-sm opacity-90">{coupon.description}</p>
                {coupon.min_purchase > 0 && (
                  <p className="text-xs mt-2 opacity-80">
                    Min. purchase: ${coupon.min_purchase}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Discounted Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Products on Sale</h2>
        {discountedProducts && discountedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {discountedProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products on sale at the moment</p>
          </div>
        )}
      </div>
    </div>
  );
}
