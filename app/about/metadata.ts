import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'קצת עלינו - אשף האינסטלציה',
  description: 'הכירו את הצוות המקצועי של אשף האינסטלציה - המומחים שלכם לכל בעיות האינסטלציה',
  keywords: ['אשף האינסטלציה', 'אינסטלציה', 'שירותי אינסטלציה', 'אינסטלטור מקצועי', 'שירותי אינסטלציה בצפון'],
  openGraph: {
    title: 'קצת עלינו - אשף האינסטלציה',
    description: 'הכירו את הצוות המקצועי של אשף האינסטלציה - המומחים שלכם לכל בעיות האינסטלציה',
    url: 'https://ashaf-inst.co.il/about',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: 'https://ashaf-inst.co.il/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים',
      },
    ],
    locale: 'he_IL',
    type: 'website',
  },
  alternates: {
    canonical: 'https://ashaf-inst.co.il/about',
  },
  robots: {
    index: true,
    follow: true,
  },
}; 