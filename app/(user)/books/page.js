"use client"

import { useEffect, useState } from "react"
import { getStorageItem } from "@/utils/storage"
import { MOCK_BOOKS, MOCK_CATEGORIES } from "@/data/mockData"
import { BookCard } from "@/components/books/BookCard"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, SlidersHorizontal, X } from "lucide-react"

export default function BookDiscoveryPage() {
    const [books, setBooks] = useState([])
    const [categories, setCategories] = useState([])

    // Filters
    const [search, setSearch] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("All")

    useEffect(() => {
        setBooks(getStorageItem("books", MOCK_BOOKS))
        setCategories(getStorageItem("categories", MOCK_CATEGORIES))
    }, [])

    const filteredBooks = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) ||
            book.author.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = selectedCategory === "All" || book.category === selectedCategory
        return matchesSearch && matchesCategory
    })

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Explore Library</h1>
                    <p className="text-muted-foreground">Find your next favorite book.</p>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="sticky top-20 z-40 bg-background/80 backdrop-blur-md p-4 rounded-xl border shadow-sm space-y-4 md:space-y-0 md:flex md:items-center md:gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by title, author..."
                        className="pl-9 bg-background"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                    <Button
                        variant={selectedCategory === "All" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCategory("All")}
                        className="rounded-full"
                    >
                        All
                    </Button>
                    {categories.map(cat => (
                        <Button
                            key={cat.id}
                            variant={selectedCategory === cat.name ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedCategory(cat.name)}
                            className="rounded-full whitespace-nowrap"
                        >
                            {cat.name}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredBooks.length > 0 ? (
                    filteredBooks.map(book => (
                        <BookCard key={book.id} book={book} />
                    ))
                ) : (
                    <div className="col-span-full text-center py-20 text-muted-foreground">
                        <p className="text-lg">No books found matching your criteria.</p>
                        <Button variant="link" onClick={() => { setSearch(""); setSelectedCategory("All") }}>
                            Clear filters
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
