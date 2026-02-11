import Link from 'next/link';
import { FiXCircle, FiHome } from 'react-icons/fi';

interface FailedPageProps {
  searchParams: {
    order_id?: string;
  };
}

export default function OrderFailedPage({ searchParams }: FailedPageProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-6">
            <FiXCircle className="h-10 w-10 text-red-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
            Payment Failed
          </h2>
          <p className="text-gray-600 mb-6">
            Unfortunately, your payment could not be processed. Please try again or use a different payment method.
          </p>

          <div className="space-y-3">
            <Link
              href="/checkout"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
            >
              Try Again
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              <FiHome />
              Go to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
