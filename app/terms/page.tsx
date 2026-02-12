export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>

      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 space-y-6">
        <p className="text-sm text-gray-600">Last updated: February 10, 2026</p>

        <section>
          <h2 className="text-xl font-bold mb-3">1. Agreement to Terms</h2>
          <p className="text-gray-700">
            By accessing and using Reshmiz Collection, you accept and agree to be bound by the terms and provisions
            of this agreement. If you do not agree to these terms, please do not use our service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">2. Use License</h2>
          <p className="text-gray-700 mb-2">
            Permission is granted to temporarily use Reshmiz Collection for personal, non-commercial transitory viewing only.
            This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4 text-gray-700">
            <li>Modify or copy the materials</li>
            <li>Use the materials for any commercial purpose</li>
            <li>Attempt to decompile or reverse engineer any software</li>
            <li>Remove any copyright or proprietary notations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">3. User Account</h2>
          <p className="text-gray-700">
            You are responsible for maintaining the confidentiality of your account and password.
            You agree to accept responsibility for all activities that occur under your account.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">4. Product Descriptions</h2>
          <p className="text-gray-700">
            We attempt to be as accurate as possible in product descriptions. However, we do not warrant
            that product descriptions or other content is accurate, complete, reliable, current, or error-free.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">5. Pricing and Payment</h2>
          <p className="text-gray-700">
            All prices are in USD and subject to change without notice. We reserve the right to refuse or
            cancel any order for any reason. Payment must be received before order processing.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">6. Shipping and Delivery</h2>
          <p className="text-gray-700">
            We aim to ship orders within 1-2 business days. Delivery times are estimates and not guaranteed.
            We are not responsible for delays caused by shipping carriers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">7. Limitation of Liability</h2>
          <p className="text-gray-700">
            Reshmiz Collection shall not be liable for any indirect, incidental, special, consequential or punitive
            damages resulting from your use of or inability to use the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">8. Contact Information</h2>
          <p className="text-gray-700">
            If you have any questions about these Terms, please contact us at legal@reshmizcollection.com
          </p>
        </section>
      </div>
    </div>
  );
}
