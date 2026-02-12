'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface RoleUpdateButtonProps {
  userId: string;
  currentRole: 'customer' | 'admin';
  isCurrentUser: boolean;
}

export default function RoleUpdateButton({ userId, currentRole, isCurrentUser }: RoleUpdateButtonProps) {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleRoleChange = async (newRole: 'customer' | 'admin') => {
    if (isCurrentUser && newRole === 'customer') {
      if (!confirm('Warning: You are about to remove your own admin access. Continue?')) {
        return;
      }
    }

    setIsUpdating(true);
    try {
      const response = await fetch(`/api/admin/users/${userId}/role`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole }),
      });

      if (!response.ok) {
        throw new Error('Failed to update role');
      }

      router.refresh();
    } catch (error) {
      alert('Error updating role');
      console.error(error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <select
      value={currentRole}
      onChange={(e) => handleRoleChange(e.target.value as 'customer' | 'admin')}
      disabled={isUpdating}
      className="px-3 py-1 border rounded-lg focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100"
    >
      <option value="customer">Customer</option>
      <option value="admin">Admin</option>
    </select>
  );
}
