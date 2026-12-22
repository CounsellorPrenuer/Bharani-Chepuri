import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Compass,
  PenTool,
  Puzzle,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import type { HomePageData, ServiceItem } from '../types/sanity';
import { getImageUrl } from '../lib/sanity';

interface ServicesSectionProps {
  homePage: HomePageData;
  services: ServiceItem[];
}

function getServiceIcon(icon?: string) {
  const cls = 'h-6 w-6 text-brand-tealDark';
  switch (icon) {
    case 'pen':
      return <PenTool className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'sun':
      return <Sun className={cls} aria-hidden="true" />;
    case 'puzzle':
      return <Puzzle className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    default:
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ homePage, services }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category).filter(Boolean)));
    return ['All', ...unique];
  }, [services]);

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  return (
    <section id="services" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-amber-100/80 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {homePage.servicesHeading || 'Holistic Programs for Every Stage'}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            {homePage.servicesSubheading}
          </p>

          {/* Category Filter Pills */}
          {categories.length > 2 && (
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="mt-8 inline-flex flex-wrap justify-center gap-2 rounded-full bg-slate-100 p-1.5"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                      active
                        ? 'bg-brand-teal text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const imgUrl = getImageUrl(service.image);
            return (
              <article
                key={service._id}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
              >
                <div>
                  {imgUrl ? (
                    <div className="mb-5 aspect-video w-full overflow-hidden rounded-2xl bg-slate-100">
                      <img
                        src={imgUrl}
                        alt={service.image?.alt || service.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="mb-5 flex items-center justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 border border-teal-100">
                        {getServiceIcon(service.icon)}
                      </div>
                      {service.category && (
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          {service.category}
                        </span>
                      )}
                    </div>
                  )}

                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  {service.features && service.features.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {service.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check
                            className="h-4 w-4 text-brand-teal shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center text-sm font-semibold text-brand-tealDark hover:text-brand-coral transition-colors"
                  >
                    Enquire about this program →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
