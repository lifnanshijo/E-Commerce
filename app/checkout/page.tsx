'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import toast from 'react-hot-toast';
import { formatINR } from '@/lib/utils/currency';
import { PageLoader } from '@/components/ui/Loader';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingCheckout, setProcessingCheckout] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<string>('');
  const [newAddress, setNewAddress] = useState({
    full_name: '',
    phone: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    postal_code: '',
    country: 'US',
  });
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/auth/login?redirect=/checkout');
      return;
    }
    setUser(user);
    await Promise.all([
      fetchCartItems(user.id),
      fetchAddresses(user.id)
    ]);
  };

  const fetchCartItems = async (userId: string) => {
    const { data, error } = await supabase
      .from('cart_items')
      .select('*, product:products(*)')
      .eq('user_id', userId);

    if (error) {
      toast.error('Failed to load cart');
    } else {
      setCartItems(data || []);
    }
    setLoading(false);
  };

  const fetchAddresses = async (userId: string) => {
    const { data } = await supabase
      .from('addresses')
      .select('*')
      .eq('user_id', userId)
      .order('is_default', { ascending: false });

    if (data && data.length > 0) {
      setAddresses(data);
      const defaultAddr = data.find((addr: any) => addr.is_default);
      if (defaultAddr) {
        setSelectedAddress(defaultAddr.id);
      }
    }
  };

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase
      .from('addresses')
      .insert([{ ...newAddress, user_id: user.id }])
      .select()
      .single();

    if (error) {
      toast.error('Failed to save address');
    } else {
      toast.success('Address saved');
      setAddresses([...addresses, data]);
      setSelectedAddress(data.id);
    }
  };

  const handleCheckout = async () => {
    if (!selectedAddress && addresses.length === 0) {
      toast.error('Please add a shipping address');
      return;
    }

    setProcessingCheckout(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cartItems,
          addressId: selectedAddress,
        }),
      });

      const { sessionId, error } = await response.json();

      if (error) {
        toast.error(error);
        return;
      }

      const stripe = await stripePromise;
      if (stripe) {
        await stripe.redirectToCheckout({ sessionId });
      }
    } catch (error) {
      toast.error('Checkout failed');
    } finally {
      setProcessingCheckout(false);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + tax + shipping;

  if (loading) {
    return <PageLoader text="Preparing checkout..." />;
  }

  if (cartItems.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Shipping Address */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Shipping Address</h2>

            {addresses.length > 0 ? (
              <div className="space-y-3 mb-6">
                {addresses.map((addr: any) => (
                  <label key={addr.id} className="flex items-start p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="address"
                      value={addr.id}
                      checked={selectedAddress === addr.id}
                      onChange={(e) => setSelectedAddress(e.target.value)}
                      className="mt-1 mr-3"
                    />
                    <div>
                      <p className="font-semibold">{addr.full_name}</p>
                      <p className="text-sm text-gray-600">{addr.phone}</p>
                      <p className="text-sm text-gray-600">
                        {addr.address_line1}
                        {addr.address_line2 && `, ${addr.address_line2}`}
                      </p>
                      <p className="text-sm text-gray-600">
                        {addr.city}, {addr.state} {addr.postal_code}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            ) : null}

            <details className="border-t pt-4">
              <summary className="cursor-pointer font-semibold">Add New Address</summary>
              <form onSubmit={handleAddressSubmit} className="mt-4 grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="col-span-2 px-4 py-2 border rounded-lg"
                  value={newAddress.full_name}
                  onChange={(e) => setNewAddress({ ...newAddress, full_name: e.target.value })}
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  required
                  className="col-span-2 px-4 py-2 border rounded-lg"
                  value={newAddress.phone}
                  onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Address Line 1"
                  required
                  className="col-span-2 px-4 py-2 border rounded-lg"
                  value={newAddress.address_line1}
                  onChange={(e) => setNewAddress({ ...newAddress, address_line1: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Address Line 2 (Optional)"
                  className="col-span-2 px-4 py-2 border rounded-lg"
                  value={newAddress.address_line2}
                  onChange={(e) => setNewAddress({ ...newAddress, address_line2: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="City"
                  required
                  className="px-4 py-2 border rounded-lg"
                  value={newAddress.city}
                  onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="State"
                  required
                  className="px-4 py-2 border rounded-lg"
                  value={newAddress.state}
                  onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Postal Code"
                  required
                  className="px-4 py-2 border rounded-lg"
                  value={newAddress.postal_code}
                  onChange={(e) => setNewAddress({ ...newAddress, postal_code: e.target.value })}
                />
                <button
                  type="submit"
                  className="col-span-2 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700"
                >
                  Save Address
                </button>
              </form>
            </details>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <div className="space-y-3 mb-6">
              {cartItems.map((item: any) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.product.name} x {item.quantity}</span>
                  <span>{formatINR(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-6 pt-4 border-t">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">{shipping === 0 ? 'Free' : formatINR(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-semibold">{formatINR(tax)}</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg">
                <span className="font-bold">Total</span>
                <span className="font-bold text-primary-600">{formatINR(total)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={(!selectedAddress && addresses.length === 0) || processingCheckout}
              className="w-full bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {processingCheckout ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                'Place Order'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
