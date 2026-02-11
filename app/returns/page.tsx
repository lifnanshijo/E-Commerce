export default function ReturnsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Returns & Refunds</h1>

      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">Return Policy</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              We want you to be completely satisfied with your purchase. If you're not happy with your order,
              we accept returns within 30 days of delivery.
            </p>

            <h3 className="font-semibold text-lg mt-6">Return Requirements:</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Items must be unused and in original packaging</li>
              <li>All tags and labels must be attached</li>
              <li>Return must be initiated within 30 days of delivery</li>
              <li>Proof of purchase (order number) required</li>
            </ul>

            <h3 className="font-semibold text-lg mt-6">Non-Returnable Items:</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Personal care items</li>
              <li>Customized or personalized products</li>
              <li>Sale or clearance items (unless defective)</li>
              <li>Gift cards</li>
            </ul>

            <h3 className="font-semibold text-lg mt-6">Refund Process:</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Refunds are processed within 5-7 business days after we receive your return</li>
              <li>Original payment method will be credited</li>
              <li>Shipping costs are non-refundable (unless item is defective)</li>
              <li>You'll receive an email confirmation once refund is processed</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">Initiate a Return</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Order Number
              </label>
              <input
                type="text"
                placeholder="ORD-123456"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Return
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>Select a reason</option>
                <option>Changed my mind</option>
                <option>Item not as described</option>
                <option>Defective or damaged</option>
                <option>Wrong item received</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Details
              </label>
              <textarea
                rows={4}
                placeholder="Please provide more details about your return..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 font-semibold"
            >
              Submit Return Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
