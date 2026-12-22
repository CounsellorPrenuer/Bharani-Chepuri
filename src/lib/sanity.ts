import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImage, WebsiteData } from '../types/sanity';

export const SANITY_PROJECT_ID = 'xxju3oam';
export const SANITY_DATASET = 'production';

export const sanityClient = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: SANITY_DATASET,
  apiVersion: '2024-01-01',
  // useCdn: false ensures published Sanity Studio edits reflect immediately on live site refresh
  useCdn: false,
});

const builder = imageUrlBuilder(sanityClient);

export function getImageUrl(source?: SanityImage, fallbackUrl?: string): string {
  if (!source) return fallbackUrl || '';
  if (source.url) return source.url;
  if (source.asset?.url) return source.asset.url;
  if (source.asset?._ref) {
    try {
      return builder.image(source).auto('format').fit('max').url();
    } catch {
      return fallbackUrl || '';
    }
  }
  return fallbackUrl || '';
}

const WEBSITE_QUERY = `{
  "siteSettings": *[_type == "siteSettings"][0]{
    websiteName,
    tagline,
    logo,
    primaryCtaText,
    primaryCtaHref,
    footerDescription,
    copyrightText,
    privacyPolicyText,
    termsText,
    seo
  },
  "homePage": *[_type == "homePage"][0]{
    heroBadge,
    heroHeading,
    heroHighlight,
    heroDescription,
    heroPrimaryCta,
    heroSecondaryCta,
    heroImage,
    heroStats,
    valuePropositions,
    servicesHeading,
    servicesSubheading,
    packagesHeading,
    packagesSubheading,
    testimonialsHeading,
    testimonialsSubheading,
    ctaBannerHeading,
    ctaBannerDescription,
    ctaBannerButtonText
  },
  "founder": *[_type == "founder"][0]{
    name,
    title,
    photo,
    shortBio,
    biography,
    experienceHighlights,
    achievements,
    philosophy
  },
  "services": *[_type == "service"] | order(order asc){
    _id,
    order,
    title,
    category,
    icon,
    image,
    description,
    features
  },
  "mentoriaPackages": *[_type == "mentoriaPackage"] | order(order asc){
    _id,
    audienceCategory,
    audienceLabel,
    tier,
    name,
    price,
    duration,
    sessions,
    featured,
    order,
    ctaText,
    image,
    features
  },
  "mentoriaAddons": *[_type == "mentoriaAddon"] | order(order asc){
    _id,
    order,
    title,
    price,
    description,
    iconKey,
    image,
    ctaText
  },
  "testimonials": *[_type == "testimonial"] | order(order asc){
    _id,
    order,
    featured,
    name,
    role,
    rating,
    quote,
    photo
  },
  "contactInfo": *[_type == "contactInfo"][0]{
    email,
    phone,
    whatsapp,
    address,
    officeHours,
    formHeading,
    formSubheading,
    socialLinks
  }
}`;

export const FALLBACK_LOGO_URL =
  'https://cdn.sanity.io/images/xxju3oam/production/6a14cadd7e7b5e67b9a03a314ae90b3bc131d91f-919x790.jpg';
export const FALLBACK_FOUNDER_URL =
  'https://cdn.sanity.io/images/xxju3oam/production/d24db510a9f064bc8ba80c7c89d185e9bf435daa-900x1600.jpg';

export const DEFAULT_WEBSITE_DATA: WebsiteData = {
  siteSettings: {
    websiteName: 'Kidodevelop',
    tagline: 'Embrace creativity',
    logo: { url: FALLBACK_LOGO_URL, alt: 'Kidodevelop — Embrace creativity logo' },
    primaryCtaText: 'Book a Counselling Session',
    primaryCtaHref: '#contact',
    footerDescription:
      'Kidodevelop empowers students from Classes 1 to 12, college graduates, and parents with personalized career counselling, academic mentoring, handwriting mastery, and creative learning programs.',
    copyrightText: '© 2026 Kidodevelop by Bharani Chepuri. All rights reserved.',
  },
  homePage: {
    heroBadge: 'Certified Career Counsellor • PPTTC • Handwriting Coach',
    heroHeading: 'Inspiring Young Minds to Discover Their True Potential',
    heroHighlight: 'Clarity, Confidence & Creativity',
    heroDescription:
      'Guided by 16 years of IT industry leadership and specialized child & career mentoring, Kidodevelop helps students from Classes 1 to 12 and college graduates build foundational skills and choose the right career path.',
    heroPrimaryCta: 'Explore Mentoria Packages',
    heroSecondaryCta: 'Meet Bharani Chepuri',
    heroStats: [
      { value: '16+ Years', label: 'IT Industry & Mentoring Experience' },
      { value: 'Classes 1–12', label: 'Academic & Career Guidance' },
      { value: 'PPTTC', label: 'Certified Handwriting & Kids Coach' },
    ],
    valuePropositions: [
      {
        title: 'Scientific Psychometric Guidance',
        description: 'Powered by Mentoria frameworks to align interests, personality, and abilities.',
        icon: 'compass',
      },
      {
        title: 'Student-First, Parent-Friendly',
        description: 'Warm, approachable mentoring that creates comfort and clarity for the whole family.',
        icon: 'heart',
      },
      {
        title: 'Holistic Skill Building',
        description: 'From handwriting mastery and tutoring (Classes 1–10) to college & career roadmaps.',
        icon: 'sparkles',
      },
    ],
    servicesHeading: 'Holistic Programs for Every Stage',
    servicesSubheading:
      'Whether nurturing early learning habits or charting a confident career roadmap, every program is tailored to the student.',
    packagesHeading: 'Mentoria Career Counselling Packages',
    packagesSubheading:
      'Scientifically backed mentorship plans for 8–9 students, 10–12 students, college graduates, and working professionals.',
    testimonialsHeading: 'Trusted by Students & Parents',
    testimonialsSubheading:
      'Real stories of clarity, confidence, and academic growth from families and learners.',
    ctaBannerHeading: 'Ready to Shape a Confident Future?',
    ctaBannerDescription:
      'Connect with Bharani Chepuri to find the right Mentoria package, handwriting workshop, or tutoring plan for your child.',
    ctaBannerButtonText: 'Schedule a Free Discovery Call',
  },
  founder: {
    name: 'Bharani Chepuri',
    title: 'Founder, Mentor & Certified Career Counsellor',
    photo: { url: FALLBACK_FOUNDER_URL, alt: 'Bharani Chepuri, Founder of Kidodevelop' },
    shortBio:
      'Passionate Mentor and Career Counsellor with 16 years of IT industry experience, PPTTC training, and Certified Handwriting Coach credentials.',
    biography: [
      "Hi, I’m Bharani Chepuri, a passionate Mentor and Career Counsellor dedicated to helping students build confidence and choose the right path for their future.",
      'With 16 years of experience in the IT industry, I bring strong communication, mentoring, and guidance skills to support students in their academic and career journey. I am a trained PPTTC professional and a certified handwriting coach, with experience in conducting summer camps, handwriting improvement classes, and tutoring sessions for students from Classes 1 to 10.',
      'I specialize in career counselling for students from Classes 8 to 12 and college-going students, helping them identify their strengths, interests, and career opportunities with clarity and confidence. My approach is friendly, supportive, and student-focused, creating a comfortable environment for both students and parents.',
      'My goal is to inspire young minds, improve confidence and learning skills, and guide students toward a successful and fulfilling future.',
    ],
    experienceHighlights: [
      { title: '16 Years in IT Industry', detail: 'Strong communication, analytical thinking, and real-world career perspective.' },
      { title: 'Trained PPTTC Professional', detail: 'Pre-Primary Teacher Training certified for nurturing early childhood learning.' },
      { title: 'Certified Handwriting Coach', detail: 'Structured techniques to improve legibility, speed, and writing confidence.' },
      { title: 'Career Counselling Specialist', detail: 'Dedicated guidance for Classes 8–12, college students, and graduates.' },
    ],
    achievements: [
      'Conducted engaging summer camps & creative skill workshops for young learners',
      'Guided students from Classes 1–10 through personalized tutoring & handwriting coaching',
      'Partnered with Mentoria to deliver scientific psychometric career assessments',
    ],
    philosophy:
      'Every child carries unique strengths. With the right encouragement, structured skills, and clear career direction, students transform hesitation into lifelong confidence.',
  },
  services: [],
  mentoriaPackages: [],
  mentoriaAddons: [],
  testimonials: [],
  contactInfo: {
    email: 'chepuribharani@gmail.com',
    phone: '+91 9010030222',
    whatsapp: '919010030222',
    address: 'Hyderabad, Telangana, India (Online & In-Person Sessions Available)',
    officeHours: 'Monday – Saturday: 9:30 AM – 7:00 PM IST',
    socialLinks: [],
  },
};

export async function fetchWebsiteData(): Promise<WebsiteData> {
  const data = await sanityClient.fetch<Partial<WebsiteData>>(WEBSITE_QUERY);
  return {
    siteSettings: { ...DEFAULT_WEBSITE_DATA.siteSettings, ...(data.siteSettings || {}) },
    homePage: { ...DEFAULT_WEBSITE_DATA.homePage, ...(data.homePage || {}) },
    founder: { ...DEFAULT_WEBSITE_DATA.founder, ...(data.founder || {}) },
    services: data.services && data.services.length > 0 ? data.services : DEFAULT_WEBSITE_DATA.services,
    mentoriaPackages:
      data.mentoriaPackages && data.mentoriaPackages.length > 0
        ? data.mentoriaPackages
        : DEFAULT_WEBSITE_DATA.mentoriaPackages,
    mentoriaAddons:
      data.mentoriaAddons && data.mentoriaAddons.length > 0
        ? data.mentoriaAddons
        : DEFAULT_WEBSITE_DATA.mentoriaAddons,
    testimonials:
      data.testimonials && data.testimonials.length > 0
        ? data.testimonials
        : DEFAULT_WEBSITE_DATA.testimonials,
    contactInfo: { ...DEFAULT_WEBSITE_DATA.contactInfo, ...(data.contactInfo || {}) },
  };
}
