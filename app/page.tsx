import Link from "next/link";
import Image from "next/image";
import { FiShoppingBag, FiTrendingUp, FiTag, FiStar, FiArrowRight } from "react-icons/fi";
import { createClient } from '@/lib/supabase/server';
import { Product } from "@/lib/types";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import ProductCard from "@/components/products/ProductCard";

export const revalidate = 60;

export default async function Home() {
  const supabase = await createClient();
  let featuredProducts: Product[] = [];

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*, category:categories(*)')
      .eq('status', 'active')
      .eq('is_featured', true)
      .limit(4);

    if (error || !data || data.length === 0) {
      featuredProducts = MOCK_PRODUCTS.filter(p => p.is_featured).slice(0, 4);
    } else {
      featuredProducts = data as Product[];
    }
  } catch (e) {
    featuredProducts = MOCK_PRODUCTS.filter(p => p.is_featured).slice(0, 4);
  }

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-900 via-primary-850 to-primary-700 text-white py-24 md:py-32">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Tagline Badge */}
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-white/10 backdrop-blur-md text-cyan-200 border border-white/10 uppercase tracking-widest mb-6 animate-pulse">
              ✨ Discover the Season's Best
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
              Elevate Your Lifestyle <br />
              <span className="bg-gradient-to-r from-cyan-200 to-teal-150 bg-clip-text text-transparent">
                With Reshmiz Collection
              </span>
            </h1>
            <p className="text-lg md:text-xl mb-10 text-cyan-100 max-w-xl mx-auto font-light leading-relaxed">
              Experience the art of shopping. Handpicked premium fashion, trending electronics, and elegant home essentials designed with style in mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/products"
                className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-cyan-400 text-white px-8 py-3.5 rounded-xl font-semibold hover:shadow-cyan shadow-lg shadow-cyan-500/20 transition-all hover:scale-103 duration-300"
              >
                Shop Now
              </Link>
              <Link
                href="/offers"
                className="w-full sm:w-auto border-2 border-white/20 backdrop-blur-sm px-8 py-3.5 rounded-xl font-semibold hover:bg-white hover:text-cyan-900 hover:border-white transition-all hover:scale-103 duration-300"
              >
                View Special Offers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid with Glassmorphism */}
      <section className="py-16 -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 bg-white/85 backdrop-blur-xl border border-gray-150 rounded-3xl p-8 shadow-xl">
            <div className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-100/80 flex items-center justify-center text-cyan-600 flex-shrink-0 text-xl font-semibold">
                <FiShoppingBag className="text-2xl" />
              </div>
              <div>
                <h3 className="text-md font-bold text-gray-900 mb-1">Wide Selection</h3>
                <p className="text-xs text-gray-500">Thousands of curated styles and products</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-100/80 flex items-center justify-center text-cyan-600 flex-shrink-0 text-xl font-semibold">
                <FiTrendingUp className="text-2xl" />
              </div>
              <div>
                <h3 className="text-md font-bold text-gray-900 mb-1">Trending Items</h3>
                <p className="text-xs text-gray-500">Stay up to date with the latest designs</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-100/80 flex items-center justify-center text-cyan-600 flex-shrink-0 text-xl font-semibold">
                <FiTag className="text-2xl" />
              </div>
              <div>
                <h3 className="text-md font-bold text-gray-900 mb-1">Best Deals</h3>
                <p className="text-xs text-gray-500">Unbeatable discounts and coupons</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-2xl transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-cyan-100/80 flex items-center justify-center text-cyan-600 flex-shrink-0 text-xl font-semibold">
                <FiStar className="text-2xl" />
              </div>
              <div>
                <h3 className="text-md font-bold text-gray-900 mb-1">Premium Quality</h3>
                <p className="text-xs text-gray-500">Top-rated items from trusted brands</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Collection */}
      {featuredProducts.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-10">
              <div>
                <span className="text-cyan-600 font-bold text-xs uppercase tracking-wider block mb-2">Curated Highlights</span>
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Featured Products</h2>
              </div>
              <Link href="/products" className="group hidden sm:flex items-center gap-1.5 text-cyan-600 font-bold hover:text-cyan-700 text-sm">
                Explore All Products <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Shop by Category - Beautiful Cards */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-cyan-600 font-bold text-xs uppercase tracking-wider block mb-2">Categories</span>
            <h2 className="text-3xl font-extrabold text-gray-950 tracking-tight">Shop by Department</h2>
            <p className="text-gray-500 mt-2 text-sm">Discover tailored products categorized to match your every desire</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/category/electronics" className="group relative h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/20 to-transparent z-10"></div>
              <Image
                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&auto=format&fit=crop&q=80"
                alt="Electronics"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 text-white flex flex-col justify-end">
                <span className="text-xs uppercase bg-white/20 backdrop-blur-md px-2 py-0.5 rounded w-max mb-2">Gadgets & Gear</span>
                <h3 className="text-2xl font-bold mb-1">Electronics</h3>
                <p className="text-sm text-gray-200 font-light opacity-90 group-hover:text-cyan-300 transition-colors">Explore latest smartphones, smartwatches & accessories →</p>
              </div>
            </Link>

            <Link href="/category/fashion" className="group relative h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/20 to-transparent z-10"></div>
              <Image
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80"
                alt="Fashion"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 text-white flex flex-col justify-end">
                <span className="text-xs uppercase bg-white/20 backdrop-blur-md px-2 py-0.5 rounded w-max mb-2">Apparel & Jewelry</span>
                <h3 className="text-2xl font-bold mb-1">Fashion</h3>
                <p className="text-sm text-gray-200 font-light opacity-90 group-hover:text-cyan-300 transition-colors">Shop premium leather jackets, sneakers & fits →</p>
              </div>
            </Link>

            <Link href="/category/home" className="group relative h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/20 to-transparent z-10"></div>
              <Image
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80"
                alt="Home & Living"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 text-white flex flex-col justify-end">
                <span className="text-xs uppercase bg-white/20 backdrop-blur-md px-2 py-0.5 rounded w-max mb-2">Decor & Living</span>
                <h3 className="text-2xl font-bold mb-1">Home & Living</h3>
                <p className="text-sm text-gray-200 font-light opacity-90 group-hover:text-cyan-300 transition-colors">Decorate your workspace, kitchen & cozy corners →</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
