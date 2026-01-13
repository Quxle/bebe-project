import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is Search2Service?",
      answer: "Search2Service is a local search engine and service directory that connects users with trusted service providers like doctors, plumbers, electricians, schools, shops, and more in their local area."
    },
    {
      question: "Is it free to use for customers?",
      answer: "Yes, searching for services, viewing contact details, and booking appointments is completely free for customers. You only pay the service provider directly for their services or products."
    },
    {
      question: "How do I register my business?",
      answer: "To register your business, click on the 'Login / Register' button, sign up as a 'Provider', and then complete your business profile in the Dashboard. Once submitted, our team will verify your details and approve your listing."
    },
    {
      question: "How can I apply for jobs?",
      answer: "Go to the 'Jobs' section in the navigation menu. Browse through the available vacancies and click 'Apply Now' on any job that interests you. You can upload your resume and submit your application directly to the employer."
    },
    {
      question: "Are the service providers verified?",
      answer: "We strive to verify all listings on our platform. Verified providers have a 'Verified' badge on their profile. However, we always recommend users to exercise due diligence and check reviews before hiring."
    },
    {
      question: "Can I buy products online?",
      answer: "Yes! Many of our local shopkeepers and providers list their products on our Marketplace. You can browse the 'Shop' section and place orders."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <HelpCircle className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            Can't find the answer you're looking for? Contact our support team.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none hover:bg-gray-50 transition duration-150 ease-in-out"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-medium text-gray-900 text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-indigo-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4 pt-2 text-gray-600 border-t border-gray-100 bg-gray-50/50">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;