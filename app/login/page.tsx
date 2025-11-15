"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Loader2, Crown, Zap, User } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      await login(email, password)
      router.push("/dashboard")
    } catch (err) {
      setError("Invalid email or password")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDemoLogin = async (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail)
    setPassword(demoPassword)
    setError("")
    setIsLoading(true)

    try {
      await login(demoEmail, demoPassword)
      router.push("/dashboard")
    } catch (err) {
      setError("Demo login failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-4xl">
        <div className="mb-8 flex flex-col items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Activity className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold tracking-tight">AthletiQ</span>
          </Link>
          <p className="text-center text-sm text-muted-foreground">Welcome back! Sign in to your account</p>
        </div>

        <div className="mb-6">
          <h3 className="mb-4 text-center text-sm font-medium text-muted-foreground">Quick Demo Access</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-border/50 bg-card/50 transition-all hover:border-primary/50 hover:bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <CardTitle className="text-base">Free Plan</CardTitle>
                </div>
                <CardDescription className="text-xs">Basic tracking features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 pb-3">
                <div className="rounded-md bg-muted/50 p-2 font-mono text-xs">
                  <div className="text-muted-foreground">Email:</div>
                  <div className="text-foreground">free@demo.com</div>
                </div>
                <div className="rounded-md bg-muted/50 p-2 font-mono text-xs">
                  <div className="text-muted-foreground">Password:</div>
                  <div className="text-foreground">demo123</div>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent"
                  onClick={() => handleDemoLogin("free@demo.com", "demo123")}
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Login as Free"}
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-primary/50 bg-card/50 transition-all hover:border-primary hover:bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">Pro Plan</CardTitle>
                </div>
                <CardDescription className="text-xs">Advanced analytics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 pb-3">
                <div className="rounded-md bg-muted/50 p-2 font-mono text-xs">
                  <div className="text-muted-foreground">Email:</div>
                  <div className="text-foreground">pro@demo.com</div>
                </div>
                <div className="rounded-md bg-muted/50 p-2 font-mono text-xs">
                  <div className="text-muted-foreground">Password:</div>
                  <div className="text-foreground">demo123</div>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent"
                  onClick={() => handleDemoLogin("pro@demo.com", "demo123")}
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Login as Pro"}
                </Button>
              </CardFooter>
            </Card>

            <Card className="border-accent/50 bg-card/50 transition-all hover:border-accent hover:bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Crown className="h-5 w-5 text-accent" />
                  <CardTitle className="text-base">Elite Plan</CardTitle>
                </div>
                <CardDescription className="text-xs">AI coaching included</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 pb-3">
                <div className="rounded-md bg-muted/50 p-2 font-mono text-xs">
                  <div className="text-muted-foreground">Email:</div>
                  <div className="text-foreground">elite@demo.com</div>
                </div>
                <div className="rounded-md bg-muted/50 p-2 font-mono text-xs">
                  <div className="text-muted-foreground">Password:</div>
                  <div className="text-foreground">demo123</div>
                </div>
              </CardContent>
              <CardFooter className="pt-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent"
                  onClick={() => handleDemoLogin("elite@demo.com", "demo123")}
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Login as Elite"}
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or continue with email</span>
          </div>
        </div>

        <Card className="mx-auto max-w-md">
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>Enter your credentials to access your dashboard</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              {error && <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/signup" className="font-medium text-primary hover:underline">
                  Sign up
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
