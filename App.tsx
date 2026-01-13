import React, { useEffect } from "react";
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ServiceList from "./pages/ServiceList";
import ServiceDetail from "./pages/ServiceDetail";
import Jobs from "./pages/Jobs";
import Shop from "./pages/Shop";
import GovServices from "./pages/GovServices";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Disclaimer from "./pages/Disclaimer";
import FAQ from "./pages/FAQ";

/* Scroll to top when route changes */
function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

function App() {
  useEffect(() => {
    console.log("API BASE URL:", import.meta.env.VITE_API_BASE_URL);
  }, []);

  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />

        <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
          <Navbar />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/services" element={<ServiceList />} />
              <Route path="/service/:id" element={<ServiceDetail />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/gov-services" element={<GovServices />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/faq" element={<FAQ />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </HashRouter>
    </AppProvider>
  );
}

export default App;
