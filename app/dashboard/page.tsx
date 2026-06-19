import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { hasAccess, daysLeftInTrial, isTrialActive } from "@/lib/subscription"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) redirect("/login")

  const user = await db.user.findUnique({ where: { id: session.user.id } })
  if (!user) redirect("/login")

  if (!hasAccess(user)) redirect("/pricing")

  return (
    <div className="p-8">
      {isTrialActive(user) && (
        <div className="mb-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800">
          Você tem <strong>{daysLeftInTrial(user)} dias</strong> restantes no trial.{" "}
          <a href="/settings/billing" className="underline font-medium">
            Fazer upgrade
          </a>
        </div>
      )}
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground mt-1">Bem-vinda, {user.name ?? user.email}!</p>
    </div>
  )
}
