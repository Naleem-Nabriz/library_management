import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

export function BookCard({ book }) {
    return (
        <Card className="overflow-hidden glass hover:shadow-xl transition-all duration-300 hover:scale-[1.02] flex flex-col h-full border-0">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                {book.cover ? (
                    <img
                        src={book.cover}
                        alt={book.title}
                        className="object-cover w-full h-full transition-transform hover:scale-105"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full bg-secondary text-secondary-foreground">
                        No Cover
                    </div>
                )}
                <div className="absolute top-2 right-2">
                    <Badge variant={book.status === 'available' ? 'success' : 'secondary'} className="shadow-sm">
                        {book.status}
                    </Badge>
                </div>
            </div>
            <CardContent className="p-4 flex-1">
                <div className="flex justify-between items-start mb-2">
                    <div className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">
                        {book.category}
                    </div>
                    {book.rating > 0 && (
                        <div className="flex items-center text-amber-500 text-xs font-medium">
                            <Star className="h-3 w-3 fill-current mr-1" />
                            {book.rating}
                        </div>
                    )}
                </div>
                <h3 className="font-bold text-lg leading-tight mb-1 line-clamp-1" title={book.title}>{book.title}</h3>
                <p className="text-sm text-muted-foreground mb-2 line-clamp-1">{book.author}</p>
                <p className="text-xs text-muted-foreground/80 line-clamp-2">{book.description}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Link href={`/user/books/${book.id}`} className="w-full">
                    <Button className="w-full" variant={book.status === 'available' ? 'default' : 'outline'}>
                        {book.status === 'available' ? 'View Details' : 'Check Status'}
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    )
}
