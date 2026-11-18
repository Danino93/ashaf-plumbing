"use client";

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/app/components/Header';

const Footer = dynamic(() => import('@/app/components/Footer'), { loading: () => null });

// עטיפה עם תפריט האתר וכותרת תחתונה לעמודים שנבנו כקומפוננטת שרת בלי layout
// (עמודי הריכוז: אזורי שירות ובעיות נפוצות). התוכן עצמו נשאר מרונדר בשרת.
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Header isScrolled={isScrolled} />
      <div className="pt-20">{children}</div>
      <Footer />
    </>
  );
}
