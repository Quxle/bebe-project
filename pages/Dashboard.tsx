
import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole, ServiceCategory, ServiceProfile, JobVacancy, JobSeekerProfile, DOCTOR_SPECIALTIES, AdBanner } from '../types';
import { generateDescription } from '../services/geminiService';
import { Check, X, Briefcase, Plus, Image as ImageIcon, Camera, Loader2, DollarSign, FileText, Phone, Mail, Upload, Save, User, Settings, Users, Layout, Building2, Trash2, ExternalLink, Pencil, MapPin, Truck, Percent, CreditCard, Banknote, Globe, Megaphone, AlertCircle, ShieldCheck, ShieldAlert, List, Search, ShoppingBag, Lock, Grid } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { currentUser } = useApp();
  const navigate = useNavigate();

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {currentUser.name}</h1>
        <p className="text-gray-500">Dashboard Role: {currentUser.role}</p>
      </div>

      {currentUser.role === UserRole.ADMIN && <AdminDashboard />}
      {currentUser.role === UserRole.PROVIDER && <ProviderDashboard />}
      {currentUser.role === UserRole.JOB_SEEKER && <JobSeekerDashboard />}
      {currentUser.role === UserRole.CUSTOMER && <CustomerDashboard />}
    </div>
  );
};

// Helper to convert file to Base64
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
};

const AdminDashboard: React.FC = () => {
  const { services, updateServiceStatus, deleteService, updateService, allUsers, siteConfig, updateSiteConfig, govServices, addGovService, removeGovService, toggleServiceVerification, categories, addCategory, deleteCategory } = useApp();
  const [activeTab, setActiveTab] = useState<'approvals' | 'all_services' | 'users' | 'settings' | 'gov' | 'categories'>('approvals');
  const pendingServices = services.filter(s => !s.isApproved);
  
  // Edit Service State (Manual Function)
  const [editingService, setEditingService] = useState<ServiceProfile | null>(null);

  // Settings Form
  const [configForm, setConfigForm] = useState(siteConfig);
  
  // Ad Management State
  const [newAdImage, setNewAdImage] = useState('');
  const [newAdLink, setNewAdLink] = useState('');

  // Banner Management State
  const [newBannerUrl, setNewBannerUrl] = useState('');

  // Gov Service Form
  const [govName, setGovName] = useState('');
  const [govUrl, setGovUrl] = useState('');
  const [govDesc, setGovDesc] = useState('');
  const [govIcon, setGovIcon] = useState('');

  // Category Form
  const [catName, setCatName] = useState('');
  const [catIcon, setCatIcon] = useState('');
  const [catUrl, setCatUrl] = useState('');

  // Sync with global config when it loads
  useEffect(() => {
    setConfigForm(siteConfig);
  }, [siteConfig]);

  const handleConfigSave = (e: React.FormEvent) => {
      e.preventDefault();
      updateSiteConfig(configForm);
      alert('Website settings updated successfully!');
  };

  const handleBannerChange = (index: number, value: string) => {
      const newBanners = [...configForm.banners];
      newBanners[index] = value;
      setConfigForm({ ...configForm, banners: newBanners });
  };

  const handleAddBanner = () => {
      if (!newBannerUrl) return alert('Please enter a banner URL or upload an image.');
      const newBanners = [...configForm.banners, newBannerUrl];
      setConfigForm({ ...configForm, banners: newBanners });
      setNewBannerUrl('');
  };

  const handleRemoveBanner = (index: number) => {
      const newBanners = configForm.banners.filter((_, i) => i !== index);
      setConfigForm({ ...configForm, banners: newBanners });
  };

  const handleNewBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const base64 = await fileToBase64(e.target.files[0]);
          setNewBannerUrl(base64);
      }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const base64 = await fileToBase64(e.target.files[0]);
          setConfigForm({ ...configForm, logo: base64 });
      }
  };

  const handleAddAd = () => {
      if (!newAdImage) return alert('Please enter an image URL');
      const newAd: AdBanner = {
          id: `ad_${Date.now()}`,
          imageUrl: newAdImage,
          linkUrl: newAdLink
      };
      const updatedAds = [...(configForm.ads || []), newAd];
      setConfigForm({ ...configForm, ads: updatedAds });
      setNewAdImage('');
      setNewAdLink('');
  };

  const handleRemoveAd = (id: string) => {
      const updatedAds = (configForm.ads || []).filter(ad => ad.id !== id);
      setConfigForm({ ...configForm, ads: updatedAds });
  };

  const handleGovIconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const base64 = await fileToBase64(e.target.files[0]);
          setGovIcon(base64);
      }
  };

  const handleAddGovService = (e: React.FormEvent) => {
      e.preventDefault();
      addGovService({
          name: govName,
          url: govUrl,
          description: govDesc,
          icon: govIcon
      });
      setGovName('');
      setGovUrl('');
      setGovDesc('');
      setGovIcon('');
      alert('Government Service added!');
  };

  const handleAddCategory = (e: React.FormEvent) => {
      e.preventDefault();
      if (!catName || !catIcon) {
          alert("Please provide both name and icon URL.");
          return;
      }
      addCategory(catName, catIcon, catUrl);
      setCatName('');
      setCatIcon('');
      setCatUrl('');
      alert('Category added successfully!');
  };

  const handleCategoryIconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const base64 = await fileToBase64(e.target.files[0]);
          setCatIcon(base64);
      }
  };

  const handleEditSave = (e: React.FormEvent) => {
      e.preventDefault();
      if (editingService) {
          updateService(editingService.id, editingService);
          setEditingService(null);
          alert('Service details updated manually!');
      }
  };

  return (
    <div>
      <div className="flex gap-4 mb-6 border-b border-gray-200 pb-2 overflow-x-auto">
        <button onClick={() => setActiveTab('approvals')} className={`flex items-center gap-2 px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'approvals' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>
            <AlertCircle className="h-4 w-4"/> Pending Approvals
            {pendingServices.length > 0 && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full ml-1">{pendingServices.length}</span>}
        </button>
        <button onClick={() => setActiveTab('all_services')} className={`flex items-center gap-2 px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'all_services' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>
            <List className="h-4 w-4"/> Manage Services
        </button>
        <button onClick={() => setActiveTab('categories')} className={`flex items-center gap-2 px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'categories' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>
            <Grid className="h-4 w-4"/> Manage Categories
        </button>
        <button onClick={() => setActiveTab('users')} className={`flex items-center gap-2 px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'users' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>
            <Users className="h-4 w-4"/> User Management
        </button>
        <button onClick={() => setActiveTab('settings')} className={`flex items-center gap-2 px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'settings' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>
            <Layout className="h-4 w-4"/> Website Settings
        </button>
        <button onClick={() => setActiveTab('gov')} className={`flex items-center gap-2 px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'gov' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>
            <Building2 className="h-4 w-4"/> Sarkari Seva
        </button>
      </div>

      {activeTab === 'approvals' && (
        <div>
           {pendingServices.length === 0 ? (
            <div className="bg-green-50 p-8 rounded-lg text-green-700 text-center border border-green-200">
                <Check className="h-12 w-12 mx-auto mb-2 text-green-500" />
                <h3 className="font-bold text-lg">All caught up!</h3>
                <p>There are no pending services to approve.</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {pendingServices.map(service => (
                <div key={service.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200 flex flex-col md:flex-row justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                        <img src={service.bannerImage} alt="Banner" className="w-24 h-24 object-cover rounded-lg border bg-gray-100" />
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">{service.businessName}</h3>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 mt-1">
                                {service.category}
                            </span>
                            <div className="mt-2 space-y-1 text-sm text-gray-600">
                                <p className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {service.city}, {service.address}</p>
                                <p className="flex items-center gap-1"><Phone className="h-3 w-3" /> {service.phone}</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-4 bg-gray-50 p-3 rounded text-sm text-gray-700 italic border-l-4 border-gray-300">
                        "{service.description.substring(0, 150)}{service.description.length > 150 ? '...' : ''}"
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2 mt-4 md:mt-0 md:ml-6 min-w-[150px]">
                    <div className="flex gap-2">
                        <Link 
                            to={`/service/${service.id}`} 
                            className="flex-1 bg-white border border-gray-300 text-gray-700 px-2 py-2 rounded-md hover:bg-gray-50 flex items-center justify-center gap-1 text-xs font-medium transition"
                            title="Preview Public Page"
                        >
                            <ExternalLink className="h-4 w-4" /> Preview
                        </Link>
                        <button
                            onClick={() => setEditingService(service)}
                            className="flex-1 bg-blue-50 text-blue-700 border border-blue-200 px-2 py-2 rounded-md hover:bg-blue-100 flex items-center justify-center gap-1 text-xs font-medium transition"
                            title="Manual Edit"
                        >
                            <Pencil className="h-4 w-4" /> Edit
                        </button>
                    </div>
                    <button
                      onClick={() => updateServiceStatus(service.id, true)}
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center justify-center gap-2 text-sm font-medium transition shadow-sm"
                    >
                      <Check className="h-4 w-4" /> Approve & Live
                    </button>
                    <button
                      onClick={() => {
                          if(window.confirm('Are you sure you want to reject and delete this service?')) {
                              deleteService(service.id);
                          }
                      }}
                      className="bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-md hover:bg-red-100 flex items-center justify-center gap-2 text-sm font-medium transition"
                    >
                      <Trash2 className="h-4 w-4" /> Reject / Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'all_services' && (
          <div>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <List className="h-6 w-6 text-indigo-600" />
                Manage All Services
            </h2>
            <div className="grid gap-4">
                {services.map(service => (
                    <div key={service.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1">
                            <img src={service.bannerImage || service.images[0]} className="w-16 h-16 rounded object-cover border" alt="Service" />
                            <div>
                                <h4 className="font-bold text-lg">{service.businessName}</h4>
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <span>{service.category}</span>
                                    <span>• {service.city}</span>
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className={`text-xs px-2 py-0.5 rounded ${service.isApproved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {service.isApproved ? 'Live' : 'Pending'}
                                    </span>
                                    {service.isVerified && (
                                        <span className="text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-800 flex items-center gap-1">
                                            <ShieldCheck className="h-3 w-3" /> Verified Provider
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => toggleServiceVerification(service.id, !service.isVerified)}
                                className={`px-4 py-2 rounded text-sm font-medium flex items-center gap-2 transition ${service.isVerified ? 'bg-red-50 text-red-700 hover:bg-red-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                            >
                                {service.isVerified ? (
                                    <>
                                        <ShieldAlert className="h-4 w-4" /> Revoke Verified
                                    </>
                                ) : (
                                    <>
                                        <ShieldCheck className="h-4 w-4" /> Mark as Verified
                                    </>
                                )}
                            </button>
                            <Link to={`/service/${service.id}`} className="text-gray-500 hover:text-indigo-600">
                                <ExternalLink className="h-5 w-5" />
                            </Link>
                            <button onClick={() => setEditingService(service)} className="text-gray-500 hover:text-blue-600">
                                <Pencil className="h-5 w-5" />
                            </button>
                            <button onClick={() => { if(window.confirm('Delete service?')) deleteService(service.id); }} className="text-gray-500 hover:text-red-600">
                                <Trash2 className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
          </div>
      )}
      
      {activeTab === 'categories' && (
          <div className="space-y-8">
              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <Plus className="h-5 w-5 text-indigo-600" /> Add New Service Category
                  </h3>
                  <form onSubmit={handleAddCategory} className="space-y-4">
                      <div>
                          <label className="block text-sm font-medium text-gray-700">Category Name</label>
                          <input type="text" value={catName} onChange={e => setCatName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" placeholder="e.g. Car Cleaning" />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-gray-700">Category Icon</label>
                          <div className="mt-1 flex items-center gap-2">
                            <label className="cursor-pointer bg-white border border-gray-300 rounded-md py-2 px-4 flex items-center gap-2 hover:bg-gray-50">
                                <Camera className="h-5 w-5 text-gray-500" />
                                <span>Upload Icon/Image</span>
                                <input type="file" accept="image/*" className="hidden" onChange={handleCategoryIconUpload} />
                            </label>
                            {catIcon ? <img src={catIcon} className="h-10 w-10 object-cover rounded bg-gray-50" /> : <span className="text-xs text-gray-500">No icon selected</span>}
                        </div>
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-gray-700">Redirect URL (Optional)</label>
                          <input type="text" value={catUrl} onChange={e => setCatUrl(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" placeholder="https://... or /page" />
                          <p className="text-xs text-gray-500 mt-1">Leave empty to filter services by this category name.</p>
                      </div>
                      <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded font-medium hover:bg-indigo-700">
                          Add Category
                      </button>
                  </form>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                  <h3 className="text-lg font-bold mb-4">Existing Categories</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {categories.map(cat => (
                          <div key={cat.id} className="border border-gray-200 rounded p-3 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                  {cat.icon ? (
                                      <img src={cat.icon} className="h-8 w-8 object-contain" />
                                  ) : (
                                      <div className="h-8 w-8 bg-gray-100 rounded flex items-center justify-center text-gray-500 font-bold text-xs">
                                          {cat.name[0]}
                                      </div>
                                  )}
                                  <div>
                                      <span className="text-sm font-medium block">{cat.name}</span>
                                      {cat.redirectUrl && <span className="text-xs text-gray-400 block max-w-[100px] truncate">{cat.redirectUrl}</span>}
                                  </div>
                              </div>
                              {!cat.isDefault && (
                                  <button onClick={() => deleteCategory(cat.id)} className="text-red-500 hover:text-red-700">
                                      <Trash2 className="h-4 w-4" />
                                  </button>
                              )}
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      )}

      {/* Manual Edit Modal */}
      {editingService && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                    <div className="flex justify-between items-center p-4 border-b">
                        <h3 className="text-lg font-bold">Manual Edit: {editingService.businessName}</h3>
                        <button onClick={() => setEditingService(null)} className="text-gray-500 hover:text-gray-700"><X className="h-6 w-6" /></button>
                    </div>
                    <form onSubmit={handleEditSave} className="p-6 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Business Name</label>
                            <input type="text" value={editingService.businessName} onChange={e => setEditingService({...editingService, businessName: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea value={editingService.description} onChange={e => setEditingService({...editingService, description: e.target.value})} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">City</label>
                                <input type="text" value={editingService.city} onChange={e => setEditingService({...editingService, city: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone</label>
                                <input type="text" value={editingService.phone} onChange={e => setEditingService({...editingService, phone: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                            </div>
                        </div>
                        <div className="flex justify-end gap-2 mt-4 pt-4 border-t">
                            <button type="button" onClick={() => setEditingService(null)} className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">Cancel</button>
                            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
      )}

      {activeTab === 'users' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                      <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                      {allUsers.map((user) => (
                          <tr key={user.id}>
                              <td className="px-6 py-4 whitespace-nowrap flex items-center gap-3">
                                  <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}`} alt="" className="h-8 w-8 rounded-full" />
                                  <span className="font-medium text-gray-900">{user.name}</span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === UserRole.ADMIN ? 'bg-purple-100 text-purple-800' : user.role === UserRole.PROVIDER ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                                      {user.role}
                                  </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.joinedAt}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      )}

      {activeTab === 'settings' && (
          <div className="bg-white p-6 rounded-lg shadow max-w-3xl">
              <h3 className="text-xl font-bold mb-6 text-gray-900">Website Configuration</h3>
                  <form onSubmit={handleConfigSave} className="space-y-6">
                      
                      {/* Logo Upload */}
                      <div>
                          <label className="block text-sm font-medium text-gray-700">Website Logo</label>
                          <div className="mt-2 flex items-center gap-4">
                              {configForm.logo ? (
                                  <img src={configForm.logo} alt="Logo Preview" className="h-12 w-auto object-contain border rounded p-1" />
                              ) : (
                                  <div className="h-12 w-12 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-400">No Logo</div>
                              )}
                              <label className="cursor-pointer bg-white border border-gray-300 rounded-md py-2 px-4 flex items-center gap-2 hover:bg-gray-50 shadow-sm">
                                  <Upload className="h-4 w-4 text-gray-500" />
                                  <span>Change Logo</span>
                                  <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                              </label>
                          </div>
                      </div>

                      {/* Welcome Texts */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                              <label className="block text-sm font-medium text-gray-700">Welcome Title (Line 1)</label>
                              <input type="text" value={configForm.welcomeTitle} onChange={e => setConfigForm({...configForm, welcomeTitle: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                          </div>
                          <div>
                              <label className="block text-sm font-medium text-gray-700">Subtitle (Line 2)</label>
                              <input type="text" value={configForm.welcomeSubtitle} onChange={e => setConfigForm({...configForm, welcomeSubtitle: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                          </div>
                      </div>

                      <div>
                          <label className="block text-sm font-medium text-gray-700">Announcement Text</label>
                          <textarea value={configForm.announcement} onChange={e => setConfigForm({...configForm, announcement: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" rows={2} />
                      </div>

                      {/* Banners */}
                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Homepage Sliders / Banners</label>
                          
                          {/* List Existing Banners */}
                          <div className="space-y-3 mb-4">
                              {configForm.banners.map((banner, idx) => (
                                  <div key={idx} className="flex gap-2 items-center bg-gray-50 p-2 rounded border border-gray-200">
                                      <span className="text-xs text-gray-500 font-mono w-6 text-center">{idx + 1}</span>
                                      <input 
                                          type="url" 
                                          value={banner} 
                                          onChange={e => handleBannerChange(idx, e.target.value)} 
                                          className="flex-1 border border-gray-300 rounded-md shadow-sm py-1.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500" 
                                      />
                                      {banner && <img src={banner} className="h-10 w-16 object-cover rounded border bg-white" alt="Preview" />}
                                      <button 
                                          type="button" 
                                          onClick={() => handleRemoveBanner(idx)}
                                          className="p-2 text-red-500 hover:bg-red-50 rounded transition"
                                          title="Remove Banner"
                                      >
                                          <Trash2 className="h-4 w-4" />
                                      </button>
                                  </div>
                              ))}
                          </div>

                          {/* Add New Banner Section */}
                          <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                              <label className="block text-xs font-bold text-indigo-800 mb-2">Add Extra Slider</label>
                              <div className="flex gap-2 items-center">
                                  <input 
                                      type="text" 
                                      placeholder="Image URL..." 
                                      value={newBannerUrl} 
                                      onChange={e => setNewBannerUrl(e.target.value)} 
                                      className="flex-1 border border-indigo-200 rounded-md py-2 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500" 
                                  />
                                  <label className="cursor-pointer bg-white border border-indigo-200 rounded-md p-2 text-indigo-600 hover:bg-indigo-50 transition" title="Upload Image">
                                      <Upload className="h-5 w-5" />
                                      <input type="file" accept="image/*" className="hidden" onChange={handleNewBannerUpload} />
                                  </label>
                                  <button 
                                      type="button" 
                                      onClick={handleAddBanner} 
                                      className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 flex items-center gap-1"
                                  >
                                      <Plus className="h-4 w-4" /> Add
                                  </button>
                              </div>
                              {newBannerUrl && (
                                  <div className="mt-2">
                                      <p className="text-xs text-green-600 mb-1">Preview:</p>
                                      <img src={newBannerUrl} className="h-24 w-auto object-cover rounded border border-indigo-200" alt="New Banner Preview" />
                                  </div>
                              )}
                          </div>
                      </div>

                      {/* Ad Management */}
                      <div className="border-t pt-6">
                          <h4 className="text-lg font-bold mb-4 flex items-center gap-2"><Megaphone className="h-5 w-5"/> Sponsored Ads</h4>
                          
                          <div className="space-y-4 mb-4">
                              {configForm.ads?.map((ad, idx) => (
                                  <div key={ad.id || idx} className="flex items-center gap-4 bg-gray-50 p-3 rounded border">
                                      <img src={ad.imageUrl} className="h-12 w-24 object-cover rounded" alt="Ad" />
                                      <div className="flex-1 overflow-hidden">
                                          <p className="text-xs text-gray-500 truncate">Link: {ad.linkUrl}</p>
                                      </div>
                                      <button type="button" onClick={() => handleRemoveAd(ad.id)} className="text-red-500 hover:bg-red-50 p-1 rounded">
                                          <Trash2 className="h-4 w-4" />
                                      </button>
                                  </div>
                              ))}
                          </div>

                          <div className="bg-gray-100 p-4 rounded-lg">
                              <h5 className="text-sm font-bold mb-2">Add New Ad</h5>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
                                  <input type="text" placeholder="Image URL" value={newAdImage} onChange={e => setNewAdImage(e.target.value)} className="border border-gray-300 rounded px-3 py-2 text-sm" />
                                  <input type="text" placeholder="Target Link (Optional)" value={newAdLink} onChange={e => setNewAdLink(e.target.value)} className="border border-gray-300 rounded px-3 py-2 text-sm" />
                              </div>
                              <button type="button" onClick={handleAddAd} className="bg-indigo-600 text-white text-sm px-4 py-2 rounded hover:bg-indigo-700">Add Advertisement</button>
                          </div>
                      </div>

                      <div className="border-t pt-6 flex justify-end">
                          <button type="submit" className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 shadow-lg flex items-center gap-2">
                              <Save className="h-5 w-5" /> Save Configuration
                          </button>
                      </div>
                  </form>
          </div>
      )}

      {/* Gov Services Tab Content ... */}
      {activeTab === 'gov' && (
          <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100 h-fit">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <Plus className="h-5 w-5 text-indigo-600" /> Add Sarkari Seva
                  </h3>
                  <form onSubmit={handleAddGovService} className="space-y-4">
                      <div>
                          <label className="block text-sm font-medium text-gray-700">Service Name</label>
                          <input required type="text" value={govName} onChange={e => setGovName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" placeholder="e.g. Aadhar Card" />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-gray-700">Website URL</label>
                          <input required type="url" value={govUrl} onChange={e => setGovUrl(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" placeholder="https://..." />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-gray-700">Description</label>
                          <textarea required value={govDesc} onChange={e => setGovDesc(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" rows={2} placeholder="Brief description..."></textarea>
                      </div>
                      
                      {/* Icon Upload */}
                      <div>
                          <label className="block text-sm font-medium text-gray-700">Icon / Logo</label>
                          <div className="mt-1 flex items-center gap-2">
                            <label className="cursor-pointer bg-white border border-gray-300 rounded-md py-2 px-4 flex items-center gap-2 hover:bg-gray-50">
                                <Camera className="h-5 w-5 text-gray-500" />
                                <span>Upload Logo</span>
                                <input type="file" accept="image/*" className="hidden" onChange={handleGovIconUpload} />
                            </label>
                            {govIcon ? <img src={govIcon} className="h-10 w-10 object-contain rounded bg-gray-50 border" /> : <span className="text-xs text-gray-500">No logo</span>}
                        </div>
                      </div>

                      <button type="submit" className="w-full bg-indigo-600 text-white px-4 py-2 rounded font-medium hover:bg-indigo-700">
                          Add Service
                      </button>
                  </form>
              </div>

              <div className="space-y-4">
                  <h3 className="text-lg font-bold">Active Government Services</h3>
                  {govServices.map(service => (
                      <div key={service.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-start">
                          <div className="flex gap-3">
                               {service.icon ? (
                                   <img src={service.icon} alt="icon" className="w-10 h-10 object-contain" />
                               ) : (
                                   <div className="w-10 h-10 bg-indigo-50 rounded flex items-center justify-center text-indigo-600">
                                       <Building2 className="h-5 w-5" />
                                   </div>
                               )}
                               <div>
                                   <h4 className="font-bold text-gray-900">{service.name}</h4>
                                   <a href={service.url} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline truncate block max-w-[200px]">{service.url}</a>
                                   <p className="text-xs text-gray-500 mt-1">{service.description}</p>
                               </div>
                          </div>
                          <button onClick={() => removeGovService(service.id)} className="text-gray-400 hover:text-red-500">
                              <Trash2 className="h-4 w-4" />
                          </button>
                      </div>
                  ))}
                  {govServices.length === 0 && <p className="text-gray-500 italic">No services added yet.</p>}
              </div>
          </div>
      )}
    </div>
  );
};

const ProviderDashboard: React.FC = () => {
  const { currentUser, services, addService, updateService, addJob, jobs, applications, updateApplicationStatus, addProductToService, categories } = useApp();
  const [activeTab, setActiveTab] = useState<'details' | 'jobs' | 'products' | 'applications'>('details');
  const navigate = useNavigate();

  // Service Form State
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState<string>(''); // Changed to string
  const [specialty, setSpecialty] = useState('');
  const [desc, setDesc] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [locationLink, setLocationLink] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [phone, setPhone] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [banner, setBanner] = useState<string>('https://picsum.photos/800/400');
  
  // New Sales Config Fields
  const [gstRate, setGstRate] = useState<string>('');
  const [shippingCharge, setShippingCharge] = useState<string>('');
  const [consultationFee, setConsultationFee] = useState<string>('');

  // Payment Gateway Config Fields
  const [activeGateway, setActiveGateway] = useState<'NONE' | 'RAZORPAY' | 'PAYU' | 'PHONEPE'>('NONE');
  const [razorpayKeyId, setRazorpayKeyId] = useState('');
  const [razorpayKeySecret, setRazorpayKeySecret] = useState('');
  const [payuMerchantId, setPayuMerchantId] = useState('');
  const [payuSalt, setPayuSalt] = useState('');
  const [phonePeMerchantId, setPhonePeMerchantId] = useState('');
  const [phonePeSaltKey, setPhonePeSaltKey] = useState('');
  const [phonePeSaltIndex, setPhonePeSaltIndex] = useState('1');
  
  const [isEditing, setIsEditing] = useState(false);

  // Job & Product States
  const [jobTitle, setJobTitle] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [salary, setSalary] = useState('');
  const [jobType, setJobType] = useState<'Full-time' | 'Part-time' | 'Contract'>('Full-time');
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodDiscount, setProdDiscount] = useState('');
  const [prodQuantity, setProdQuantity] = useState('');
  const [prodHeight, setProdHeight] = useState('');
  const [prodSize, setProdSize] = useState('');
  const [prodImage, setProdImage] = useState<string | null>(null);
  const [prodGst, setProdGst] = useState('');
  const [prodShipping, setProdShipping] = useState('');

  const myService = services.find(s => s.providerId === currentUser?.id);
  const myJobs = jobs.filter(j => j.providerId === currentUser?.id);
  const myApplications = applications.filter(a => myJobs.some(j => j.id === a.jobId));

  // Initialize form when editing or creating
  useEffect(() => {
    if (isEditing && myService) {
        setBusinessName(myService.businessName);
        setCategory(myService.category);
        setSpecialty(myService.specialty || '');
        setDesc(myService.description);
        setCity(myService.city);
        setAddress(myService.address);
        setLocationLink(myService.locationMapUrl || '');
        setWebsiteUrl(myService.websiteUrl || '');
        setPhone(myService.phone);
        setBanner(myService.bannerImage);

        setGstRate(myService.gstRate !== undefined ? myService.gstRate.toString() : '');
        setShippingCharge(myService.shippingCharge !== undefined ? myService.shippingCharge.toString() : '');
        setConsultationFee(myService.consultationFee !== undefined ? myService.consultationFee.toString() : '');
        
        // Payment Gateways
        setActiveGateway(myService.activePaymentGateway || 'NONE');
        setRazorpayKeyId(myService.razorpayKeyId || '');
        setRazorpayKeySecret(myService.razorpayKeySecret || '');
        setPayuMerchantId(myService.payuMerchantId || '');
        setPayuSalt(myService.payuSalt || '');
        setPhonePeMerchantId(myService.phonePeMerchantId || '');
        setPhonePeSaltKey(myService.phonePeSaltKey || '');
        setPhonePeSaltIndex(myService.phonePeSaltIndex || '1');
    } else {
        // Set default category
        if (categories.length > 0) setCategory(categories[0].name);
    }
  }, [isEditing, myService, categories]);

  const handleSmartDescription = async () => {
    if (!businessName || !category) return;
    setIsGenerating(true);
    const text = await generateDescription(businessName, category);
    setDesc(text);
    setIsGenerating(false);
  };

  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    const salesConfig = {
        gstRate: gstRate ? parseFloat(gstRate) : 0,
        shippingCharge: shippingCharge ? parseFloat(shippingCharge) : 0,
        consultationFee: consultationFee ? parseFloat(consultationFee) : 0
    };

    const paymentConfig = {
        upiId: '', // Clearing/Ignoring UPI ID as requested
        bankName: '',
        accountNumber: '',
        ifscCode: '',
        accountHolderName: ''
    };

    const gatewayConfig = {
        activePaymentGateway: activeGateway,
        razorpayKeyId,
        razorpayKeySecret,
        payuMerchantId,
        payuSalt,
        phonePeMerchantId,
        phonePeSaltKey,
        phonePeSaltIndex
    };

    const serviceData = {
        businessName, 
        category,
        specialty: category === ServiceCategory.DOCTOR ? specialty : undefined,
        description: desc, 
        address, 
        city, 
        locationMapUrl: locationLink, 
        websiteUrl, 
        phone, 
        bannerImage: banner,
        ...paymentConfig,
        ...salesConfig,
        ...gatewayConfig
    };

    if (myService && isEditing) {
        updateService(myService.id, { ...serviceData, isApproved: false });
        setIsEditing(false);
        alert('Business profile updated successfully! It is now pending admin approval.');
    } else {
        addService({
          providerId: currentUser.id,
          images: [banner],
          ...serviceData
        });
        alert('Business profile created! Waiting for admin approval.');
    }
  };

  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !myService) return;
    addJob({
        providerId: currentUser.id,
        serviceId: myService.id,
        title: jobTitle,
        description: jobDesc,
        salaryRange: salary,
        type: jobType
    });
    setJobTitle(''); setJobDesc(''); setSalary(''); setJobType('Full-time');
  };

  const handleProductSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!myService) return;
      if (!prodImage) { alert("Please upload a product image."); return; }
      addProductToService(myService.id, {
          name: prodName,
          price: Number(prodPrice),
          discount: Number(prodDiscount) || 0,
          quantity: Number(prodQuantity) || 1,
          height: prodHeight,
          size: prodSize,
          image: prodImage,
          gstRate: prodGst ? parseFloat(prodGst) : undefined,
          shippingCharge: prodShipping ? parseFloat(prodShipping) : undefined
      });
      setProdName(''); setProdPrice(''); setProdDiscount(''); setProdQuantity(''); setProdHeight(''); setProdSize(''); setProdImage(null); setProdGst(''); setProdShipping('');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const base64 = await fileToBase64(e.target.files[0]);
          setBanner(base64);
      }
  };

  const handleProductImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const base64 = await fileToBase64(e.target.files[0]);
          setProdImage(base64);
      }
  };

  return (
    <div>
        <div className="flex gap-4 mb-6 border-b border-gray-200 pb-2 overflow-x-auto">
            <button onClick={() => setActiveTab('details')} className={`px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'details' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>Business Profile</button>
            <button onClick={() => setActiveTab('products')} className={`px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'products' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>Store/Products</button>
            <button onClick={() => setActiveTab('jobs')} className={`px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'jobs' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>Vacancies</button>
            <button onClick={() => setActiveTab('applications')} className={`px-4 py-2 font-medium whitespace-nowrap ${activeTab === 'applications' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>Job Applications</button>
        </div>

        {activeTab === 'details' && (
            <div>
                 {myService && !isEditing ? (
                    <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
                        <div className="flex justify-between items-start">
                             <div>
                                <h3 className="text-xl font-bold">{myService.businessName}</h3>
                                <div className="flex items-center gap-2 text-gray-500">
                                    <span>{myService.category}</span>
                                    {myService.specialty && <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">{myService.specialty}</span>}
                                    <span>• {myService.city}</span>
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className={`px-2 py-1 text-xs rounded ${myService.isApproved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {myService.isApproved ? 'Live' : 'Pending Approval'}
                                    </span>
                                    {myService.isVerified && (
                                        <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-800 flex items-center gap-1">
                                            <ShieldCheck className="h-3 w-3" /> Verified Provider
                                        </span>
                                    )}
                                </div>
                             </div>
                             {myService.bannerImage && <img src={myService.bannerImage} className="w-24 h-24 object-cover rounded" />}
                        </div>
                        <div className="mt-4 space-y-2">
                             <p className="text-gray-600 italic">"{myService.description}"</p>
                        </div>
                        
                        <div className="mt-4 p-4 bg-gray-50 rounded">
                            <h4 className="font-bold text-sm text-gray-700 mb-2">Active Payment Gateway</h4>
                            <div className="flex items-center gap-2">
                                {myService.activePaymentGateway && myService.activePaymentGateway !== 'NONE' ? (
                                    <span className="px-3 py-1 rounded bg-green-100 text-green-800 font-medium text-sm flex items-center gap-1">
                                        <Lock className="h-3 w-3" /> {myService.activePaymentGateway} Configured
                                    </span>
                                ) : (
                                    <span className="px-3 py-1 rounded bg-gray-200 text-gray-600 font-medium text-sm">Cash Only (No Gateway)</span>
                                )}
                            </div>
                        </div>

                        <div className="mt-6 flex gap-4">
                            <button onClick={() => setIsEditing(true)} className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 flex items-center gap-2">
                                <Pencil className="h-4 w-4" /> Edit Profile
                            </button>
                            <button onClick={() => navigate(`/service/${myService.id}`)} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-50 flex items-center gap-2">
                                <ExternalLink className="h-4 w-4" /> View Public Page
                            </button>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={handleServiceSubmit} className="bg-white p-6 rounded-lg shadow-lg max-w-2xl">
                        <h3 className="text-lg font-bold mb-4">{isEditing ? 'Edit Business Profile' : 'Create your Business Profile'}</h3>
                        <div className="grid gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Business Name</label>
                                <input required type="text" value={businessName} onChange={e => setBusinessName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Category</label>
                                    <select value={category} onChange={e => setCategory(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3">
                                        {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                                    </select>
                                </div>
                                {category === ServiceCategory.DOCTOR && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Specialty</label>
                                        <select value={specialty} onChange={e => setSpecialty(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3">
                                            <option value="">Select Specialty</option>
                                            {DOCTOR_SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                )}
                            </div>

                            {/* Consultation Fee Section */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                                    Consultation / Visiting Fee (₹)
                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">Customizable</span>
                                </label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <span className="text-gray-500 sm:text-sm">₹</span>
                                    </div>
                                    <input 
                                        type="number" 
                                        value={consultationFee} 
                                        onChange={e => setConsultationFee(e.target.value)} 
                                        className="pl-7 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500" 
                                        placeholder="500" 
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <div className="flex gap-2">
                                    <textarea required value={desc} onChange={e => setDesc(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" rows={3}></textarea>
                                    <button type="button" onClick={handleSmartDescription} disabled={isGenerating || !businessName} className="mt-1 bg-indigo-100 text-indigo-700 px-3 py-2 rounded-md hover:bg-indigo-200 disabled:opacity-50">
                                        {isGenerating ? <Loader2 className="animate-spin h-5 w-5"/> : "AI Write"}
                                    </button>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">City</label>
                                    <input required type="text" value={city} onChange={e => setCity(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
                                    <input required type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                                </div>
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-700">Address (Shop/Office No, Street)</label>
                                <input required type="text" value={address} onChange={e => setAddress(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                            </div>

                            {/* Added Google Map Link and Website URL inputs in a 2-column grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Google Map Link</label>
                                    <input type="url" value={locationLink} onChange={e => setLocationLink(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" placeholder="https://maps.google.com/..." />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Website URL</label>
                                    <input type="url" value={websiteUrl} onChange={e => setWebsiteUrl(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" placeholder="https://yourwebsite.com" />
                                </div>
                            </div>
                            
                            {/* Sales Configuration */}
                            <div className="border-t pt-4 mt-2">
                                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                                    <DollarSign className="h-4 w-4"/> Tax & Shipping Configuration
                                </h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">GST Rate (%)</label>
                                        <input type="number" value={gstRate} onChange={e => setGstRate(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3" placeholder="e.g. 18" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Shipping Charge (₹)</label>
                                        <input type="number" value={shippingCharge} onChange={e => setShippingCharge(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3" placeholder="e.g. 50" />
                                    </div>
                                </div>
                            </div>

                            {/* Payment Gateway Configuration */}
                            <div className="border-t pt-4 mt-2">
                                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                                    <CreditCard className="h-4 w-4"/> Payment Gateway Setup
                                </h4>
                                
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">Select Active Gateway</label>
                                    <select 
                                        value={activeGateway} 
                                        onChange={(e) => setActiveGateway(e.target.value as any)} 
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring-indigo-500 focus:border-indigo-500"
                                    >
                                        <option value="NONE">None (Cash Only)</option>
                                        <option value="RAZORPAY">Razorpay</option>
                                        <option value="PAYU">PayU</option>
                                        <option value="PHONEPE">PhonePe</option>
                                    </select>
                                    <p className="text-xs text-gray-500 mt-1">Select which gateway to use for online payments.</p>
                                </div>
                                
                                {/* Razorpay */}
                                {activeGateway === 'RAZORPAY' && (
                                    <div className="mb-4 bg-blue-50 p-4 rounded-lg border border-blue-200">
                                        <h5 className="text-sm font-bold text-blue-800 mb-2">Razorpay Configuration</h5>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700">Key ID</label>
                                                <input required type="text" value={razorpayKeyId} onChange={e => setRazorpayKeyId(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm" placeholder="rzp_test_..." />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700">Key Secret</label>
                                                <input required type="password" value={razorpayKeySecret} onChange={e => setRazorpayKeySecret(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm" placeholder="Secret" />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* PayU */}
                                {activeGateway === 'PAYU' && (
                                    <div className="mb-4 bg-green-50 p-4 rounded-lg border border-green-200">
                                        <h5 className="text-sm font-bold text-green-800 mb-2">PayU Configuration</h5>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700">Merchant ID (Key)</label>
                                                <input required type="text" value={payuMerchantId} onChange={e => setPayuMerchantId(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700">Salt</label>
                                                <input required type="password" value={payuSalt} onChange={e => setPayuSalt(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm" />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* PhonePe */}
                                {activeGateway === 'PHONEPE' && (
                                    <div className="mb-4 bg-purple-50 p-4 rounded-lg border border-purple-200">
                                        <h5 className="text-sm font-bold text-purple-800 mb-2">PhonePe Configuration</h5>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700">Merchant ID</label>
                                                <input required type="text" value={phonePeMerchantId} onChange={e => setPhonePeMerchantId(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700">Salt Key</label>
                                                <input required type="password" value={phonePeSaltKey} onChange={e => setPhonePeSaltKey(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700">Salt Index</label>
                                                <input required type="text" value={phonePeSaltIndex} onChange={e => setPhonePeSaltIndex(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm" placeholder="1" />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Upload Banner/Photo</label>
                                <div className="mt-1 flex items-center gap-2">
                                    <label className="cursor-pointer bg-white border border-gray-300 rounded-md py-2 px-4 flex items-center gap-2 hover:bg-gray-50">
                                        <Camera className="h-5 w-5 text-gray-500" />
                                        <span>Take Photo / Upload</span>
                                        <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleImageUpload} />
                                    </label>
                                    {banner && <span className="text-xs text-green-600">Image Selected</span>}
                                </div>
                                {banner && <img src={banner} className="mt-2 h-20 w-auto rounded border" alt="Banner Preview" />}
                            </div>
                            <div className="flex gap-4">
                                <button type="submit" className="flex-1 bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 font-bold">
                                    {isEditing ? 'Update & Submit for Approval' : 'Submit for Approval'}
                                </button>
                                {isEditing && (
                                    <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </div>
                    </form>
                )}
            </div>
        )}

        {activeTab === 'jobs' && (
            <div>
                 {!myService ? (
                     <p className="text-red-500">Please create a business profile first.</p>
                 ) : (
                     <div className="grid md:grid-cols-2 gap-8">
                         <form onSubmit={handleJobSubmit} className="bg-white p-6 rounded-lg shadow h-fit">
                            <h3 className="text-lg font-bold mb-4">Post a New Vacancy</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Job Title</label>
                                    <input required placeholder="e.g., Receptionist" value={jobTitle} onChange={e => setJobTitle(e.target.value)} className="w-full border border-gray-300 p-2 rounded mt-1" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Job Type</label>
                                    <select value={jobType} onChange={e => setJobType(e.target.value as any)} className="w-full border border-gray-300 p-2 rounded mt-1">
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Salary Range</label>
                                    <input required placeholder="e.g., 10k - 15k" value={salary} onChange={e => setSalary(e.target.value)} className="w-full border border-gray-300 p-2 rounded mt-1" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Description</label>
                                    <textarea required placeholder="Job details..." value={jobDesc} onChange={e => setJobDesc(e.target.value)} className="w-full border border-gray-300 p-2 rounded mt-1" rows={3} />
                                </div>
                                <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded font-medium hover:bg-indigo-700">Post Job</button>
                            </div>
                         </form>
                         <div className="space-y-4">
                             <h3 className="text-lg font-bold">Your Posted Jobs</h3>
                             {myJobs.map(job => (
                                 <div key={job.id} className="bg-white border p-4 rounded shadow-sm">
                                     <div className="flex justify-between">
                                        <h4 className="font-bold">{job.title}</h4>
                                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">{job.type}</span>
                                     </div>
                                     <p className="text-sm text-gray-600 mt-1">{job.salaryRange}</p>
                                     <p className="text-xs text-gray-400 mt-2">Posted on {job.postedAt}</p>
                                 </div>
                             ))}
                             {myJobs.length === 0 && <p className="text-gray-500">No jobs posted yet.</p>}
                         </div>
                     </div>
                 )}
            </div>
        )}

        {activeTab === 'products' && (
             <div>
                {!myService ? (
                     <p className="text-red-500">Please create a business profile first.</p>
                 ) : (
                    <div className="grid md:grid-cols-2 gap-8">
                        <form onSubmit={handleProductSubmit} className="bg-white p-6 rounded-lg shadow h-fit">
                             <h3 className="text-lg font-bold mb-4">Add Product for Sale</h3>
                             <div className="space-y-4">
                                 <div>
                                    <label className="block text-sm font-medium text-gray-700">Product Name</label>
                                    <input required value={prodName} onChange={e => setProdName(e.target.value)} className="w-full border p-2 rounded mt-1" placeholder="e.g. Cotton Shirt" />
                                 </div>
                                 
                                 <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
                                        <input required type="number" value={prodPrice} onChange={e => setProdPrice(e.target.value)} className="w-full border p-2 rounded mt-1" placeholder="1000" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Discount (%)</label>
                                        <input type="number" value={prodDiscount} onChange={e => setProdDiscount(e.target.value)} className="w-full border p-2 rounded mt-1" placeholder="0" min="0" max="100" />
                                    </div>
                                 </div>

                                 {prodPrice && (
                                     <div className="text-sm text-green-700 bg-green-50 p-2 rounded text-center font-medium">
                                         Final Price: ₹{Math.round(Number(prodPrice) * (1 - (Number(prodDiscount) || 0) / 100))}
                                     </div>
                                 )}

                                 <div className="grid grid-cols-2 gap-4">
                                     <div>
                                        <label className="block text-sm font-medium text-gray-700">Quantity (Stock)</label>
                                        <input type="number" value={prodQuantity} onChange={e => setProdQuantity(e.target.value)} className="w-full border p-2 rounded mt-1" placeholder="1" min="1" />
                                     </div>
                                     <div>
                                        <label className="block text-sm font-medium text-gray-700">Height (Optional)</label>
                                        <input type="text" value={prodHeight} onChange={e => setProdHeight(e.target.value)} className="w-full border p-2 rounded mt-1" placeholder="e.g. 5ft" />
                                     </div>
                                 </div>

                                 <div>
                                    <label className="block text-sm font-medium text-gray-700">Size (Optional)</label>
                                    <input type="text" value={prodSize} onChange={e => setProdSize(e.target.value)} className="w-full border p-2 rounded mt-1" placeholder="e.g. M, L, XL" />
                                 </div>
                                 
                                 <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">GST (%) <span className="text-gray-400 text-xs">(Optional)</span></label>
                                        <input type="number" value={prodGst} onChange={e => setProdGst(e.target.value)} className="w-full border p-2 rounded mt-1" placeholder="18" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Shipping (₹) <span className="text-gray-400 text-xs">(Optional)</span></label>
                                        <input type="number" value={prodShipping} onChange={e => setProdShipping(e.target.value)} className="w-full border p-2 rounded mt-1" placeholder="50" />
                                    </div>
                                 </div>

                                 <div>
                                     <label className="block text-sm font-medium text-gray-700">Product Image</label>
                                     <div className="mt-1 flex items-center gap-2">
                                        <label className="cursor-pointer bg-white border border-gray-300 rounded-md py-2 px-4 flex items-center gap-2 hover:bg-gray-50 flex-1 justify-center">
                                            <Camera className="h-5 w-5 text-gray-500" />
                                            <span>Upload Photo</span>
                                            <input type="file" accept="image/*" className="hidden" onChange={handleProductImageUpload} />
                                        </label>
                                     </div>
                                     {prodImage && (
                                         <div className="mt-2 text-center">
                                             <img src={prodImage} alt="Product Preview" className="h-32 w-auto mx-auto object-cover rounded border" />
                                         </div>
                                     )}
                                 </div>

                                 <button type="submit" className="w-full bg-green-600 text-white py-2 rounded font-medium hover:bg-green-700">Add Product</button>
                             </div>
                        </form>
                        <div className="space-y-4">
                             <h3 className="text-lg font-bold">Your Products</h3>
                             {myService.products.map(p => {
                                 const finalPrice = Math.round(p.price * (1 - (p.discount || 0) / 100));
                                 return (
                                 <div key={p.id} className="bg-white border p-3 rounded shadow-sm flex gap-4">
                                     <img src={p.image} alt={p.name} className="w-20 h-20 object-cover rounded" />
                                     <div className="flex-1">
                                         <p className="font-bold text-sm truncate">{p.name}</p>
                                         <div className="flex items-center gap-2 mt-1">
                                             <span className="text-green-600 font-bold">₹{finalPrice}</span>
                                             {p.discount && p.discount > 0 && <span className="text-gray-400 text-xs line-through">₹{p.price}</span>}
                                             {p.discount && p.discount > 0 && <span className="text-xs bg-red-100 text-red-600 px-1 rounded">-{p.discount}%</span>}
                                         </div>
                                         <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-1">
                                            {p.size && <span>Size: {p.size}</span>}
                                            {p.height && <span>H: {p.height}</span>}
                                            <span className={p.quantity && p.quantity > 0 ? 'text-blue-600' : 'text-red-600'}>
                                                Stock: {p.quantity || 0}
                                            </span>
                                         </div>
                                     </div>
                                 </div>
                             )})}
                             {myService.products.length === 0 && <p className="text-gray-500">No products added yet.</p>}
                        </div>
                    </div>
                 )}
             </div>
        )}

        {activeTab === 'applications' && (
            <div>
                 <h3 className="text-lg font-bold mb-4">Received Applications</h3>
                 <div className="bg-white shadow overflow-hidden sm:rounded-md">
                    <ul className="divide-y divide-gray-200">
                        {myApplications.map(app => {
                            const job = jobs.find(j => j.id === app.jobId);
                            return (
                                <li key={app.id} className="px-6 py-4">
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-indigo-600">
                                                Applicant: {app.seekerName}
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Applied for: <span className="font-semibold text-gray-800">{job?.title}</span>
                                            </p>
                                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                                <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {app.seekerEmail}</span>
                                                <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {app.seekerPhone}</span>
                                            </div>
                                            {app.coverLetter && (
                                                <div className="mt-2 bg-gray-50 p-3 rounded text-sm text-gray-600 italic border-l-4 border-gray-300">
                                                    "{app.coverLetter}"
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-shrink-0 flex flex-col items-end gap-2">
                                             <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : app.status === 'accepted' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                            </span>
                                            {app.resume && (
                                                <a href={app.resume} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-blue-600 hover:underline">
                                                    <FileText className="h-4 w-4" /> View Resume
                                                </a>
                                            )}
                                            {app.status === 'pending' && (
                                                <div className="flex gap-2 mt-2">
                                                    <button 
                                                        onClick={() => {
                                                            if (window.confirm('Accept this application? The applicant will be notified.')) {
                                                                updateApplicationStatus(app.id, 'accepted');
                                                            }
                                                        }}
                                                        className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700"
                                                    >
                                                        Accept
                                                    </button>
                                                    <button 
                                                        onClick={() => {
                                                            if (window.confirm('Reject this application? The applicant will be notified.')) {
                                                                updateApplicationStatus(app.id, 'rejected');
                                                            }
                                                        }}
                                                        className="px-3 py-1 bg-red-100 text-red-600 text-xs rounded hover:bg-red-200"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </li>
                            )
                        })}
                        {myApplications.length === 0 && <li className="px-4 py-8 text-center text-gray-500">No applications received yet.</li>}
                    </ul>
                 </div>
            </div>
        )}
    </div>
  );
};

const JobSeekerDashboard: React.FC = () => {
  const { currentUser, seekerProfiles, updateSeekerProfile, applications, jobs, services } = useApp();
  const [activeTab, setActiveTab] = useState<'profile' | 'applications'>('profile');
  
  // Profile State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [skills, setSkills] = useState('');
  const [experience, setExperience] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const myProfile = seekerProfiles.find(p => p.userId === currentUser?.id);
  const myApplications = applications.filter(a => a.seekerId === currentUser?.id);

  useEffect(() => {
    if (myProfile) {
        setFullName(myProfile.fullName);
        setPhone(myProfile.phone);
        setSkills(myProfile.skills);
        setExperience(myProfile.experience);
        setResumeUrl(myProfile.resume);
    } else if (currentUser) {
        setFullName(currentUser.name);
        setPhone(''); // user doesn't have phone in base object
    }
  }, [myProfile, currentUser]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    updateSeekerProfile({
        userId: currentUser.id,
        email: currentUser.email,
        fullName,
        phone,
        skills,
        experience,
        resume: resumeUrl
    });
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          const file = e.target.files[0];
          if (file.size > 5 * 1024 * 1024) {
              alert("File size is too large. Please upload a file smaller than 5MB.");
              return;
          }
          try {
            const base64 = await fileToBase64(file);
            setResumeUrl(base64);
          } catch (error) {
              console.error("File upload error", error);
              alert("Error uploading file.");
          }
      }
  };

  return (
    <div>
        <div className="flex gap-4 mb-6 border-b border-gray-200 pb-2">
            <button onClick={() => setActiveTab('profile')} className={`px-4 py-2 font-medium ${activeTab === 'profile' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>My Profile</button>
            <button onClick={() => setActiveTab('applications')} className={`px-4 py-2 font-medium ${activeTab === 'applications' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>My Applications</button>
        </div>

        {activeTab === 'profile' && (
             <div className="bg-white p-6 rounded-lg shadow max-w-2xl">
                 <div className="flex justify-between items-center mb-6">
                     <h3 className="text-lg font-bold">Job Seeker Profile</h3>
                     {!isEditing && (
                         <button onClick={() => setIsEditing(true)} className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                             <Pencil className="h-4 w-4" /> Edit Profile
                         </button>
                     )}
                 </div>
                 
                 <form onSubmit={handleProfileSave}>
                     <div className="space-y-4">
                         <div>
                             <label className="block text-sm font-medium text-gray-700">Full Name</label>
                             <input disabled={!isEditing} type="text" value={fullName} onChange={e => setFullName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 disabled:bg-gray-100" />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                             <input disabled={!isEditing} type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 disabled:bg-gray-100" />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700">Skills</label>
                             <textarea disabled={!isEditing} value={skills} onChange={e => setSkills(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 disabled:bg-gray-100" rows={3} placeholder="e.g. Driver, Electrician, Java, Communication" />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-gray-700">Experience</label>
                             <textarea disabled={!isEditing} value={experience} onChange={e => setExperience(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 disabled:bg-gray-100" rows={3} placeholder="e.g. 2 years as a driver..." />
                         </div>
                         
                         <div className="border-t border-gray-100 pt-4 mt-2">
                             <label className="block text-sm font-bold text-gray-900 mb-2">Resume / CV</label>
                             {isEditing ? (
                                 <div className="mt-1 border-2 border-dashed border-indigo-200 rounded-lg p-6 flex flex-col items-center justify-center bg-indigo-50 hover:bg-indigo-100 transition relative group cursor-pointer">
                                     <Upload className="h-10 w-10 text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
                                     <span className="text-sm text-indigo-700 font-bold">Click to Upload Resume</span>
                                     <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                     <p className="text-xs text-indigo-400 mt-1">PDF, DOC, DOCX up to 5MB</p>
                                     {resumeUrl && (
                                        <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                            <Check className="h-3 w-3" /> Selected
                                        </div>
                                     )}
                                 </div>
                             ) : (
                                 <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-200">
                                      <div className="flex items-center gap-3">
                                          <div className="bg-red-100 p-2 rounded-lg text-red-600">
                                              <FileText className="h-6 w-6" />
                                          </div>
                                          <div>
                                              {resumeUrl ? (
                                                  <>
                                                    <p className="text-sm font-bold text-gray-900">Resume Uploaded</p>
                                                    <a href={resumeUrl} download="resume" className="text-xs text-indigo-600 hover:underline font-medium">Download Resume</a>
                                                  </>
                                              ) : (
                                                  <p className="text-sm text-gray-500">No resume uploaded yet.</p>
                                              )}
                                          </div>
                                      </div>
                                      <button type="button" onClick={() => setIsEditing(true)} className="text-sm bg-white border border-gray-300 px-3 py-1.5 rounded shadow-sm hover:bg-gray-50 text-gray-700 font-medium">
                                          {resumeUrl ? 'Change Resume' : 'Upload Resume'}
                                      </button>
                                 </div>
                             )}
                         </div>

                         {isEditing && (
                             <div className="flex gap-4 pt-4">
                                 <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded shadow hover:bg-green-700 font-bold">Save Changes</button>
                                 <button type="button" onClick={() => setIsEditing(false)} className="bg-gray-200 text-gray-800 px-6 py-2 rounded hover:bg-gray-300 font-medium">Cancel</button>
                             </div>
                         )}
                     </div>
                 </form>
             </div>
        )}

        {activeTab === 'applications' && (
            <div className="space-y-4">
                <h3 className="text-lg font-bold">My Job Applications</h3>
                {myApplications.length > 0 ? myApplications.map(app => {
                    const job = jobs.find(j => j.id === app.jobId);
                    const service = services.find(s => s.id === job?.serviceId);
                    return (
                        <div key={app.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                             <div className="flex justify-between items-start">
                                 <div>
                                     <h4 className="font-bold text-lg">{job?.title || 'Unknown Job'}</h4>
                                     <p className="text-sm text-gray-600">{service?.businessName}</p>
                                     <p className="text-xs text-gray-400 mt-1">Applied on: {new Date().toLocaleDateString()}</p> 
                                 </div>
                                 <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${app.status === 'accepted' ? 'bg-green-100 text-green-800' : app.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                     {app.status}
                                 </span>
                             </div>
                        </div>
                    );
                }) : (
                    <p className="text-gray-500">You haven't applied for any jobs yet. <Link to="/jobs" className="text-indigo-600 hover:underline">Browse Jobs</Link></p>
                )}
            </div>
        )}
    </div>
  );
};

const CustomerDashboard: React.FC = () => {
    return (
        <div className="bg-white p-8 rounded-lg shadow text-center max-w-2xl mx-auto">
            <div className="bg-indigo-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <User className="h-10 w-10 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Customer Dashboard</h2>
            <p className="text-gray-600 mb-8">
                Welcome to your dashboard. From here you can manage your interactions, though most features for customers (like booking and shopping) are available directly on the service pages.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link to="/services" className="block p-4 border border-gray-200 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition">
                    <Search className="h-6 w-6 text-indigo-600 mx-auto mb-2" />
                    <h3 className="font-bold text-gray-900">Find Services</h3>
                    <p className="text-sm text-gray-500">Browse doctors, shops, and more</p>
                </Link>
                <Link to="/shop" className="block p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition">
                    <ShoppingBag className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <h3 className="font-bold text-gray-900">Online Shop</h3>
                    <p className="text-sm text-gray-500">Buy products from local providers</p>
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;
