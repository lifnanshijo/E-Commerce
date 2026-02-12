'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { FiShoppingCart, FiHeart, FiMinus, FiPlus } from 'react-icons/fi';
import { ButtonLoader } from '@/components/ui/Loader';
import WishlistButton from './WishlistButton';

interface ProductActionsProps {
  productId: string;
  productName: string;
  price: number;
  stockQuantity: number;
}

export default function ProductActions({
  productId,
  productName,
  price,
  stockQuantity,
}: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= stockQuantity) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    if (loading) return;
    
    setLoading(true);

    try {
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
          .update({ quantity: existingItem.quantity + quantity })
          .eq('id', existingItem.id);

        if (error) throw error;
        toast.success(`Cart updated! (${quantity} item${quantity > 1 ? 's' : ''} added)`);
      } else {
        // Add new item
        const { error } = await supabase
          .from('cart_items')
          .insert([{
            user_id: user.id,
            product_id: productId,
            quantity: quantity,
          }]);

        if (error) throw error;
        toast.success(`${productName} added to cart! (${quantity} item${quantity > 1 ? 's' : ''})`);
      }

      router.refresh();
    } catch (error: any) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    } finally {
      setLoading(false);
    }
  };

  const handleBuyNow = async () => {
    await handleAddToCart();
    // Small delay to ensure cart is updated
    setTimeout(() => {
      router.push('/checkout');
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Quantity Selector */}
      {stockQuantity > 0 && (
        <div>
          <label className="block text-sm font-semibold mb-2">Quantity</label>
          <div className="flex items-center gap-3">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
                className="p-3 hover:bg-gray-100 rounded-l-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiMinus />
              </button>
              <span className="px-6 py-2 font-semibold min-w-[60px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= stockQuantity}
                className="p-3 hover:bg-gray-100 rounded-r-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiPlus />
              </button>
            </div>
            <span className="text-sm text-gray-600">
              {stockQuantity} available
            </span>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleAddToCart}
          disabled={stockQuantity === 0 || loading}
          className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg hover:bg-primary-700 transition flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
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
        
        <WishlistButton
          productId={productId}
          productName={productName}
          iconOnly={true}
          size="lg"
        />
      </div>

      {/* Buy Now Button */}
      {stockQuantity > 0 && (
        <button
          onClick={handleBuyNow}
          disabled={loading}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-3 px-6 rounded-lg hover:from-orange-600 hover:to-orange-700 transition shadow-md hover:shadow-lg disabled:opacity-50"
        >
          Buy Now
        </button>
      )}

      {/* Additional Actions */}
      <div className="flex gap-4 text-sm pt-4 border-t">
        <button className="text-primary-600 hover:underline flex items-center gap-1">
          <span>📏</span> Size Guide
        </button>
        <button className="text-primary-600 hover:underline flex items-center gap-1">
          <span>📦</span> Shipping Info
        </button>
        <button className="text-primary-600 hover:underline flex items-center gap-1">
          <span>🔄</span> Return Policy
        </button>
      </div>
    </div>
  );
}
