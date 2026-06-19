import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { isSubscribed, isTrialActive, daysLeftInTrial } from "@/lib/subscription"
import { createCheckoutSession, createCustomerPortalSession } from "@/lib/stripe"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string }>
}) {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await db.user.findUnique({ where: { id: session.user.id } })
  if (!user) redirect("/login")

  const params = await searchParams
  const success = params.success === "true"

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Faturamento</h1>

      {success && (
        <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          Assinatura ativada com sucesso!
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Seu plano</CardTitle>
          <CardDescription>
            {isSubscribed(user) && "Plano PRO ativo"}
            {isTrialActive(user) && `Trial — ${daysLeftInTrial(user)} dias restantes`}
            {!isSubscribed(user) && !isTrialActive(user) && "Plano gratuito"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isSubscribed(user) && user.stripeCustomerId ? (
            <form
              action={async () => {
                "use server"
                const portalSession = await createCustomerPortalSession(user.stripeCustomerId!)
                redirect(portalSession.url)
              }}
            >
              <Button type="submit">Gerenciar assinatura</Button>
            </form>
          ) : (
            <form
              action={async () => {
                "use server"
                const checkoutSession = await createCheckoutSession({
                  userId: user.id,
                  userEmail: user.email,
                  priceId: process.env.STRIPE_PRICE_ID_PRO!,
                  customerId: user.stripeCustomerId,
                })
                redirect(checkoutSession.url!)
              }}
            >
              <Button type="submit">Assinar plano PRO</Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
