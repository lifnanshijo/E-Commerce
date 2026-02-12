import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import CategoryForm from '@/components/admin/CategoryForm';

export default async function NewCategoryPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login?redirect=/admin/categories/new');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'admin') redirect('/');

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Add New Category</h1>
      <CategoryForm />
    </div>
  );
}
