"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { UserNavbar } from "@/components/layout/UserNavbar"
import { Loader2 } from "lucide-react"

export default function UserLayout({ children }) {
    const { user, isAuthenticated } = useAuth()
    const router = useRouter()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const checkAuth = () => {
            if (!isAuthenticated) {
                router.replace('/login')
                return
            }
            // Users (and admins) can technically see user views, or strict?
            // User requested "Separate navbars". Usually Admin might want to see user view.
            // But per requirements: "Role-based route protection".
            // Use stricter check if purely "User" role.
            // Note: Admin might need to "test" user view. But for strict separation, I'll redirect Admin to Admin Dash if they try /books access? 
            // Or better, allow both but ensure Layout switch works.
            // Actually, let's keep it simple: access to /books is for 'user' or 'librarian'.
            // But per prompt: "User Navbar (Visible only after User login)".
            // If Librarian logs in, they see Librarian Navbar.
            // So strict separation: If role is librarian, redirect to admin dash.
            if (user?.role === 'librarian') {
                // Optional: Allow librarians to browse? 
                // The prompt says "Redirect unauthorized access to Login page".
                // It implies distinct roles. I will enforcement strict role.
                router.replace('/admin/dashboard')
                return
            }
            setLoading(false)
        }

        const timer = setTimeout(checkAuth, 200)
        return () => clearTimeout(timer)
    }, [isAuthenticated, user, router])

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-muted/20">
            <UserNavbar />
            <main className="container mx-auto py-8 px-4 md:px-8 max-w-7xl">
                {children}
            </main>
        </div>
    )
}
