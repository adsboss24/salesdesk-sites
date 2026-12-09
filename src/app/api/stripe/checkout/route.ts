import Stripe from 'stripe';
import { NextResponse } from 'next/server';
import { stripe, STRIPE_PLANS } from '@/lib/stripe';
import { buildSalesDeskLineUrl } from '@/lib/line-url';

const DEFAULT_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sites.salesdesk-ai.com';
const ALLOWED_ORIGINS = new Set([
  DEFAULT_SITE_URL,
  'https://sites.salesdesk-ai.com',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolveSafeOrigin(candidateOrigin: string | null): string {
  if (candidateOrigin && ALLOWED_ORIGINS.has(candidateOrigin)) {
    return candidateOrigin;
  }
  return DEFAULT_SITE_URL;
}

async function createCheckoutSession(
  planId: string,
  origin: string,
  customerName?: string,
  customerEmail?: string
) {
  if (typeof planId !== 'string' || !Object.hasOwn(STRIPE_PLANS, planId)) {
    return { error: 'ไม่พบแพ็กเกจที่เลือก กรุณาตรวจสอบ planId อีกครั้ง', status: 400 };
  }
  const plan = STRIPE_PLANS[planId];

  if (customerEmail && !EMAIL_REGEX.test(customerEmail)) {
    return { error: 'รูปแบบอีเมลไม่ถูกต้อง', status: 400 };
  }

  if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.includes('placeholder')) {
    if (plan.paymentLinkUrl) {
      return {
        url: plan.paymentLinkUrl,
        sessionId: `plink_${plan.id}`,
        status: 200,
      };
    }
    return {
      url: buildSalesDeskLineUrl(
        `สนใจชำระเงินแพ็กเกจ ${plan.name} (${plan.price.toLocaleString()} บาท) ครับ`
      ),
      sessionId: `line_fallback_${plan.id}`,
      status: 200,
    };
  }

  const lineItem: Stripe.Checkout.SessionCreateParams.LineItem = {
    price_data: {
      currency: plan.currency,
      product_data: {
        name: plan.name,
        description: plan.description,
        images: [`${origin}/images/pricing/starter-monthly.jpg`],
      },
      unit_amount: plan.price * 100, // Satang (1 THB = 100 Satang)
      ...(plan.mode === 'subscription'
        ? {
            recurring: {
              interval: plan.interval || 'month',
            },
          }
        : {}),
    },
    quantity: 1,
  };

  const sessionConfig: Stripe.Checkout.SessionCreateParams = {
    line_items: [lineItem],
    mode: plan.mode,
    success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}&plan=${plan.id}`,
    cancel_url: `${origin}/payment/cancel?plan=${plan.id}`,
    metadata: {
      planId: plan.id,
      planName: plan.name,
      customerName: customerName ? customerName.slice(0, 120) : '',
    },
    allow_promotion_codes: true,
    ...(customerEmail ? { customer_email: customerEmail } : {}),
  };

  const session = await stripe.checkout.sessions.create({
    ...sessionConfig,
    payment_method_types: plan.mode === 'subscription' ? ['card'] : ['card', 'promptpay'],
  } as Stripe.Checkout.SessionCreateParams);
  return { url: session.url, sessionId: session.id, status: 200 };
}

export async function GET(request: Request) {
  try {
    const urlObj = new URL(request.url);
    const planId = urlObj.searchParams.get('plan') || urlObj.searchParams.get('planId') || 'starter';
    const customerName = urlObj.searchParams.get('name') || urlObj.searchParams.get('customerName') || undefined;
    const customerEmail = urlObj.searchParams.get('email') || urlObj.searchParams.get('customerEmail') || undefined;
    const origin = resolveSafeOrigin(urlObj.origin);

    const result = await createCheckoutSession(planId, origin, customerName?.trim(), customerEmail?.trim());
    if (result.url) {
      return NextResponse.redirect(result.url, 303);
    }

    return NextResponse.redirect(`${origin}/#pricing`, 302);
  } catch (err: unknown) {
    console.error('Stripe GET Checkout Error:', err);
    return NextResponse.redirect(`${DEFAULT_SITE_URL}/#pricing`, 302);
  }
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: 'รูปแบบข้อมูล JSON ไม่ถูกต้อง' }, { status: 400 });
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return NextResponse.json({ error: 'ข้อมูลคำขอไม่ถูกต้อง' }, { status: 400 });
  }

  const body = rawBody as Record<string, unknown>;
  const planId = typeof body.planId === 'string' ? body.planId : 'pro';
  const customerEmail = typeof body.customerEmail === 'string' ? body.customerEmail.trim() : undefined;
  const customerName = typeof body.customerName === 'string' ? body.customerName.trim() : undefined;
  const origin = resolveSafeOrigin(request.headers.get('origin'));

  try {
    const result = await createCheckoutSession(planId, origin, customerName, customerEmail);
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: result.status });
    }

    return NextResponse.json({
      url: result.url,
      sessionId: result.sessionId,
    });
  } catch (err: unknown) {
    console.error('Stripe Checkout Error:', err);
    return NextResponse.json(
      { error: 'เกิดข้อผิดพลาดในการสร้างเซสชันชำระเงิน กรุณาลองใหม่อีกครั้ง' },
      { status: 500 }
    );
  }
}
