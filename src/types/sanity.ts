export interface SanityImage {
  _type?: 'image';
  asset?: {
    _ref?: string;
    _type?: string;
    url?: string;
  };
  alt?: string;
  url?: string;
}

export interface SocialLink {
  _key?: string;
  platform: string;
  url: string;
  label?: string;
}

export interface SiteSettings {
  websiteName: string;
  tagline: string;
  logo?: SanityImage;
  primaryCtaText: string;
  primaryCtaHref?: string;
  footerDescription: string;
  copyrightText: string;
  privacyPolicyText?: string;
  termsText?: string;
  seo?: {
    title?: string;
    description?: string;
    ogImage?: SanityImage;
  };
}

export interface HeroStat {
  _key?: string;
  value: string;
  label: string;
}

export interface ValueProposition {
  _key?: string;
  title: string;
  description: string;
  icon?: string;
}

export interface HomePageData {
  heroBadge: string;
  heroHeading: string;
  heroHighlight: string;
  heroDescription: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImage?: SanityImage;
  heroStats: HeroStat[];
  valuePropositions: ValueProposition[];
  servicesHeading: string;
  servicesSubheading: string;
  packagesHeading: string;
  packagesSubheading: string;
  testimonialsHeading: string;
  testimonialsSubheading: string;
  ctaBannerHeading: string;
  ctaBannerDescription: string;
  ctaBannerButtonText: string;
}

export interface ExperienceHighlight {
  _key?: string;
  title: string;
  detail: string;
}

export interface FounderData {
  name: string;
  title: string;
  photo?: SanityImage;
  shortBio: string;
  biography: string[];
  experienceHighlights: ExperienceHighlight[];
  achievements: string[];
  philosophy: string;
}

export interface ServiceItem {
  _id: string;
  order: number;
  title: string;
  category: string;
  icon?: string;
  image?: SanityImage;
  description: string;
  features: string[];
}

export interface PackageFeature {
  _key?: string;
  text: string;
  included: boolean;
}

export interface MentoriaPackage {
  _id: string;
  audienceCategory: '8-9-students' | '10-12-students' | 'college-graduates' | 'working-professionals' | string;
  audienceLabel: string;
  tier: 'STANDARD' | 'PREMIUM' | string;
  name: string;
  price: string;
  duration?: string;
  sessions?: string;
  featured?: boolean;
  order: number;
  ctaText?: string;
  image?: SanityImage;
  features: PackageFeature[];
}

export interface MentoriaAddon {
  _id: string;
  order: number;
  title: string;
  price: string;
  description: string;
  iconKey?: string;
  image?: SanityImage;
  ctaText?: string;
}

export interface TestimonialItem {
  _id: string;
  order: number;
  featured?: boolean;
  name: string;
  role: string;
  rating?: number;
  quote: string;
  photo?: SanityImage;
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  officeHours?: string;
  formHeading?: string;
  formSubheading?: string;
  socialLinks: SocialLink[];
}

export interface WebsiteData {
  siteSettings: SiteSettings;
  homePage: HomePageData;
  founder: FounderData;
  services: ServiceItem[];
  mentoriaPackages: MentoriaPackage[];
  mentoriaAddons: MentoriaAddon[];
  testimonials: TestimonialItem[];
  contactInfo: ContactInfo;
}
