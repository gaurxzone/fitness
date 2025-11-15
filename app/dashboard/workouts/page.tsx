"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Calendar, Clock, Flame } from "lucide-react"

export default function WorkoutsPage() {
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

  const workouts = [
    {
      id: 1,
      name: "Morning Run",
      type: "Cardio",
      date: "2025-09-30",
      duration: 30,
      calories: 280,
      distance: "5.2 km",
    },
    {
      id: 2,
      name: "Strength Training",
      type: "Strength",
      date: "2025-09-29",
      duration: 45,
      calories: 320,
      exercises: "8 exercises",
    },
    {
      id: 3,
      name: "Yoga Session",
      type: "Flexibility",
      date: "2025-09-28",
      duration: 60,
      calories: 180,
      intensity: "Moderate",
    },
    {
      id: 4,
      name: "Evening Cycling",
      type: "Cardio",
      date: "2025-09-27",
      duration: 40,
      calories: 350,
      distance: "12.5 km",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Workouts</h2>
            <p className="text-muted-foreground">Track and manage your fitness activities</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Log Workout
          </Button>
        </div>

        <div className="grid gap-4">
          {workouts.map((workout) => (
            <Card key={workout.id} className="hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{workout.name}</CardTitle>
                    <CardDescription>{workout.type}</CardDescription>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {workout.type}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Date</p>
                      <p className="text-sm font-medium">{workout.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Duration</p>
                      <p className="text-sm font-medium">{workout.duration} min</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Calories</p>
                      <p className="text-sm font-medium">{workout.calories}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div>
                      <p className="text-xs text-muted-foreground">Details</p>
                      <p className="text-sm font-medium">
                        {workout.distance || workout.exercises || workout.intensity}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
