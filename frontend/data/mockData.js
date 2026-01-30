export const MOCK_USERS = [
    {
        id: 'u1',
        name: 'Librarian Admin',
        email: 'admin@library.com',
        password: 'admin', // Plain text for demo
        role: 'librarian',
        status: 'active'
    },
    {
        id: 'u2',
        name: 'John Doe',
        email: 'user@library.com',
        password: 'user',
        role: 'user',
        status: 'active'
    },
    {
        id: 'u3',
        name: 'Jane Smith',
        email: 'jane@library.com',
        password: 'password',
        role: 'user',
        status: 'active'
    }
];

export const MOCK_CATEGORIES = [
    { id: 'c1', name: 'Fiction', count: 12 },
    { id: 'c2', name: 'Non-Fiction', count: 8 },
    { id: 'c3', name: 'Science', count: 5 },
    { id: 'c4', name: 'History', count: 4 },
    { id: 'c5', name: 'Technology', count: 7 },
];

export const MOCK_BOOKS = [
    {
        id: 'b1',
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        category: 'Fiction',
        cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800',
        description: 'A novel set in the Jazz Age that tells the story of Jay Gatsby.',
        status: 'available', // available, reserved, borrowed
        rating: 4.5
    },
    {
        id: 'b2',
        title: 'Clean Code',
        author: 'Robert C. Martin',
        category: 'Technology',
        cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800',
        description: 'A handbook of agile software craftsmanship.',
        status: 'available',
        rating: 4.8
    },
    {
        id: 'b3',
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        category: 'History',
        cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800',
        description: 'A brief history of humankind.',
        status: 'reserved',
        rating: 4.7
    },
    {
        id: 'b4',
        title: 'Dune',
        author: 'Frank Herbert',
        category: 'Science',
        cover: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800',
        description: 'A science fiction novel widely considered one of the greatest.',
        status: 'available',
        rating: 4.9
    }
];

export const MOCK_RESERVATIONS = [
    {
        id: 'r1',
        userId: 'u2',
        bookId: 'b3',
        bookTitle: 'Sapiens',
        startDate: '2023-10-25',
        endDate: '2023-11-01',
        status: 'active'
    }
];
