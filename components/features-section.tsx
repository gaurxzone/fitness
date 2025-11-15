import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, Activity, Target, TrendingUp, Shield, Bell } from "lucide-react"

const features = [
  {
    icon: Bot,
    title: "AI Coach",
    description:
      "Virtual assistant providing personalized training guidance and real-time feedback based on your performance data.",
    color: "text-primary",
  },
  {
    icon: Activity,
    title: "Real-Time Monitoring",
    description: "Track heart rate, calories burned, workout intensity, and posture with advanced sensor integration.",
    color: "text-secondary",
  },
  {
    icon: Target,
    title: "Personalized Recommendations",
    description: "Custom fitness and diet plans tailored to your goals, fitness level, and progress.",
    color: "text-chart-3",
  },
  {
    icon: TrendingUp,
    title: "Progress & History",
    description:
      "Interactive charts and comprehensive logs of your workouts, achievements, and improvements over time.",
    color: "text-chart-4",
  },
  {
    icon: Shield,
    title: "Injury Prevention",
    description: "Advanced algorithms detect irregular activity patterns and provide alerts to prevent overtraining.",
    color: "text-chart-5",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Receive notifications about workout reminders, recovery needs, and performance milestones.",
    color: "text-primary",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            Everything You Need to Excel
          </h2>
          <p className="text-pretty text-lg text-muted-foreground leading-relaxed">
            Powerful features designed to help you achieve your fitness goals faster and safer.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.title}
                className="group relative overflow-hidden border-border bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
              >
                <CardHeader>
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ${feature.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                </CardContent>
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
