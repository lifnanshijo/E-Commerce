import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { FiEdit, FiPlus } from 'react-icons/fi';
import DeleteProductButton from '@/components/admin/DeleteProductButton';
import { formatINR } from '@/lib/utils/currency';
import { getSafeImageUrl } from '@/lib/utils/image';

export default async function AdminProductsPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'admin') redirect('/');

  const { data: products } = await supabase
    .from('products')
    .select('*, category:categories(*)')
    .order('created_at', { ascending: false });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Products</h1>
        <Link
          href="/admin/products/new"
          className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 flex items-center gap-2"
        >
          <FiPlus />
          Add New Product
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6">Product</th>
              <th className="text-left py-4 px-6">Category</th>
              <th className="text-left py-4 px-6">Price</th>
              <th className="text-left py-4 px-6">Stock</th>
              <th className="text-left py-4 px-6">Status</th>
              <th className="text-left py-4 px-6">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products && products.map((product: any) => (
              <tr key={product.id} className="border-b hover:bg-gray-50">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 flex-shrink-0">
                      {product.images?.[0] ? (
                        <Image src={getSafeImageUrl(product.images[0])} alt={product.name} fill className="object-cover rounded" />
                      ) : (
                        <div className="w-full h-full bg-gray-200 rounded" />
                      )}
                    </div>
                    <span className="font-medium">{product.name}</span>
                  </div>
                </td>
                <td className="py-4 px-6">{product.category?.name || 'N/A'}</td>
                <td className="py-4 px-6">{formatINR(product.price)}</td>
                <td className="py-4 px-6">{product.stock_quantity}</td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-sm capitalize ${product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                    {product.status}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex gap-2">
                    <Link href={`/admin/products/edit/${product.id}`} className="text-blue-600 hover:text-blue-700">
                      <FiEdit />
                    </Link>
                    <DeleteProductButton productId={product.id} productName={product.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
