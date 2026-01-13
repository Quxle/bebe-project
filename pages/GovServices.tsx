import React from 'react';
import { useApp } from '../context/AppContext';
import { ExternalLink, Building2 } from 'lucide-react';
import SEO from '../components/SEO';

const GovServices: React.FC = () => {
  const { govServices } = useApp();

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <SEO 
        title="Sarkari Seva Portal"
        description="Access important government services and portals like Aadhar, Passport, and Voter ID easily in one place."
        keywords="sarkari seva, government services, aadhar card, passport seva, digital india"
      />

      <div className="bg-indigo-900 py-12 px-4 sm:px-6 lg:px-8 text-center shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1200px-Emblem_of_India.svg.png" className="w-full h-full object-cover mix-blend-overlay" />
        </div>
        <div className="relative z-10">
             <h1 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight flex items-center justify-center gap-3">
              <Building2 className="h-10 w-10 text-orange-400" />
              <span>Sarkari Seva Portal</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-indigo-100">
              One-click access to essential Government services and portals.
            </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {govServices.map(service => (
                <div key={service.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 border border-gray-100 overflow-hidden group">
                    <div className="p-6 flex flex-col h-full">
                        <div className="flex items-center gap-4 mb-4">
                            {service.icon ? (
                                <img src={service.icon} alt={service.name} className="w-12 h-12 object-contain" />
                            ) : (
                                <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                                    <Building2 className="h-6 w-6" />
                                </div>
                            )}
                            <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
                        </div>
                        <p className="text-gray-600 mb-6 flex-1">
                            {service.description}
                        </p>
                        <a 
                            href={service.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="w-full block text-center bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                        >
                            Open Portal <ExternalLink className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            ))}
        </div>
        
        {govServices.length === 0 && (
            <div className="text-center py-20 text-gray-500">
                <p>No government services listed yet.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default GovServices;