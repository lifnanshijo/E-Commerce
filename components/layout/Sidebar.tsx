'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiShoppingBag, FiTrendingUp, FiTag, FiHeart, FiShoppingCart, FiPackage, FiUser, FiSettings, FiHelpCircle, FiPhone, FiInfo, FiFileText } from 'react-icons/fi';
import { useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/');

  const navItems = [
    { icon: FiHome, label: 'Home', path: '/' },
    { icon: FiShoppingBag, label: 'Products', path: '/products' },
    { icon: FiTrendingUp, label: 'Trending', path: '/trending' },
    { icon: FiTag, label: 'Offers', path: '/offers' },
    { icon: FiShoppingCart, label: 'Cart', path: '/cart' },
    { icon: FiHeart, label: 'Wishlist', path: '/wishlist' },
    { icon: FiPackage, label: 'My Orders', path: '/orders' },
    { icon: FiUser, label: 'Profile', path: '/profile' },
  ];

  const supportItems = [
    { icon: FiHelpCircle, label: 'FAQ', path: '/faq' },
    { icon: FiPhone, label: 'Contact', path: '/contact' },
    { icon: FiInfo, label: 'About', path: '/about' },
    { icon: FiFileText, label: 'Track Order', path: '/track-order' },
  ];

  return (
    <>
      {/* Sidebar */}
      <aside className={`${collapsed ? 'w-20' : 'w-64'} bg-gradient-to-b from-primary-600 to-primary-800 text-white transition-all duration-300 flex flex-col fixed h-screen z-40`}>
        {/* Logo */}
        <div className="p-6 flex items-center justify-between border-b border-primary-500">
          {!collapsed && <h1 className="text-2xl font-bold">E-Store</h1>}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-white hover:bg-primary-700 p-2 rounded-lg transition-colors"
          >
            {collapsed ? '→' : '←'}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="space-y-1 px-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${
                  isActive(item.path)
                    ? 'bg-white text-primary-600 shadow-lg'
                    : 'text-white hover:bg-primary-700 hover:translate-x-1'
                }`}
                title={collapsed ? item.label : ''}
              >
                <item.icon className={`${collapsed ? 'text-2xl' : 'text-xl'} flex-shrink-0`} />
                {!collapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            ))}
          </div>

          {/* Support Section */}
          <div className="mt-8 pt-4 border-t border-primary-500 px-3">
            {!collapsed && <p className="text-xs uppercase text-primary-200 px-3 mb-3 font-semibold">Support</p>}
            <div className="space-y-1">
              {supportItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                    isActive(item.path)
                      ? 'bg-white text-primary-600 shadow-lg'
                      : 'text-white hover:bg-primary-700 hover:translate-x-1'
                  }`}
                  title={collapsed ? item.label : ''}
                >
                  <item.icon className={`${collapsed ? 'text-xl' : 'text-lg'} flex-shrink-0`} />
                  {!collapsed && <span className="text-sm">{item.label}</span>}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="p-4 border-t border-primary-500 text-xs text-primary-200">
            <p>© 2026 E-Store</p>
            <p className="mt-1">All rights reserved</p>
          </div>
        )}
      </aside>

      {/* Spacer for sidebar */}
      <div className={`${collapsed ? 'w-20' : 'w-64'} flex-shrink-0 transition-all duration-300`}></div>
    </>
  );
}
