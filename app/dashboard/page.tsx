"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, TrendingUp, Target, Clock, Award, Zap } from "lucide-react"

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return null
  }

  const isPro = user.plan === "pro" || user.plan === "elite"
  const isElite = user.plan === "elite"

  const stats = [
    {
      title: "Total Workouts",
      value: "12",
      description: "This month",
      icon: Activity,
      trend: "+3 from last month",
    },
    {
      title: "Active Minutes",
      value: "480",
      description: "This week",
      icon: Clock,
      trend: "+45 from last week",
    },
    {
      title: "Calories Burned",
      value: "2,340",
      description: "This week",
      icon: TrendingUp,
      trend: "+180 from last week",
    },
    {
      title: "Goals Completed",
      value: "3/5",
      description: "This month",
      icon: Target,
      trend: "2 remaining",
    },
  ]

  const proStats = [
    {
      title: "Performance Score",
      value: "87",
      description: "Out of 100",
      icon: Award,
      trend: "+5 from last week",
    },
    {
      title: "Recovery Rate",
      value: "92%",
      description: "Optimal",
      icon: Zap,
      trend: "Excellent condition",
    },
  ]

  const recentWorkouts = [
    { name: "Morning Run", date: "Today", duration: "30 min", calories: 280 },
    { name: "Strength Training", date: "Yesterday", duration: "45 min", calories: 320 },
    { name: "Yoga Session", date: "2 days ago", duration: "60 min", calories: 180 },
  ]

  const recommendations = [
    {
      title: "Increase Cardio Intensity",
      description: "Your heart rate data suggests you can push harder during cardio sessions",
      priority: "high",
    },
    {
      title: "Add Rest Day",
      description: "Consider taking a rest day this week to optimize recovery",
      priority: "medium",
    },
    {
      title: "Hydration Reminder",
      description: "Increase water intake before and after workouts",
      priority: "low",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
                <p className="mt-1 text-xs text-primary">{stat.trend}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {isPro && (
          <div className="grid gap-4 md:grid-cols-2">
            {proStats.map((stat) => (
              <Card key={stat.title} className="border-primary/20">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <stat.icon className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                  <p className="mt-1 text-xs text-primary">{stat.trend}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {isPro && (
          <Card>
            <CardHeader>
              <CardTitle>Personalized Recommendations</CardTitle>
              <CardDescription>AI-powered insights based on your performance data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-lg border border-border p-3 hover:border-primary/50 transition-colors"
                  >
                    <div
                      className={`mt-0.5 h-2 w-2 rounded-full ${
                        rec.priority === "high"
                          ? "bg-accent"
                          : rec.priority === "medium"
                            ? "bg-primary"
                            : "bg-muted-foreground"
                      }`}
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{rec.title}</h4>
                      <p className="text-xs text-muted-foreground">{rec.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Workouts */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Workouts</CardTitle>
            <CardDescription>Your latest fitness activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentWorkouts.map((workout, index) => (
                <div key={index} className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div>
                    <h4 className="font-medium">{workout.name}</h4>
                    <p className="text-sm text-muted-foreground">{workout.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{workout.duration}</p>
                    <p className="text-sm text-muted-foreground">{workout.calories} cal</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {!isPro && (
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="text-base">Free Plan Features</CardTitle>
              <CardDescription>You're currently on the Free plan with basic tracking features</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Basic workout tracking
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Manual activity logging
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                  <span className="text-muted-foreground">Advanced analytics (Pro)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                  <span className="text-muted-foreground">AI coaching (Elite)</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
