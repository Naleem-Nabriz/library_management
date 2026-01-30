"use client"

import { useEffect, useState } from "react"
import { StatCard } from "@/components/admin/StatCard"
import { Book, Users, Layers, CalendarCheck } from "lucide-react"
import { MOCK_BOOKS, MOCK_USERS, MOCK_CATEGORIES, MOCK_RESERVATIONS } from "@/data/mockData"
import { getStorageItem } from "@/utils/storage"

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        books: 0,
        users: 0,
        categories: 0,
        reservations: 0
    })

    useEffect(() => {
        // In a real app, we fetch from API. Here we read from mock/local storage
        const books = getStorageItem('books', MOCK_BOOKS).length
        // Mock users + local registered users
        const localUsers = getStorageItem('registeredUsers', [])
        const totalUsers = MOCK_USERS.length + localUsers.length

        // Categories
        const categories = getStorageItem('categories', MOCK_CATEGORIES).length

        // Reservations
        const reservations = getStorageItem('reservations', MOCK_RESERVATIONS).length

        setStats({
            books,
            users: totalUsers,
            categories,
            reservations
        })
    }, [])

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <p className="text-muted-foreground">Overview of library operations.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Books"
                    value={stats.books}
                    icon={Book}
                    description="Available in library"
                />
                <StatCard
                    title="Total Users"
                    value={stats.users}
                    icon={Users}
                    description="Active members"
                />
                <StatCard
                    title="Categories"
                    value={stats.categories}
                    icon={Layers}
                    description="Book genres"
                />
                <StatCard
                    title="Reservations"
                    value={stats.reservations}
                    icon={CalendarCheck}
                    description="Active reservations"
                />
            </div>

            {/* Recent Activity Section could go here, maybe simplified for now */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 rounded-xl border bg-card text-card-foreground shadow p-6 glass">
                    <h3 className="font-semibold leading-none tracking-tight mb-4">Recent Books</h3>
                    <div className="text-sm text-muted-foreground">
                        No recent activity to show in this demo view.
                    </div>
                </div>
                <div className="col-span-3 rounded-xl border bg-card text-card-foreground shadow p-6 glass">
                    <h3 className="font-semibold leading-none tracking-tight mb-4">Quick Actions</h3>
                    <div className="text-sm text-muted-foreground">
                        Manage books, users and categories from the navigation bar.
                    </div>
                </div>
            </div>
        </div>
    )
}
