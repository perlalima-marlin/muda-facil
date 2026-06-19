import type { Plan } from "@prisma/client"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      plan: Plan
      trialEndsAt: Date | null
      stripeCurrentPeriodEnd: Date | null
    } & DefaultSession["user"]
  }
}
