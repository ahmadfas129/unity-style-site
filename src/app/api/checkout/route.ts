import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

const PLAN_CONFIG = {
  Plus: {
    amount: 39900, // $399.00
    productName: 'Unity-style Plus plan (year per seat)',
  },
  Pro: {
    amount: 180000, // $1,800.00
    productName: 'Unity-style Pro plan (year per seat)',
  },
} as const

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}))
    const { plan } = body as { plan?: keyof typeof PLAN_CONFIG }

    if (!plan || !(plan in PLAN_CONFIG)) {
      return NextResponse.json({ error: 'Invalid plan selected' }, { status: 400 })
    }

    const config = PLAN_CONFIG[plan]

    const origin =
      request.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: config.productName,
            },
            unit_amount: config.amount,
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/pricing?status=success&plan=${encodeURIComponent(plan)}`,
      cancel_url: `${origin}/pricing?status=cancelled`,
    })

    if (!session.url) {
      return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 })
    }

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error('Stripe checkout error', error)
    return NextResponse.json({ error: 'Unable to start checkout' }, { status: 500 })
  }
}
