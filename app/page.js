"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { Loader2 } from "lucide-react"

export default function Home() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    // Small delay to allow auth state to hydrate
    const timer = setTimeout(() => {
      if (isAuthenticated && user) {
        if (user.role === 'librarian') {
          router.replace('/admin/dashboard')
        } else {
          router.replace('/books')
        }
      } else {
        router.replace('/login')
      }
    }, 100)
    return () => clearTimeout(timer)
  }, [isAuthenticated, user, router])

  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  )
}
