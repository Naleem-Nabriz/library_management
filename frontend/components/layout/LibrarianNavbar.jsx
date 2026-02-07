"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { LayoutDashboard, BookOpen, Layers, Users, LogOut, Library } from "lucide-react"

export function LibrarianNavbar() {
    const pathname = usePathname()
    const { logout, user } = useAuth()

    const navItems = [
        { href: "/librarian/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { href: "/librarian/admin/books", label: "Books", icon: BookOpen },
        { href: "/librarian/admin/categories", label: "Categories", icon: Layers },
        { href: "/librarian/admin/users", label: "Users", icon: Users },
    ]

    return (
        <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="flex h-16 items-center px-4 md:px-8 max-w-7xl mx-auto">
                <Link href="/librarian/admin/dashboard" className="flex items-center gap-2 font-bold text-xl mr-8 text-primary">
                    <div className="p-1 rounded bg-primary text-primary-foreground">
                        <Library className="h-5 w-5" />
                    </div>
                    <span>Libra Admin</span>
                </Link>
                <nav className="flex items-center space-x-1 lg:space-x-2 mx-6">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                                    isActive
                                        ? "bg-primary text-primary-foreground"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <Icon className="h-4 w-4" />
                                <span className="hidden sm:inline">{item.label}</span>
                            </Link>
                        )
                    })}
                </nav>
                <div className="ml-auto flex items-center gap-4">
                    <div className="flex flex-col items-end hidden md:flex">
                        <span className="text-sm font-medium">{user?.name}</span>
                        <span className="text-xs text-muted-foreground uppercase">{user?.role}</span>
                    </div>
                    <Button variant="ghost" size="icon" onClick={logout} title="Logout">
                        <LogOut className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    )
}
