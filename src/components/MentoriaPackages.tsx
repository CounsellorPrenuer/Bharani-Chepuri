import React, { useMemo, useState } from 'react';
import { Check, X, Sparkles, MessageCircle, Mail } from 'lucide-react';
import type { ContactInfo, HomePageData, MentoriaAddon, MentoriaPackage } from '../types/sanity';
import { getImageUrl } from '../lib/sanity';
import { AddonIllustration } from './AddonIllustrations';

interface MentoriaPackagesProps {
  homePage: HomePageData;
  packages: MentoriaPackage[];
  addons: MentoriaAddon[];
  contactInfo: ContactInfo;
}

const AUDIENCE_TABS = [
  { id: '8-9-students', label: '8-9 STUDENTS' },
  { id: '10-12-students', label: '10-12 STUDENTS' },
  { id: 'college-graduates', label: 'COLLEGE GRADUATES' },
  { id: 'working-professionals', label: 'WORKING PROFESSIONALS' },
];

interface SelectedPlan {
  name: string;
  price: string;
  subtitle?: string;
}

export const MentoriaPackages: React.FC<MentoriaPackagesProps> = ({
  homePage,
  packages,
  addons,
  contactInfo,
}) => {
  const [mainTab, setMainTab] = useState<'plans' | 'customise'>('plans');
  const [audienceTab, setAudienceTab] = useState<string>('8-9-students');
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan | null>(null);

  const activePackages = useMemo(() => {
    const filtered = packages.filter((p) => p.audienceCategory === audienceTab);
    return filtered.sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [packages, audienceTab]);

  const handleBuyClick = (name: string, price: string, subtitle?: string) => {
    setSelectedPlan({ name, price, subtitle });
  };

  const whatsappNumber = (contactInfo.whatsapp || '919010030222').replace(/\D/g, '');

  return (
    <section id="mentoria-packages" className="py-20 sm:py-24 bg-gradient-to-b from-slate-50/50 via-white to-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-blue-100/80 px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand-blue">
            Mentoria Packages
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {homePage.packagesHeading || 'Mentoria Career Counselling Packages'}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            {homePage.packagesSubheading}
          </p>
        </div>

        {/* Top Toggle Bar: Mentoria's Plans | Customise Your Mentorship Plan (Exact match to Mentoria1-6.png) */}
        <div className="mt-10 mx-auto max-w-4xl">
          <div
            role="tablist"
            aria-label="Mentorship plan type"
            className="grid grid-cols-1 sm:grid-cols-2 rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mainTab === 'plans'}
              onClick={() => setMainTab('plans')}
              className={`py-3 px-4 text-xs sm:text-sm font-bold transition-all ${
                mainTab === 'plans'
                  ? 'bg-brand-blue text-white shadow-inner'
                  : 'bg-white text-brand-blue hover:bg-blue-50/60'
              }`}
            >
              Mentoria&apos;s Plans
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mainTab === 'customise'}
              onClick={() => setMainTab('customise')}
              className={`py-3 px-4 text-xs sm:text-sm font-bold transition-all border-t sm:border-t-0 sm:border-l border-slate-200 ${
                mainTab === 'customise'
                  ? 'bg-brand-blue text-white shadow-inner'
                  : 'bg-white text-brand-blue hover:bg-blue-50/60'
              }`}
            >
              Customise Your Mentorship Plan
            </button>
          </div>
        </div>

        {/* TAB 1: MENTORIA'S PLANS */}
        {mainTab === 'plans' && (
          <div className="mt-8">
            {/* 4 Audience Sub-Tabs */}
            <div
              role="tablist"
              aria-label="Target student or professional stage"
              className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3"
            >
              {AUDIENCE_TABS.map((tab) => {
                const isActive = audienceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setAudienceTab(tab.id)}
                    className={`rounded-md border py-3.5 px-3 text-xs sm:text-sm font-bold tracking-wide transition-all ${
                      isActive
                        ? 'border-brand-blue bg-brand-blue text-white shadow-md shadow-blue-600/20'
                        : 'border-slate-200 bg-white text-brand-blue hover:border-blue-300 hover:bg-blue-50/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Cards Area with Decorative Circles (matching Mentoria1-4.png) */}
            <div className="relative mt-12">
              {/* Left Yellow Circle */}
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute -left-8 top-1/2 -translate-y-1/2 h-44 w-44 rounded-full bg-[#F2CA00]"
              />
              {/* Top-Right Pink/Magenta Circle behind Premium Card */}
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute right-6 lg:right-12 -top-5 h-16 w-16 rounded-full bg-[#E10052]"
              />
              {/* Bottom-Right Lavender Circle */}
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute right-16 -bottom-8 h-9 w-9 rounded-full bg-[#8D8CF2]"
              />

              <div className="relative z-10 mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                {activePackages.map((pkg) => {
                  const isPremium = (pkg.tier || '').toUpperCase() === 'PREMIUM';
                  const customImg = getImageUrl(pkg.image);

                  return (
                    <article
                      key={pkg._id}
                      className={`relative flex flex-col justify-between rounded-2xl bg-white p-7 sm:p-9 transition-all duration-300 ${
                        isPremium
                          ? 'border border-blue-200 shadow-[0_14px_45px_rgba(49,72,232,0.12)]'
                          : 'border border-slate-200/90 shadow-[0_10px_35px_rgba(15,23,42,0.06)]'
                      }`}
                    >
                      <div>
                        {/* Top Tier Label + Featured Badge */}
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-xs font-bold uppercase tracking-wider ${
                              isPremium ? 'text-brand-blue' : 'text-[#8D8CF2]'
                            }`}
                          >
                            {pkg.tier}
                          </span>
                          {pkg.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-blue">
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              Recommended
                            </span>
                          )}
                        </div>

                        {customImg && (
                          <div className="mt-4 overflow-hidden rounded-xl bg-slate-50">
                            <img
                              src={customImg}
                              alt={pkg.image?.alt || pkg.name}
                              loading="lazy"
                              className="h-36 w-full object-cover"
                            />
                          </div>
                        )}

                        {/* Package Name & Price */}
                        <div className="mt-4 text-center">
                          <h3
                            className={`font-display text-2xl font-bold ${
                              isPremium ? 'text-brand-blue' : 'text-[#8D8CF2]'
                            }`}
                          >
                            {pkg.name}
                          </h3>
                          <div
                            className={`mt-2 font-display text-3xl sm:text-4xl font-extrabold ${
                              isPremium ? 'text-brand-blue' : 'text-[#8D8CF2]'
                            }`}
                          >
                            {pkg.price}
                          </div>
                          {(pkg.duration || pkg.sessions) && (
                            <p className="mt-1.5 text-xs text-slate-500">
                              {[pkg.sessions, pkg.duration].filter(Boolean).join(' • ')}
                            </p>
                          )}
                        </div>

                        {/* Feature List */}
                        <ul className="mt-7 space-y-3.5 text-left">
                          {pkg.features?.map((feat, idx) => (
                            <li
                              key={feat._key || idx}
                              className="flex items-start gap-3 text-sm leading-snug"
                            >
                              {feat.included ? (
                                <Check
                                  className={`h-4 w-4 shrink-0 mt-0.5 stroke-[2.75] ${
                                    isPremium ? 'text-brand-blue' : 'text-[#8D8CF2]'
                                  }`}
                                  aria-hidden="true"
                                />
                              ) : (
                                <X
                                  className="h-4 w-4 shrink-0 mt-0.5 text-[#8D8CF2]/80 stroke-[2.5]"
                                  aria-hidden="true"
                                />
                              )}
                              <span
                                className={
                                  feat.included
                                    ? 'text-slate-700'
                                    : 'text-slate-400 line-through decoration-slate-400/80'
                                }
                              >
                                {feat.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* BUY NOW Button */}
                      <div className="mt-8 pt-2 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            handleBuyClick(pkg.name, pkg.price, `${pkg.audienceLabel} — ${pkg.tier}`)
                          }
                          className={`inline-flex min-w-[148px] items-center justify-center rounded-full px-8 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${
                            isPremium
                              ? 'bg-brand-blue hover:bg-blue-700'
                              : 'bg-[#8D8CF2] hover:bg-[#7675e8]'
                          }`}
                        >
                          {pkg.ctaText || 'BUY NOW'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CUSTOMISE YOUR MENTORSHIP PLAN (Exact match to Mentoria5-6.png) */}
        {mainTab === 'customise' && (
          <div className="mt-10">
            <div className="mx-auto max-w-2xl text-center mb-10">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1D3B6C]">
                Want To Customise Your Mentorship Plan?
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                If you want to subscribe to specific services from Mentoria that resolve your career
                challenges, you can choose one or more of the following:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addons.map((addon) => {
                const customImg = getImageUrl(addon.image);
                return (
                  <article
                    key={addon._id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div>
                      <div className="mb-4 flex items-start justify-start">
                        {customImg ? (
                          <img
                            src={customImg}
                            alt={addon.image?.alt || addon.title}
                            loading="lazy"
                            className="h-28 w-28 object-contain rounded-lg"
                          />
                        ) : (
                          <AddonIllustration iconKey={addon.iconKey} />
                        )}
                      </div>

                      <h4 className="font-display text-base font-bold text-[#1D3B6C]">
                        {addon.title}
                      </h4>
                      <p className="mt-1 text-sm font-bold text-[#1D3B6C]">{addon.price}</p>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {addon.description}
                      </p>
                    </div>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() =>
                          handleBuyClick(addon.title, addon.price, 'Customised Mentorship Add-on')
                        }
                        className="inline-flex items-center justify-center rounded bg-[#6C7DF7] px-7 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-blue transition-colors"
                      >
                        {addon.ctaText || 'BUY NOW'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Package Enquiry Modal */}
      {selectedPlan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl border border-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  {selectedPlan.subtitle || 'Mentoria Package'}
                </span>
                <h3 id="plan-modal-title" className="mt-1 font-display text-2xl font-bold text-slate-900">
                  {selectedPlan.name}
                </h3>
                <p className="text-lg font-extrabold text-brand-tealDark mt-0.5">
                  {selectedPlan.price}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedPlan(null)}
                className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              Connect directly with <strong>Bharani Chepuri</strong> to enroll in{' '}
              <strong>{selectedPlan.name}</strong> ({selectedPlan.price}) or ask any questions before
              getting started.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hi Bharani, I am interested in the Mentoria "${selectedPlan.name}" (${selectedPlan.price}) package from Kidodevelop. Please share the next steps.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>

              <a
                href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(
                  `Mentoria Package Enquiry: ${selectedPlan.name}`
                )}&body=${encodeURIComponent(
                  `Hi Bharani,\n\nI would like to enroll in / learn more about "${selectedPlan.name}" (${selectedPlan.price}).\n\nPlease contact me.`
                )}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:border-brand-blue hover:text-brand-blue transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send Email Enquiry
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
