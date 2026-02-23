import Stripe from 'stripe';
import { NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  try {
    const { tier, creatorUsername, supporterId } = await req.json();
    console.log("DEBUG: Checkout initiated for tier:", tier.title, "Price:", tier.price);
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription', // Use 'subscription' for recurring, 'payment' for one-time
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: tier.title,
              description: tier.description,
            },
            unit_amount: Math.round(tier.price * 100), // Converts $5 to 500 cents
            recurring: { interval: 'month' },
          },
          quantity: 1,
        },
      ],
      // Use metadata to "remember" who is paying whom
      metadata: {
        creatorUsername,
        supporterId,
        tierTitle: tier.title
      },
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/${creatorUsername}?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/${creatorUsername}`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}