import React from 'react';
import { AlertTriangle, Info } from 'lucide-react';

const Disclaimer: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          
          <div className="border-b border-gray-200 pb-8 mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
              <AlertTriangle className="h-10 w-10 text-orange-500" />
              Disclaimer
            </h1>
          </div>

          <div className="prose prose-indigo max-w-none text-gray-600 space-y-6">
            <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-8">
              <p className="text-orange-700 font-medium m-0">
                Please read this disclaimer carefully before using Search2Service.
              </p>
            </div>

            <h3 className="text-xl font-bold text-gray-900">General Information</h3>
            <p>
              The information provided by Search2Service ("we," "us," or "our") on our website is for general informational purposes only. All information on the Site is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mt-8">External Links Disclaimer</h3>
            <p>
              The Site may contain (or you may be sent through the Site) links to other websites or content belonging to or originating from third parties or links to websites and features in banners or other advertising. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mt-8">Professional Disclaimer</h3>
            <p>
              The Site cannot and does not contain medical, legal, or other professional advice. The information is provided for general informational and educational purposes only and is not a substitute for professional advice.
            </p>
            <p>
              <strong className="text-gray-900">For Medical Services:</strong> We list doctors and clinics, but we do not recommend or endorse any specific test, physician, product, procedure, opinion, or other information. Reliance on any information provided by Search2Service is solely at your own risk.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mt-8">Service Provider Responsibility</h3>
            <p>
              Search2Service acts as an aggregator platform connecting users with service providers. We are not responsible for the quality of service, pricing disputes, or any damages resulting from the services provided by the professionals listed on our website. Users are advised to verify credentials and negotiate terms directly with the service providers.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mt-8">Contact Us</h3>
            <p>
              If you require any more information or have any questions about our site's disclaimer, please feel free to contact us by email at search2service1@gmail.com.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;