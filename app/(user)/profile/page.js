"use client"

import { useAuth } from "@/context/AuthContext"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar } from "lucide-react" // Or use an avatar component

export default function ProfilePage() {
    const { user, logout } = useAuth()

    if (!user) return null

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
                <p className="text-muted-foreground">Manage your account settings.</p>
            </div>

            <Card className="glass">
                <CardHeader className="flex flex-row items-center gap-4">
                    <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">{user.name?.[0]}</span>
                    </div>
                    <div>
                        <CardTitle className="text-2xl">{user.name}</CardTitle>
                        <CardDescription>{user.email}</CardDescription>
                        <div className="mt-2 inline-block px-2 py-1 rounded-full bg-secondary text-xs uppercase font-bold tracking-wider">
                            {user.role}
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-3 items-center gap-4">
                            <span className="font-medium">Member ID</span>
                            <span className="col-span-2 text-muted-foreground">{user.id}</span>
                        </div>
                        <div className="grid grid-cols-3 items-center gap-4">
                            <span className="font-medium">Account Status</span>
                            <span className="col-span-2 text-muted-foreground capitalize">{user.status || 'Active'}</span>
                        </div>
                    </div>

                    <div className="pt-4 border-t">
                        <Button variant="destructive" onClick={logout}>Sign Out</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
