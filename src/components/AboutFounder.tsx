import React from 'react';
import { Award, CheckCircle2, Quote } from 'lucide-react';
import type { FounderData } from '../types/sanity';
import { FALLBACK_FOUNDER_URL, getImageUrl } from '../lib/sanity';

interface AboutFounderProps {
  founder: FounderData;
}

export const AboutFounder: React.FC<AboutFounderProps> = ({ founder }) => {
  const photoSrc = getImageUrl(founder.photo, FALLBACK_FOUNDER_URL);
  const photoAlt = founder.photo?.alt || `${founder.name}, ${founder.title}`;

  return (
    <section id="about-founder" className="py-20 sm:py-24 bg-slate-50/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Founder Image & Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-lg">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src={photoSrc}
                  alt={photoAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {founder.philosophy && (
              <blockquote className="rounded-2xl border border-teal-100 bg-white p-6 shadow-sm">
                <Quote className="h-6 w-6 text-brand-teal mb-2" aria-hidden="true" />
                <p className="text-sm sm:text-base italic text-slate-700 leading-relaxed">
                  “{founder.philosophy}”
                </p>
                <footer className="mt-3 text-xs font-semibold uppercase tracking-wider text-brand-tealDark">
                  — {founder.name}
                </footer>
              </blockquote>
            )}
          </div>

          {/* Founder Story & Credentials */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-block rounded-full bg-teal-100/80 px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand-tealDark">
                About Founder
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                {founder.name}
              </h2>
              <p className="mt-1 text-base sm:text-lg font-semibold text-brand-coral">
                {founder.title}
              </p>
            </div>

            {/* Biography Paragraphs */}
            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              {founder.biography &&
                founder.biography.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
            </div>

            {/* Experience Highlights Grid */}
            {founder.experienceHighlights && founder.experienceHighlights.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {founder.experienceHighlights.map((item, idx) => (
                  <div
                    key={item._key || idx}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <Award className="h-5 w-5 text-brand-teal shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h3 className="font-display text-sm font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Achievements List */}
            {founder.achievements && founder.achievements.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-display text-base font-bold text-slate-900 mb-3">
                  Key Milestones & Focus Areas
                </h3>
                <ul className="space-y-2.5">
                  {founder.achievements.map((ach, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        className="h-4 w-4 text-brand-teal shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
