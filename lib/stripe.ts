import Stripe from "stripe"

// Lazy init — evita crash no build quando a env var não está configurada
let _stripe: Stripe | null = null

export const stripe = new Proxy({} as Stripe, {
  get(_, prop) {
    if (!_stripe) {
      _stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
        apiVersion: "2026-02-25.clover" as any,
      })
    }
    return (_stripe as any)[prop]
  },
})

export async function createCheckoutSession({
  userId,
  userEmail,
  priceId,
  customerId,
}: {
  userId: string
  userEmail: string
  priceId: string
  customerId?: string | null
}) {
  return stripe.checkout.sessions.create({
    customer: customerId ?? undefined,
    customer_email: customerId ? undefined : userEmail,
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    // Sem trial_period_days — upgrade imediato durante trial
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings/billing?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings/billing`,
    metadata: { userId },
  })
}

export async function createCustomerPortalSession(customerId: string) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings/billing`,
  })
}
