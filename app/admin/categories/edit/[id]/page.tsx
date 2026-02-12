import { createClient } from '@/lib/supabase/server';
import { redirect, notFound } from 'next/navigation';
import CategoryForm from '@/components/admin/CategoryForm';

export default async function EditCategoryPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login?redirect=/admin/categories');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'admin') redirect('/');

  const { data: category } = await supabase
    .from('categories')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!category) notFound();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Edit Category</h1>
      <CategoryForm category={category} />
    </div>
  );
}
