"use client"

import { useEffect, useState, use } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { getStorageItem, setStorageItem } from "@/utils/storage"
import { MOCK_BOOKS, MOCK_RESERVATIONS } from "@/data/mockData"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger
} from "@/components/ui/dialog"
import { Loader2, ArrowLeft, Calendar, Star, Check } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

export default function BookDetailsPage({ params }) {
    const unwrappedParams = use(params);
    const { id } = unwrappedParams;

    const [book, setBook] = useState(null)
    const [loading, setLoading] = useState(true)
    const { user } = useAuth()
    const router = useRouter()
    const { toast } = useToast()

    const [reservationOpen, setReservationOpen] = useState(false)
    const [duration, setDuration] = useState(7)
    const [reserving, setReserving] = useState(false)

    useEffect(() => {
        const books = getStorageItem("books", MOCK_BOOKS)
        const found = books.find(b => b.id === id)
        setBook(found)
        setLoading(false)
    }, [id])

    const handleReserve = () => {
        setReserving(true)
        setTimeout(() => {
            // Create reservation
            const reservations = getStorageItem("reservations", MOCK_RESERVATIONS)
            const newRes = {
                id: `r${Date.now()}`,
                userId: user.id || 'u2', // Fallback for dev
                bookId: book.id,
                bookTitle: book.title,
                startDate: new Date().toISOString().split('T')[0],
                endDate: new Date(Date.now() + duration * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                status: 'active',
                days: duration
            }
            setStorageItem("reservations", [...reservations, newRes])

            // Update book status
            const books = getStorageItem("books", MOCK_BOOKS)
            const updatedBooks = books.map(b => b.id === book.id ? { ...b, status: 'reserved' } : b)
            setStorageItem("books", updatedBooks)
            setBook({ ...book, status: 'reserved' })

            toast({ title: "Reservation Confirmed", description: `You have reserved this book for ${duration} days.`, variant: "success" })

            setReserving(false)
            setReservationOpen(false)
            router.push('/reservations')
        }, 1000)
    }

    if (loading || !book) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <Button variant="ghost" className="gap-2 -ml-4" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" /> Back to Books
            </Button>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="aspect-[2/3] w-full rounded-xl overflow-hidden shadow-2xl relative group">
                    {book.cover ? (
                        <img src={book.cover} alt={book.title} className="object-cover w-full h-full" />
                    ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">No Cover</div>
                    )}
                </div>

                <div className="md:col-span-2 space-y-6">
                    <div>
                        <Badge variant={book.status === 'available' ? 'success' : 'secondary'} className="mb-4">
                            {book.status}
                        </Badge>
                        <h1 className="text-4xl font-bold tracking-tight mb-2">{book.title}</h1>
                        <p className="text-xl text-muted-foreground">{book.author}</p>
                    </div>

                    <div className="flex items-center gap-1 text-amber-500">
                        <Star className="fill-current w-5 h-5" />
                        <span className="text-lg font-medium">{book.rating}</span>
                    </div>

                    <div className="border bg-card/50 rounded-lg p-6 backdrop-blur-sm">
                        <h3 className="font-semibold mb-2">Description</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            {book.description}
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Dialog open={reservationOpen} onOpenChange={setReservationOpen}>
                            <DialogTrigger asChild>
                                <Button size="lg" className="w-full sm:w-auto" disabled={book.status !== 'available'}>
                                    {book.status === 'available' ? 'Reserve Now' : 'Currently Unavailable'}
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Confirm Reservation</DialogTitle>
                                    <DialogDescription>
                                        How long would you like to borrow <strong>{book.title}</strong>?
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid grid-cols-3 gap-4 py-4">
                                    {[7, 14, 21].map((days) => (
                                        <div
                                            key={days}
                                            className={`
                                            cursor-pointer flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all 
                                            ${duration === days ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'}
                                        `}
                                            onClick={() => setDuration(days)}
                                        >
                                            <Calendar className="w-6 h-6 mb-2 text-muted-foreground" />
                                            <span className="font-bold">{days} Days</span>
                                        </div>
                                    ))}
                                </div>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setReservationOpen(false)}>Cancel</Button>
                                    <Button onClick={handleReserve} disabled={reserving}>
                                        {reserving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Confirm Reservation
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
            </div>
        </div>
    )
}
