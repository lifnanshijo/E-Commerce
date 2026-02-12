import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { FiPackage, FiShoppingBag, FiUsers, FiDollarSign, FiTrendingUp } from 'react-icons/fi';

export default async function AdminDashboard() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login?redirect=/admin');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'admin') {
    redirect('/');
  }

  // Fetch stats
  const { count: totalProducts } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true });

  const { count: totalOrders } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true });

  const { count: totalUsers } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true });

  const { data: recentOrders } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5);

  const { data: revenue } = await supabase
    .from('orders')
    .select('total')
    .eq('payment_status', 'paid');

  const totalRevenue = revenue?.reduce((sum, order) => sum + Number(order.total), 0) || 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Products</p>
              <p className="text-3xl font-bold mt-2">{totalProducts || 0}</p>
            </div>
            <FiPackage className="text-4xl text-primary-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Orders</p>
              <p className="text-3xl font-bold mt-2">{totalOrders || 0}</p>
            </div>
            <FiShoppingBag className="text-4xl text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Users</p>
              <p className="text-3xl font-bold mt-2">{totalUsers || 0}</p>
            </div>
            <FiUsers className="text-4xl text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Revenue</p>
              <p className="text-3xl font-bold mt-2">${totalRevenue.toFixed(2)}</p>
            </div>
            <FiDollarSign className="text-4xl text-yellow-600" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link
          href="/admin/products/new"
          className="bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 text-center font-semibold"
        >
          Add Product
        </Link>
        <Link
          href="/admin/products"
          className="bg-white border-2 border-primary-600 text-primary-600 py-3 px-4 rounded-lg hover:bg-primary-50 text-center font-semibold"
        >
          Manage Products
        </Link>
        <Link
          href="/admin/orders"
          className="bg-white border-2 border-blue-600 text-blue-600 py-3 px-4 rounded-lg hover:bg-blue-50 text-center font-semibold"
        >
          Manage Orders
        </Link>
        <Link
          href="/admin/categories"
          className="bg-white border-2 border-green-600 text-green-600 py-3 px-4 rounded-lg hover:bg-green-50 text-center font-semibold"
        >
          Manage Categories
        </Link>
        <Link
          href="/admin/users"
          className="bg-white border-2 border-purple-600 text-purple-600 py-3 px-4 rounded-lg hover:bg-purple-50 text-center font-semibold"
        >
          Manage Users
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Order Number</th>
                <th className="text-left py-3">Date</th>
                <th className="text-left py-3">Status</th>
                <th className="text-left py-3">Total</th>
                <th className="text-left py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders && recentOrders.map((order: any) => (
                <tr key={order.id} className="border-b">
                  <td className="py-3">{order.order_number}</td>
                  <td className="py-3">{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="py-3">
                    <span className="px-3 py-1 rounded-full text-sm capitalize bg-yellow-100 text-yellow-800">
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3">${order.total}</td>
                  <td className="py-3">
                    <Link href={`/admin/orders/${order.id}`} className="text-primary-600 hover:underline">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
