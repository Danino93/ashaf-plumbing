import { Metadata } from 'next';

export interface SchemaOrgService {
  '@context': string;
  '@type': string;
  name: string;
  description: string;
  image?: string;
  '@id'?: string;
  url?: string;
  telephone?: string;
  priceRange?: string;
  provider?: {
    '@type': string;
    name: string;
    image?: string;
    telephone?: string;
    priceRange?: string;
    address?: {
      '@type': string;
      streetAddress?: string;
      addressLocality: string;
      addressRegion: string;
      postalCode?: string;
      addressCountry?: string;
    };
  };
  areaServed?: string | {
    '@type': string;
    name: string;
    sameAs?: string;
  } | Array<{
    '@type': string;
    name: string;
    sameAs?: string;
  }>;
  openingHoursSpecification?: {
    '@type': string;
    dayOfWeek: string[];
    opens: string;
    closes: string;
  };
  hasOfferCatalog?: {
    '@type': string;
    name?: string;
    itemListElement: Array<{
      '@type': string;
      itemOffered: {
        '@type': string;
        name: string;
        description: string;
        areaServed?: {
          '@type': string;
          name: string;
        };
      };
    }>;
  };
  datePublished?: string;
  dateModified?: string;
  author?: { '@id': string } | { '@type': string; name: string };
  review?: {
    '@type': string;
    reviewRating: {
      '@type': string;
      ratingValue: string;
      bestRating: string;
    };
    author: {
      '@type': string;
      name: string;
    };
    reviewBody?: string;
  };
  aggregateRating?: {
    '@type': string;
    ratingValue: string;
    reviewCount: string;
    bestRating: string;
    worstRating: string;
  };
}

export interface BusinessInfo {
  name: string;
  legalName?: string;
  logo: string;
  telephone: string;
  email?: string;
  address: {
    streetAddress?: string;
    addressLocality: string;
    addressRegion: string;
    postalCode?: string;
    addressCountry: string;
  };
  geo?: {
    latitude: number;
    longitude: number;
  };
  socialMedia: {
    facebook: string;
    instagram: string;
  };
  openingHours: {
    days: string[];
    opens: string;
    closes: string;
  };
  priceRange: string;
  foundingDate?: string;
  description: string;
  images: {
    url: string;
    width: number;
    height: number;
    alt: string;
  }[];
  areaServed: string[];
}

export interface ServiceInfo {
  id: string;
  name: string;
  description: string;
  shortDescription?: string;
  features: string[];
  benefits: string[];
  equipment?: string[];
  images: {
    url: string;
    width: number;
    height: number;
    alt: string;
  }[];
  relatedServices?: string[];
  priceRange?: string;
}

export interface CityInfo {
  id: string;
  name: string;
  nameInEnglish: string;
  region: string;
  description: string;
  population?: number;
  neighborhoods?: string[];
  nearbyAreas?: string[];
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

export interface MetadataGeneratorOptions {
  title?: string;
  description?: string;
  keywords?: string[];
  images?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  }[];
  canonical?: string;
  alternates?: {
    [key: string]: string;
  };
  metadataBase?: URL;
  robots?: {
    index?: boolean;
    follow?: boolean;
    nocache?: boolean;
    googleBot?: {
      index?: boolean;
      follow?: boolean;
      'max-video-preview'?: number;
      'max-image-preview'?: 'none' | 'standard' | 'large';
      'max-snippet'?: number;
      notranslate?: boolean;
    };
  };
  other?: {
    [name: string]: string | number | (string | number)[];
  };
}

export interface ServiceMetadataOptions extends MetadataGeneratorOptions {
  service: ServiceInfo;
  city?: CityInfo;
  isMainPage?: boolean;
}

export interface PageMetadata extends Metadata {
  keywords?: string | string[];
  schema?: SchemaOrgService;
  other?: {
    [name: string]: string | number | (string | number)[];
  };
}

export interface HeroData {
  title: string;
  subtitle: string;
  description: string;
  mainImage: {
    src: string;
    alt: string;
  };
  breadcrumbs: Array<{
    label: string;
    href: string;
  }>;
}

export interface ExpertData {
  title: string;
  subtitle: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  features: string[];
  benefits: string[];
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
}

export interface MainTitleData {
  title: string;
  subtitle: string;
  description: string;
}

export interface LeakDetectionLayoutProps {
  seoData: PageMetadata & {
    title: string;
    description: string;
    openGraph?: {
      title: string;
      description: string;
      url: string;
      type?: string;
      locale?: string;
      site_name?: string;
      images?: {
        url: string;
        width?: number;
        height?: number;
        alt?: string;
      }[];
    };
  };
  heroData: HeroData;
  expertData: ExpertData;
  navigationData: NavigationItem[];
  mainTitleData: MainTitleData;
  children?: React.ReactNode;
}

export interface SewerInspectionPageProps {
  seoData: LeakDetectionLayoutProps['seoData'];
  heroData: HeroData;
  expertData: ExpertData;
  navigationData: NavigationItem[];
  mainTitleData: MainTitleData;
} 