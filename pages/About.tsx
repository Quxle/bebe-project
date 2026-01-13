import React from 'react';
import { Target, Eye, Users, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            About <span className="text-indigo-600">Search2Service</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Connecting you with the best local professionals, shops, and job opportunities in your area.
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Search2Service was founded with a simple yet powerful idea: to bridge the gap between local service providers and the community. We noticed that while there were many talented professionals—doctors, electricians, mechanics, and shopkeepers—in our local areas (Shivpuri, Biharsharif, and beyond), finding them quickly and reliably was a challenge.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            We built this platform to empower local businesses to go digital and to help customers find exactly what they need, when they need it. From booking a doctor's appointment to ordering school materials or finding a plumber, Search2Service is your one-stop solution.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-lg transform hover:-translate-y-1 transition duration-300">
            <div className="bg-white/20 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <Target className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-indigo-100 leading-relaxed">
              To organize the unorganized local service sector and provide a transparent, efficient, and reliable platform where service providers can grow their business and customers can find trusted help instantly.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transform hover:-translate-y-1 transition duration-300">
            <div className="bg-indigo-50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
              <Eye className="h-6 w-6 text-indigo-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To become India's most trusted hyperlocal search engine and service marketplace, fostering a community where every small business has a digital identity and every customer feels secure and satisfied.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Search2Service?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Local & Trusted</h3>
              <p className="text-gray-500">We verify our providers to ensure you get safe and reliable services from people in your own community.</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Secure Platform</h3>
              <p className="text-gray-500">Your data and transactions are important to us. We use secure methods for all interactions on our site.</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">All-in-One</h3>
              <p className="text-gray-500">Jobs, Shops, Services, and Government links - everything you need is right here in one app.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;