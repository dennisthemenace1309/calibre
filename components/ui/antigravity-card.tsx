"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface AntigravityCardProps extends HTMLMotionProps<"div"> {
    liftAmount?: number;
    damping?: number;
    stiffness?: number;
}

export function AntigravityCard({
    children,
    className,
    liftAmount = 10,
    damping = 15,
    stiffness = 200,
    ...props
}: AntigravityCardProps) {
    return (
        <motion.div
            className={cn(
                "glass-panel rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow",
                className
            )}
            initial={{ y: 0, scale: 1 }}
            whileHover={{
                y: -liftAmount,
                scale: 1.01,
                boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.1)", // Softer shadow
            }}
            whileTap={{ scale: 0.98 }}
            transition={{
                type: "spring",
                stiffness: 300, // Slightly stiffer
                damping: 25, // More damping for "heavy glass" feel
                mass: 1.2, // More mass
            }}
            {...props}
        >
            {children}
        </motion.div>
    );
}
