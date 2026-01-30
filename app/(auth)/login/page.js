"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Library } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()
    const router = useRouter()
    const { toast } = useToast()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setLoading(true)

        try {
            const result = await login(email, password)

            if (result.success) {
                toast({ title: "Welcome back!", description: "You have successfully logged in.", variant: "success" })
                if (result.role === 'librarian') {
                    router.push('/admin/dashboard')
                } else {
                    router.push('/books')
                }
            } else {
                setError(result.error || "Login failed")
                toast({ title: "Login Failed", description: result.error || "Invalid credentials", variant: "destructive" })
            }
        } catch (err) {
            setError("An unexpected error occurred")
            toast({ title: "Error", description: "Something went wrong.", variant: "destructive" })
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card className="glass border-gray-200 dark:border-gray-800 shadow-xl">
            <CardHeader className="space-y-1 text-center">
                <div className="flex justify-center mb-2">
                    <div className="p-3 rounded-full bg-primary/10 text-primary">
                        <Library className="h-6 w-6" />
                    </div>
                </div>
                <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
                <CardDescription>
                    Enter your credentials to access the library
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Password</Label>
                        </div>
                        <Input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    {error && (
                        <div className="text-sm text-red-500 text-center bg-red-50 dark:bg-red-900/10 p-2 rounded-md">
                            {error}
                        </div>
                    )}
                    <Button className="w-full" type="submit" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Sign In
                    </Button>
                </form>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
                <div className="text-center text-sm text-muted-foreground">
                    Don't have an account?{" "}
                    <Link href="/signup" className="text-primary hover:underline font-medium">
                        Sign up
                    </Link>
                </div>
                <div className="mt-4 text-xs text-muted-foreground text-center">
                    <p>Demo Credentials:</p>
                    <p>Admin: admin@library.com / admin</p>
                    <p>User: user@library.com / user</p>
                </div>
            </CardFooter>
        </Card>
    )
}
