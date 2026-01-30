"use client"

import * as React from "react"
import { X, Check, AlertCircle, Info } from "lucide-react"
import { cn } from "@/lib/utils"

const ToastContext = React.createContext({
    toasts: [],
    addToast: () => { },
    removeToast: () => { }
})

export function ToastProvider({ children }) {
    const [toasts, setToasts] = React.useState([])

    const addToast = React.useCallback(({ title, description, variant = "default", duration = 3000 }) => {
        const id = Math.random().toString(36).substr(2, 9)
        setToasts((prev) => [...prev, { id, title, description, variant, duration }])

        setTimeout(() => {
            removeToast(id)
        }, duration)
    }, [])

    const removeToast = React.useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
    }, [])

    return (
        <ToastContext.Provider value={{ addToast, removeToast }}>
            {children}
            <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={cn(
                            "flex items-start gap-3 p-4 rounded-lg shadow-lg border transition-all animate-in slide-in-from-right-full fade-in duration-300",
                            toast.variant === "destructive" && "bg-destructive text-destructive-foreground border-destructive",
                            toast.variant === "success" && "bg-green-600 text-white border-green-600",
                            toast.variant === "default" && "bg-background text-foreground glass"
                        )}
                    >
                        {toast.variant === "success" && <Check className="h-5 w-5 mt-0.5" />}
                        {toast.variant === "destructive" && <AlertCircle className="h-5 w-5 mt-0.5" />}
                        {toast.variant === "default" && <Info className="h-5 w-5 mt-0.5 text-primary" />}

                        <div className="flex-1">
                            {toast.title && <div className="font-semibold">{toast.title}</div>}
                            {toast.description && <div className="text-sm opacity-90">{toast.description}</div>}
                        </div>

                        <button
                            onClick={() => removeToast(toast.id)}
                            className="opacity-70 hover:opacity-100 transition-opacity"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    )
}

export function useToast() {
    const context = React.useContext(ToastContext)
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider")
    }
    return { toast: context.addToast, dismiss: context.removeToast }
}
