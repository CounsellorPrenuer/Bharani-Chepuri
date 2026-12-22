import React, { useState } from 'react';
import { Mail, Phone, X } from 'lucide-react';
import type {
  ContactInfo,
  MentoriaPackage,
  ServiceItem,
  SiteSettings,
} from '../types/sanity';
import { FALLBACK_LOGO_URL, getImageUrl } from '../lib/sanity';
import { renderSocialIcon } from './ContactSection';

interface FooterProps {
  siteSettings: SiteSettings;
  services: ServiceItem[];
  packages: MentoriaPackage[];
  contactInfo: ContactInfo;
}

export const Footer: React.FC<FooterProps> = ({
  siteSettings,
  services,
  packages,
  contactInfo,
}) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const logoSrc = getImageUrl(siteSettings.logo, FALLBACK_LOGO_URL);
  const uniquePackages = Array.from(new Set(packages.map((p) => p.name))).slice(0, 6);

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-slate-800">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-block rounded-xl bg-white p-2.5">
              <img
                src={logoSrc}
                alt={siteSettings.logo?.alt || siteSettings.websiteName}
                className="h-11 w-auto object-contain"
                loading="lazy"
              />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {siteSettings.footerDescription}
            </p>
            {contactInfo.socialLinks && contactInfo.socialLinks.length > 0 && (
              <div className="flex items-center gap-3 pt-1">
                {contactInfo.socialLinks.map((soc, idx) => (
                  <a
                    key={soc._key || idx}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label || soc.platform}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-300 hover:bg-brand-teal hover:text-white transition-colors"
                  >
                    {renderSocialIcon(soc.platform)}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-brand-teal transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about-founder" className="hover:text-brand-teal transition-colors">
                  About Founder
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-teal transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#mentoria-packages" className="hover:text-brand-teal transition-colors">
                  Mentoria Packages
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-brand-teal transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-brand-teal transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 6).map((svc) => (
                <li key={svc._id}>
                  <a href="#services" className="hover:text-brand-teal transition-colors">
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mentoria Packages & Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
                Mentoria Packages
              </h3>
              <ul className="space-y-2 text-sm">
                {uniquePackages.map((name) => (
                  <li key={name}>
                    <a
                      href="#mentoria-packages"
                      className="hover:text-brand-teal transition-colors"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-3">
                Contact
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail className="h-4 w-4 text-brand-teal" aria-hidden="true" />
                    {contactInfo.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Phone className="h-4 w-4 text-brand-teal" aria-hidden="true" />
                    {contactInfo.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{siteSettings.copyrightText}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Privacy / Terms Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 text-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 id="legal-modal-title" className="font-display text-lg font-bold text-slate-900">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setLegalModal(null)}
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              {legalModal === 'privacy'
                ? siteSettings.privacyPolicyText ||
                  'We respect your privacy. Information submitted via our contact or package enquiry forms is used solely to schedule counselling sessions and respond to your queries.'
                : siteSettings.termsText ||
                  'All Mentoria career counselling packages and Kidodevelop workshops are delivered with dedicated mentor support as outlined in each plan.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
