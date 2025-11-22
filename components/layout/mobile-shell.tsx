"use client";

import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shirt, Scan, Sparkles, Home, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileShellProps {
    children: React.ReactNode;
}

export function MobileShell({ children }: MobileShellProps) {
    const pathname = usePathname();
    const router = useRouter();

    const navItems = [
        { path: "/", icon: Home, label: "Home" },
        { path: "/curator", icon: Shirt, label: "Wardrobe" },
        { path: "/caliper", icon: Scan, label: "Measure" },
        { path: "/engine", icon: Sparkles, label: "Style" },
        { path: "/profile", icon: User, label: "Profile" },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground font-sans">
            {/* Main Content Area - Scrollable */}
            <div className="flex-1 overflow-y-auto pb-24 no-scrollbar">
                {children}
            </div>

            {/* Bottom Navigation Bar (Glassmorphism) */}
            <div className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-6 pt-2">
                <div className="glass-panel rounded-full h-16 flex items-center justify-around shadow-2xl shadow-black/10">
                    {navItems.map((item) => {
                        const isActive = pathname === item.path;
                        return (
                            <button
                                key={item.path}
                                onClick={() => router.push(item.path)}
                                className="relative flex flex-col items-center justify-center w-12 h-12"
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        className="absolute inset-0 bg-accent-primary/10 rounded-full"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <item.icon
                                    className={cn(
                                        "w-5 h-5 transition-colors duration-300",
                                        isActive ? "text-accent-primary" : "text-foreground/40"
                                    )}
                                />
                                {isActive && (
                                    <motion.span
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-[10px] font-medium mt-1 text-accent-primary"
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
