'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import { ButtonLoader } from '@/components/ui/Loader';

interface WishlistActionsProps {
  wishlistItemId: string;
  productId: string;
  productName: string;
  price: number;
  stockQuantity: number;
}

export default function WishlistActions({
  wishlistItemId,
  productId,
  productName,
  price,
  stockQuantity,
}: WishlistActionsProps) {
  const [loading, setLoading] = useState(false);
  const [removing, setRemoving] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleAddToCart = async () => {
    if (loading) return;
    
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error('Please login');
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

  const handleRemoveFromWishlist = async () => {
    if (removing) return;
    
    setRemoving(true);

    try {
      const { error } = await supabase
        .from('wishlists')
        .delete()
        .eq('id', wishlistItemId);

      if (error) throw error;
      
      toast.success('Removed from wishlist');
      router.refresh();
    } catch (error: any) {
      console.error('Error removing from wishlist:', error);
      toast.error('Failed to remove from wishlist');
      setRemoving(false);
    }
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleAddToCart}
        disabled={stockQuantity === 0 || loading}
        className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <ButtonLoader />
            Adding...
          </>
        ) : (
          <>
            <FiShoppingCart />
            {stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
          </>
        )}
      </button>
      <button
        onClick={handleRemoveFromWishlist}
        disabled={removing}
        className="bg-red-50 text-red-600 p-2 rounded-lg hover:bg-red-100 transition border border-red-200 disabled:opacity-50"
        title="Remove from wishlist"
      >
        {removing ? <ButtonLoader /> : <FiTrash2 />}
      </button>
    </div>
  );
}
