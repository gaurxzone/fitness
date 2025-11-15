"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Activity, LayoutDashboard, TrendingUp, Settings, Crown, BarChart3, Brain } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const baseNavigation = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Workouts", href: "/dashboard/workouts", icon: TrendingUp },
  ]

  const proNavigation = [{ name: "Analytics", href: "/dashboard/analytics", icon: BarChart3, requiresPro: true }]

  const eliteNavigation = [{ name: "AI Coach", href: "/dashboard/ai-coach", icon: Brain, requiresElite: true }]

  const settingsNavigation = [{ name: "Settings", href: "/dashboard/settings", icon: Settings }]

  const navigation = [
    ...baseNavigation,
    ...(user?.plan === "pro" || user?.plan === "elite" ? proNavigation : []),
    ...(user?.plan === "elite" ? eliteNavigation : []),
    ...settingsNavigation,
  ]

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card">
        <div className="flex h-16 items-center gap-2 border-b border-border px-6">
          <Activity className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">AthletiQ</span>
        </div>

        <nav className="space-y-1 p-4">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>

        {user?.plan === "free" && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Crown className="h-5 w-5 text-primary" />
                <span className="font-semibold text-sm">Upgrade to Pro</span>
              </div>
              <p className="mb-3 text-xs text-muted-foreground">
                Unlock advanced analytics and personalized recommendations
              </p>
              <Button size="sm" className="w-full" asChild>
                <Link href="/#pricing">Upgrade Now</Link>
              </Button>
            </div>
          </div>
        )}

        {user?.plan === "pro" && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="rounded-lg border border-accent/20 bg-accent/5 p-4">
              <div className="mb-2 flex items-center gap-2">
                <Brain className="h-5 w-5 text-accent" />
                <span className="font-semibold text-sm">Upgrade to Elite</span>
              </div>
              <p className="mb-3 text-xs text-muted-foreground">Get AI-powered coaching and injury prevention</p>
              <Button size="sm" className="w-full bg-transparent" variant="outline" asChild>
                <Link href="/#pricing">Upgrade Now</Link>
              </Button>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="ml-64 flex-1">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-lg">
          <div>
            <h1 className="text-lg font-semibold">Welcome back, {user?.name || "User"}</h1>
            <p className="text-sm text-muted-foreground capitalize">{user?.plan || "Free"} Plan</p>
          </div>
          <Button variant="outline" onClick={logout}>
            Logout
          </Button>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
