import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { SiteSettings } from '../types/sanity';
import { FALLBACK_LOGO_URL, getImageUrl } from '../lib/sanity';

interface NavbarProps {
  siteSettings: SiteSettings;
}

// Exact required navbar order: Home -> About Founder -> Services -> Mentoria Packages -> Testimonials -> Contact Us
const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Founder', href: '#about-founder' },
  { label: 'Services', href: '#services' },
  { label: 'Mentoria Packages', href: '#mentoria-packages' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ siteSettings }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const logoSrc = getImageUrl(siteSettings.logo, FALLBACK_LOGO_URL);
  const logoAlt = siteSettings.logo?.alt || `${siteSettings.websiteName} logo`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100'
          : 'bg-white/90 backdrop-blur-sm border-b border-slate-100/70'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
            aria-label={`${siteSettings.websiteName} Home`}
          >
            <img
              src={logoSrc}
              alt={logoAlt}
              className="h-12 w-auto object-contain rounded-md"
              width={140}
              height={48}
            />
          </a>

          {/* Desktop Navigation — Exact Order */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-brand-tealDark rounded-lg hover:bg-teal-50/70 transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={siteSettings.primaryCtaHref || '#contact'}
              className="inline-flex items-center justify-center rounded-full bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-tealDark transition-all hover:shadow-md active:scale-[0.99]"
            >
              {siteSettings.primaryCtaText || 'Book a Counselling Session'}
            </a>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-100 bg-white px-4 pb-6 pt-3 shadow-lg"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-slate-700 hover:bg-teal-50 hover:text-brand-tealDark transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href={siteSettings.primaryCtaHref || '#contact'}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-brand-teal px-5 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-tealDark transition-colors"
              >
                {siteSettings.primaryCtaText || 'Book a Counselling Session'}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
