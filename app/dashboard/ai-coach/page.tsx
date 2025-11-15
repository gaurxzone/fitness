"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Brain, Send, Sparkles, AlertTriangle, TrendingUp, Target } from "lucide-react"

export default function AICoachPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [message, setMessage] = useState("")
  const [chatHistory, setChatHistory] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    {
      role: "assistant",
      content:
        "Hello! I'm your AI fitness coach. I analyze your performance data to provide personalized guidance. How can I help you today?",
    },
  ])

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
    // Redirect non-elite users
    if (!isLoading && user && user.plan !== "elite") {
      router.push("/dashboard")
    }
  }, [user, isLoading, router])

  if (isLoading || !user || user.plan !== "elite") {
    return null
  }

  const handleSendMessage = () => {
    if (!message.trim()) return

    // Add user message
    const newHistory = [...chatHistory, { role: "user" as const, content: message }]
    setChatHistory(newHistory)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Based on your recent performance data, I recommend increasing your cardio intensity by 10% this week. Your heart rate recovery has improved significantly.",
        "Your workout consistency is excellent! To optimize results, consider adding 2 rest days per week to prevent overtraining.",
        "I've analyzed your form during strength training. Focus on slower, controlled movements to maximize muscle engagement and reduce injury risk.",
        "Your nutrition timing could be improved. Try consuming protein within 30 minutes post-workout for better recovery.",
      ]
      const randomResponse = responses[Math.floor(Math.random() * responses.length)]
      setChatHistory([...newHistory, { role: "assistant", content: randomResponse }])
    }, 1000)

    setMessage("")
  }

  const aiInsights = [
    {
      title: "Injury Risk Assessment",
      description: "Low risk detected. Your recovery metrics are optimal.",
      icon: AlertTriangle,
      status: "good",
      color: "text-green-500",
    },
    {
      title: "Performance Prediction",
      description: "Expected 8% improvement in endurance over next 4 weeks",
      icon: TrendingUp,
      status: "positive",
      color: "text-blue-500",
    },
    {
      title: "Goal Optimization",
      description: "Adjust weekly target to 6 workouts for faster progress",
      icon: Target,
      status: "suggestion",
      color: "text-primary",
    },
  ]

  const workoutPlan = [
    {
      day: "Monday",
      workout: "High-Intensity Interval Training",
      duration: "45 min",
      focus: "Cardio endurance",
      aiNote: "Optimal day based on your recovery pattern",
    },
    {
      day: "Tuesday",
      workout: "Upper Body Strength",
      duration: "50 min",
      focus: "Muscle building",
      aiNote: "Increased weight recommended",
    },
    {
      day: "Wednesday",
      workout: "Active Recovery - Yoga",
      duration: "30 min",
      focus: "Flexibility",
      aiNote: "Essential for injury prevention",
    },
    {
      day: "Thursday",
      workout: "Lower Body Strength",
      duration: "50 min",
      focus: "Power development",
      aiNote: "Focus on form over weight",
    },
    {
      day: "Friday",
      workout: "Cardio - Running",
      duration: "40 min",
      focus: "Endurance",
      aiNote: "Maintain heart rate zone 3",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Brain className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">AI Fitness Coach</h2>
            <p className="text-muted-foreground">Personalized guidance powered by advanced AI</p>
          </div>
        </div>

        {/* AI Insights */}
        <div className="grid gap-4 md:grid-cols-3">
          {aiInsights.map((insight) => (
            <Card key={insight.title} className="border-primary/20">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{insight.title}</CardTitle>
                <insight.icon className={`h-4 w-4 ${insight.color}`} />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{insight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* AI Chat Interface */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Chat with Your AI Coach
              </CardTitle>
              <CardDescription>Ask questions about your training, nutrition, or recovery</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Chat Messages */}
                <div className="h-[400px] space-y-4 overflow-y-auto rounded-lg border border-border p-4">
                  {chatHistory.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                        }`}
                      >
                        <p className="text-sm">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask your AI coach..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button onClick={handleSendMessage} size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI-Generated Workout Plan */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" />
                AI-Optimized Weekly Plan
              </CardTitle>
              <CardDescription>Personalized schedule based on your goals and recovery data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {workoutPlan.map((plan) => (
                  <div
                    key={plan.day}
                    className="rounded-lg border border-border p-4 hover:border-primary/50 transition-colors"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <h4 className="font-semibold">{plan.day}</h4>
                      <span className="text-xs text-muted-foreground">{plan.duration}</span>
                    </div>
                    <p className="text-sm font-medium text-primary">{plan.workout}</p>
                    <p className="text-xs text-muted-foreground mb-2">Focus: {plan.focus}</p>
                    <div className="flex items-start gap-2 rounded bg-primary/5 p-2">
                      <Sparkles className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-muted-foreground">{plan.aiNote}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Injury Prevention */}
        <Card>
          <CardHeader>
            <CardTitle>Injury Prevention Insights</CardTitle>
            <CardDescription>AI-powered analysis to keep you training safely</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-border p-4">
                <h4 className="mb-2 font-medium">Movement Pattern Analysis</h4>
                <p className="mb-3 text-sm text-muted-foreground">
                  Your squat depth has improved by 15%. Continue focusing on hip mobility exercises.
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-muted">
                    <div className="h-2 w-[85%] rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-medium">85%</span>
                </div>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h4 className="mb-2 font-medium">Recovery Status</h4>
                <p className="mb-3 text-sm text-muted-foreground">
                  Excellent recovery detected. Your body is ready for high-intensity training.
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-muted">
                    <div className="h-2 w-[92%] rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-medium">92%</span>
                </div>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h4 className="mb-2 font-medium">Muscle Imbalance Check</h4>
                <p className="mb-3 text-sm text-muted-foreground">
                  Minor imbalance detected in shoulder strength. Add unilateral exercises.
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-muted">
                    <div className="h-2 w-[78%] rounded-full bg-yellow-500" />
                  </div>
                  <span className="text-xs font-medium">78%</span>
                </div>
              </div>
              <div className="rounded-lg border border-border p-4">
                <h4 className="mb-2 font-medium">Overtraining Risk</h4>
                <p className="mb-3 text-sm text-muted-foreground">
                  Low risk. Your training volume is well-balanced with adequate recovery.
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 rounded-full bg-muted">
                    <div className="h-2 w-[18%] rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-medium">18%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
