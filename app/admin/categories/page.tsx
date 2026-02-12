import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { FiEdit, FiPlus } from 'react-icons/fi';
import DeleteCategoryButton from '@/components/admin/DeleteCategoryButton';

export default async function AdminCategoriesPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login?redirect=/admin/categories');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'admin') redirect('/');

  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Categories</h1>
        <Link
          href="/admin/categories/new"
          className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 flex items-center gap-2"
        >
          <FiPlus />
          Add New Category
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6">Category</th>
              <th className="text-left py-4 px-6">Slug</th>
              <th className="text-left py-4 px-6">Description</th>
              <th className="text-left py-4 px-6">Created</th>
              <th className="text-left py-4 px-6">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories && categories.map((category: any) => (
              <tr key={category.id} className="border-b hover:bg-gray-50">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 flex-shrink-0">
                      {category.image_url ? (
                        <Image 
                          src={category.image_url} 
                          alt={category.name} 
                          fill 
                          className="object-cover rounded" 
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 rounded" />
                      )}
                    </div>
                    <span className="font-medium">{category.name}</span>
                  </div>
                </td>
                <td className="py-4 px-6">{category.slug}</td>
                <td className="py-4 px-6">
                  {category.description 
                    ? (category.description.length > 50 
                        ? category.description.substring(0, 50) + '...' 
                        : category.description)
                    : 'N/A'}
                </td>
                <td className="py-4 px-6">
                  {new Date(category.created_at).toLocaleDateString()}
                </td>
                <td className="py-4 px-6">
                  <div className="flex gap-2">
                    <Link 
                      href={`/admin/categories/edit/${category.id}`} 
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <FiEdit />
                    </Link>
                    <DeleteCategoryButton 
                      categoryId={category.id} 
                      categoryName={category.name} 
                    />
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
