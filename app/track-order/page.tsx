export default function TrackOrderPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Track Your Order</h1>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 mb-6">
            Enter your order number to track your package
          </p>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Order Number (e.g., ORD-123456)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button className="w-full bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 font-semibold">
              Track Order
            </button>
          </div>

          <div className="mt-8 pt-8 border-t">
            <h3 className="font-semibold mb-4">Order Status Guide</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-600">Pending - Order received</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                <span className="text-gray-600">Processing - Preparing your order</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-600">Shipped - On the way</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-600">Delivered - Package received</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
