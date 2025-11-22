"use client";

import { useState } from "react";
import { HeroTitle, SectionHeader, BodyText } from "@/components/ui/typography";
import { AntigravityCard } from "@/components/ui/antigravity-card";
import { RecommendationCard, Recommendation } from "@/components/engine/recommendation-card";
import { Modal } from "@/components/ui/modal";
import { Search, Link as LinkIcon, Upload, Filter, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

// Mock Recommendations
const MOCK_RECOMMENDATIONS: Recommendation[] = [
    { id: "1", name: "Oversized Wool Coat", brand: "Acne Studios", price: 850, imageUrl: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80", fitScore: 94, matchReason: "Matches your 'Relaxed' profile", styleTags: ["Minimalist", "Winter", "Luxury"] },
    { id: "2", name: "Pleated Trousers", brand: "Uniqlo U", price: 49, imageUrl: "https://images.unsplash.com/photo-1506629082955-511b1aa00263?auto=format&fit=crop&w=800&q=80", fitScore: 88, matchReason: "Pairs with your Navy Blazer", styleTags: ["Work", "Accessible", "Smart"] },
    { id: "3", name: "Cashmere Turtle Neck", brand: "Everlane", price: 160, imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80", fitScore: 92, matchReason: "Complementary color palette", styleTags: ["Soft", "Mid-Range", "Essential"] },
    { id: "4", name: "Chunky Derby Shoes", brand: "Dr. Martens", price: 170, imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80", fitScore: 78, matchReason: "Adds edge to your style", styleTags: ["Durable", "Mid-Range", "Casual"] },
    { id: "5", name: "Technical Shell", brand: "Arc'teryx", price: 450, imageUrl: "https://images.unsplash.com/photo-1551488852-0801751ac186?auto=format&fit=crop&w=800&q=80", fitScore: 85, matchReason: "Perfect for your measurements", styleTags: ["Techwear", "Luxury", "Functional"] },
    { id: "6", name: "Vintage Wash Denim", brand: "Levi's", price: 98, imageUrl: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?auto=format&fit=crop&w=800&q=80", fitScore: 96, matchReason: "High waist fits your ratio", styleTags: ["Classic", "Mid-Range", "Denim"] },
];

export default function EnginePage() {
    const [activeFilter, setActiveFilter] = useState<"All" | "Accessible" | "Mid-Range" | "Luxury">("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedItem, setSelectedItem] = useState<Recommendation | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAnalyze = () => {
        setIsAnalyzing(true);
        setTimeout(() => setIsAnalyzing(false), 2000);
    };

    const filteredItems = MOCK_RECOMMENDATIONS.filter(item => {
        if (activeFilter === "All") return true;
        if (activeFilter === "Accessible") return item.price < 50;
        if (activeFilter === "Mid-Range") return item.price >= 50 && item.price <= 300;
        if (activeFilter === "Luxury") return item.price > 300;
        return true;
    });

    return (
        <main className="min-h-screen bg-void text-foreground p-8 md:p-12 relative">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-12">
                    <HeroTitle className="text-5xl md:text-7xl mb-2">The Engine</HeroTitle>
                    <BodyText>AI-powered style recommendations tailored to your measurements.</BodyText>
                </div>

                {/* Input Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    <div className="lg:col-span-2">
                        <AntigravityCard className="h-full flex flex-col justify-center p-8 space-y-6">
                            <SectionHeader>Style Inspiration</SectionHeader>
                            <div className="flex gap-4">
                                <div className="flex-1 relative">
                                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-5 h-5" />
                                    <input
                                        type="text"
                                        placeholder="Paste Pinterest board or Instagram URL..."
                                        className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-accent-teal transition-colors"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>
                                <button
                                    onClick={handleAnalyze}
                                    className="px-8 rounded-xl bg-accent-teal text-black font-bold hover:bg-accent-teal/90 transition-colors flex items-center gap-2"
                                >
                                    {isAnalyzing ? <Sparkles className="animate-spin" /> : <Sparkles />}
                                    Analyze
                                </button>
                            </div>
                            <div className="flex gap-4 text-sm text-white/40">
                                <span>Or upload an image:</span>
                                <button className="flex items-center gap-1 hover:text-white transition-colors"><Upload className="w-4 h-4" /> Upload</button>
                            </div>
                        </AntigravityCard>
                    </div>

                    <AntigravityCard className="bg-gradient-to-br from-accent-gold/10 to-transparent border-accent-gold/20 flex flex-col justify-center items-center text-center p-8">
                        <div className="w-16 h-16 rounded-full bg-accent-gold/20 flex items-center justify-center mb-4">
                            <span className="text-2xl font-bold text-accent-gold">94%</span>
                        </div>
                        <SectionHeader className="text-lg mb-2">Style Match</SectionHeader>
                        <BodyText className="text-sm">Your current wardrobe aligns strongly with "Minimalist Techwear".</BodyText>
                    </AntigravityCard>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2">
                    <Filter className="w-5 h-5 text-white/50" />
                    {["All", "Accessible", "Mid-Range", "Luxury"].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter as any)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${activeFilter === filter
                                ? "bg-white text-black"
                                : "bg-white/5 hover:bg-white/10 text-white/70"
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <RecommendationCard item={item} onClick={() => setSelectedItem(item)} />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Detail Modal */}
            <Modal
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                title={selectedItem?.name}
            >
                {selectedItem && (
                    <div className="space-y-6">
                        <div className="h-64 w-full rounded-xl" style={{ backgroundColor: selectedItem.imageColor }} />

                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-bold">{selectedItem.brand}</h3>
                                <p className="text-accent-teal flex items-center gap-2 mt-1">
                                    <Sparkles className="w-4 h-4" /> {selectedItem.matchReason}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-2xl font-mono">${selectedItem.price}</p>
                                <p className="text-sm text-white/50">Fit Score: {selectedItem.fitScore}%</p>
                            </div>
                        </div>

                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                            <SectionHeader className="text-sm text-white/70">Why it fits you</SectionHeader>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-teal" /> Chest measurement matches perfectly (102cm)</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-teal" /> Sleeve length is ideal for your height</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-gold" /> Color complements your 'Winter' palette</li>
                            </ul>
                        </div>

                        <button className="w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-gray-200 transition-colors">
                            View Product
                        </button>
                    </div>
                )}
            </Modal>
        </main>
    );
}
