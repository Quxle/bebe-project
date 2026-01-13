import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ServiceCategory } from '../types';
import { useApp } from '../context/AppContext';
import SEO from '../components/SEO';
import {
  Stethoscope, BedDouble, Utensils, GraduationCap, School, Scissors,
  Wrench, Zap, MonitorSmartphone, Activity, Camera, ShoppingBag, Shirt,
  Gem, Dumbbell, Printer, CreditCard, Plane, Grid, Crown, ThermometerSnowflake,
  Refrigerator, Palette, Megaphone, CheckCircle, Search, Phone, Star
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  [ServiceCategory.DOCTOR]: <Stethoscope />,
  [ServiceCategory.APPOINTMENT_KING]: <Crown />,
  [ServiceCategory.HOTEL]: <BedDouble />,
  [ServiceCategory.RESTAURANT]: <Utensils />,
  [ServiceCategory.SCHOOL]: <School />,
  [ServiceCategory.COACHING]: <GraduationCap />,
  [ServiceCategory.BEAUTY_PARLOUR]: <Scissors />,
  [ServiceCategory.GENTS_PARLOUR]: <Scissors className="rotate-180" />,
  [ServiceCategory.PLUMBER]: <Wrench />,
  [ServiceCategory.ELECTRICIAN]: <Zap />,
  [ServiceCategory.AC_REPAIR]: <ThermometerSnowflake />,
  [ServiceCategory.FRIDGE_REPAIR]: <Refrigerator />,
  [ServiceCategory.ELECTRONICS]: <MonitorSmartphone />,
  [ServiceCategory.PATHOLOGY]: <Activity />,
  [ServiceCategory.PHOTOGRAPHER]: <Camera />,
  [ServiceCategory.COSMETIC]: <Palette />,
  [ServiceCategory.SCHOOL_DRESS]: <Shirt />,
  [ServiceCategory.JEWELLERY]: <Gem />,
  [ServiceCategory.GYM]: <Dumbbell />,
  [ServiceCategory.SCHOOL_MATERIAL]: <ShoppingBag />,
  [ServiceCategory.PRINTING]: <Printer />,
  [ServiceCategory.ICARD]: <CreditCard />,
  [ServiceCategory.TOUR_TRAVELS]: <Plane />,
  [ServiceCategory.OTHER]: <Grid />,
  [ServiceCategory.CUSTOM]: <Grid />
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { services, siteConfig, categories } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);

  const featuredServices = services.filter(s => s.isApproved).slice(0, 4);

  // Slider Timer
  useEffect(() => {
    const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % siteConfig.banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [siteConfig.banners.length]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/services?q=${searchTerm}`);
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Search2Service",
    "url": window.location.origin,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${window.location.origin}/services?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <SEO 
        title="Find Local Services, Jobs & Shops"
        description="Search2Service helps you find doctors, plumbers, electricians, jobs, and government services in your local area easily."
        keywords="local search, find doctors, job portal bihar, service directory, online shop"
        structuredData={schemaData}
      />

      {/* Hero Section with Slider */}
      <div className="relative h-[600px] w-full overflow-hidden shadow-2xl">
          {/* Background Images */}
          {siteConfig.banners.map((banner, index) => (
              <div 
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
              >
                  <img src={banner} alt="Slide" className="w-full h-full object-cover transform scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-gray-50" />
              </div>
          ))}

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 z-10 pt-10">
            <h1 className="text-4xl font-extrabold text-white sm:text-6xl md:text-7xl tracking-tight drop-shadow-2xl">
                {siteConfig.welcomeTitle} <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-white">{siteConfig.welcomeSubtitle}</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-200 drop-shadow-md font-medium">
                {siteConfig.announcement}
            </p>
            <div className="mt-10 max-w-2xl w-full mx-auto transform hover:scale-105 transition duration-300">
                <form onSubmit={handleSearch} className="flex gap-2 bg-white/95 backdrop-blur-md p-2 rounded-full shadow-2xl border border-white/20">
                    <input
                    type="text"
                    placeholder="Search for doctors, plumbers, or shops..."
                    className="w-full px-6 py-4 rounded-full border-none focus:ring-0 text-gray-900 placeholder-gray-500 bg-transparent text-lg"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button
                    type="submit"
                    className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-700 transition shadow-lg flex items-center gap-2"
                    >
                    <Search className="h-5 w-5" />
                    <span className="hidden sm:inline">Search</span>
                    </button>
                </form>
            </div>
            
            {/* Slider Dots */}
            <div className="absolute bottom-20 flex gap-2">
                {siteConfig.banners.map((_, idx) => (
                    <button 
                        key={idx} 
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? 'bg-indigo-500 w-8' : 'bg-white/40 w-2'}`} 
                    />
                ))}
            </div>
          </div>
      </div>

      {/* How it Works */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center border border-gray-100">
            <div className="p-4">
                <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">1. Search</h3>
                <p className="text-gray-500 mt-2">Find doctors, plumbers, or shops in your local area easily.</p>
            </div>
            <div className="p-4">
                <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">2. Select</h3>
                <p className="text-gray-500 mt-2">View profiles, check ratings, and see verified details.</p>
            </div>
            <div className="p-4">
                <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">3. Connect</h3>
                <p className="text-gray-500 mt-2">Call directly, book appointments, or apply for jobs instantly.</p>
            </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex justify-between items-end mb-8">
            <div>
                <span className="text-indigo-600 font-bold tracking-wider uppercase text-sm">Explore</span>
                <h2 className="text-3xl font-bold text-gray-900">Top Categories</h2>
            </div>
            <button onClick={() => navigate('/services')} className="text-indigo-600 font-medium hover:underline flex items-center gap-1">View All <span className="text-lg">→</span></button>
        </div>
        
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {categories
            .filter(cat => ![ServiceCategory.APPOINTMENT_KING, ServiceCategory.OTHER, ServiceCategory.CUSTOM].includes(cat.name as any))
            .map((cat) => (
            <div
              key={cat.id}
              onClick={() => {
                  if (cat.redirectUrl) {
                      if (cat.redirectUrl.startsWith('http')) {
                          window.open(cat.redirectUrl, '_blank');
                      } else {
                          navigate(cat.redirectUrl);
                      }
                  } else {
                      navigate(`/services?category=${cat.name}`);
                  }
              }}
              className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg hover:bg-indigo-50 hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-gray-100 group"
            >
              <div className="text-gray-500 group-hover:text-indigo-600 mb-3 h-10 w-10 flex items-center justify-center transition-colors">
                {cat.icon ? (
                    <img src={cat.icon} alt={cat.name} className="w-full h-full object-contain group-hover:scale-110 transition duration-300" />
                ) : (
                    CATEGORY_ICONS[cat.name] || <Grid />
                )}
              </div>
              <span className="text-xs text-center font-semibold text-gray-700 break-words w-full group-hover:text-indigo-700">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sponsored / Ads Section */}
      {siteConfig.ads && siteConfig.ads.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
              <div className="flex items-center gap-2 mb-6">
                 <Megaphone className="h-6 w-6 text-orange-500" />
                 <h2 className="text-2xl font-bold text-gray-900">Sponsored & Promotions</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {siteConfig.ads.map(ad => (
                      <a 
                        key={ad.id} 
                        href={ad.linkUrl || '#'} 
                        className="block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                          <img src={ad.imageUrl} alt="Advertisement" className="w-full h-40 md:h-56 object-cover" />
                      </a>
                  ))}
              </div>
          </div>
      )}

      {/* Featured Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Featured Services</h2>
          <button onClick={() => navigate('/services')} className="text-indigo-600 font-medium hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.length > 0 ? featuredServices.map((service) => (
            <div key={service.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group" onClick={() => navigate(`/service/${service.id}`)}>
              <div className="h-48 overflow-hidden relative">
                 <img src={service.bannerImage || service.images[0]} alt={service.businessName} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                 {service.isVerified && (
                     <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow">
                         <CheckCircle className="h-3 w-3" /> Verified
                     </div>
                 )}
              </div>
              <div className="p-5">
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded uppercase tracking-wide truncate max-w-full block w-fit mb-2">{service.category}</span>
                <h3 className="text-lg font-bold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">{service.businessName}</h3>
                <p className="text-sm text-gray-500 truncate flex items-center gap-1 mt-1">
                    <MapPin className="h-3 w-3" /> {service.city}
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                   <span className="text-yellow-500 font-bold text-sm flex items-center gap-1"><Star className="h-4 w-4 fill-current"/> {service.rating || 'New'}</span>
                   <span className="text-sm font-medium text-indigo-600 group-hover:translate-x-1 transition-transform">View Details →</span>
                </div>
              </div>
            </div>
          )) : (
            <p className="text-gray-500 col-span-full text-center py-10">No approved services yet.</p>
          )}
        </div>
      </div>

       {/* Banner for Jobs */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
         <div className="bg-gradient-to-r from-purple-700 to-indigo-800 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="mb-8 md:mb-0 relative z-10">
               <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Looking for a Job?</h2>
               <p className="text-indigo-100 max-w-lg text-lg">Browse hundreds of vacancies posted by our trusted service providers. Apply directly and start your career.</p>
            </div>
            <button onClick={() => navigate('/jobs')} className="bg-white text-indigo-900 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition shadow-lg relative z-10">
               Explore Jobs
            </button>
         </div>
       </div>

       {/* Banner for Shop */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
         <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between text-white shadow-2xl relative overflow-hidden">
             <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="mb-8 md:mb-0 relative z-10">
               <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Visit Our Online Store</h2>
               <p className="text-emerald-100 max-w-lg text-lg">Buy products directly from local shopkeepers and providers. Support local, buy smart.</p>
            </div>
            <button onClick={() => navigate('/shop')} className="bg-white text-emerald-800 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition shadow-lg relative z-10">
               Shop Now
            </button>
         </div>
       </div>
    </div>
  );
};

// Simple Icon component for reuse if needed
const MapPin = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);

export default Home;