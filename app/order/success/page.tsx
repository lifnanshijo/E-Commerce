import Link from 'next/link';
import { FiCheckCircle, FiPackage } from 'react-icons/fi';
import { createClient } from '@/lib/supabase/server';

interface SuccessPageProps {
  searchParams: {
    session_id?: string;
    order_id?: string;
  };
}

export default async function OrderSuccessPage({ searchParams }: SuccessPageProps) {
  const supabase = await createClient();
  const orderId = searchParams.order_id;

  let order = null;
  if (orderId) {
    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq('id', orderId)
      .single();
    order = data;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <FiCheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
            Order Successful!
          </h2>
          <p className="text-gray-600 mb-6">
            Thank you for your purchase. Your order has been confirmed and will be shipped soon.
          </p>
          
          {order && (
            <div className="bg-gray-50 p-4 rounded-lg mb-6 text-left">
              <p className="text-sm text-gray-600">Order Number</p>
              <p className="font-bold text-lg">{order.order_number}</p>
              <p className="text-sm text-gray-600 mt-2">Total Amount</p>
              <p className="font-bold text-lg text-primary-600">${order.total}</p>
            </div>
          )}

          <div className="space-y-3">
            <Link
              href="/orders"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
            >
              <FiPackage />
              View My Orders
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
