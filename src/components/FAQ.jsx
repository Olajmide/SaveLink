import { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How does group saving work?",
      answer: "Group saving allows members to pool their money together towards a common goal. Each member contributes regularly, and the group can set its own rules for contribution amounts and frequencies. The collective savings can earn higher interest rates, and members can access group-exclusive benefits."
    },
    {
      question: "Is my money safe with SaveLink?",
      answer: "Yes, your money is completely secure. We use bank-level encryption and security measures to protect all transactions. Your funds are held in FDIC-insured accounts, and we implement strict verification processes for all members and transactions."
    },
    {
      question: "How quickly can I access my savings?",
      answer: "Regular savings can be withdrawn within 1-2 business days. For group savings, withdrawal terms are set by your group's policy. Emergency withdrawals can be processed faster through our quick access feature."
    },
    {
      question: "What are the interest rates for group savings?",
      answer: "Group savings accounts typically earn 2-3% higher interest than individual accounts. Rates vary based on the group size, saving duration, and total amount. We also offer special promotional rates for new groups."
    },
    {
      question: "How do I qualify for quick loans?",
      answer: "Quick loans are available to members who have been active for at least 3 months. Qualification is based on your saving consistency, group participation, and saving amount. Group members often qualify for better rates than individual borrowers."
    },
    {
      question: "Can I be part of multiple saving groups?",
      answer: "Yes! You can join or create multiple saving groups for different goals. This allows you to separate your savings for various purposes like emergency funds, vacation planning, or business investment."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Got questions? We've got answers to help you get started
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 focus:outline-none focus:bg-gray-50"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </span>
                <svg
                  className={`w-6 h-6 text-blue-600 transition-transform duration-200 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              
              <div
                className={`transition-all duration-200 ease-in-out ${
                  openIndex === index
                    ? 'max-h-96 opacity-100'
                    : 'max-h-0 opacity-0'
                } overflow-hidden`}
              >
                <div className="px-6 py-4 text-gray-600 bg-gray-50 border-t border-gray-100">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Help Section */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Still have questions? We're here to help!
          </p>
          <button className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              />
            </svg>
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;