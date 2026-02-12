import Link from "next/link";
import { FiShoppingBag, FiTrendingUp, FiTag, FiStar } from "react-icons/fi";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-500 to-primary-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to Reshmiz Collection</h1>
          <p className="text-xl mb-8">Discover amazing fashion and lifestyle products with unbeatable offers</p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/products"
              className="bg-white text-primary-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
            >
              Shop Now
            </Link>
            <Link
              href="/offers"
              className="border-2 border-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-primary-600 transition-all"
            >
              View Offers
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <FiShoppingBag className="text-5xl text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Wide Selection</h3>
              <p className="text-gray-600">Thousands of products to choose from</p>
            </div>
            <div className="text-center">
              <FiTrendingUp className="text-5xl text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Trending Items</h3>
              <p className="text-gray-600">Stay updated with latest trends</p>
            </div>
            <div className="text-center">
              <FiTag className="text-5xl text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Best Deals</h3>
              <p className="text-gray-600">Amazing discounts and offers</p>
            </div>
            <div className="text-center">
              <FiStar className="text-5xl text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Quality Products</h3>
              <p className="text-gray-600">Top-rated items from trusted brands</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/category/electronics" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 border-t-4 border-primary-500">
              <h3 className="text-2xl font-semibold mb-2 text-primary-700">Electronics</h3>
              <p className="text-gray-600">Latest gadgets and devices</p>
            </Link>
            <Link href="/category/fashion" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 border-t-4 border-primary-500">
              <h3 className="text-2xl font-semibold mb-2 text-primary-700">Fashion</h3>
              <p className="text-gray-600">Trendy clothing and accessories</p>
            </Link>
            <Link href="/category/home" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 border-t-4 border-primary-500">
              <h3 className="text-2xl font-semibold mb-2 text-primary-700">Home & Living</h3>
              <p className="text-gray-600">Beautiful home essentials</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
