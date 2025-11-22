"use client";

import { AntigravityCard } from "@/components/ui/antigravity-card";
import { BodyText, SectionHeader } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Tag } from "lucide-react";

export interface ClothingItem {
    id: string;
    name: string;
    category: string;
    imageColor?: string;
    imageUrl?: string;
    tags: string[];
}

interface ItemCardProps {
    item: ClothingItem;
    className?: string;
}

export function ItemCard({ item, className }: ItemCardProps) {
    return (
        <AntigravityCard
            className={cn("w-48 h-64 flex flex-col p-0 overflow-hidden cursor-grab active:cursor-grabbing", className)}
            liftAmount={8}
            whileDrag={{ scale: 1.1, zIndex: 50 }}
            drag
            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }} // Loose constraints for "pile" feel
            dragElastic={0.2}
        >
            {/* Image Mock or Real Image */}
            <div
                className="h-40 w-full relative overflow-hidden"
                style={{ backgroundColor: item.imageColor || "#2C2C2C" }}
            >
                {item.imageUrl && (
                    <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                )}
            </div>

            {/* Content */}
            <div className="p-3 flex flex-col gap-1">
                <SectionHeader className="text-sm font-bold truncate">{item.name}</SectionHeader>
                <BodyText className="text-xs opacity-70">{item.category}</BodyText>

                <div className="flex flex-wrap gap-1 mt-2">
                    {item.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/10 text-white/80 flex items-center gap-1">
                            <Tag className="w-2 h-2" /> {tag}
                        </span>
                    ))}
                </div>
            </div>
        </AntigravityCard>
    );
}
