export interface Project {
  id: string;
  title: string;
  clientName: string;
  industry: string;
  category: 'Hospitality' | 'Medical' | 'Real Estate' | 'Sports' | 'Arts' | 'Luxury Services' | 'Travel';
  tagline: string;
  heroImage: string;
  mobileImage: string;
  mockupBgColor: string;
  liveUrl?: string;
  metrics: {
    label: string;
    value: string;
    subtext: string;
  }[];
  description: string;
  keyFeatures: string[];
  challenge: string;
  solution: string;
  conversionStrategy: string[];
  clientQuote: {
    quote: string;
    author: string;
    role: string;
    avatar: string;
  };
  demoContent: {
    heroTitle: string;
    heroSubtitle: string;
    ctaText: string;
    secondaryText: string;
    accentColor: string;
    sections: {
      title: string;
      content: string;
    }[];
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  deliverables: string[];
  conversionFocus: string;
  typicalTimeline: string;
  priceRange: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string[];
  icon: string;
  output: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  metric: string;
  quote: string;
  industry: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
