'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { FiShoppingCart } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { ButtonLoader } from '@/components/ui/Loader';

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  price: number;
  stockQuantity: number;
  className?: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function AddToCartButton({
  productId,
  productName,
  price,
  stockQuantity,
  className = '',
  showIcon = true,
  size = 'md',
}: AddToCartButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const sizeClasses = {
    sm: 'py-1.5 px-3 text-sm',
    md: 'py-2 px-4',
    lg: 'py-3 px-6 text-lg',
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent any default behavior
    e.stopPropagation(); // Stop event from bubbling up
    
    if (loading) return;
    
    setLoading(true);

    try {
      // Check if user is logged in
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('Please login to add items to cart');
        router.push('/auth/login?redirect=' + window.location.pathname);
        return;
      }

      // Check if item already exists in cart
      const { data: existingItem } = await supabase
        .from('cart_items')
        .select('*')
        .eq('user_id', user.id)
        .eq('product_id', productId)
        .single();

      if (existingItem) {
        // Update quantity
        const { error } = await supabase
          .from('cart_items')
          .update({ quantity: existingItem.quantity + 1 })
          .eq('id', existingItem.id);

        if (error) throw error;
        toast.success('Cart updated!');
      } else {
        // Add new item
        const { error } = await supabase
          .from('cart_items')
          .insert([{
            user_id: user.id,
            product_id: productId,
            quantity: 1,
          }]);

        if (error) throw error;
        toast.success(`${productName} added to cart!`);
      }

      router.refresh();
    } catch (error: any) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={stockQuantity === 0 || loading}
      className={`${sizeClasses[size]} bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed ${className}`}
    >
      {loading ? (
        <>
          <ButtonLoader />
          Adding...
        </>
      ) : (
        <>
          {showIcon && <FiShoppingCart />}
          {stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
        </>
      )}
    </button>
  );
}
