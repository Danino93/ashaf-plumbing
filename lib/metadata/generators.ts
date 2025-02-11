import { Metadata } from 'next';
import { BUSINESS_INFO, BASE_URL, DEFAULT_LOCALE, DEFAULT_META_TAGS, SERVICES } from './constants';
import { createBusinessSchema, createServiceSchema } from './schemas';
import { ServiceMetadataOptions, MetadataGeneratorOptions, ServiceInfo, CityInfo } from './types';

export function generateMetadata(options: MetadataGeneratorOptions = {}): Metadata {
  const {
    title,
    description,
    keywords = [],
    images = BUSINESS_INFO.images,
    canonical,
    alternates,
    robots,
    metadataBase = new URL(BASE_URL)
  } = options;

  return {
    title: title || BUSINESS_INFO.name,
    description: description || BUSINESS_INFO.description,
    keywords: Array.isArray(keywords) ? keywords.join(', ') : keywords,
    metadataBase,
    openGraph: {
      title: title || BUSINESS_INFO.name,
      description: description || BUSINESS_INFO.description,
      url: canonical || BASE_URL,
      siteName: BUSINESS_INFO.name,
      locale: DEFAULT_LOCALE,
      type: 'website',
      images: images.map(img => ({
        url: img.url.startsWith('http') ? img.url : `${img.url}`,
        width: img.width || 1200,
        height: img.height || 630,
        alt: img.alt
      }))
    },
    twitter: {
      card: 'summary_large_image',
      title: title || BUSINESS_INFO.name,
      description: description || BUSINESS_INFO.description,
      images: images.map(img => img.url.startsWith('http') ? img.url : `${BASE_URL}${img.url}`)
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
      ...robots
    },
    alternates: {
      canonical: canonical || BASE_URL,
      ...alternates
    },
    authors: [{ name: BUSINESS_INFO.name, url: `${BASE_URL}/about` }],
    creator: BUSINESS_INFO.name,
    publisher: BUSINESS_INFO.legalName || BUSINESS_INFO.name,
    formatDetection: {
      telephone: true,
      date: true,
      address: true,
      email: true,
    },
    other: {
      ...DEFAULT_META_TAGS,
      'schema-org': JSON.stringify(createBusinessSchema())
    }
  };
}

export function generateServiceMetadata(options: ServiceMetadataOptions): Metadata {
  const { service, city, isMainPage = false, ...rest } = options;
  const serviceInfo = typeof service === 'string' ? SERVICES[service] : service;

  if (!serviceInfo) {
    throw new Error(`Service ${service} not found`);
  }

  const title = city ?
    `${serviceInfo.name} ב${city.name} | שירות מקצועי 24/7 | ${BUSINESS_INFO.name}` :
    isMainPage ?
      `${serviceInfo.name} מקצועי | ${BUSINESS_INFO.name} - מומחים ב${serviceInfo.name}` :
      `${serviceInfo.name} | שירות מקצועי 24/7 | ${BUSINESS_INFO.name}`;

  const description = city ?
    `שירות ${serviceInfo.name} מקצועי ב${city.name} והסביבה. ${serviceInfo.description}` :
    serviceInfo.description;

  const keywords = [
    ...(city ? [
      `${serviceInfo.name} ${city.name}`,
      `${serviceInfo.name} ב${city.name}`,
      `שירות ${serviceInfo.name} ${city.name}`
    ] : []),
    ...serviceInfo.features,
    ...serviceInfo.benefits,
    ...(serviceInfo.equipment || [])
  ];

  const schema = createServiceSchema(serviceInfo, city);

  return generateMetadata({
    title,
    description,
    keywords,
    images: serviceInfo.images,
    canonical: city ?
      `${BASE_URL}/${serviceInfo.id}/service-areas/${city.nameInEnglish.toLowerCase()}` :
      `${BASE_URL}/${serviceInfo.id}`,
    ...rest,
    other: {
      'schema-org': JSON.stringify(schema)
    }
  });
}

export function generateCityMetadata(city: CityInfo, service?: ServiceInfo): Metadata {
  const title = service ?
    `${service.name} ב${city.name} | שירות מקצועי 24/7 | ${BUSINESS_INFO.name}` :
    `שירותי אינסטלציה ב${city.name} | ${BUSINESS_INFO.name}`;

  const description = service ?
    `שירות ${service.name} מקצועי ב${city.name} והסביבה. ${service.description}` :
    `שירותי אינסטלציה מקצועיים ב${city.name} והסביבה. ${BUSINESS_INFO.description}`;

  const keywords = [
    `אינסטלציה ${city.name}`,
    `אינסטלטור ${city.name}`,
    `שירותי אינסטלציה ${city.name}`,
    ...(service ? [
      `${service.name} ${city.name}`,
      `${service.name} ב${city.name}`,
      `שירות ${service.name} ${city.name}`
    ] : []),
    ...(city.neighborhoods || []).map(n => `אינסטלטור ב${n}`),
    ...(city.nearbyAreas || []).map(a => `אינסטלטור ב${a}`)
  ];

  const schema = service ?
    createServiceSchema(service, city) :
    createBusinessSchema({
      address: {
        '@type': 'PostalAddress',
        addressLocality: city.name,
        addressRegion: city.region,
        addressCountry: 'IL'
      },
      areaServed: {
        '@type': 'City',
        name: city.name,
        sameAs: `https://he.wikipedia.org/wiki/${city.nameInEnglish}`
      },
      geo: city.coordinates && {
        '@type': 'GeoCoordinates',
        ...city.coordinates
      }
    });

  return generateMetadata({
    title,
    description,
    keywords,
    canonical: service ?
      `${BASE_URL}/${service.id}/service-areas/${city.nameInEnglish.toLowerCase()}` :
      `${BASE_URL}/service-areas/${city.nameInEnglish.toLowerCase()}`,
    other: {
      'schema-org': JSON.stringify(schema)
    }
  });
} 