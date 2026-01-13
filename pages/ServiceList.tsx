import React, { useMemo, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MapPin } from 'lucide-react';
import { ServiceCategory, DOCTOR_SPECIALTIES } from '../types';
import SEO from '../components/SEO';

const ServiceList: React.FC = () => {
  const { services } = useApp();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const categoryFilter = params.get('category');
  const searchFilter = params.get('q');
  
  const [specialtyFilter, setSpecialtyFilter] = useState('');

  const filteredServices = useMemo(() => {
    return services.filter(service => {
      if (!service.isApproved) return false;
      
      const matchesCategory = categoryFilter ? service.category === categoryFilter : true;
      const matchesSearch = searchFilter ? 
        (service.businessName.toLowerCase().includes(searchFilter.toLowerCase()) || 
         service.category.toLowerCase().includes(searchFilter.toLowerCase()) ||
         service.city.toLowerCase().includes(searchFilter.toLowerCase())) 
        : true;
      
      const matchesSpecialty = specialtyFilter && categoryFilter === ServiceCategory.DOCTOR 
        ? service.specialty === specialtyFilter 
        : true;

      return matchesCategory && matchesSearch && matchesSpecialty;
    });
  }, [services, categoryFilter, searchFilter, specialtyFilter]);

  const pageTitle = categoryFilter ? `${categoryFilter} Services in Your Area` : 'All Local Services & Providers';
  const pageDesc = `Find the best ${categoryFilter || 'local'} service providers. Read reviews, check ratings, and book appointments easily.`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
      <SEO 
        title={pageTitle}
        description={pageDesc}
        keywords={`find ${categoryFilter || 'services'}, local service providers, doctors near me, plumbers, electricians`}
      />

      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        {categoryFilter || 'All Services'}
      </h1>
      <p className="text-gray-500 mb-6">
        Found {filteredServices.length} providers in your area
      </p>

      {/* Specialty Filter for Doctors */}
      {categoryFilter === ServiceCategory.DOCTOR && (
          <div className="mb-8 overflow-x-auto pb-2">
              <div className="flex gap-2">
                  <button 
                    onClick={() => setSpecialtyFilter('')}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition border ${!specialtyFilter ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'}`}
                  >
                      All Doctors
                  </button>
                  {DOCTOR_SPECIALTIES.map(specialty => (
                      <button 
                        key={specialty}
                        onClick={() => setSpecialtyFilter(specialty)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition border ${specialtyFilter === specialty ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'}`}
                      >
                          {specialty}
                      </button>
                  ))}
              </div>
          </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map(service => (
          <Link key={service.id} to={`/service/${service.id}`} className="block group">
            <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition overflow-hidden border border-gray-200 h-full flex flex-col">
              <div className="h-48 overflow-hidden relative">
                <img 
                    src={service.bannerImage} 
                    alt={service.businessName} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                />
                <div className="absolute top-2 right-2 flex flex-col items-end gap-1">
                    <span className="bg-white px-2 py-1 rounded text-xs font-bold text-indigo-600 shadow">
                        {service.category}
                    </span>
                    {service.specialty && (
                        <span className="bg-blue-600 px-2 py-1 rounded text-xs font-bold text-white shadow">
                            {service.specialty}
                        </span>
                    )}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{service.businessName}</h3>
                <div className="flex items-center text-gray-500 text-sm mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    {service.city}
                </div>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-1">
                    {service.description}
                </p>
                <div className="mt-auto border-t pt-4 flex justify-between items-center">
                    <span className="text-yellow-500 font-bold">★ {service.rating || 'New'}</span>
                    <span className="text-indigo-600 font-medium text-sm group-hover:underline">View Profile</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      {filteredServices.length === 0 && (
          <div className="text-center py-20 bg-gray-50 rounded-lg">
              <p className="text-xl text-gray-500">No services found matching your criteria.</p>
              <button 
                  onClick={() => { setSpecialtyFilter(''); }}
                  className="text-indigo-600 font-medium mt-2 inline-block hover:underline"
              >
                  Clear Filters
              </button>
          </div>
      )}
    </div>
  );
};

export default ServiceList;