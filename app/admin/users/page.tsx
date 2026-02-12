import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import RoleUpdateButton from '@/components/admin/RoleUpdateButton';

export default async function AdminUsersPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login?redirect=/admin/users');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'admin') redirect('/');

  const { data: users } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Users</h1>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6">User</th>
              <th className="text-left py-4 px-6">Email</th>
              <th className="text-left py-4 px-6">Phone</th>
              <th className="text-left py-4 px-6">Role</th>
              <th className="text-left py-4 px-6">Joined</th>
              <th className="text-left py-4 px-6">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users && users.map((userProfile: any) => (
              <tr key={userProfile.id} className="border-b hover:bg-gray-50">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    {userProfile.avatar_url ? (
                      <img 
                        src={userProfile.avatar_url} 
                        alt={userProfile.full_name || 'User'} 
                        className="w-10 h-10 rounded-full"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-600 font-semibold">
                          {userProfile.email?.[0]?.toUpperCase() || '?'}
                        </span>
                      </div>
                    )}
                    <span className="font-medium">{userProfile.full_name || 'N/A'}</span>
                  </div>
                </td>
                <td className="py-4 px-6">{userProfile.email}</td>
                <td className="py-4 px-6">{userProfile.phone || 'N/A'}</td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-sm capitalize ${
                    userProfile.role === 'admin' 
                      ? 'bg-purple-100 text-purple-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {userProfile.role}
                  </span>
                </td>
                <td className="py-4 px-6">
                  {new Date(userProfile.created_at).toLocaleDateString()}
                </td>
                <td className="py-4 px-6">
                  <RoleUpdateButton 
                    userId={userProfile.id} 
                    currentRole={userProfile.role}
                    isCurrentUser={userProfile.id === user.id}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
