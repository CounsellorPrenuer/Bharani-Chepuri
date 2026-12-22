import React from 'react';
import { ArrowRight, Compass, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import type { FounderData, HomePageData, SiteSettings } from '../types/sanity';
import { FALLBACK_FOUNDER_URL, getImageUrl } from '../lib/sanity';

interface HeroProps {
  homePage: HomePageData;
  founder: FounderData;
  siteSettings: SiteSettings;
}

function getValueIcon(iconName?: string) {
  switch (iconName) {
    case 'heart':
      return <Heart className="h-5 w-5 text-brand-coral" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5 text-brand-yellow" aria-hidden="true" />;
    default:
      return <Compass className="h-5 w-5 text-brand-teal" aria-hidden="true" />;
  }
}

export const Hero: React.FC<HeroProps> = ({ homePage, founder, siteSettings }) => {
  const heroPhotoSrc = getImageUrl(homePage.heroImage || founder.photo, FALLBACK_FOUNDER_URL);
  const heroPhotoAlt =
    homePage.heroImage?.alt || founder.photo?.alt || `${founder.name} — ${siteSettings.websiteName}`;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-teal-50/60 via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Subtle decorative background accents matching Kidodevelop logo palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-amber-100/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            {homePage.heroBadge && (
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/90 px-4 py-1.5 text-xs sm:text-sm font-semibold text-brand-tealDark shadow-sm">
                <span className="h-2 w-2 rounded-full bg-brand-coral" aria-hidden="true" />
                <span>{homePage.heroBadge}</span>
              </div>
            )}

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              {homePage.heroHeading}{' '}
              {homePage.heroHighlight && (
                <span className="block mt-1 bg-gradient-to-r from-brand-tealDark via-brand-teal to-brand-blue bg-clip-text text-transparent">
                  {homePage.heroHighlight}
                </span>
              )}
            </h1>

            <p className="max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
              {homePage.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                href="#mentoria-packages"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 text-base font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-all hover:-translate-y-0.5"
              >
                <span>{homePage.heroPrimaryCta || 'Explore Mentoria Packages'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#about-founder"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-800 hover:border-brand-teal hover:text-brand-tealDark transition-colors"
              >
                <span>{homePage.heroSecondaryCta || 'Meet Bharani Chepuri'}</span>
              </a>
            </div>

            {/* Stats Row */}
            {homePage.heroStats && homePage.heroStats.length > 0 && (
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 max-w-xl">
                {homePage.heroStats.map((stat, idx) => (
                  <div key={stat._key || idx}>
                    <div className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* Decorative offset frame */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-gradient-to-br from-brand-teal/20 via-amber-200/30 to-rose-200/30"
              />
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-xl">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-100">
                  <img
                    src={heroPhotoSrc}
                    alt={heroPhotoAlt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                  <div>
                    <p className="font-display text-base font-bold text-slate-900">{founder.name}</p>
                    <p className="text-xs text-slate-600">{founder.title}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800 shrink-0">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Mentoria Partner
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Value Propositions */}
        {homePage.valuePropositions && homePage.valuePropositions.length > 0 && (
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {homePage.valuePropositions.map((vp, idx) => (
              <div
                key={vp._key || idx}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 border border-slate-100">
                  {getValueIcon(vp.icon)}
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900">{vp.title}</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{vp.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
