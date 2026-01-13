
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, UserRole, ServiceProfile, JobVacancy, JobApplication, ServiceCategory, JobSeekerProfile, SiteConfig, GovernmentService, Product, CategoryItem, Notification } from '../types';

interface AppContextType {
  currentUser: User | null;
  allUsers: User[];
  login: (role: UserRole, name: string) => void;
  logout: () => void;
  services: ServiceProfile[];
  jobs: JobVacancy[];
  applications: JobApplication[];
  seekerProfiles: JobSeekerProfile[];
  siteConfig: SiteConfig;
  govServices: GovernmentService[];
  categories: CategoryItem[];
  notifications: Notification[];
  addService: (service: Omit<ServiceProfile, 'id' | 'isApproved' | 'isVerified' | 'rating' | 'products'>) => void;
  updateService: (id: string, service: Partial<ServiceProfile>) => void;
  deleteService: (id: string) => void;
  updateServiceStatus: (id: string, status: boolean) => void;
  toggleServiceVerification: (id: string, status: boolean) => void;
  addJob: (job: Omit<JobVacancy, 'id' | 'postedAt'>) => void;
  applyForJob: (jobId: string, data: { name: string, email: string, phone: string, resume: string, coverLetter: string }) => void;
  updateApplicationStatus: (appId: string, status: 'accepted' | 'rejected') => void;
  addProductToService: (serviceId: string, product: Omit<Product, 'id'>) => void;
  updateSeekerProfile: (profile: JobSeekerProfile) => void;
  updateSiteConfig: (config: SiteConfig) => void;
  addGovService: (service: Omit<GovernmentService, 'id'>) => void;
  removeGovService: (id: string) => void;
  addCategory: (name: string, icon: string, redirectUrl?: string) => void;
  deleteCategory: (id: string) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const API_URL = 'http://localhost:5000/api';

const DEFAULT_CONFIG: SiteConfig = {
    banners: [
        'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1600',
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600'
    ],
    announcement: 'Welcome to Search2Service',
    welcomeTitle: 'Find Everything.',
    welcomeSubtitle: 'Search2Service.',
    logo: '', 
    ads: []
};

const DEFAULT_CATEGORIES: CategoryItem[] = [
    { id: '1', name: ServiceCategory.DOCTOR, icon: '' },
    { id: '2', name: ServiceCategory.SCHOOL, icon: '' },
    { id: '3', name: ServiceCategory.PLUMBER, icon: '' },
    { id: '4', name: ServiceCategory.ELECTRICIAN, icon: '' },
    { id: '5', name: ServiceCategory.BEAUTY_PARLOUR, icon: '' },
    { id: '6', name: ServiceCategory.RESTAURANT, icon: '' },
    { id: '7', name: ServiceCategory.COACHING, icon: '' },
    { id: '8', name: ServiceCategory.GYM, icon: '' },
    { id: '9', name: ServiceCategory.HOTEL, icon: '' },
    { id: '10', name: ServiceCategory.GENTS_PARLOUR, icon: '' },
    { id: '11', name: ServiceCategory.AC_REPAIR, icon: '' },
    { id: '12', name: ServiceCategory.FRIDGE_REPAIR, icon: '' },
    { id: '13', name: ServiceCategory.ELECTRONICS, icon: '' },
    { id: '14', name: ServiceCategory.PATHOLOGY, icon: '' },
    { id: '15', name: ServiceCategory.PHOTOGRAPHER, icon: '' },
    { id: '16', name: ServiceCategory.COSMETIC, icon: '' },
    { id: '17', name: ServiceCategory.SCHOOL_DRESS, icon: '' },
    { id: '18', name: ServiceCategory.JEWELLERY, icon: '' },
    { id: '19', name: ServiceCategory.SCHOOL_MATERIAL, icon: '' },
    { id: '20', name: ServiceCategory.PRINTING, icon: '' },
    { id: '21', name: ServiceCategory.ICARD, icon: '' },
    { id: '22', name: ServiceCategory.TOUR_TRAVELS, icon: '' },
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // 1. HYBRID STATE: Initialize from LocalStorage for speed and offline fallback
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
      const saved = localStorage.getItem('sts_user');
      return saved ? JSON.parse(saved) : null;
  });

  const [allUsers, setAllUsers] = useState<User[]>(() => {
      const saved = localStorage.getItem('sts_all_users');
      return saved ? JSON.parse(saved) : [];
  });

  const [services, setServices] = useState<ServiceProfile[]>(() => {
      const saved = localStorage.getItem('sts_services');
      return saved ? JSON.parse(saved) : [];
  });

  const [jobs, setJobs] = useState<JobVacancy[]>(() => {
      const saved = localStorage.getItem('sts_jobs');
      return saved ? JSON.parse(saved) : [];
  });

  const [applications, setApplications] = useState<JobApplication[]>(() => {
      const saved = localStorage.getItem('sts_applications');
      return saved ? JSON.parse(saved) : [];
  });

  const [seekerProfiles, setSeekerProfiles] = useState<JobSeekerProfile[]>(() => {
      const saved = localStorage.getItem('sts_seeker_profiles');
      return saved ? JSON.parse(saved) : [];
  });

  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
      const saved = localStorage.getItem('sts_site_config');
      return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
  });

  const [govServices, setGovServices] = useState<GovernmentService[]>(() => {
      const saved = localStorage.getItem('sts_gov_services');
      return saved ? JSON.parse(saved) : [];
  });

  const [categories, setCategories] = useState<CategoryItem[]>(() => {
      const saved = localStorage.getItem('sts_categories');
      return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
      const saved = localStorage.getItem('sts_notifications');
      return saved ? JSON.parse(saved) : [];
  });

  // 2. DATA PERSISTENCE: Save to LocalStorage whenever state changes
  useEffect(() => localStorage.setItem('sts_user', JSON.stringify(currentUser)), [currentUser]);
  useEffect(() => localStorage.setItem('sts_all_users', JSON.stringify(allUsers)), [allUsers]);
  useEffect(() => localStorage.setItem('sts_services', JSON.stringify(services)), [services]);
  useEffect(() => localStorage.setItem('sts_jobs', JSON.stringify(jobs)), [jobs]);
  useEffect(() => localStorage.setItem('sts_applications', JSON.stringify(applications)), [applications]);
  useEffect(() => localStorage.setItem('sts_seeker_profiles', JSON.stringify(seekerProfiles)), [seekerProfiles]);
  useEffect(() => localStorage.setItem('sts_site_config', JSON.stringify(siteConfig)), [siteConfig]);
  useEffect(() => localStorage.setItem('sts_gov_services', JSON.stringify(govServices)), [govServices]);
  useEffect(() => localStorage.setItem('sts_categories', JSON.stringify(categories)), [categories]);
  useEffect(() => localStorage.setItem('sts_notifications', JSON.stringify(notifications)), [notifications]);

  // 3. API CALL HELPER: Robust function that handles errors gracefully
  const apiCall = async (endpoint: string, method: string = 'GET', data: any = null) => {
      try {
          const options: RequestInit = { 
              method,
              headers: { 'Content-Type': 'application/json' }
          };
          if (data) options.body = JSON.stringify(data);
          
          const res = await fetch(`${API_URL}${endpoint}`, options);
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return await res.json();
      } catch (error) {
          console.warn(`Backend Offline or Error (${endpoint}). Using local state.`);
          return null;
      }
  };

  // 4. SERVER SYNC: Try to get fresh data from server on mount
  useEffect(() => {
      const syncWithServer = async () => {
          const data = await apiCall('/init');
          if (data) {
              if (data.users) setAllUsers(data.users);
              if (data.services) setServices(data.services);
              if (data.jobs) setJobs(data.jobs);
              if (data.applications) setApplications(data.applications);
              if (data.seekerProfiles) setSeekerProfiles(data.seekerProfiles);
              if (data.govServices) setGovServices(data.govServices);
              if (data.notifications) setNotifications(data.notifications);
              
              if (data.categories && data.categories.length > 0) {
                  setCategories(data.categories);
              }
              if (data.siteConfig && data.siteConfig.welcomeTitle) {
                  setSiteConfig(data.siteConfig);
              }
          }
      };
      syncWithServer();
  }, []);

  // 5. ACTIONS: Optimistic Updates (Update Local First -> Then Try Server)
  
  const login = async (role: UserRole, name: string) => {
    // 1. Check local state (Optimistic)
    let user = allUsers.find(u => u.name === name && u.role === role);
    
    const userData = {
        id: user?.id || `user_${Date.now()}`,
        name,
        role,
        email: `${name.toLowerCase().replace(/\s/g, '')}@example.com`,
        joinedAt: new Date().toLocaleDateString()
    };

    if (!user) {
        user = userData as User;
        setAllUsers(prev => [...prev, user!]);
    }
    setCurrentUser(user!);

    // 2. Sync with backend
    const syncedUser = await apiCall('/users/sync', 'POST', userData);
    if (syncedUser) {
        if(syncedUser.id !== user!.id) {
             setAllUsers(prev => prev.map(u => u.name === name ? syncedUser : u));
             setCurrentUser(syncedUser);
        }
    }
  };

  const logout = () => setCurrentUser(null);

  const sendNotification = async (userId: string, title: string, message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
      const newNotif: Notification = {
          id: `notif_${Date.now()}_${Math.random()}`,
          userId, title, message, type, isRead: false, createdAt: new Date().toISOString()
      };
      setNotifications(prev => [newNotif, ...prev]);
      await apiCall('/notifications', 'POST', newNotif);
  };

  const addService = async (serviceData: any) => {
    const newService: ServiceProfile = {
      ...serviceData,
      id: `svc_${Date.now()}`,
      isApproved: false,
      isVerified: false,
      rating: 0,
      products: []
    };
    setServices(prev => [...prev, newService]);
    await apiCall('/services', 'POST', newService);
    
    const admin = allUsers.find(u => u.role === UserRole.ADMIN);
    if(admin) sendNotification(admin.id, 'New Service Registration', `${newService.businessName} has registered and needs approval.`, 'info');
  };

  const updateService = async (id: string, updatedData: Partial<ServiceProfile>) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...updatedData } : s));
    await apiCall('/services/update', 'POST', { id, ...updatedData });
  };

  const deleteService = async (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
    await apiCall('/services/delete', 'POST', { id });
  };

  const updateServiceStatus = async (id: string, isApproved: boolean) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, isApproved } : s));
    await apiCall('/services/update', 'POST', { id, isApproved });
    
    const service = services.find(s => s.id === id);
    if(service) {
         sendNotification(service.providerId, 'Service Status Update', `Your service ${service.businessName} has been ${isApproved ? 'approved' : 'rejected/disabled'}.`, isApproved ? 'success' : 'warning');
    }
  };

  const toggleServiceVerification = async (id: string, isVerified: boolean) => {
      setServices(prev => prev.map(s => s.id === id ? { ...s, isVerified } : s));
      await apiCall('/services/update', 'POST', { id, isVerified });
  };

  const addJob = async (jobData: Omit<JobVacancy, 'id' | 'postedAt'>) => {
    const newJob: JobVacancy = {
      ...jobData,
      id: `job_${Date.now()}`,
      postedAt: new Date().toLocaleDateString()
    };
    setJobs(prev => [...prev, newJob]);
    await apiCall('/jobs', 'POST', newJob);
  };

  const applyForJob = async (jobId: string, data: any) => {
    if (!currentUser) return;
    const newApp: JobApplication = {
      id: `app_${Date.now()}`,
      jobId,
      seekerId: currentUser.id,
      seekerName: data.name,
      seekerEmail: data.email,
      seekerPhone: data.phone,
      resume: data.resume,
      coverLetter: data.coverLetter,
      status: 'pending'
    };
    setApplications(prev => [...prev, newApp]);
    await apiCall('/applications', 'POST', newApp);

    const job = jobs.find(j => j.id === jobId);
    if (job) {
        sendNotification(job.providerId, 'New Job Application', `You received a new application for ${job.title}.`, 'info');
    }
  };

  const updateApplicationStatus = async (appId: string, status: 'accepted' | 'rejected') => {
      setApplications(prev => prev.map(a => a.id === appId ? { ...a, status } : a));
      await apiCall('/applications/status', 'POST', { id: appId, status });
      
      const app = applications.find(a => a.id === appId);
      const job = jobs.find(j => j.id === app?.jobId);
      if(app && job) {
          sendNotification(app.seekerId, 'Application Update', `Your application for ${job.title} has been ${status}.`, status === 'accepted' ? 'success' : 'error');
      }
  };

  const addProductToService = async (serviceId: string, product: Omit<Product, 'id'>) => {
    const newProduct = { ...product, id: `prod_${Date.now()}`, serviceId };
    setServices(prev => prev.map(s => {
        if (s.id === serviceId) {
            return {
                ...s,
                products: [...s.products, newProduct]
            };
        }
        return s;
    }));
    await apiCall('/services/product', 'POST', { serviceId, product: newProduct });
  };

  const updateSeekerProfile = async (profile: JobSeekerProfile) => {
      setSeekerProfiles(prev => {
          const exists = prev.find(p => p.userId === profile.userId);
          if (exists) {
              return prev.map(p => p.userId === profile.userId ? profile : p);
          } else {
              return [...prev, profile];
          }
      });
      await apiCall('/seeker/update', 'POST', profile);
  };

  const updateSiteConfig = async (config: SiteConfig) => {
      setSiteConfig(config);
      await apiCall('/config', 'POST', { config });
  };

  const addGovService = async (service: Omit<GovernmentService, 'id'>) => {
      const newService = { ...service, id: `gov_${Date.now()}` };
      setGovServices(prev => [...prev, newService]);
      await apiCall('/gov', 'POST', newService);
  };

  const removeGovService = async (id: string) => {
      setGovServices(prev => prev.filter(s => s.id !== id));
      await apiCall('/gov/delete', 'POST', { id });
  };

  const addCategory = async (name: string, icon: string, redirectUrl?: string) => {
      const newCat = { id: `cat_${Date.now()}`, name, icon, isDefault: false, redirectUrl };
      setCategories(prev => [...prev, newCat]);
      await apiCall('/categories', 'POST', newCat);
  };

  const deleteCategory = async (id: string) => {
      setCategories(prev => prev.filter(c => c.id !== id));
      await apiCall('/categories/delete', 'POST', { id });
  };

  const markNotificationRead = async (id: string) => {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
      await apiCall('/notifications/read', 'POST', { id });
  };

  const clearAllNotifications = async () => {
      if (currentUser) {
          setNotifications(prev => prev.filter(n => n.userId !== currentUser.id));
          await apiCall('/notifications/clear', 'POST', { userId: currentUser.id });
      }
  };

  return (
    <AppContext.Provider value={{
      currentUser, allUsers, login, logout, services, jobs, applications, seekerProfiles, siteConfig, govServices, categories, notifications,
      addService, updateService, deleteService, updateServiceStatus, toggleServiceVerification, addJob, applyForJob, updateApplicationStatus, addProductToService, updateSeekerProfile, updateSiteConfig,
      addGovService, removeGovService, addCategory, deleteCategory, markNotificationRead, clearAllNotifications
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
