"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { LibrarianNavbar } from "@/components/layout/LibrarianNavbar"
import { Loader2 } from "lucide-react"

export default function LibrarianLayout({ children }) {
    const { user, isAuthenticated } = useAuth()
    const router = useRouter()
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Check auth
        const checkAuth = () => {
            if (!isAuthenticated) {
                router.replace('/login')
                return
            }
            if (user?.role !== 'librarian') {
                router.replace('/books') // Redirect unauthorized to user home
                return
            }
            setLoading(false)
        }

        // Allow a tick for context to populate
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
            <LibrarianNavbar />
            <main className="container mx-auto py-8 px-4 md:px-8 max-w-7xl">
                {children}
            </main>
        </div>
    )
}
