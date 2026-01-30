"use client"

import { useEffect, useState } from "react"
import { getStorageItem } from "@/utils/storage"
import { MOCK_RESERVATIONS } from "@/data/mockData"
import { useAuth } from "@/context/AuthContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarClock, BookOpen } from "lucide-react"

export default function ReservationsPage() {
    const [reservations, setReservations] = useState([])
    const { user } = useAuth()

    useEffect(() => {
        const all = getStorageItem("reservations", MOCK_RESERVATIONS)
        // Filter by user ID (assuming user is logged in)
        if (user?.id) {
            setReservations(all.filter(r => r.userId === user.id))
        }
    }, [user])

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Reservations</h1>
                <p className="text-muted-foreground">Track your active books and history.</p>
            </div>

            <div className="grid gap-4">
                {reservations.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground glass rounded-xl">
                        <CalendarClock className="w-12 h-12 mx-auto mb-4 opacity-20" />
                        <p>You haven't reserved any books yet.</p>
                    </div>
                ) : (
                    reservations.map(res => (
                        <Card key={res.id} className="glass flex flex-row items-center p-4 gap-4">
                            <div className="h-12 w-12 rounded bg-primary/10 flex items-center justify-center text-primary">
                                <BookOpen className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold">{res.bookTitle}</h3>
                                <div className="flex text-sm text-muted-foreground gap-4 mt-1">
                                    <span>From: {res.startDate}</span>
                                    <span>To: {res.endDate}</span>
                                </div>
                            </div>
                            <div>
                                <Badge variant={res.status === 'active' ? 'success' : 'secondary'}>
                                    {res.status}
                                </Badge>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
