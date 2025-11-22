"use client";

import { useState } from "react";
import { HeroTitle, SectionHeader, BodyText } from "@/components/ui/typography";
import { AntigravityCard } from "@/components/ui/antigravity-card";
import { AvatarViewer } from "@/components/caliper/avatar-viewer";
import { SmartCamera } from "@/components/curator/smart-camera";
import { Scan, ArrowRight, Check, Shirt } from "lucide-react";
import { motion } from "framer-motion";

export default function CaliperPage() {
    const [step, setStep] = useState<"intro" | "scan" | "processing" | "result">("intro");
    const [measurements, setMeasurements] = useState<any>(null);
    const [tryOnItems, setTryOnItems] = useState<string[]>([]);

    const handleScanComplete = () => {
        setStep("processing");
        setTimeout(() => {
            setMeasurements({
                height: "182 cm",
                chest: "102 cm",
                waist: "84 cm",
                inseam: "81 cm",
            });
            setStep("result");
        }, 3000);
    };

    const toggleTryOn = (item: string) => {
        if (tryOnItems.includes(item)) {
            setTryOnItems(tryOnItems.filter(i => i !== item));
        } else {
            setTryOnItems([...tryOnItems, item]);
        }
    };

    return (
        <main className="min-h-screen bg-void text-foreground p-8 md:p-12 relative flex flex-col">
            {/* Header */}
            <div className="mb-8">
                <HeroTitle className="text-5xl md:text-7xl mb-2">The Caliper</HeroTitle>
                <BodyText>Virtual Tailor & Digital Twin.</BodyText>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-6xl mx-auto">

                {step === "intro" && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center space-y-8 max-w-xl"
                    >
                        <div className="w-32 h-32 mx-auto rounded-full bg-accent-gold/10 flex items-center justify-center border border-accent-gold/20">
                            <Scan className="w-12 h-12 text-accent-gold" />
                        </div>
                        <div>
                            <SectionHeader className="mb-4">Create Your Digital Twin</SectionHeader>
                            <BodyText>
                                Use your camera to scan your body measurements. We'll generate a photorealistic 3D avatar for virtual try-ons.
                            </BodyText>
                        </div>
                        <button
                            onClick={() => setStep("scan")}
                            className="px-8 py-4 rounded-full bg-accent-gold text-black font-bold text-lg hover:bg-accent-gold/90 transition-all flex items-center gap-2 mx-auto"
                        >
                            Start Scan <ArrowRight className="w-5 h-5" />
                        </button>
                    </motion.div>
                )}

                {step === "scan" && (
                    <div className="w-full h-[600px] rounded-2xl overflow-hidden relative">
                        <SmartCamera onCapture={handleScanComplete} onClose={() => setStep("intro")} />
                        <div className="absolute top-8 left-0 right-0 text-center pointer-events-none z-[70]">
                            <span className="bg-black/60 text-white px-4 py-2 rounded-full backdrop-blur">
                                Stand back and ensure full body visibility
                            </span>
                        </div>
                    </div>
                )}

                {step === "processing" && (
                    <div className="text-center space-y-6">
                        <div className="relative w-24 h-24 mx-auto">
                            <div className="absolute inset-0 border-4 border-accent-gold/30 rounded-full" />
                            <div className="absolute inset-0 border-4 border-t-accent-gold rounded-full animate-spin" />
                        </div>
                        <div>
                            <SectionHeader>Constructing 3D Model...</SectionHeader>
                            <BodyText>Analyzing body geometry and calculating metrics.</BodyText>
                        </div>
                    </div>
                )}

                {step === "result" && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full h-[700px]">
                        {/* 3D Viewer */}
                        <div className="lg:col-span-2 h-full bg-card rounded-2xl border border-card-border overflow-hidden relative">
                            <AvatarViewer clothingItems={tryOnItems} />

                            {/* Try On Controls Overlay */}
                            <div className="absolute top-6 right-6 flex flex-col gap-4">
                                <AntigravityCard
                                    className={`p-3 cursor-pointer transition-colors ${tryOnItems.includes('jacket') ? 'border-accent-teal bg-accent-teal/10' : ''}`}
                                    onClick={() => toggleTryOn('jacket')}
                                    liftAmount={2}
                                >
                                    <Shirt className={`w-6 h-6 ${tryOnItems.includes('jacket') ? 'text-accent-teal' : 'text-white/50'}`} />
                                </AntigravityCard>
                            </div>
                        </div>

                        {/* Measurements Panel */}
                        <div className="space-y-6">
                            <AntigravityCard className="h-full flex flex-col">
                                <SectionHeader className="mb-6 border-b border-white/10 pb-4">Your Metrics</SectionHeader>

                                <div className="space-y-6 flex-1">
                                    {Object.entries(measurements).map(([key, value]) => (
                                        <div key={key} className="flex justify-between items-center">
                                            <span className="text-foreground/60 capitalize">{key}</span>
                                            <span className="text-xl font-display font-bold text-accent-gold">{value as string}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/10">
                                    <div className="flex items-center gap-3 text-accent-teal mb-2">
                                        <Check className="w-5 h-5" />
                                        <span className="font-bold">Profile Active</span>
                                    </div>
                                    <BodyText className="text-sm">
                                        Your digital twin is ready. Use it in The Engine to find your perfect fit.
                                    </BodyText>
                                </div>
                            </AntigravityCard>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
