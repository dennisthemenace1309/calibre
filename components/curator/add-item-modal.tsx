"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { AntigravityCard } from "@/components/ui/antigravity-card";
import { BodyText, SectionHeader } from "@/components/ui/typography";
import { Upload, Sparkles, Check, Loader2, X, Camera } from "lucide-react";
import { ClothingItem } from "./item-card";
import { SmartCamera } from "./smart-camera";

interface AddItemModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddItem: (item: ClothingItem) => void;
}

export function AddItemModal({ isOpen, onClose, onAddItem }: AddItemModalProps) {
    const [step, setStep] = useState<"upload" | "camera" | "analyzing" | "details">("upload");
    const [preview, setPreview] = useState<string | null>(null);
    const [urlInput, setUrlInput] = useState("");
    const [formData, setFormData] = useState<Partial<ClothingItem>>({
        tags: [],
    });

    const handleUpload = () => {
        setPreview("#FF5733"); // Mock color
        startAnalysis();
    };

    const handleUrlImport = () => {
        if (!urlInput) return;
        // Simulate fetching from URL
        setPreview("#D97757"); // Mock imported color
        startAnalysis();
    };

    const handleCameraCapture = (imageSrc: string) => {
        setPreview("#00F0FF"); // Mock color for camera capture
        setStep("analyzing");

        // Simulate smarter AI processing
        setTimeout(() => {
            setFormData({
                name: "Techwear Shell Jacket",
                category: "Outerwear",
                imageColor: "#00F0FF",
                tags: ["Waterproof", "Technical", "Size: M", "Material: Gore-Tex"],
            });
            setStep("details");
        }, 2500);
    };

    const startAnalysis = () => {
        setStep("analyzing");
        setTimeout(() => {
            setFormData({
                name: "Structured Orange Blazer",
                category: "Outerwear",
                imageColor: "#FF5733",
                tags: ["Formal", "Statement", "Size: L", "Material: Wool Blend"],
            });
            setStep("details");
        }, 2000);
    };

    const handleSubmit = () => {
        if (formData.name && formData.category) {
            onAddItem({
                id: Math.random().toString(36).substr(2, 9),
                name: formData.name,
                category: formData.category,
                imageColor: formData.imageColor || "#333",
                tags: formData.tags || [],
            });
            reset();
            onClose();
        }
    };

    const reset = () => {
        setStep("upload");
        setPreview(null);
        setFormData({ tags: [] });
    };

    if (step === "camera") {
        return <SmartCamera onCapture={handleCameraCapture} onClose={() => setStep("upload")} />;
    }

    return (
        <Modal isOpen={isOpen} onClose={() => { onClose(); reset(); }} title="Add New Item">
            {step === "upload" && (
                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div
                            className="flex flex-col items-center justify-center py-8 gap-3 border border-dashed border-foreground/10 rounded-2xl hover:border-accent-primary/50 transition-colors cursor-pointer bg-white/5 hover:bg-white/10"
                            onClick={() => setStep("camera")}
                        >
                            <div className="p-3 rounded-full bg-accent-primary/10">
                                <Camera className="w-6 h-6 text-accent-primary" />
                            </div>
                            <div className="text-center">
                                <SectionHeader className="text-base">Smart Scan</SectionHeader>
                                <BodyText className="text-xs">Camera Auto-Detect</BodyText>
                            </div>
                        </div>

                        <div
                            className="flex flex-col items-center justify-center py-8 gap-3 border border-dashed border-foreground/10 rounded-2xl hover:border-accent-secondary/50 transition-colors cursor-pointer bg-white/5 hover:bg-white/10"
                            onClick={handleUpload}
                        >
                            <div className="p-3 rounded-full bg-accent-secondary/10">
                                <Upload className="w-6 h-6 text-accent-secondary" />
                            </div>
                            <div className="text-center">
                                <SectionHeader className="text-base">Upload Photo</SectionHeader>
                                <BodyText className="text-xs">From Gallery</BodyText>
                            </div>
                        </div>
                    </div>

                    {/* Import from URL Section */}
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-foreground/5" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-foreground/40">Or import from web</span>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Paste URL (Zara, Massimo Dutti...)"
                            className="flex-1 bg-white/5 border border-foreground/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent-primary/50 transition-colors"
                            value={urlInput}
                            onChange={(e) => setUrlInput(e.target.value)}
                        />
                        <button
                            className="px-4 py-2 rounded-xl bg-foreground/5 hover:bg-foreground/10 text-foreground/70 font-medium text-sm transition-colors"
                            onClick={handleUrlImport}
                        >
                            Import
                        </button>
                    </div>
                </div>
            )}

            {step === "analyzing" && (
                <div className="flex flex-col items-center justify-center py-12 gap-6">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-xl shadow-lg animate-pulse" style={{ backgroundColor: preview || "#333" }} />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Loader2 className="w-8 h-8 text-white animate-spin" />
                        </div>
                        {/* Scanning Effect */}
                        <div className="absolute inset-0 border-2 border-accent-teal rounded-xl opacity-50 animate-ping" />
                    </div>
                    <div className="text-center space-y-2">
                        <SectionHeader className="text-lg text-accent-teal">Curator AI Analyzing...</SectionHeader>
                        <BodyText className="text-sm">Detecting: Type, Color, Size, Material</BodyText>
                    </div>
                </div>
            )}

            {step === "details" && (
                <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                        <div className="w-24 h-32 rounded-lg shrink-0" style={{ backgroundColor: formData.imageColor }} />
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 text-accent-teal text-sm font-medium">
                                <Sparkles className="w-4 h-4" />
                                AI Identified
                            </div>
                            <input
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="bg-transparent text-2xl font-display font-bold text-foreground focus:outline-none w-full border-b border-transparent focus:border-white/20"
                            />
                            <div className="flex gap-2">
                                <span className="px-2 py-1 rounded bg-white/10 text-xs">{formData.category}</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-foreground/50 mb-2 block">Detected Attributes</label>
                            <div className="flex flex-wrap gap-2">
                                {formData.tags?.map(tag => (
                                    <span key={tag} className="px-3 py-1 rounded-full bg-accent-teal/10 text-accent-teal text-sm flex items-center gap-1 border border-accent-teal/20">
                                        {tag}
                                        <button onClick={() => setFormData({ ...formData, tags: formData.tags?.filter(t => t !== tag) })} className="hover:text-white"><X className="w-3 h-3" /></button>
                                    </span>
                                ))}
                                <button className="px-3 py-1 rounded-full border border-white/10 text-sm hover:bg-white/5 text-foreground/70">+ Add Tag</button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm text-foreground/50 mb-2 block">Occasion</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-sm focus:outline-none focus:border-accent-teal">
                                    <option>Casual</option>
                                    <option>Work</option>
                                    <option>Formal</option>
                                    <option>Evening</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-sm text-foreground/50 mb-2 block">Season</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-sm focus:outline-none focus:border-accent-teal">
                                    <option>All Season</option>
                                    <option>Summer</option>
                                    <option>Winter</option>
                                    <option>Spring/Fall</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleSubmit}
                        className="w-full py-3 rounded-xl bg-accent-teal text-black font-bold hover:bg-accent-teal/90 transition-colors flex items-center justify-center gap-2"
                    >
                        <Check className="w-5 h-5" />
                        Add to Wardrobe
                    </button>
                </div>
            )}
        </Modal>
    );
}
