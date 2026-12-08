import React from 'react';
import SupperSurfaceClient from './SupperSurfaceClient';

export default function SupperSurfacePage() {
  const siteUrl = 'https://sites.salesdesk-ai.com';
  const pageUrl = `${siteUrl}/supper-surface`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${pageUrl}#organization`,
    name: 'Supper Surface by Fameline Group',
    url: pageUrl,
    image: `${siteUrl}/images/suppersurface/hero-cinematic.jpg`,
    description:
      'ศูนย์รวมนวัตกรรมวัสดุปิดผิวสถาปัตยกรรมระดับไฮเอนด์ หินวีเนียร์ MCM ดัดโค้งได้ ไม้เทียม WPC ฝ้าอลูมิเนียม 85C/85F คอมโพสิต DECO & ALTEX และแผ่นผนัง NICHIHA ญี่ปุ่น',
    telephone: '+66863428489',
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
      <SupperSurfaceClient />
    </>
  );
}
