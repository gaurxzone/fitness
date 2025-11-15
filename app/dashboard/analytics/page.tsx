"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Activity, Heart, Flame, Target } from "lucide-react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function AnalyticsPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
    // Redirect free users
    if (!isLoading && user && user.plan === "free") {
      router.push("/dashboard")
    }
  }, [user, isLoading, router])

  if (isLoading || !user || user.plan === "free") {
    return null
  }

  // Mock data for charts
  const weeklyData = [
    { day: "Mon", calories: 320, duration: 45, heartRate: 142 },
    { day: "Tue", calories: 280, duration: 35, heartRate: 138 },
    { day: "Wed", calories: 450, duration: 60, heartRate: 155 },
    { day: "Thu", calories: 0, duration: 0, heartRate: 0 },
    { day: "Fri", calories: 380, duration: 50, heartRate: 148 },
    { day: "Sat", calories: 520, duration: 75, heartRate: 162 },
    { day: "Sun", calories: 290, duration: 40, heartRate: 135 },
  ]

  const monthlyProgress = [
    { week: "Week 1", workouts: 4, avgDuration: 42 },
    { week: "Week 2", workouts: 5, avgDuration: 48 },
    { week: "Week 3", workouts: 3, avgDuration: 38 },
    { week: "Week 4", workouts: 6, avgDuration: 52 },
  ]

  const metrics = [
    {
      title: "Avg Heart Rate",
      value: "145 bpm",
      change: "+3%",
      trend: "up",
      icon: Heart,
      color: "text-red-500",
    },
    {
      title: "Calories/Week",
      value: "2,240",
      change: "+12%",
      trend: "up",
      icon: Flame,
      color: "text-orange-500",
    },
    {
      title: "Workout Frequency",
      value: "5.2/week",
      change: "+0.8",
      trend: "up",
      icon: Activity,
      color: "text-blue-500",
    },
    {
      title: "Goal Progress",
      value: "78%",
      change: "+15%",
      trend: "up",
      icon: Target,
      color: "text-green-500",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">Advanced Analytics</h2>
          <p className="text-muted-foreground">Detailed insights into your performance and progress</p>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <Card key={metric.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
                <metric.icon className={`h-4 w-4 ${metric.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <div className="flex items-center gap-1 text-xs">
                  {metric.trend === "up" ? (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-500" />
                  )}
                  <span className={metric.trend === "up" ? "text-green-500" : "text-red-500"}>{metric.change}</span>
                  <span className="text-muted-foreground">vs last period</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Weekly Activity Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Calories burned and workout duration over the past week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="calories" stroke="hsl(var(--primary))" strokeWidth={2} />
                <Line type="monotone" dataKey="duration" stroke="hsl(var(--accent))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Progress</CardTitle>
            <CardDescription>Workout frequency and average duration by week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyProgress}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="week" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="workouts" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                <Bar dataKey="avgDuration" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Performance Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Insights</CardTitle>
            <CardDescription>Key observations from your recent activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                <TrendingUp className="h-5 w-5 text-green-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Consistent Improvement</h4>
                  <p className="text-sm text-muted-foreground">
                    Your average workout duration has increased by 18% over the past month
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                <Heart className="h-5 w-5 text-red-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Heart Rate Zone Optimization</h4>
                  <p className="text-sm text-muted-foreground">
                    You're spending 65% of your cardio time in the optimal fat-burning zone
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                <Target className="h-5 w-5 text-blue-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Goal Achievement</h4>
                  <p className="text-sm text-muted-foreground">
                    You're on track to exceed your monthly calorie burn goal by 12%
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
