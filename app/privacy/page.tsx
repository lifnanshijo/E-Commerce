export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>

      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 space-y-6">
        <p className="text-sm text-gray-600">Last updated: February 10, 2026</p>

        <section>
          <h2 className="text-xl font-bold mb-3">1. Information We Collect</h2>
          <p className="text-gray-700 mb-2">We collect information that you provide directly to us, including:</p>
          <ul className="list-disc list-inside space-y-1 ml-4 text-gray-700">
            <li>Name, email address, and phone number</li>
            <li>Shipping and billing addresses</li>
            <li>Payment information (processed securely through Stripe)</li>
            <li>Order history and preferences</li>
            <li>Communication preferences</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">2. How We Use Your Information</h2>
          <p className="text-gray-700 mb-2">We use the information we collect to:</p>
          <ul className="list-disc list-inside space-y-1 ml-4 text-gray-700">
            <li>Process and fulfill your orders</li>
            <li>Send order confirmations and updates</li>
            <li>Respond to your comments and questions</li>
            <li>Improve our products and services</li>
            <li>Send marketing communications (with your consent)</li>
            <li>Detect and prevent fraud</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">3. Information Sharing</h2>
          <p className="text-gray-700">
            We do not sell, trade, or rent your personal information to third parties. We may share your
            information with:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4 text-gray-700 mt-2">
            <li>Service providers who assist in our operations (e.g., payment processors, shipping companies)</li>
            <li>Law enforcement when required by law</li>
            <li>Business partners with your explicit consent</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">4. Data Security</h2>
          <p className="text-gray-700">
            We implement appropriate security measures to protect your personal information. However, no
            method of transmission over the Internet is 100% secure. We use industry-standard encryption
            for payment processing through Stripe.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">5. Cookies and Tracking</h2>
          <p className="text-gray-700">
            We use cookies and similar tracking technologies to improve your browsing experience,
            analyze site traffic, and personalize content. You can control cookies through your
            browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">6. Your Rights</h2>
          <p className="text-gray-700 mb-2">You have the right to:</p>
          <ul className="list-disc list-inside space-y-1 ml-4 text-gray-700">
            <li>Access your personal information</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Opt-out of marketing communications</li>
            <li>Export your data</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">7. Children's Privacy</h2>
          <p className="text-gray-700">
            Our service is not intended for children under 13. We do not knowingly collect personal
            information from children under 13.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">8. Changes to Privacy Policy</h2>
          <p className="text-gray-700">
            We may update this privacy policy from time to time. We will notify you of any changes by
            posting the new policy on this page and updating the "Last updated" date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">9. Contact Us</h2>
          <p className="text-gray-700">
            If you have questions about this Privacy Policy, please contact us at privacy@estore.com
          </p>
        </section>
      </div>
    </div>
  );
}
