export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
}

export const AUTHORS: Author[] = [
  {
    slug: 'salesdesk-ai-team',
    name: 'ทีมสถาปัตยกรรม SalesDesk AI',
    role: 'Chief SEO & Conversion Architect',
    bio: 'ทีมออกแบบและพัฒนาเซลเพจของ SalesDesk Sites ดูแลงานด้านสถาปัตยกรรมเว็บความเร็วสูง โครงสร้างข้อมูล Schema, Conversion Tracking และการวางโครงสร้างเนื้อหาเพื่อการค้นหา บทความในคลังความรู้เขียนจากงานที่ทีมลงมือทำจริงในโปรเจกต์ลูกค้า',
    expertise: ['Technical SEO', 'Conversion Tracking', 'เซลเพจปิดการขาย', 'Core Web Vitals'],
  },
];

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find((author) => author.slug === slug);
}

export function getAuthorByName(name: string): Author | undefined {
  return AUTHORS.find((author) => author.name === name);
}
