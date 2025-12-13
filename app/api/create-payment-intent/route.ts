// app/api/create-payment-intent/route.ts

import { NextResponse } from 'next/server';
import Stripe from 'stripe';

export async function POST(req: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error("HIBA: Nincs beállítva a STRIPE_SECRET_KEY a környezeti változókban!");
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
      // JAVÍTÁS: Kivettem az apiVersion-t, így a telepített csomag alapértelmezését használja.
      // Ez megszünteti a TypeScript hibát.
      apiVersion: null as any, 
      typescript: true,
    });

    const { amount } = await req.json();

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'eur',
      payment_method_types: ['card'], 
    });

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    console.error("Stripe API Hiba:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}