import React from 'react';
import { Shield, Lock, FileText } from 'lucide-react';

const Privacy: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          
          <div className="border-b border-gray-200 pb-8 mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
              <Shield className="h-10 w-10 text-indigo-600" />
              Privacy Policy
            </h1>
            <p className="mt-4 text-gray-500">Last Updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="prose prose-indigo max-w-none text-gray-600 space-y-6">
            <p>
              At Search2Service, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Search2Service and how we use it.
            </p>

            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mt-8">
              <FileText className="h-5 w-5 text-indigo-500" /> Information We Collect
            </h3>
            <p>
              The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Contact information including name, email address, and phone number.</li>
              <li>Demographic information such as postcode, preferences, and interests.</li>
              <li>Other information relevant to customer surveys and/or offers.</li>
              <li>For Providers: Business details, photos, and payment information for payouts.</li>
            </ul>

            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mt-8">
              <Lock className="h-5 w-5 text-indigo-500" /> How We Use Your Information
            </h3>
            <p>
              We use the information we collect in various ways, including to:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Provide, operate, and maintain our website.</li>
              <li>Improve, personalize, and expand our website.</li>
              <li>Understand and analyze how you use our website.</li>
              <li>Develop new products, services, features, and functionality.</li>
              <li>Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes.</li>
              <li>Send you emails.</li>
              <li>Find and prevent fraud.</li>
            </ul>

            <h3 className="text-xl font-bold text-gray-900 mt-8">Log Files</h3>
            <p>
              Search2Service follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mt-8">Third Party Privacy Policies</h3>
            <p>
              Search2Service's Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mt-8">Consent</h3>
            <p>
              By using our website, you hereby consent to our Privacy Policy and agree to its terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;