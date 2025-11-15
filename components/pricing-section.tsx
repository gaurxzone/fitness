import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for getting started with basic tracking",
    features: [
      "Basic dashboard",
      "Limited workout tracking",
      "Basic progress charts",
      "Community access",
      "Mobile app access",
    ],
    cta: "Start Free",
    href: "/signup?plan=free",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    description: "For fitness enthusiasts who want more insights",
    features: [
      "Advanced dashboard",
      "Unlimited workout tracking",
      "Personalized insights",
      "Progress analytics",
      "Custom diet plans",
      "Priority support",
      "Export data",
    ],
    cta: "Start Pro Trial",
    href: "/signup?plan=pro",
    popular: true,
  },
  {
    name: "Elite",
    price: "$79",
    description: "Complete solution for serious athletes",
    features: [
      "Everything in Pro",
      "AI coaching & guidance",
      "Real-time monitoring",
      "Injury prevention alerts",
      "Performance optimization",
      "Video analysis",
      "Dedicated coach support",
      "API access",
    ],
    cta: "Start Elite Trial",
    href: "/signup?plan=elite",
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            Choose Your Plan
          </h2>
          <p className="text-pretty text-lg text-muted-foreground leading-relaxed">
            Start free and upgrade as you grow. All plans include a 14-day trial.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative flex flex-col ${
                plan.popular ? "border-primary shadow-lg shadow-primary/20 scale-105" : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                </div>
              )}

              <CardHeader className="pb-8">
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-base">{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className={`w-full ${plan.popular ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}`}
                  variant={plan.popular ? "default" : "outline"}
                  size="lg"
                  asChild
                >
                  <Link href={plan.href}>{plan.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
