import Link from 'next/link';
import { FiFacebook, FiTwitter, FiInstagram, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-primary-900 to-primary-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Reshmiz Collection</h3>
            <p className="text-sm mb-4 text-primary-100">
              Your one-stop destination for fashion and lifestyle products with unbeatable deals.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" className="hover:text-primary-200 transition-colors">
                <FiFacebook className="text-xl" />
              </a>
              <a href="https://twitter.com" className="hover:text-primary-200 transition-colors">
                <FiTwitter className="text-xl" />
              </a>
              <a href="https://instagram.com" className="hover:text-primary-200 transition-colors">
                <FiInstagram className="text-xl" />
              </a>
              <a href="mailto:contact@estore.com" className="hover:text-primary-200 transition-colors">
                <FiMail className="text-xl" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-primary-100">
              <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/trending" className="hover:text-white transition-colors">Trending</Link></li>
              <li><Link href="/new-arrivals" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link href="/offers" className="hover:text-white transition-colors">Offers</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm text-primary-100">
              <li><Link href="/track-order" className="hover:text-white transition-colors">Track Order</Link></li>
              <li><Link href="/returns" className="hover:text-white transition-colors">Returns & Refunds</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-primary-100">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-700 mt-8 pt-8 text-center text-sm text-primary-100">
          <p>&copy; {new Date().getFullYear()} Reshmiz Collection. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
