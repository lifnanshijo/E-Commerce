export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">About Us</h1>

      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Founded in 2024, Reshmiz Collection began with a simple mission: to make online shopping easier,
            more affordable, and accessible to everyone. What started as a small startup has grown
            into a trusted e-commerce platform serving thousands of customers.
          </p>
          <p className="text-gray-700">
            We believe in providing quality products at competitive prices, backed by exceptional
            customer service. Every day, we work to improve our platform and expand our product
            selection to better serve our customers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">10K+</div>
            <p className="text-gray-600">Happy Customers</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">5K+</div>
            <p className="text-gray-600">Products Available</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">99%</div>
            <p className="text-gray-600">Customer Satisfaction</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-4">Our Values</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg mb-2">Quality First</h3>
              <p className="text-gray-700">
                We carefully select every product to ensure it meets our high standards.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Customer Focus</h3>
              <p className="text-gray-700">
                Your satisfaction is our priority. We're here to help every step of the way.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Innovation</h3>
              <p className="text-gray-700">
                We continuously improve our platform to provide the best shopping experience.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Transparency</h3>
              <p className="text-gray-700">
                Honest pricing, clear policies, and open communication with our customers.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-primary-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Join Our Journey</h2>
          <p className="text-gray-700 mb-6">
            Be part of our growing community and enjoy exclusive deals, early access to new products,
            and exceptional service.
          </p>
          <a
            href="/auth/signup"
            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 font-semibold"
          >
            Create Your Account
          </a>
        </div>
      </div>
    </div>
  );
}
