import Stripe from 'stripe';
import clientPromise from "@/lib/mongodb";
import { headers } from 'next/headers';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
    const body = await req.text();
    const headerPayload = await headers(); 
    const signature = headerPayload.get('stripe-signature');

    let event; // Defined in the outer scope so it's accessible everywhere

    try {
        // This line assigns the Stripe event to our variable
        event = stripe.webhooks.constructEvent(
            body, 
            signature, 
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch (err) {
        console.error("Webhook signature verification failed:", err.message);
        return new Response(`Webhook Error: ${err.message}`, { status: 400 });
    }

    // Now 'event' is guaranteed to be defined if we reach this point
    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;
        const client = await clientPromise;
        const db = client.db();

        // Extract metadata we sent from the checkout route
        const { creatorUsername, tierTitle, supporterId } = session.metadata;

        console.log(`Processing ${tierTitle} for ${session.customer_details.email}`);

        // USE UPDATEONE: This replaces any existing "Gold" with "Silver" 
        // if they switch tiers, instead of creating a second document.
        await db.collection("subscriptions").updateOne(
            { 
                supporterEmail: session.customer_details.email, 
                creatorUsername: creatorUsername 
            },
            { 
                $set: { 
                    tierTitle: tierTitle, 
                    status: "active", 
                    updatedAt: new Date(),
                    // Optional: include supporterId if you use it for queries
                    supporterId: supporterId 
                },
                $setOnInsert: { createdAt: new Date() }
            },
            { upsert: true }
        );
    }

    return new Response('Success', { status: 200 });
}