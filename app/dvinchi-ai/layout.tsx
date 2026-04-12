import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DvinChi-AI | סורק נזילות חכם | אבחון חינמי בשניות',
  description: 'צלמו את הרטיבות, העלו תמונה וקבלו אבחון AI מיידי. DvinChi-AI — טכנולוגיה ייחודית שמזהה נזילות סמויות לפני שהן הופכות לנזק יקר.',
  alternates: {
    canonical: 'https://ashaf-d.com/dvinchi-ai',
  },
  openGraph: {
    title: 'DvinChi-AI | סורק נזילות חכם חינמי',
    description: 'העלו תמונה של הרטיבות ו-DvinChi-AI יאבחן את הבעיה תוך שניות. שירות חינמי לחלוטין.',
    url: 'https://ashaf-d.com/dvinchi-ai',
    type: 'website',
    locale: 'he_IL',
    images: [
      {
        url: 'https://ashaf-d.com/images/leak-detection-about.jpg',
        width: 1200,
        height: 630,
        alt: 'DvinChi-AI — סורק נזילות חכם מבוסס AI',
      },
    ],
  },
};

export default function DvinchiAiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
