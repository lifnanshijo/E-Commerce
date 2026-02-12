'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { FiShoppingCart, FiHeart, FiUser, FiSearch, FiMenu, FiX, FiLogOut, FiSettings } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        getProfile(session.user.id);
      } else {
        setProfile(null);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const getUser = async () => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
    if (user) {
      getProfile(user.id);
    }
  };

  const getProfile = async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();
    setProfile(data);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success('Signed out successfully');
    router.push('/');
    router.refresh();
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            {/* Logo Space - Replace with your logo */}
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary-600 leading-tight">Reshmiz</span>
              <span className="text-xs text-gray-600 -mt-1">Collection</span>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <FiSearch className="absolute left-3 top-3 text-gray-400" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/products" className="text-gray-700 hover:text-primary-600">
              Products
            </Link>
            <Link href="/offers" className="text-gray-700 hover:text-primary-600">
              Offers
            </Link>
            <Link href="/wishlist" className="text-gray-700 hover:text-primary-600">
              <FiHeart className="text-xl" />
            </Link>
            <Link href="/cart" className="text-gray-700 hover:text-primary-600">
              <FiShoppingCart className="text-xl" />
            </Link>">
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600"
                >
                  <FiUser className="text-xl" />
                  <span>Account</span>
                </button>
                {dropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setDropdownOpen(false)}
                    ></div>
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20 border border-gray-200">
                      <Link 
                        href="/profile" 
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        My Profile
                      </Link>
                      <Link 
                        href="/orders" 
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        My Orders
                      </Link>
                      {profile?.role === 'admin' && (
                        <>
                          <div className="border-t border-gray-200 my-1"></div>
                          <Link 
                            href="/admin" 
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-purple-600 hover:bg-purple-50 font-medium"
                          >
                            <FiSettings className="text-sm" />
                            Admin Panel
                          </Link>
                        </>
                      )}
                      <div className="border-t border-gray-200 my-1"></div>
                      <button
                        onClick={handleSignOut}
                        className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium"
                      >
                        <FiLogOut className="text-sm" />
                        Sign Out
                      </button>
                    </div>
                  </>
                )}gn Out
                  </button>
                </div>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile M
                  href="/profile" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-700 hover:text-primary-600"
                >
                  My Profile
                </Link>
                <Link 
                  href="/orders" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-gray-700 hover:text-primary-600"
                >
                  My Orders
                </Link>
                {profile?.role === 'admin' && (
                  <Link 
                    href="/admin" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-purple-600 hover:text-purple-700 font-medium"
                  >
                    Admin Panel
                  </Link>
                )}
                <button
                  onClick={handleSignOut}
                  className="block w-full text-left text-red-600 hover:text-red-700 font-medium"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link 
                href="/auth/login" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-primary-600 font-semibold"
              
                placeholder="Search products..."
                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <FiSearch className="absolute left-3 top-3 text-gray-400" />
            </div>
            <Link href="/products" className="block text-gray-700 hover:text-primary-600">
              Products
            </Link>
            <Link href="/offers" className="block text-gray-700 hover:text-primary-600">
              Offers
            </Link>
            <Link href="/wishlist" className="block text-gray-700 hover:text-primary-600">
              Wishlist
            </Link>
            <Link href="/cart" className="block text-gray-700 hover:text-primary-600">
              Cart
            </Link>
            {user ? (
              <>
                <Link href="/profile" className="block text-gray-700 hover:text-primary-600">
                  My Profile
                </Link>
                <Link href="/orders" className="block text-gray-700 hover:text-primary-600">
                  My Orders
                </Link>
                <button
                  onClick={handleSignOut}
                  className="block w-full text-left text-gray-700 hover:text-primary-600"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link href="/auth/login" className="block text-primary-600 font-semibold">
                Sign In
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
