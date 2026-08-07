import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/products/ProductCard';
import { notFound } from 'next/navigation';
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from '@/lib/mock-data';
import { Product, Category } from '@/lib/types';

export const dynamic = 'force-dynamic';

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const supabase = await createClient();

  let category: Category | null = null;
  let products: Product[] = [];
  let isFallback = false;

  try {
    // Get category
    const { data: categoryData, error: categoryError } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', params.slug)
      .single();

    if (categoryError || !categoryData) {
      console.warn('Category not found online, attempting mock fallback...');
      const mockCat = MOCK_CATEGORIES.find(c => c.slug === params.slug);
      if (mockCat) {
        category = mockCat;
        products = MOCK_PRODUCTS.filter(p => p.category_id === mockCat.id);
        isFallback = true;
      } else {
        notFound();
      }
    } else {
      category = categoryData as Category;

      // Get products in this category
      const { data: productsData, error: productsError } = await supabase
        .from('products')
        .select('*, category:categories(*)')
        .eq('category_id', category.id)
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (productsError) {
        console.error('Error fetching category products, using mock fallback:', productsError);
        products = MOCK_PRODUCTS.filter(p => p.category_id === category?.id);
        isFallback = true;
      } else {
        products = (productsData as Product[]) || [];
        if (products.length === 0) {
          products = MOCK_PRODUCTS.filter(p => p.category_id === category?.id);
          isFallback = true;
        }
      }
    }
  } catch (err) {
    console.error('Unexpected error in Category page, using mock fallback:', err);
    const mockCat = MOCK_CATEGORIES.find(c => c.slug === params.slug);
    if (mockCat) {
      category = mockCat;
      products = MOCK_PRODUCTS.filter(p => p.category_id === mockCat.id);
      isFallback = true;
    } else {
      notFound();
    }
  }

  if (!category) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">{category.name}</h1>
        {category.description && (
          <p className="text-gray-600 mt-2">
            {category.description} {isFallback && '(Offline Demo Mode)'}
          </p>
        )}
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product: Product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No products found in this category</p>
        </div>
      )}
    </div>
  );
}
