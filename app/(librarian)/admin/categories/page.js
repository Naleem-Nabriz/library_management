"use client"

import { useEffect, useState } from "react"
import { getStorageItem, setStorageItem } from "@/utils/storage"
import { MOCK_CATEGORIES } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Plus, Trash2 } from "lucide-react"

export default function CategoriesPage() {
    const [categories, setCategories] = useState([])
    const [newCat, setNewCat] = useState("")

    useEffect(() => {
        setCategories(getStorageItem("categories", MOCK_CATEGORIES))
    }, [])

    const handleAdd = (e) => {
        e.preventDefault()
        if (!newCat.trim()) return

        const newCategory = {
            id: `c${Date.now()}`,
            name: newCat,
            count: 0
        }
        const updated = [...categories, newCategory]
        setCategories(updated)
        setStorageItem("categories", updated)
        setNewCat("")
    }

    const handleDelete = (id) => {
        if (confirm("Delete this category?")) {
            const updated = categories.filter(c => c.id !== id)
            setCategories(updated)
            setStorageItem("categories", updated)
        }
    }

    return (
        <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-6">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Categories</h2>
                    <p className="text-muted-foreground">Manage book categories.</p>
                </div>

                <div className="border rounded-md bg-card shadow-sm glass">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Books Count</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {categories.map((cat) => (
                                <TableRow key={cat.id}>
                                    <TableCell className="font-medium">{cat.name}</TableCell>
                                    <TableCell>{cat.count}</TableCell>
                                    <TableCell className="text-right">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                            onClick={() => handleDelete(cat.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>

            <div>
                <Card className="glass sticky top-24">
                    <CardHeader>
                        <CardTitle>Add Category</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleAdd} className="flex gap-2">
                            <Input
                                placeholder="Category Name"
                                value={newCat}
                                onChange={(e) => setNewCat(e.target.value)}
                                required
                            />
                            <Button type="submit">
                                <Plus className="h-4 w-4 mr-2" /> Add
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
