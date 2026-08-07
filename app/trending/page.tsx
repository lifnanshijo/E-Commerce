import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/products/ProductCard';
import { Product } from '@/lib/types';
import { MOCK_PRODUCTS } from '@/lib/mock-data';

export default async function TrendingPage() {
  const supabase = await createClient();

  let products: Product[] = [];
  let isFallback = false;

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*, category:categories(*)')
      .eq('status', 'active')
      .eq('is_trending', true)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching trending products, using local fallback:', error);
      products = MOCK_PRODUCTS.filter(p => p.is_trending);
      isFallback = true;
    } else {
      products = (data as Product[]) || [];
    }
  } catch (err) {
    console.error('Unexpected error fetching trending products, using local fallback:', err);
    products = MOCK_PRODUCTS.filter(p => p.is_trending);
    isFallback = true;
  }

  if (products.length === 0) {
    products = MOCK_PRODUCTS.filter(p => p.is_trending);
    isFallback = true;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Trending Products</h1>
        <p className="text-gray-600 mt-2">
          Check out what's hot right now {isFallback && '(Offline Demo Mode)'}
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No trending products at the moment</p>
        </div>
      )}
    </div>
  );
}
