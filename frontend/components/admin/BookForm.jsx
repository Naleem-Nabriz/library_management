"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { getStorageItem, setStorageItem } from "@/utils/storage"
import { MOCK_BOOKS, MOCK_CATEGORIES } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, ArrowLeft } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

export function BookForm({ initialData = null, isEdit = false }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: "",
        author: "",
        category: "",
        description: "",
        cover: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800", // Default or placeholder
        status: "available"
    })
    const [categories, setCategories] = useState([])
    const { toast } = useToast()

    useEffect(() => {
        // Load categories
        const loadedCats = getStorageItem("categories", MOCK_CATEGORIES)
        setCategories(loadedCats)

        if (initialData) {
            setFormData(initialData)
        }
    }, [initialData])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)

        // Simulate API delay
        setTimeout(() => {
            const books = getStorageItem("books", MOCK_BOOKS)

            if (isEdit) {
                const updatedBooks = books.map(b => b.id === initialData.id ? { ...formData, id: initialData.id } : b)
                setStorageItem("books", updatedBooks)
                toast({ title: "Book Updated", description: "Changes saved successfully.", variant: "success" })
            } else {
                const newBook = {
                    ...formData,
                    id: `b${Date.now()}`,
                    rating: 0
                }
                setStorageItem("books", [...books, newBook])
                toast({ title: "Book Created", description: "New book added to library.", variant: "success" })
            }

            setLoading(false)
            router.push("/librarian/admin/books")
        }, 500)
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <Button variant="ghost" className="gap-2" onClick={() => router.back()}>
                    <ArrowLeft className="h-4 w-4" /> Back to Books
                </Button>
            </div>

            <Card className="glass">
                <CardHeader>
                    <CardTitle>{isEdit ? "Edit Book" : "Add New Book"}</CardTitle>
                </CardHeader>
                <CardContent>
                    <form id="book-form" onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="author">Author</Label>
                                <Input
                                    id="author"
                                    name="author"
                                    value={formData.author}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="category">Category</Label>
                            <select
                                id="category"
                                name="category"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>Select a category</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description</Label>
                            <textarea
                                id="description"
                                name="description"
                                className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="cover">Cover URL (Image Link)</Label>
                            <Input
                                id="cover"
                                name="cover"
                                value={formData.cover}
                                onChange={handleChange}
                                placeholder="https://..."
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <select
                                id="status"
                                name="status"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="available">Available</option>
                                <option value="reserved">Reserved</option>
                                <option value="borrowed">Borrowed</option>
                            </select>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => router.back()} type="button">Cancel</Button>
                    <Button type="submit" form="book-form" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isEdit ? "Update Book" : "Create Book"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}
