import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Search, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';

const Shop: React.FC = () => {
  const { services } = useApp();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Collect all products from all approved services
  const allProducts = useMemo(() => {
      const products: Array<{
          id: string;
          name: string;
          price: number;
          image: string;
          discount?: number;
          serviceId: string;
          serviceName: string;
      }> = [];

      services.forEach(service => {
          if (service.isApproved) {
              service.products.forEach(product => {
                  products.push({
                      ...product,
                      serviceId: service.id,
                      serviceName: service.businessName
                  });
              });
          }
      });
      return products;
  }, [services]);

  const filteredProducts = allProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.serviceName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <SEO 
        title="Online Shop & Marketplace"
        description="Buy products directly from local shopkeepers and service providers. Find best deals on clothes, electronics, and more."
        keywords="online shopping, local marketplace, buy products, ecommerce bihar, local shops"
      />

      <div className="bg-green-600 py-12 px-4 sm:px-6 lg:px-8 text-center shadow-lg">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight flex items-center justify-center gap-3">
          <ShoppingBag className="h-10 w-10" />
          <span>Marketplace</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-green-100">
          Shop directly from your local service providers and stores.
        </p>
        <div className="mt-8 max-w-xl mx-auto">
          <div className="flex gap-2 bg-white p-2 rounded-full shadow-lg">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 rounded-full border-none focus:ring-0 text-gray-900 placeholder-gray-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="bg-green-600 text-white px-6 py-2 rounded-full font-medium hover:bg-green-700 transition">
              <Search className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => {
                const discount = product.discount || 0;
                const finalPrice = Math.round(product.price * (1 - discount / 100));

                return (
                <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden border border-gray-100 flex flex-col h-full relative">
                    {discount > 0 && (
                        <div className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded z-10 shadow">
                            {discount}% OFF
                        </div>
                    )}
                    <div className="h-48 overflow-hidden relative group cursor-pointer" onClick={() => navigate(`/service/${product.serviceId}`)}>
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                        <div className="mb-2">
                             <span className="text-xs text-gray-500 flex items-center gap-1">
                                <Tag className="h-3 w-3" /> Sold by {product.serviceName}
                             </span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                            <div>
                                <span className="text-xl font-bold text-green-600">₹{finalPrice}</span>
                                {discount > 0 && (
                                    <span className="text-xs text-gray-400 line-through ml-1">₹{product.price}</span>
                                )}
                            </div>
                            <button 
                                onClick={() => navigate(`/service/${product.serviceId}`)}
                                className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-sm font-medium hover:bg-indigo-100"
                            >
                                View Shop
                            </button>
                        </div>
                    </div>
                </div>
            )})}
        </div>

        {filteredProducts.length === 0 && (
            <div className="text-center py-20 text-gray-500">
                <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <p>No products found matching your search.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default Shop;