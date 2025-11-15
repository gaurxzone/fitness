"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type User = {
  id: string
  email: string
  name: string
  plan: "free" | "pro" | "elite"
}

type AuthContextType = {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const DEMO_ACCOUNTS = {
  "free@demo.com": {
    id: "demo-free",
    email: "free@demo.com",
    name: "Free User",
    plan: "free" as const,
    password: "demo123",
  },
  "pro@demo.com": {
    id: "demo-pro",
    email: "pro@demo.com",
    name: "Pro User",
    plan: "pro" as const,
    password: "demo123",
  },
  "elite@demo.com": {
    id: "demo-elite",
    email: "elite@demo.com",
    name: "Elite User",
    plan: "elite" as const,
    password: "demo123",
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session in localStorage
    const storedUser = localStorage.getItem("athletiq_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate API call

    const demoAccount = DEMO_ACCOUNTS[email as keyof typeof DEMO_ACCOUNTS]

    if (demoAccount && password === demoAccount.password) {
      const { password: _, ...userWithoutPassword } = demoAccount
      setUser(userWithoutPassword)
      localStorage.setItem("athletiq_user", JSON.stringify(userWithoutPassword))
      setIsLoading(false)
      return
    }

    // Fall back to mock login for any other email
    const mockUser: User = {
      id: "1",
      email,
      name: email.split("@")[0],
      plan: "free",
    }

    setUser(mockUser)
    localStorage.setItem("athletiq_user", JSON.stringify(mockUser))
    setIsLoading(false)
  }

  const signup = async (email: string, password: string, name: string) => {
    // Mock signup - in production, this would call your auth API
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate API call

    const mockUser: User = {
      id: "1",
      email,
      name,
      plan: "free",
    }

    setUser(mockUser)
    localStorage.setItem("athletiq_user", JSON.stringify(mockUser))
    setIsLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("athletiq_user")
  }

  return <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
