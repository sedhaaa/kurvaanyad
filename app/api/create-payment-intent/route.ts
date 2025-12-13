// app/api/create-payment-intent/route.ts

import { NextResponse } from 'next/server';
import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  console.error("HIBA: Nincs beállítva a STRIPE_SECRET_KEY!");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export async function POST(req: Request) {
  try {
    const { amount } = await req.json();

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'eur',
      
      // --- A VÁLTOZÁS ITT VAN: ---
      // Az "automatic_payment_methods" helyett konkrétan megadjuk, mit kérünk.
      // A 'card' magában foglalja a Visa/MC-t ÉS az Apple Pay / Google Pay-t is!
      payment_method_types: ['card'], 
      
      // Ha esetleg Paypal is kellene később, akkor: ['card', 'paypal']
    });

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    console.error("Stripe API Hiba:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}