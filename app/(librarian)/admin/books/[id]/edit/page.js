"use client"

import { useEffect, useState, use } from "react"
import { BookForm } from "@/components/admin/BookForm"
import { getStorageItem } from "@/utils/storage"
import { MOCK_BOOKS } from "@/data/mockData"
import { Loader2 } from "lucide-react"

export default function EditBookPage({ params }) {
    const unwrappedParams = use(params);
    const { id } = unwrappedParams;

    const [book, setBook] = useState(null)

    useEffect(() => {
        const books = getStorageItem("books", MOCK_BOOKS)
        const found = books.find(b => b.id === id)
        if (found) {
            setBook(found)
        }
    }, [id])

    if (!book) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return <BookForm initialData={book} isEdit={true} />
}
