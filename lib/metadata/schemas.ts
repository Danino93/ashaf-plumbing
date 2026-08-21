import { BUSINESS_INFO, BASE_URL } from './constants';
import { ServiceInfo, CityInfo, SchemaOrgService } from './types';

export function createBusinessSchema(additionalData = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS_INFO.name,
    legalName: BUSINESS_INFO.legalName,
    image: BUSINESS_INFO.images[0].url,
    '@id': BASE_URL,
    url: BASE_URL,
    telephone: BUSINESS_INFO.telephone,
    email: BUSINESS_INFO.email,
    address: {
      '@type': 'PostalAddress',
      ...BUSINESS_INFO.address
    },
    geo: BUSINESS_INFO.geo && {
      '@type': 'GeoCoordinates',
      ...BUSINESS_INFO.geo
    },
    areaServed: BUSINESS_INFO.areaServed,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      ...BUSINESS_INFO.openingHours
    },
    priceRange: BUSINESS_INFO.priceRange,
    description: BUSINESS_INFO.description,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.87',
      reviewCount: '780',
      bestRating: '5',
      worstRating: '1'
    },
    sameAs: [
      BUSINESS_INFO.socialMedia.facebook,
      BUSINESS_INFO.socialMedia.instagram
    ],
    ...additionalData
  };
}

export function createPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://ashaf-d.com/#expert',
    name: 'אלירן דנינו',
    jobTitle: 'מומחה אינסטלציה ואיתור נזילות',
    description: 'מומחה אינסטלציה ואיתור נזילות עם 20+ שנות ניסיון, מוסמך ומורשה על ידי מדינת ישראל',
    url: 'https://ashaf-d.com/about',
    worksFor: {
      '@type': 'LocalBusiness',
      '@id': 'https://ashaf-d.com/#organization',
      name: 'אשף האינסטלציה',
    },
    knowsAbout: [
      'איתור נזילות',
      'אינסטלציה',
      'מצלמה תרמית',
      'גילוי נזילות',
      'תיקון צנרת',
      'דוד שמש',
    ],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'רישיון אינסטלציה ממשלתי',
    },
    sameAs: [
      'https://www.facebook.com/ashaf.danino',
      'https://www.instagram.com/ashaf.danino',
    ],
  };
}

export function createServiceSchema(service: ServiceInfo, city?: CityInfo) {
  const today = new Date().toISOString().split('T')[0];
  const schema: SchemaOrgService = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: city ? `${service.name} ב${city.name}` : service.name,
    description: city ? 
      `שירות ${service.name} מקצועי ב${city.name} והסביבה. ${service.description}` : 
      service.description,
    provider: createBusinessSchema(city ? {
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
    } : {}),
    datePublished: '2024-01-01',
    dateModified: today,
    author: { '@id': 'https://ashaf-d.com/#expert' },
    areaServed: city ? city.name : 'IL',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `שירותי ${service.name}`,
      itemListElement: service.features.map(feature => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: feature,
          description: `שירות מקצועי ל${feature.toLowerCase()}`,
          areaServed: city ? {
            '@type': 'City',
            name: city.name
          } : {
            '@type': 'Country',
            name: 'ישראל'
          }
        }
      }))
    }
  };

  if (service.priceRange) {
    schema.priceRange = service.priceRange;
  }

  return schema;
}

export function createReviewSchema(review: {
  author: string;
  rating: number;
  text: string;
  date?: string;
}) {
  return {
    '@type': 'Review',
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating.toString(),
      bestRating: '5'
    },
    author: {
      '@type': 'Person',
      name: review.author
    },
    reviewBody: review.text,
    datePublished: review.date
  };
}

export function createAggregateRatingSchema(data: {
  ratingValue: number;
  reviewCount: number;
  bestRating?: number;
  worstRating?: number;
}) {
  return {
    '@type': 'AggregateRating',
    ratingValue: data.ratingValue.toString(),
    reviewCount: data.reviewCount.toString(),
    bestRating: (data.bestRating || 5).toString(),
    worstRating: (data.worstRating || 1).toString()
  };
} 