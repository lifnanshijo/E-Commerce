import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/products/ProductCard';
import { Product } from '@/lib/types';
import { MOCK_PRODUCTS } from '@/lib/mock-data';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function ProductsPage() {
  const supabase = await createClient();

  let products: Product[] = [];
  let isFallback = false;

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*, category:categories(*)')
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching products from Supabase, using local fallback:', error);
      products = MOCK_PRODUCTS;
      isFallback = true;
    } else {
      products = (data as Product[]) || [];
    }
  } catch (err) {
    console.error('Unexpected error fetching products, using local fallback:', err);
    products = MOCK_PRODUCTS;
    isFallback = true;
  }

  // If query returns empty array but we have fallback products, use them
  if (products.length === 0) {
    products = MOCK_PRODUCTS;
    isFallback = true;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">All Products</h1>
        <p className="text-gray-600 mt-2">
          Browse our full collection {isFallback && '(Offline Demo Mode)'}
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-4">
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-black">
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="home">Home & Living</option>
        </select>
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-black">
          <option value="">Sort By</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest First</option>
          <option value="popular">Most Popular</option>
        </select>
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-black">
          <option value="">Price Range</option>
          <option value="0-50">Under ₹50</option>
          <option value="50-100">₹50 - ₹100</option>
          <option value="100-200">₹100 - ₹200</option>
          <option value="200+">₹200+</option>
        </select>
      </div>

      {/* Product Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No products found</p>
        </div>
      )}
    </div>
  );
}
