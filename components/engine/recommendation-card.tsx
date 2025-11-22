"use client";

import { AntigravityCard } from "@/components/ui/antigravity-card";
import { BodyText, SectionHeader } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

export interface Recommendation {
    id: string;
    name: string;
    brand: string;
    price: number;
    imageColor?: string;
    imageUrl?: string;
    fitScore: number;
    matchReason: string;
    styleTags: string[];
}

interface RecommendationCardProps {
    item: Recommendation;
    onClick: () => void;
}

export function RecommendationCard({ item, onClick }: RecommendationCardProps) {
    const getFitColor = (score: number) => {
        if (score >= 90) return "text-accent-teal";
        if (score >= 70) return "text-accent-gold";
        return "text-red-400";
    };

    return (
        <AntigravityCard
            className="w-full overflow-hidden cursor-pointer group relative"
            liftAmount={6}
            onClick={onClick}
        >
            {/* Image Mock */}
            <div className="h-64 w-full relative overflow-hidden rounded-lg mb-4 bg-white/5">
                <div
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundColor: item.imageColor }}
                />
                {item.imageUrl && (
                    <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                )}

                {/* Fit Score Badge */}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full bg-current animate-pulse", getFitColor(item.fitScore))} />
                    <span className={cn("font-bold font-display text-sm", getFitColor(item.fitScore))}>
                        {item.fitScore}% Fit
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="space-y-2">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                        <p className="text-sm text-foreground/60">{item.brand}</p>
                    </div>
                    <span className="font-mono text-sm opacity-80">${item.price}</span>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                    {item.styleTags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-1 rounded-full bg-white/5 border border-white/5 text-foreground/70">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="pt-3 mt-3 border-t border-white/5 flex items-center gap-2 text-xs text-accent-teal/80">
                    <Sparkles className="w-3 h-3" />
                    {item.matchReason}
                </div>
            </div>
        </AntigravityCard>
    );
}
