import React from 'react';
import { Quote, Star } from 'lucide-react';
import type { HomePageData, TestimonialItem } from '../types/sanity';
import { getImageUrl } from '../lib/sanity';

interface TestimonialsSectionProps {
  homePage: HomePageData;
  testimonials: TestimonialItem[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  homePage,
  testimonials,
}) => {
  const visibleTestimonials = testimonials.filter((t) => t.featured !== false);

  return (
    <section id="testimonials" className="py-20 sm:py-24 bg-slate-50/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-rose-100/80 px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand-coral">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {homePage.testimonialsHeading || 'Trusted by Students & Parents'}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            {homePage.testimonialsSubheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {visibleTestimonials.map((item) => {
            const photoUrl = getImageUrl(item.photo);
            const rating = Math.min(5, Math.max(1, item.rating || 5));
            const initials = item.name
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('')
              .toUpperCase();

            return (
              <article
                key={item._id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
                      {Array.from({ length: rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-teal-200" aria-hidden="true" />
                  </div>

                  <p className="text-base text-slate-700 leading-relaxed">“{item.quote}”</p>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5">
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={item.photo?.alt || item.name}
                      loading="lazy"
                      className="h-12 w-12 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-teal to-brand-blue text-sm font-bold text-white"
                    >
                      {initials}
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900">{item.name}</h3>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
