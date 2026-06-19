import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export default function PricingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-2">Planos</h1>
        <p className="text-muted-foreground text-center mb-8">
          Seu trial expirou. Assine para continuar.
        </p>
        <Card>
          <CardHeader>
            <CardTitle>Plano PRO</CardTitle>
            <CardDescription>Acesso completo a todas as funcionalidades</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold mb-4">
              R$ --<span className="text-base font-normal text-muted-foreground">/mês</span>
            </p>
            <Link href="/settings/billing" className={cn(buttonVariants(), "w-full text-center")}>
              Assinar agora
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
