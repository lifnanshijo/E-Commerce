import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/products/ProductCard';

export default async function TrendingPage() {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .eq('status', 'active')
    .eq('is_trending', true)
    .order('created_at', { ascending: false });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Trending Products</h1>
        <p className="text-gray-600 mt-2">Check out what's hot right now</p>
      </div>

      {products && products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product: any) => (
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
