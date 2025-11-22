"use client";

import { useState } from "react";
import { HeroTitle, SectionHeader, BodyText } from "@/components/ui/typography";
import { WardrobeGrid } from "@/components/curator/wardrobe-grid";
import { ClothingItem } from "@/components/curator/item-card";
import { Plus } from "lucide-react";
import { AntigravityCard } from "@/components/ui/antigravity-card";
import { AddItemModal } from "@/components/curator/add-item-modal";

// Mock Data with "Example Images" (represented by colors/gradients for this demo)
const INITIAL_ITEMS: ClothingItem[] = [
    // Tops
    { id: "1", name: "Classic White Tee", category: "Tops", imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80", tags: ["Basic", "Summer", "Size: M", "Cotton"] },
    { id: "5", name: "Striped Oxford", category: "Tops", imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80", tags: ["Work", "Spring", "Size: L", "Cotton"] },
    { id: "7", name: "Grey Hoodie", category: "Tops", imageUrl: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=800&q=80", tags: ["Comfort", "Home", "Size: XL", "Fleece"] },

    // Outerwear
    { id: "2", name: "Black Denim Jacket", category: "Outerwear", imageUrl: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80", tags: ["Casual", "Fall", "Size: M", "Denim"] },
    { id: "4", name: "Navy Blazer", category: "Outerwear", imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80", tags: ["Formal", "Evening", "Size: 40R", "Wool"] },
    { id: "9", name: "Camel Trench", category: "Outerwear", imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80", tags: ["Rain", "Spring", "Size: L", "Gabardine"] },

    // Bottoms
    { id: "3", name: "Beige Chinos", category: "Bottoms", imageUrl: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80", tags: ["Work", "Smart", "Size: 32", "Cotton"] },
    { id: "10", name: "Selvedge Jeans", category: "Bottoms", imageUrl: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?auto=format&fit=crop&w=800&q=80", tags: ["Casual", "Durable", "Size: 32", "Denim"] },

    // Shoes
    { id: "6", name: "Leather Boots", category: "Shoes", imageUrl: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80", tags: ["Winter", "Durable", "Size: 10", "Leather"] },
    { id: "11", name: "Minimalist Sneakers", category: "Shoes", imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80", tags: ["Casual", "Daily", "Size: 10", "Leather"] },

    // Accessories
    { id: "8", name: "Silk Scarf", category: "Accessories", imageUrl: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80", tags: ["Accent", "Luxury", "Silk"] },
];

export default function CuratorPage() {
    const [items, setItems] = useState<ClothingItem[]>(INITIAL_ITEMS);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState("All Items");

    const handleAddItem = (newItem: ClothingItem) => {
        setItems((prev) => [newItem, ...prev]);
    };

    const filteredItems = activeFilter === "All Items"
        ? items
        : items.filter(item => item.category === activeFilter);

    return (
        <main className="min-h-screen bg-void text-foreground p-8 md:p-12 relative">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <HeroTitle className="text-5xl md:text-7xl mb-2">The Curator</HeroTitle>
                    <BodyText>Manage your digital wardrobe inventory.</BodyText>
                </div>

                <AntigravityCard
                    className="flex items-center gap-2 px-6 py-3 cursor-pointer bg-accent-teal/10 border-accent-teal/20 hover:bg-accent-teal/20"
                    liftAmount={4}
                    onClick={() => setIsAddModalOpen(true)}
                >
                    <Plus className="w-5 h-5 text-accent-teal" />
                    <span className="font-semibold text-accent-teal">Add Item</span>
                </AntigravityCard>
            </div>

            {/* Filters */}
            <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
                {["All Items", "Tops", "Bottoms", "Outerwear", "Shoes", "Accessories"].map((filter) => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${activeFilter === filter
                            ? "bg-foreground text-background"
                            : "bg-white/5 hover:bg-white/10 text-foreground/70"
                            }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <WardrobeGrid items={filteredItems} />

            {/* Modals */}
            <AddItemModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAddItem={handleAddItem}
            />
        </main>
    );
}
