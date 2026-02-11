export default function FAQPage() {
  const faqs = [
    {
      question: "How do I track my order?",
      answer: "You can track your order using the order number sent to your email. Visit our Track Order page and enter your order number to see real-time updates."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express) and debit cards through our secure Stripe payment gateway."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping typically takes 5-7 business days. Express shipping options are available at checkout for faster delivery."
    },
    {
      question: "Can I cancel my order?",
      answer: "You can cancel your order within 24 hours of placing it. After that, the order enters processing and cannot be cancelled. Contact our support team for assistance."
    },
    {
      question: "What is your return policy?",
      answer: "We accept returns within 30 days of delivery. Items must be unused and in original packaging. See our Returns & Refunds page for full details."
    },
    {
      question: "Do you ship internationally?",
      answer: "Currently, we only ship within the United States. We're working on expanding international shipping soon."
    },
    {
      question: "How do I use a coupon code?",
      answer: "Enter your coupon code at checkout in the 'Promo Code' field. The discount will be applied to your order total automatically."
    },
    {
      question: "Is my payment information secure?",
      answer: "Absolutely! We use Stripe for payment processing, which is PCI-DSS compliant and uses industry-standard encryption to protect your data."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Frequently Asked Questions</h1>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <details key={index} className="bg-white rounded-lg shadow-md">
            <summary className="cursor-pointer p-6 font-semibold text-lg hover:text-primary-600">
              {faq.question}
            </summary>
            <div className="px-6 pb-6 text-gray-700">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>

      <div className="max-w-3xl mx-auto mt-12 bg-primary-50 rounded-lg p-6 text-center">
        <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
        <p className="text-gray-700 mb-4">
          Our support team is here to help
        </p>
        <a
          href="/contact"
          className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 font-semibold"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
}
