import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { MapPin, Phone, Star, ShieldCheck, ShoppingCart, Pencil, ExternalLink, X, CheckCircle, Loader2, Share2, CreditCard, User, Home, Smartphone, FileText, Truck, Percent, Banknote, Building, Stethoscope, Calendar, Clock, UserCheck, Activity, Globe, AlertCircle, Lock, MessageCircle } from 'lucide-react';
import { ServiceCategory, UserRole } from '../types';
import SEO from '../components/SEO';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { services, currentUser } = useApp();
  const navigate = useNavigate();
  
  const service = services.find(s => s.id === id);
  
  // Payment Modal State
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'appointment_details' | 'billing' | 'invoice' | 'method' | 'processing' | 'success'>('billing');
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'payu' | 'phonepe'>('razorpay');
  
  const [selectedItem, setSelectedItem] = useState<{ 
      name: string; 
      price: number; 
      type: 'service' | 'product';
      gstRate?: number;
      shippingCharge?: number;
  } | null>(null);
  
  // Invoice State
  const [invoiceDetails, setInvoiceDetails] = useState({
      subtotal: 0,
      gst: 0,
      shipping: 0,
      total: 0
  });

  // Appointment Data State
  const [appointmentData, setAppointmentData] = useState({
      date: '',
      time: '',
      patientName: '',
      age: '',
      gender: 'Male',
      reason: ''
  });

  // Billing Form State
  const [billingInfo, setBillingInfo] = useState({
      name: '',
      address: '',
      city: '',
      pincode: '',
      phone: ''
  });

  useEffect(() => {
      if (currentUser) {
          setBillingInfo(prev => ({ ...prev, name: currentUser.name }));
          setAppointmentData(prev => ({ ...prev, patientName: currentUser.name }));
      }
  }, [currentUser]);

  if (!service) return <div className="p-10 text-center">Service not found</div>;

  const isOwner = currentUser?.id === service.providerId;
  const isAdmin = currentUser?.role === UserRole.ADMIN;

  // Prepare Structured Data (JSON-LD) for Local Business
  const structuredData = {
    "@context": "https://schema.org",
    "@type": service.category === ServiceCategory.DOCTOR ? "MedicalBusiness" : 
             service.category === ServiceCategory.HOTEL ? "Hotel" : 
             service.category === ServiceCategory.RESTAURANT ? "Restaurant" : "LocalBusiness",
    "name": service.businessName,
    "image": [service.bannerImage, ...service.images],
    "telephone": service.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": service.address,
      "addressLocality": service.city,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "", // Would come from real geo data
      "longitude": ""
    },
    "url": window.location.href,
    "description": service.description,
    "priceRange": "₹₹",
    "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": service.rating || "4.5",
        "reviewCount": "10" // Mock count
    }
  };

  // ACCESS CONTROL: Service must be approved to be visible to public
  if (!service.isApproved && !isOwner && !isAdmin) {
      return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md w-full">
                <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertCircle className="h-10 w-10 text-yellow-600" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Service Under Review</h1>
                <p className="text-gray-500 mb-8">
                    This service page is currently pending approval from the administrator and is not yet live.
                </p>
                <Link to="/" className="block w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition">
                    Return to Home
                </Link>
            </div>
        </div>
      );
  }

  const handleBookService = () => {
    if (!currentUser) {
        alert("Please login to book a service.");
        navigate('/login');
        return;
    }
    
    // Consultation Fee (Use customized fee if available, else 0)
    const consultationFee = service.consultationFee || 0; 
    setSelectedItem({ name: `Consultation at ${service.businessName}`, price: consultationFee, type: 'service' });
    
    // If Doctor, go to appointment details first
    if (service.category === ServiceCategory.DOCTOR) {
        setPaymentStep('appointment_details');
    } else {
        setPaymentStep('billing');
    }
    setPaymentModalOpen(true);
  };

  const handleBuyProduct = (product: any) => {
    if (!currentUser) {
        alert("Please login to purchase items.");
        navigate('/login');
        return;
    }
    // Calculate final price with discount
    const discount = product.discount || 0;
    const finalPrice = Math.round(product.price * (1 - discount / 100));
    
    // Store original product info plus final price
    setSelectedItem({ ...product, price: finalPrice, type: 'product' });
    setPaymentStep('billing');
    setPaymentModalOpen(true);
  };

  const handleAppointmentSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setPaymentStep('billing');
  };

  const handleBillingSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedItem) return;

      // Calculate Invoice Details
      const subtotal = selectedItem.price;
      
      // Determine GST Rate
      let gstRate = 18;
      if (selectedItem.type === 'product' && selectedItem.gstRate !== undefined) {
          gstRate = selectedItem.gstRate;
      } else if (service.gstRate !== undefined) {
          gstRate = service.gstRate;
      }

      // Determine Shipping Charge
      let shippingCharge = 0;
      if (selectedItem.type === 'product') {
          if (selectedItem.shippingCharge !== undefined) {
              shippingCharge = selectedItem.shippingCharge;
          } else if (service.shippingCharge !== undefined) {
              shippingCharge = service.shippingCharge;
          }
      }

      const gst = Math.round(subtotal * (gstRate / 100));
      const shipping = shippingCharge;
      
      const total = subtotal + gst + shipping;

      setInvoiceDetails({ subtotal, gst, shipping, total });
      setPaymentStep('invoice');
  };

  const processPayment = (method: 'razorpay' | 'payu' | 'phonepe') => {
    setPaymentMethod(method);
    setPaymentStep('processing');
    
    // Simulate Gateway Interaction
    setTimeout(() => {
        setPaymentStep('success');
    }, 3000); // 3 seconds delay to simulate redirection and payment
  };

  const handleWhatsAppReceipt = () => {
    if (!selectedItem) return;
    const date = new Date().toLocaleDateString();
    const orderId = `ORD-${Math.floor(Math.random() * 100000)}`;
    
    const gstRateValue = service.gstRate !== undefined ? service.gstRate : 18;

    let appointmentText = '';
    if (service.category === ServiceCategory.DOCTOR && appointmentData.date) {
        appointmentText = `\n*Appointment Details:*\n` +
                          `Patient: ${appointmentData.patientName} (${appointmentData.age}, ${appointmentData.gender})\n` +
                          `Date: ${appointmentData.date}\n` +
                          `Time: ${appointmentData.time}\n` +
                          `Reason: ${appointmentData.reason}\n`;
    }

    let paymentMethodText = "Unknown";
    if (paymentMethod === 'razorpay') paymentMethodText = "Online (Razorpay)";
    if (paymentMethod === 'payu') paymentMethodText = "Online (PayU)";
    if (paymentMethod === 'phonepe') paymentMethodText = "Online (PhonePe)";

    const message = `*Search2Service Payment Receipt*\n\n` +
                 `*Order ID:* ${orderId}\n` +
                 `*Date:* ${date}\n` +
                 `*Provider:* ${service.businessName}\n` +
                 `*Service/Item:* ${selectedItem.name}\n` +
                 appointmentText + 
                 `\n*Invoice Details:*\n` +
                 `Subtotal: ₹${invoiceDetails.subtotal}\n` +
                 `GST (${gstRateValue}%): ₹${invoiceDetails.gst}\n` +
                 `Shipping: ₹${invoiceDetails.shipping}\n` +
                 `*TOTAL PAID: ₹${invoiceDetails.total}*\n` +
                 `*Payment Method:* ${paymentMethodText}\n\n` +
                 `*Billing Details:*\n` +
                 `Name: ${billingInfo.name}\n` +
                 `Address: ${billingInfo.address}, ${billingInfo.city} - ${billingInfo.pincode}\n` +
                 `Phone: ${billingInfo.phone}\n\n` +
                 `*Status:* ✅ Successful\n` +
                 `Thank you for using Search2Service!`;
                 
    const url = `https://wa.me/${service.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleWhatsAppChat = () => {
      const message = `Hello ${service.businessName}, I found your profile on Search2Service. I have some questions regarding your ${service.category} services. Could you please help me?`;
      const url = `https://wa.me/${service.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
  };

  const isOnlinePaymentAvailable = service.activePaymentGateway && service.activePaymentGateway !== 'NONE';

  return (
    <div className="bg-gray-50 min-h-screen pb-20 relative">
      <SEO 
        title={service.businessName}
        description={`${service.businessName} provides best ${service.category} services in ${service.city}. ${service.description.substring(0, 100)}...`}
        keywords={`${service.businessName}, ${service.category}, ${service.city}, ${service.specialty || ''}`}
        image={service.bannerImage}
        structuredData={structuredData}
      />
      
      {/* Admin/Owner Warning for Unapproved Services */}
      {!service.isApproved && (isOwner || isAdmin) && (
          <div className="bg-yellow-100 border-b border-yellow-200 px-4 py-3 text-yellow-800 text-center text-sm font-medium">
              <span className="flex items-center justify-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  This page is currently hidden from the public. It is awaiting Admin approval.
              </span>
          </div>
      )}

      {/* Banner */}
      <div className="relative h-64 md:h-80 w-full">
        <img 
            src={service.bannerImage} 
            alt={service.businessName} 
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 w-full text-white">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">{service.businessName}</h1>
                        <div className="flex items-center gap-4 flex-wrap">
                            <span className="bg-indigo-600 px-3 py-1 rounded text-sm font-semibold">{service.category}</span>
                            {service.specialty && (
                                <span className="bg-white text-indigo-900 px-3 py-1 rounded text-sm font-bold flex items-center gap-1">
                                    <Stethoscope className="h-4 w-4" /> {service.specialty}
                                </span>
                            )}
                            <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" /> {service.city}
                            </div>
                        </div>
                    </div>
                    {isOwner && (
                        <Link to="/dashboard" className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-bold shadow-lg hover:bg-gray-100 flex items-center gap-2">
                            <Pencil className="h-4 w-4" /> Manage Business
                        </Link>
                    )}
                </div>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Info */}
        <div className="lg:col-span-2 space-y-8">
            
            {/* About */}
            <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">About Us</h2>
                <p className="text-gray-600 leading-relaxed text-lg">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg">
                        <ShieldCheck className="h-5 w-5" />
                        <span className="font-medium">Verified Provider</span>
                    </div>
                    <div className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-2 rounded-lg">
                        <Star className="h-5 w-5 fill-current" />
                        <span className="font-medium">{service.rating > 0 ? `${service.rating} Rating` : 'New Listing'}</span>
                    </div>
                    {service.consultationFee !== undefined && service.consultationFee > 0 && (
                        <div className="flex items-center gap-2 bg-blue-50 text-blue-800 px-4 py-2 rounded-lg">
                             <Banknote className="h-5 w-5" />
                             <span className="font-medium">Consultation Fee: ₹{service.consultationFee}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Products / E-commerce Section */}
            {service.products.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <ShoppingCart className="text-indigo-600" />
                        Store / Products
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {service.products.map(product => {
                            const discount = product.discount || 0;
                            const finalPrice = Math.round(product.price * (1 - discount / 100));
                            return (
                                <div key={product.id} className="border border-gray-100 rounded-lg overflow-hidden hover:shadow-md transition bg-white relative">
                                    {discount > 0 && (
                                        <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded z-10 shadow">
                                            {discount}% OFF
                                        </div>
                                    )}
                                    <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                                    <div className="p-4">
                                        <h3 className="font-bold text-gray-900 line-clamp-1">{product.name}</h3>
                                        <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-2 mb-2">
                                            {product.size && <span className="bg-gray-100 px-2 py-1 rounded">Size: {product.size}</span>}
                                            {product.height && <span className="bg-gray-100 px-2 py-1 rounded">H: {product.height}</span>}
                                        </div>
                                        <div className="flex justify-between items-end mt-2">
                                            <div>
                                                <span className="text-lg font-bold text-green-600">₹{finalPrice}</span>
                                                {discount > 0 && (
                                                    <span className="text-sm text-gray-400 line-through ml-2">₹{product.price}</span>
                                                )}
                                            </div>
                                            <button 
                                                onClick={() => handleBuyProduct(product)}
                                                className="text-sm bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition shadow-sm"
                                            >
                                                Buy
                                            </button>
                                        </div>
                                        {product.quantity !== undefined && (
                                            <p className={`text-xs mt-2 ${product.quantity > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                                {product.quantity > 0 ? `In Stock (${product.quantity})` : 'Out of Stock'}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Gallery */}
             <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {service.images.map((img, idx) => (
                        <img key={idx} src={img} className="rounded-lg object-cover w-full h-32 hover:opacity-90 transition" alt="Gallery" />
                    ))}
                    {service.images.length === 1 && (
                        <>
                             <img src={`https://picsum.photos/400/300?random=${service.id}2`} className="rounded-lg object-cover w-full h-32" alt="Gallery" />
                             <img src={`https://picsum.photos/400/300?random=${service.id}3`} className="rounded-lg object-cover w-full h-32" alt="Gallery" />
                        </>
                    )}
                </div>
            </div>
        </div>

        {/* Right Column: Contact & Payment */}
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <h3 className="text-xl font-bold mb-6 border-b pb-2">Contact Details</h3>
                
                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-gray-500">Address</p>
                        <p className="font-medium text-gray-900">{service.address}, {service.city}</p>
                        {service.locationMapUrl && (
                            <a href={service.locationMapUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline flex items-center gap-1 mt-1 font-medium">
                                <MapPin className="h-4 w-4" /> Get Directions
                            </a>
                        )}
                        {service.websiteUrl && (
                            <a href={service.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline flex items-center gap-1 mt-2 font-medium">
                                <Globe className="h-4 w-4" /> Visit Website
                            </a>
                        )}
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <p className="font-medium text-indigo-600 text-lg flex items-center gap-2">
                            <Phone className="h-5 w-5" /> {service.phone}
                        </p>
                    </div>
                    
                    {/* Consultation Fee Display */}
                    {service.consultationFee !== undefined && service.consultationFee > 0 && (
                        <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100 mt-2">
                            <p className="text-xs text-indigo-700 font-medium">Consultation / Booking Fee</p>
                            <p className="text-xl font-bold text-indigo-900">₹{service.consultationFee}</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-3 mt-4">
                        {service.category === ServiceCategory.DOCTOR ? (
                            <button 
                                onClick={handleBookService}
                                className="w-full bg-green-600 text-white py-3 rounded-xl font-bold shadow hover:bg-green-700 transition"
                            >
                                Book Appointment
                            </button>
                        ) : (
                            <a 
                                href={`tel:${service.phone}`}
                                className="w-full block bg-indigo-600 text-white py-3 rounded-xl font-bold shadow hover:bg-indigo-700 transition text-center flex items-center justify-center gap-2"
                            >
                                <Phone className="h-5 w-5" /> Call Now
                            </a>
                        )}
                        
                        <button 
                            onClick={handleWhatsAppChat}
                            className="w-full bg-emerald-500 text-white py-3 rounded-xl font-bold shadow hover:bg-emerald-600 transition text-center flex items-center justify-center gap-2"
                        >
                            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Payment Modal */}
      {paymentModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4 backdrop-blur-sm">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden flex flex-col max-h-[90vh]">
                  
                  {/* Header */}
                  <div className="bg-indigo-600 p-4 flex justify-between items-center text-white flex-shrink-0">
                      <h3 className="font-bold text-lg flex items-center gap-2">
                          {paymentStep === 'appointment_details' ? (
                              <><Calendar className="h-5 w-5" /> Book Appointment</>
                          ) : (
                              <><CreditCard className="h-5 w-5" /> Secure Checkout</>
                          )}
                      </h3>
                      {paymentStep !== 'processing' && (
                          <button onClick={() => setPaymentModalOpen(false)} className="hover:bg-opacity-80 p-1 rounded">
                              <X className="h-6 w-6" />
                          </button>
                      )}
                  </div>

                  {/* Body */}
                  <div className="p-6 overflow-y-auto">

                      {/* Step 0: Appointment Details (Only for Doctors) */}
                      {paymentStep === 'appointment_details' && (
                          <form onSubmit={handleAppointmentSubmit} className="space-y-4">
                              <div className="text-center mb-4">
                                  <h4 className="font-bold text-xl text-gray-800">Appointment Details</h4>
                                  <p className="text-sm text-gray-500">Enter patient info for Dr. {service.businessName}</p>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                  <div>
                                      <label className="block text-sm font-medium text-gray-700">Date</label>
                                      <div className="mt-1 relative rounded-md shadow-sm">
                                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                              <Calendar className="h-4 w-4 text-gray-400" />
                                          </div>
                                          <input required type="date" value={appointmentData.date} onChange={e => setAppointmentData({...appointmentData, date: e.target.value})} className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" />
                                      </div>
                                  </div>
                                  <div>
                                      <label className="block text-sm font-medium text-gray-700">Time</label>
                                      <div className="mt-1 relative rounded-md shadow-sm">
                                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                              <Clock className="h-4 w-4 text-gray-400" />
                                          </div>
                                          <input 
                                              required 
                                              type="time" 
                                              step="1"
                                              value={appointmentData.time} 
                                              onChange={e => setAppointmentData({...appointmentData, time: e.target.value})} 
                                              className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" 
                                          />
                                      </div>
                                  </div>
                              </div>

                              <div>
                                  <label className="block text-sm font-medium text-gray-700">Patient Name</label>
                                  <div className="mt-1 relative rounded-md shadow-sm">
                                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                          <UserCheck className="h-4 w-4 text-gray-400" />
                                      </div>
                                      <input required type="text" value={appointmentData.patientName} onChange={e => setAppointmentData({...appointmentData, patientName: e.target.value})} className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" placeholder="Patient's Full Name" />
                                  </div>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                  <div>
                                      <label className="block text-sm font-medium text-gray-700">Age</label>
                                      <input required type="number" value={appointmentData.age} onChange={e => setAppointmentData({...appointmentData, age: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 text-sm" placeholder="e.g. 25" />
                                  </div>
                                  <div>
                                      <label className="block text-sm font-medium text-gray-700">Gender</label>
                                      <select value={appointmentData.gender} onChange={e => setAppointmentData({...appointmentData, gender: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 text-sm">
                                          <option value="Male">Male</option>
                                          <option value="Female">Female</option>
                                          <option value="Other">Other</option>
                                      </select>
                                  </div>
                              </div>

                              <div>
                                  <label className="block text-sm font-medium text-gray-700">Problem / Reason</label>
                                  <div className="mt-1 relative rounded-md shadow-sm">
                                      <div className="absolute top-3 left-3 flex items-start pointer-events-none">
                                          <Activity className="h-4 w-4 text-gray-400" />
                                      </div>
                                      <textarea required value={appointmentData.reason} onChange={e => setAppointmentData({...appointmentData, reason: e.target.value})} rows={2} className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" placeholder="Briefly describe health issue"></textarea>
                                  </div>
                              </div>

                              <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition mt-2">
                                  Next: Payment Details
                              </button>
                          </form>
                      )}
                      
                      {/* Step 1: Billing Form */}
                      {paymentStep === 'billing' && (
                          <form onSubmit={handleBillingSubmit} className="space-y-4">
                              <div className="text-center mb-4">
                                  <h4 className="font-bold text-xl text-gray-800">Billing Details</h4>
                                  <p className="text-sm text-gray-500">Please provide your address for the invoice.</p>
                              </div>
                              
                              <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100 flex justify-between items-center mb-4">
                                  <div>
                                      <p className="text-xs text-gray-500">Item</p>
                                      <p className="font-semibold text-indigo-900">{selectedItem?.name}</p>
                                  </div>
                                  <div>
                                      <p className="text-xs text-gray-500">Price</p>
                                      <p className="font-bold text-green-700">₹{selectedItem?.price}</p>
                                  </div>
                              </div>

                              <div>
                                  <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                  <div className="mt-1 relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                      <User className="h-4 w-4 text-gray-400" />
                                    </div>
                                    <input required type="text" value={billingInfo.name} onChange={e => setBillingInfo({...billingInfo, name: e.target.value})} className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" placeholder="John Doe" />
                                  </div>
                              </div>

                              <div>
                                  <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
                                  <div className="mt-1 relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                      <Smartphone className="h-4 w-4 text-gray-400" />
                                    </div>
                                    <input required type="tel" value={billingInfo.phone} onChange={e => setBillingInfo({...billingInfo, phone: e.target.value})} className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" placeholder="9876543210" />
                                  </div>
                              </div>

                              <div>
                                  <label className="block text-sm font-medium text-gray-700">Address</label>
                                  <div className="mt-1 relative rounded-md shadow-sm">
                                    <div className="absolute top-3 left-3 flex items-start pointer-events-none">
                                      <Home className="h-4 w-4 text-gray-400" />
                                    </div>
                                    <textarea required value={billingInfo.address} onChange={e => setBillingInfo({...billingInfo, address: e.target.value})} rows={2} className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-sm focus:ring-indigo-500 focus:border-indigo-500" placeholder="Flat No, Street, Area"></textarea>
                                  </div>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                  <div>
                                      <label className="block text-sm font-medium text-gray-700">City</label>
                                      <input required type="text" value={billingInfo.city} onChange={e => setBillingInfo({...billingInfo, city: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 text-sm" placeholder="Mumbai" />
                                  </div>
                                  <div>
                                      <label className="block text-sm font-medium text-gray-700">Pincode</label>
                                      <input required type="text" value={billingInfo.pincode} onChange={e => setBillingInfo({...billingInfo, pincode: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 text-sm" placeholder="400001" />
                                  </div>
                              </div>
                              
                              <div className="flex gap-2">
                                {service.category === ServiceCategory.DOCTOR && (
                                    <button type="button" onClick={() => setPaymentStep('appointment_details')} className="w-1/3 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold shadow hover:bg-gray-200 transition mt-2">
                                      Back
                                    </button>
                                )}
                                <button type="submit" className={`bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition mt-2 ${service.category === ServiceCategory.DOCTOR ? 'w-2/3' : 'w-full'}`}>
                                    Next: Generate Invoice
                                </button>
                              </div>
                          </form>
                      )}

                      {/* Step 2: Invoice Generation */}
                      {paymentStep === 'invoice' && (
                          <div className="space-y-6">
                              <div className="text-center">
                                  <h4 className="font-bold text-xl text-gray-800">Invoice Summary</h4>
                                  <p className="text-sm text-gray-500">Review your payment details</p>
                              </div>

                              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                                  <div className="flex justify-between items-center text-sm text-gray-600">
                                      <span className="flex items-center gap-2"><ShoppingCart className="h-4 w-4"/> Item Total</span>
                                      <span className="font-medium">₹{invoiceDetails.subtotal}</span>
                                  </div>
                                  <div className="flex justify-between items-center text-sm text-gray-600">
                                      <span className="flex items-center gap-2"><Percent className="h-4 w-4"/> GST</span>
                                      <span className="font-medium">₹{invoiceDetails.gst}</span>
                                  </div>
                                  <div className="flex justify-between items-center text-sm text-gray-600 pb-3 border-b border-gray-300">
                                      <span className="flex items-center gap-2"><Truck className="h-4 w-4"/> Shipping</span>
                                      <span className="font-medium">{invoiceDetails.shipping === 0 ? 'Free' : `₹${invoiceDetails.shipping}`}</span>
                                  </div>
                                  <div className="flex justify-between items-center text-lg font-bold text-indigo-900 pt-1">
                                      <span>Grand Total</span>
                                      <span>₹{invoiceDetails.total}</span>
                                  </div>
                              </div>
                              
                              <div className="bg-indigo-50 p-3 rounded-lg text-xs text-indigo-800 flex gap-2">
                                  <FileText className="h-4 w-4 flex-shrink-0" />
                                  <p>Invoice generated for <b>{billingInfo.name}</b>. A copy will be sent to your WhatsApp after payment.</p>
                              </div>

                              <button 
                                  onClick={() => setPaymentStep('method')}
                                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition"
                              >
                                  Proceed to Pay ₹{invoiceDetails.total}
                              </button>
                          </div>
                      )}

                      {/* Step 3: Payment Method Selection */}
                      {paymentStep === 'method' && (
                          <div className="space-y-4">
                              <h4 className="font-bold text-xl text-center text-gray-800 mb-6">Select Payment Method</h4>
                              
                              {/* Dynamic Button Rendering based on configured gateway */}
                              {isOnlinePaymentAvailable ? (
                                <>
                                    {service.activePaymentGateway === 'RAZORPAY' && (
                                        <button onClick={() => processPayment('razorpay')} className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition group">
                                            <div className="flex items-center gap-3">
                                                <div className="bg-blue-100 p-2 rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition"><CreditCard className="h-6 w-6"/></div>
                                                <div className="text-left">
                                                    <p className="font-bold text-gray-900">Pay with Razorpay</p>
                                                    <p className="text-xs text-gray-500">Cards, UPI, Netbanking</p>
                                                </div>
                                            </div>
                                            <div className="h-4 w-4 rounded-full border border-gray-300"></div>
                                        </button>
                                    )}

                                    {service.activePaymentGateway === 'PAYU' && (
                                        <button onClick={() => processPayment('payu')} className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition group">
                                            <div className="flex items-center gap-3">
                                                <div className="bg-green-100 p-2 rounded-full text-green-600 group-hover:bg-green-600 group-hover:text-white transition"><CreditCard className="h-6 w-6"/></div>
                                                <div className="text-left">
                                                    <p className="font-bold text-gray-900">Pay with PayU</p>
                                                    <p className="text-xs text-gray-500">Secure Payment Gateway</p>
                                                </div>
                                            </div>
                                            <div className="h-4 w-4 rounded-full border border-gray-300"></div>
                                        </button>
                                    )}

                                    {service.activePaymentGateway === 'PHONEPE' && (
                                        <button onClick={() => processPayment('phonepe')} className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-purple-500 hover:bg-purple-50 transition group">
                                            <div className="flex items-center gap-3">
                                                <div className="bg-purple-100 p-2 rounded-full text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition"><CreditCard className="h-6 w-6"/></div>
                                                <div className="text-left">
                                                    <p className="font-bold text-gray-900">Pay with PhonePe</p>
                                                    <p className="text-xs text-gray-500">UPI, Wallet</p>
                                                </div>
                                            </div>
                                            <div className="h-4 w-4 rounded-full border border-gray-300"></div>
                                        </button>
                                    )}
                                </>
                              ) : (
                                  <div className="bg-yellow-50 text-yellow-800 p-3 rounded-lg text-sm text-center">
                                      Online payment is currently unavailable for this provider.
                                  </div>
                              )}

                              <button onClick={() => setPaymentStep('invoice')} className="text-gray-500 text-sm hover:underline w-full text-center mt-4">
                                  Back
                              </button>
                          </div>
                      )}

                      {/* Step 4: Payment Processing */}
                      {paymentStep === 'processing' && (
                          <div className="flex flex-col items-center justify-center py-8 space-y-6 text-center">
                              <Loader2 className="h-16 w-16 text-indigo-600 animate-spin" />
                              <div>
                                  <h4 className="text-xl font-bold text-gray-900">Processing Payment...</h4>
                                  <p className="text-gray-500 mt-2">
                                      {`Redirecting to ${paymentMethod === 'razorpay' ? 'Razorpay' : paymentMethod === 'payu' ? 'PayU' : 'PhonePe'} Secure Gateway`}
                                  </p>
                              </div>
                              <div className="bg-yellow-50 text-yellow-800 text-xs px-4 py-2 rounded-full flex items-center gap-2">
                                  <Lock className="h-3 w-3" /> Secure Connection
                              </div>
                              <p className="text-xs text-gray-400">Please do not close this window or press back.</p>
                          </div>
                      )}

                      {paymentStep === 'success' && (
                          <div className="flex flex-col items-center text-center space-y-4 py-2">
                              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
                                  <CheckCircle className="h-10 w-10" />
                              </div>
                              <h4 className="text-2xl font-bold text-gray-900">Order Placed Successfully!</h4>
                              <p className="text-gray-600 text-sm">
                                  Transaction ID: <span className="font-mono bg-gray-100 px-1 rounded">TXN-{Math.floor(Math.random()*1000000)}</span>
                              </p>
                              
                              <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg w-full text-left text-sm space-y-1">
                                  <p><span className="font-bold text-blue-900">Billed To:</span> {billingInfo.name}</p>
                                  <div className="border-t border-blue-200 my-2 pt-2 space-y-1">
                                      <div className="flex justify-between">
                                          <span>Subtotal:</span>
                                          <span>₹{invoiceDetails.subtotal}</span>
                                      </div>
                                      <div className="flex justify-between">
                                          <span>GST:</span>
                                          <span>₹{invoiceDetails.gst}</span>
                                      </div>
                                      <div className="flex justify-between">
                                          <span>Shipping:</span>
                                          <span>₹{invoiceDetails.shipping}</span>
                                      </div>
                                      <div className="flex justify-between font-bold text-blue-900 pt-1 border-t border-blue-200">
                                          <span>Total Paid:</span>
                                          <span>₹{invoiceDetails.total}</span>
                                      </div>
                                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                                          <span>Method:</span>
                                          <span className="uppercase">{paymentMethod}</span>
                                      </div>
                                  </div>
                              </div>

                              <div className="bg-green-50 text-green-800 p-2 rounded w-full text-xs text-center">
                                  Invoice sent to your mobile number.
                              </div>

                              <button 
                                  onClick={handleWhatsAppReceipt}
                                  className="w-full bg-green-500 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-green-600 transition flex items-center justify-center gap-2"
                              >
                                  <Share2 className="h-5 w-5" /> Get Receipt on WhatsApp
                              </button>
                              
                              <button onClick={() => setPaymentModalOpen(false)} className="text-gray-500 text-sm hover:underline mt-2">
                                  Close
                              </button>
                          </div>
                      )}

                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default ServiceDetail;