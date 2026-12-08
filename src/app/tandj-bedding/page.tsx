import React from 'react';
import TandjBeddingClient from './TandjBeddingClient';

export default function TandjBeddingPage() {
  const siteUrl = 'https://sites.salesdesk-ai.com';
  const pageUrl = `${siteUrl}/tandj-bedding`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    '@id': `${pageUrl}#store`,
    name: 'T&J Bedding — Success Laundry & Hotel Supply',
    url: pageUrl,
    image: `${siteUrl}/images/tandj/hero-hotel-suite.jpg`,
    description:
      'โรงงานผลิตและจำหน่ายชุดเครื่องนอน ผ้าปูที่นอน ปลอกนวม ท็อปเปอร์ และผ้าขนหนูเกรดโรงแรม พร้อมบริการให้เช่าชุดเครื่องนอนโรงแรม 0 CAPEX',
    telephone: '+66864614614',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'TH',
    },
    areaServed: 'TH',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TandjBeddingClient />
    </>
  );
}
