import { buildSalesDeskLineUrl, SALESDESK_LINE_ID } from '@/lib/line-url';

/**
 * Single source of truth for the contact / legal block.
 *
 * NOTE: the values below are the ones already published on the site, moved here
 * so they are edited in one place. `registrationNumber` is set to null on purpose:
 * the previously published number (0105567012345) read as a placeholder, and a site
 * that takes card payments must not show an unverifiable company registration number.
 * Set it to the real ทะเบียนนิติบุคคล when you have it, and the line renders again.
 */
export const COMPANY = {
  registrationNumber: null as string | null,
  headquarters: 'อาคาร SalesDesk AI Headquarters (สาขาหลัก) อำเภอเมืองศรีสะเกษ จังหวัดศรีสะเกษ 33000',
  studio: 'อาคาร SalesDesk AI Tower ชั้น 18 เลขที่ 88/1 ถนนรัชดาภิเษก แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400',
  phoneDisplay: '081-772-6444',
  phoneHref: 'tel:0817726444',
  email: 'support@salesdesk-ai.com',
  lineId: SALESDESK_LINE_ID,
  lineHref: buildSalesDeskLineUrl('สนใจบริการสร้างเว็บไซต์เซลเพจครับ'),
  facebookUrl: 'https://www.facebook.com/salesdeskai/',
  facebookName: 'SalesDesk AI',
  tiktokUrl: 'https://www.tiktok.com/@salesdeskai',
  tiktokHandle: '@salesdeskai',
  hours: 'ทุกวัน 24 ชั่วโมง (AI & ทีมวิศวกรผู้เชี่ยวชาญ)',
};
