import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  type?: string;
  url?: string;
  structuredData?: object;
}

const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  keywords = "local services, jobs, doctor, plumber, bihar, search2service", 
  image,
  type = 'website',
  url = window.location.href,
  structuredData
}) => {
  useEffect(() => {
    // Update Title
    document.title = `${title} | Search2Service`;

    // Helper to update meta tags
    const updateMeta = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Update Meta Tags
    updateMeta('description', description);
    updateMeta('keywords', keywords);

    // Update Open Graph (Social)
    updateMeta('og:title', title, 'property');
    updateMeta('og:description', description, 'property');
    updateMeta('og:type', type, 'property');
    updateMeta('og:url', url, 'property');
    if (image) updateMeta('og:image', image, 'property');

    // Update Twitter
    updateMeta('twitter:title', title, 'property');
    updateMeta('twitter:description', description, 'property');
    if (image) updateMeta('twitter:image', image, 'property');

    // JSON-LD Structured Data
    let scriptTag = document.querySelector('script[type="application/ld+json"]');
    if (structuredData) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(structuredData);
    } else if (scriptTag) {
      // Remove script tag if no structured data for this page
      scriptTag.remove();
    }

  }, [title, description, keywords, image, type, url, structuredData]);

  return null;
};

export default SEO;