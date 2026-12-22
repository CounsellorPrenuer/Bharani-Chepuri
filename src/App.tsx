import { useEffect, useState } from 'react';
import { DEFAULT_WEBSITE_DATA, fetchWebsiteData } from './lib/sanity';
import type { WebsiteData } from './types/sanity';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutFounder } from './components/AboutFounder';
import { ServicesSection } from './components/ServicesSection';
import { MentoriaPackages } from './components/MentoriaPackages';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [data, setData] = useState<WebsiteData>(DEFAULT_WEBSITE_DATA);

  useEffect(() => {
    let active = true;
    fetchWebsiteData()
      .then((liveData) => {
        if (!active) return;
        setData(liveData);

        // Apply Sanity-controlled SEO title & meta description dynamically
        if (liveData.siteSettings?.seo?.title) {
          document.title = liveData.siteSettings.seo.title;
        }
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && liveData.siteSettings?.seo?.description) {
          metaDesc.setAttribute('content', liveData.siteSettings.seo.description);
        }
      })
      .catch((err) => {
        console.error('Sanity live fetch error:', err);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-brand-teal focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar siteSettings={data.siteSettings} />

      <main id="main-content" className="flex-1">
        <Hero
          homePage={data.homePage}
          founder={data.founder}
          siteSettings={data.siteSettings}
        />
        <AboutFounder founder={data.founder} />
        <ServicesSection homePage={data.homePage} services={data.services} />
        <MentoriaPackages
          homePage={data.homePage}
          packages={data.mentoriaPackages}
          addons={data.mentoriaAddons}
          contactInfo={data.contactInfo}
        />
        <TestimonialsSection homePage={data.homePage} testimonials={data.testimonials} />
        <ContactSection contactInfo={data.contactInfo} homePage={data.homePage} />
      </main>

      <Footer
        siteSettings={data.siteSettings}
        services={data.services}
        packages={data.mentoriaPackages}
        contactInfo={data.contactInfo}
      />
    </div>
  );
}

export default App;
