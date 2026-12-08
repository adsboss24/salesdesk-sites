import React from 'react';
import Ambulance24hrClient from './Ambulance24hrClient';

export default function Ambulance24hrPage() {
  const siteUrl = 'https://sites.salesdesk-ai.com';
  const pageUrl = `${siteUrl}/ambulance-24hr`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EmergencyService',
    '@id': `${pageUrl}#service`,
    name: '24HR Ambulance Service Center',
    url: pageUrl,
    image: `${siteUrl}/images/ambulance/ambulance-hero-bright.jpg`,
    description:
      'บริการรถพยาบาลเอกชนฉุกเฉิน 24 ชั่วโมง รับ-ส่งผู้ป่วยทั่วประเทศไทย มาตรฐานสากล พร้อมทีมแพทย์ พยาบาลวิชาชีพ และอุปกรณ์ช่วยชีวิตครบครัน',
    telephone: '+66887899832',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'TH',
    },
    openingHours: 'Mo-Su 00:00-23:59',
    areaServed: 'TH',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Ambulance24hrClient />
    </>
  );
}
