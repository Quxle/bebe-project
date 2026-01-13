import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { Menu, X, ShoppingBag, User, Briefcase, Search, LogOut, Building2, Bell, CheckCircle, AlertTriangle, Info, Trash2 } from 'lucide-react';

const Navbar: React.FC = () => {
  const { currentUser, logout, siteConfig, notifications, markNotificationRead, clearAllNotifications } = useApp();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  // Close notification dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const myNotifications = currentUser ? notifications.filter(n => n.userId === currentUser.id) : [];
  const unreadCount = myNotifications.filter(n => !n.isRead).length;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              {siteConfig.logo ? (
                <img src={siteConfig.logo} alt="Logo" className="h-10 w-auto object-contain" />
              ) : (
                <>
                  <div className="bg-indigo-600 p-2 rounded-lg">
                    <Search className="h-6 w-6 text-white" />
                  </div>
                  <span className="font-bold text-xl tracking-tight text-gray-900">
                    Search<span className="text-indigo-600">2</span>Service
                  </span>
                </>
              )}
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
            <Link to="/services" className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium">Services</Link>
            <Link to="/jobs" className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium">Jobs</Link>
            <Link to="/shop" className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-1">
                <ShoppingBag className="h-4 w-4" /> Shop
            </Link>
            <Link to="/gov-services" className="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-1">
                <Building2 className="h-4 w-4" /> Govt Services
            </Link>

            {currentUser ? (
              <div className="flex items-center gap-4">
                 {/* Notification Bell */}
                 <div className="relative" ref={notifRef}>
                     <button 
                        onClick={() => setNotifOpen(!notifOpen)}
                        className="p-2 rounded-full text-gray-600 hover:bg-gray-100 relative focus:outline-none"
                     >
                         <Bell className="h-5 w-5" />
                         {unreadCount > 0 && (
                             <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
                                 {unreadCount}
                             </span>
                         )}
                     </button>
                     
                     {/* Dropdown */}
                     {notifOpen && (
                         <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200 overflow-hidden">
                             <div className="px-4 py-2 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                                 <h3 className="text-sm font-semibold text-gray-700">Notifications</h3>
                                 {myNotifications.length > 0 && (
                                     <button onClick={clearAllNotifications} className="text-xs text-gray-500 hover:text-red-500 flex items-center gap-1">
                                         Clear All
                                     </button>
                                 )}
                             </div>
                             <div className="max-h-96 overflow-y-auto">
                                 {myNotifications.length === 0 ? (
                                     <div className="px-4 py-6 text-center text-gray-500 text-sm">
                                         No notifications yet.
                                     </div>
                                 ) : (
                                     myNotifications.map((notif) => (
                                         <div 
                                            key={notif.id} 
                                            onClick={() => markNotificationRead(notif.id)}
                                            className={`px-4 py-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${!notif.isRead ? 'bg-blue-50/50' : ''}`}
                                         >
                                             <div className="flex gap-3">
                                                 <div className="mt-1">
                                                     {notif.type === 'success' ? <CheckCircle className="h-4 w-4 text-green-500" /> :
                                                      notif.type === 'warning' ? <AlertTriangle className="h-4 w-4 text-yellow-500" /> :
                                                      <Info className="h-4 w-4 text-blue-500" />}
                                                 </div>
                                                 <div>
                                                     <p className={`text-sm ${!notif.isRead ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>{notif.title}</p>
                                                     <p className="text-xs text-gray-500 mt-1">{notif.message}</p>
                                                     <p className="text-[10px] text-gray-400 mt-1">{new Date(notif.createdAt).toLocaleString()}</p>
                                                 </div>
                                             </div>
                                         </div>
                                     ))
                                 )}
                             </div>
                         </div>
                     )}
                 </div>

                 <Link to="/dashboard" className="flex items-center gap-2 bg-gray-100 text-gray-800 px-4 py-2 rounded-full hover:bg-gray-200 transition">
                    <User className="h-4 w-4" />
                    <span className="hidden lg:inline">Dashboard</span>
                 </Link>
                 <button onClick={handleLogout} className="text-gray-500 hover:text-red-600">
                    <LogOut className="h-5 w-5" />
                 </button>
              </div>
            ) : (
              <Link to="/login" className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition font-medium">
                Login / Register
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-4">
             {currentUser && (
                 <div className="relative">
                     <button onClick={() => navigate('/dashboard')} className="p-1 relative">
                        <Bell className="h-6 w-6 text-gray-600" />
                        {unreadCount > 0 && <span className="absolute top-0 right-0 h-3 w-3 bg-red-500 rounded-full border-2 border-white"></span>}
                     </button>
                 </div>
             )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Home</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Find Services</Link>
            <Link to="/jobs" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Find Jobs</Link>
            <Link to="/shop" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Shop</Link>
            <Link to="/gov-services" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">Govt Services</Link>
            {currentUser ? (
               <>
                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50">
                    My Dashboard {unreadCount > 0 && <span className="ml-2 text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">{unreadCount} New</span>}
                </Link>
                <button onClick={handleLogout} className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50">Logout</button>
               </>
            ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-indigo-600 bg-indigo-50">Login / Register</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;