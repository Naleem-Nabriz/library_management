"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { BookOpen, UserCircle, History, LogOut, Library } from "lucide-react"

export function UserNavbar() {
    const pathname = usePathname()
    const { logout, user } = useAuth()

    const navItems = [
        { href: "/user/books", label: "Browse Books", icon: BookOpen },
        { href: "/user/reservations", label: "My Reservations", icon: History },
        { href: "/user/profile", label: "Profile", icon: UserCircle },
    ]

    return (
        <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="flex h-16 items-center px-4 md:px-8 max-w-7xl mx-auto">
                <Link href="/user/books" className="flex items-center gap-2 font-bold text-xl mr-8 text-primary">
                    <div className="p-1 rounded bg-primary text-primary-foreground">
                        <Library className="h-5 w-5" />
                    </div>
                    <span className="hidden sm:inline">Libra Library</span>
                </Link>
                <nav className="flex items-center space-x-1 lg:space-x-2 mx-6">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href || (item.href === '/user/books' && pathname.startsWith('/user/books'))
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
                    <div className="text-right hidden md:block">
                        <div className="text-sm font-medium">Hello, {user?.name?.split(' ')[0]}</div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={logout} title="Logout">
                        <LogOut className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    )
}
