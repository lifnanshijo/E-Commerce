'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { FiHeart } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface WishlistButtonProps {
  productId: string;
  productName: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  iconOnly?: boolean;
}

export default function WishlistButton({
  productId,
  productName,
  className = '',
  size = 'md',
  iconOnly = false,
}: WishlistButtonProps) {
  const [loading, setLoading] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const sizeClasses = {
    sm: iconOnly ? 'p-1.5' : 'py-1.5 px-3 text-sm',
    md: iconOnly ? 'p-2' : 'py-2 px-4',
    lg: iconOnly ? 'p-3' : 'py-3 px-6 text-lg',
  };

  const iconSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
  };

  useEffect(() => {
    checkWishlistStatus();
  }, [productId]);

  const checkWishlistStatus = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from('wishlists')
        .select('id')
        .eq('user_id', user.id)
        .eq('product_id', productId)
        .single();

      setIsInWishlist(!!data);
    } catch (error) {
      // Not in wishlist
    }
  };

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (loading) return;
    
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('Please login to add to wishlist');
        router.push('/auth/login?redirect=' + window.location.pathname);
        return;
      }

      if (isInWishlist) {
        // Remove from wishlist
        const { error } = await supabase
          .from('wishlists')
          .delete()
          .eq('user_id', user.id)
          .eq('product_id', productId);

        if (error) throw error;
        setIsInWishlist(false);
        toast.success('Removed from wishlist');
      } else {
        // Add to wishlist
        const { error } = await supabase
          .from('wishlists')
          .insert([{
            user_id: user.id,
            product_id: productId,
          }]);

        if (error) throw error;
        setIsInWishlist(true);
        toast.success(`${productName} added to wishlist!`);
      }

      router.refresh();
    } catch (error: any) {
      console.error('Error toggling wishlist:', error);
      toast.error('Failed to update wishlist');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggleWishlist}
      disabled={loading}
      className={`${sizeClasses[size]} ${
        isInWishlist 
          ? 'bg-red-50 text-red-600 border border-red-200' 
          : 'bg-primary-50 text-primary-600 border border-primary-200'
      } rounded-lg hover:bg-opacity-80 transition disabled:opacity-50 flex items-center justify-center gap-2 ${className}`}
      title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <FiHeart 
        className={`${iconSizes[size]} ${isInWishlist ? 'fill-current' : ''}`} 
      />
      {!iconOnly && (isInWishlist ? 'In Wishlist' : 'Add to Wishlist')}
    </button>
  );
}
