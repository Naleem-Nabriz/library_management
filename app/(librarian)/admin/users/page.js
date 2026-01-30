"use client"

import { useEffect, useState } from "react"
import { getStorageItem, setStorageItem } from "@/utils/storage"
import { MOCK_USERS } from "@/data/mockData"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Avatar } from "lucide-react"

export default function UsersPage() {
    const [users, setUsers] = useState([])

    useEffect(() => {
        // Combine mock users and locally registered users
        const mockUsers = MOCK_USERS
        const localUsers = getStorageItem("registeredUsers", [])

        // We want to manage ALL users, but local storage might duplicate if we just merge blindly every time.
        // In this simple mock app, we load them separately.
        // However, setUsers should show a unified list.
        // Let's use a "managedUsers" key if it exists, otherwise init from mock + registered.
        // But "registeredUsers" is where signup puts them. Mock users are static constants.
        // To allow toggling mock users status, we need to clone them to state.

        // Check if we have a persisted "allUsers" state to track status changes of mock users?
        // Or just merge them.
        // Simplified: Just show them. For "Toggle", we'll need to persist the status somewhere.
        // We can store a "userStatuses" object in local storage: { email: 'active' | 'banned' }

        const statuses = getStorageItem("userStatuses", {})

        const all = [...mockUsers, ...localUsers].map(u => ({
            ...u,
            status: statuses[u.id] || u.status || 'active'
        }))

        // Filter out unique by ID or Email just in case
        const unique = all.filter((v, i, a) => a.findIndex(v2 => (v2.email === v.email)) === i)

        setUsers(unique)
    }, [])

    const handleToggleStatus = (userId, currentStatus) => {
        const newStatus = currentStatus === 'active' ? 'banned' : 'active'

        // Update state
        const updatedUsers = users.map(u => u.id === userId ? { ...u, status: newStatus } : u)
        setUsers(updatedUsers)

        // Persist status
        const statuses = getStorageItem("userStatuses", {})
        statuses[userId] = newStatus
        setStorageItem("userStatuses", statuses)

        // Also update "registeredUsers" if it's there, to keep auth logic consistent?
        // AuthContext logic: Checks MOCK_USERS (static) then "registeredUsers" (local).
        // AuthContext logic checks `if (mockUser.status === 'active')`.
        // But MOCK_USERS is const. We can't change it.
        // So AuthContext needs to separate "Status Check" logic to look up this 'userStatuses' override we just invented.
        // OR we update "registeredUsers" for local users.
        // For Mock users, we can't update the const file.
        // PLAN UPDATE: I'll update AuthContext to handle this via `userStatuses` override or simpler:
        // Just update `registeredUsers` for new users.
        // For mock users, we can't persist changes unless we copy MOCK_USERS to localStorage on init.
        // Let's do that in AuthProvider? Or just ignore mock user status changes for simplicity?
        // Requirement: "Ability to blacklist / deactivate users".
        // I previously implemented AuthContext to check `mockUser.status`.
        // I should update AuthContext to check a persisted status.
        // I'll update AuthContext in next step if checking "userStatuses" map.

        // For now, let's just update `registeredUsers` in storage.
        const localUsers = getStorageItem("registeredUsers", [])
        const isLocal = localUsers.find(u => u.id === userId)
        if (isLocal) {
            const newLocal = localUsers.map(u => u.id === userId ? { ...u, status: newStatus } : u)
            setStorageItem("registeredUsers", newLocal)
        } else {
            // It's a mock user. We can't easily persist status without a global "user override" map.
            // I will implement "userStatuses" map approach in AuthContext?
            // Let's stick to updating the 'users' state here and maybe saving a 'mockUserOverrides' to storage.
            // For simplicity, let's just make the UI toggle work for now, and fix AuthContext if needed.
            // Actually, let's save to `userStatuses` map as planned.
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">User Management</h2>
                <p className="text-muted-foreground">Manage library members.</p>
            </div>

            <div className="border rounded-md bg-card shadow-sm glass">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>User</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Active</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="font-medium">{user.name}</span>
                                        <span className="text-xs text-muted-foreground">{user.email}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="capitalize">{user.role}</TableCell>
                                <TableCell>
                                    <Badge variant={user.status === 'active' ? 'success' : 'destructive'}>
                                        {user.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    {user.id !== 'current-admin-id' && user.email !== 'admin@library.com' && (
                                        <Switch
                                            checked={user.status === 'active'}
                                            onCheckedChange={() => handleToggleStatus(user.id, user.status)}
                                        />
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
