import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/products/ProductCard';
import { Product } from '@/lib/types';
import { MOCK_PRODUCTS, MOCK_COUPONS } from '@/lib/mock-data';

export default async function OffersPage() {
  const supabase = await createClient();

  let products: Product[] = [];
  let coupons: any[] = [];
  let isFallback = false;

  try {
    // Get products with discounts (compare_at_price > price)
    const { data: productsData, error: productsError } = await supabase
      .from('products')
      .select('*, category:categories(*)')
      .eq('status', 'active')
      .not('compare_at_price', 'is', null)
      .order('created_at', { ascending: false });

    // Get active coupons
    const { data: couponsData, error: couponsError } = await supabase
      .from('coupons')
      .select('*')
      .eq('is_active', true)
      .gte('valid_until', new Date().toISOString())
      .order('discount_value', { ascending: false });

    if (productsError || couponsError) {
      console.error('Error fetching offers data from Supabase, using fallback:', productsError || couponsError);
      products = MOCK_PRODUCTS;
      coupons = MOCK_COUPONS;
      isFallback = true;
    } else {
      products = (productsData as Product[]) || [];
      coupons = couponsData || [];
    }
  } catch (err) {
    console.error('Unexpected error fetching offers, using fallback:', err);
    products = MOCK_PRODUCTS;
    coupons = MOCK_COUPONS;
    isFallback = true;
  }

  // Filter products where compare_at_price > price
  let discountedProducts = products.filter(
    (product: Product) => product.compare_at_price && product.compare_at_price > product.price
  );

  // If no discounted products found online but we are not using fallback yet, 
  // we can fall back to make sure the page is populated
  if (discountedProducts.length === 0) {
    discountedProducts = MOCK_PRODUCTS.filter(
      p => p.compare_at_price && p.compare_at_price > p.price
    );
    isFallback = true;
  }

  if (coupons.length === 0) {
    coupons = MOCK_COUPONS;
    isFallback = true;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Special Offers & Deals</h1>
        <p className="text-gray-600 mt-2">
          Save big with our exclusive discounts {isFallback && '(Offline Demo Mode)'}
        </p>
      </div>

      {/* Coupons Section */}
      {coupons.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Available Coupons</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {coupons.map((coupon: any) => (
              <div key={coupon.id} className="bg-gradient-to-r from-primary-500 to-primary-700 text-white p-6 rounded-lg shadow-lg">
                <div className="text-3xl font-bold mb-2">{coupon.code}</div>
                <p className="text-lg mb-2">
                  {coupon.discount_type === 'percentage'
                    ? `${coupon.discount_value}% OFF`
                    : `₹${coupon.discount_value} OFF`}
                </p>
                <p className="text-sm opacity-90">{coupon.description}</p>
                {coupon.min_purchase > 0 && (
                  <p className="text-xs mt-2 opacity-80">
                    Min. purchase: ₹{coupon.min_purchase}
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
        {discountedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {discountedProducts.map((product: Product) => (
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
