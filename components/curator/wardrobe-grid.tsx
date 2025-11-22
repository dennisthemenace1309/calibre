"use client";

import { ItemCard, ClothingItem } from "./item-card";
import { motion } from "framer-motion";

interface WardrobeGridProps {
    items: ClothingItem[];
}

export function WardrobeGrid({ items }: WardrobeGridProps) {
    return (
        <div className="w-full p-8">
            <motion.div
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.1 }}
            >
                {items.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20, rotate: Math.random() * 10 - 5 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{ delay: index * 0.05, type: "spring" }}
                        className="flex justify-center"
                    >
                        <ItemCard item={item} />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
