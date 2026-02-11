import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { FiUser, FiMail, FiPhone, FiEdit } from 'react-icons/fi';

export default async function ProfilePage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login?redirect=/profile');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const { data: addresses } = await supabase
    .from('addresses')
    .select('*')
    .eq('user_id', user.id)
    .order('is_default', { ascending: false });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Profile Information</h2>
              <button className="text-primary-600 hover:text-primary-700">
                <FiEdit className="text-xl" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FiUser className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Full Name</p>
                  <p className="font-semibold">{profile?.full_name || 'Not set'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-semibold">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <p className="font-semibold">{profile?.phone || 'Not set'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Saved Addresses */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Saved Addresses</h2>
              <button className="text-primary-600 hover:text-primary-700 font-semibold">
                Add New
              </button>
            </div>

            {addresses && addresses.length > 0 ? (
              <div className="space-y-4">
                {addresses.map((addr: any) => (
                  <div key={addr.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{addr.full_name}</p>
                        {addr.is_default && (
                          <span className="text-xs bg-primary-100 text-primary-600 px-2 py-1 rounded">
                            Default
                          </span>
                        )}
                        <p className="text-sm text-gray-600 mt-2">{addr.phone}</p>
                        <p className="text-sm text-gray-600">
                          {addr.address_line1}
                          {addr.address_line2 && `, ${addr.address_line2}`}
                        </p>
                        <p className="text-sm text-gray-600">
                          {addr.city}, {addr.state} {addr.postal_code}
                        </p>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <FiEdit />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No saved addresses</p>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Quick Links</h2>
            <div className="space-y-2">
              <Link href="/orders" className="block py-2 text-gray-700 hover:text-primary-600">
                My Orders
              </Link>
              <Link href="/wishlist" className="block py-2 text-gray-700 hover:text-primary-600">
                Wishlist
              </Link>
              <Link href="/returns" className="block py-2 text-gray-700 hover:text-primary-600">
                Returns & Refunds
              </Link>
              <Link href="/track-order" className="block py-2 text-gray-700 hover:text-primary-600">
                Track Order
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
