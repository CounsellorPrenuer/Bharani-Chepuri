import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Instagram,
  Linkedin,
  Twitter,
  Globe,
} from 'lucide-react';
import type { ContactInfo, HomePageData } from '../types/sanity';

interface ContactSectionProps {
  contactInfo: ContactInfo;
  homePage: HomePageData;
}

export function renderSocialIcon(platform: string) {
  const lower = platform.toLowerCase();
  if (lower.includes('insta')) return <Instagram className="h-4 w-4" aria-hidden="true" />;
  if (lower.includes('linked')) return <Linkedin className="h-4 w-4" aria-hidden="true" />;
  if (lower.includes('twitter') || lower === 'x') return <Twitter className="h-4 w-4" aria-hidden="true" />;
  return <Globe className="h-4 w-4" aria-hidden="true" />;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ contactInfo, homePage }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [stage, setStage] = useState('Class 8–12 Career Counselling');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappDigits = (contactInfo.whatsapp || '919010030222').replace(/\D/g, '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildMessageBody = () =>
    `Hello Bharani,\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nArea of Interest: ${stage}\nMessage: ${message}`;

  return (
    <section id="contact" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* CTA Banner */}
        <div className="mb-16 rounded-3xl bg-gradient-to-r from-brand-tealDark via-brand-teal to-brand-blue p-8 sm:p-12 text-white shadow-xl">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                {homePage.ctaBannerHeading || 'Ready to Shape a Confident Future?'}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-teal-50 leading-relaxed">
                {homePage.ctaBannerDescription}
              </p>
            </div>
            <a
              href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                'Hi Bharani, I would like to schedule a discovery call with Kidodevelop.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-md hover:bg-amber-50 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {homePage.ctaBannerButtonText || 'Schedule a Free Discovery Call'}
            </a>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block rounded-full bg-teal-100/80 px-4 py-1 text-xs font-bold uppercase tracking-wider text-brand-tealDark">
                Contact Us
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-slate-900">
                {contactInfo.formHeading || 'Get in Touch with Kidodevelop'}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {contactInfo.formSubheading ||
                  'Have a question about Mentoria packages, career counselling, handwriting classes, or tutoring? Reach out directly.'}
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 p-4 hover:border-brand-teal transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-brand-tealDark">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email</p>
                  <p className="text-sm font-bold text-slate-900">{contactInfo.email}</p>
                </div>
              </a>

              <a
                href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 p-4 hover:border-brand-teal transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-brand-tealDark">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Phone</p>
                  <p className="text-sm font-bold text-slate-900">{contactInfo.phone}</p>
                </div>
              </a>

              {contactInfo.address && (
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-brand-tealDark">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Sessions & Location
                    </p>
                    <p className="text-sm font-medium text-slate-800">{contactInfo.address}</p>
                  </div>
                </div>
              )}

              {contactInfo.officeHours && (
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-brand-tealDark">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Availability
                    </p>
                    <p className="text-sm font-medium text-slate-800">{contactInfo.officeHours}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Social Links */}
            {contactInfo.socialLinks && contactInfo.socialLinks.length > 0 && (
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Connect on Social Media
                </p>
                <div className="flex flex-wrap gap-3">
                  {contactInfo.socialLinks.map((soc, idx) => (
                    <a
                      key={soc._key || idx}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={soc.label || soc.platform}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-brand-teal hover:bg-teal-50 hover:text-brand-tealDark transition-colors"
                    >
                      {renderSocialIcon(soc.platform)}
                      <span>{soc.label || soc.platform}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-7 sm:p-9 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Thank You, {name || 'Friend'}!
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-slate-600">
                    Your enquiry is ready. Choose your preferred way to send it directly to Bharani
                    Chepuri for the fastest response:
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(buildMessageBody())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(
                        `Kidodevelop Enquiry: ${stage}`
                      )}&body=${encodeURIComponent(buildMessageBody())}`}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send via Email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-semibold text-slate-500 underline hover:text-slate-800"
                  >
                    Edit message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Parent or Student Name"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Phone / WhatsApp <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-stage" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        Program / Stage
                      </label>
                      <select
                        id="contact-stage"
                        value={stage}
                        onChange={(e) => setStage(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-brand-teal focus:outline-none"
                      >
                        <option>Class 8–12 Career Counselling</option>
                        <option>Mentoria Packages (Discover / Achieve / Ascend)</option>
                        <option>Handwriting Improvement Classes</option>
                        <option>Tutoring (Classes 1 to 10)</option>
                        <option>Summer Camps & Workshops</option>
                        <option>College / Working Professional Guidance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Message <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the student's grade, goals, or questions..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-teal focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-brand-teal px-8 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-brand-tealDark transition-all"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
