"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Camera, Scan, Zap, X } from "lucide-react";
import { AntigravityCard } from "@/components/ui/antigravity-card";
import { BodyText } from "@/components/ui/typography";

interface SmartCameraProps {
    onCapture: (imageSrc: string) => void;
    onClose: () => void;
}

export function SmartCamera({ onCapture, onClose }: SmartCameraProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isScanning, setIsScanning] = useState(true);

    // Simulate camera stream (using a placeholder for now as we can't access real camera in this env easily without permissions, 
    // but in a real app we'd use navigator.mediaDevices.getUserMedia)
    useEffect(() => {
        // In a real implementation:
        // navigator.mediaDevices.getUserMedia({ video: true }).then(stream => { ... })
    }, []);

    const handleCapture = () => {
        setIsScanning(false);
        // Simulate capture delay
        setTimeout(() => {
            // Return a mock image URL (solid color for now)
            onCapture("mock-capture-url");
        }, 500);
    };

    return (
        <div className="fixed inset-0 z-[60] bg-black flex flex-col">
            {/* Camera Viewport (Mock) */}
            <div className="relative flex-1 bg-zinc-900 overflow-hidden">
                {/* Mock Video Feed Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

                {/* Scanning Overlay */}
                {isScanning && (
                    <motion.div
                        className="absolute inset-0 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        {/* Guidance Silhouette (Mock) */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-20">
                            <svg viewBox="0 0 100 200" className="h-3/4 w-auto stroke-white fill-none stroke-[0.5]">
                                <path d="M50,20 C60,20 65,25 65,35 C65,45 60,50 50,50 C40,50 35,45 35,35 C35,25 40,20 50,20 Z M35,50 L20,60 L20,150 L35,190 L65,190 L80,150 L80,60 L65,50 Z" />
                            </svg>
                        </div>

                        {/* Scanning Line */}
                        <motion.div
                            className="absolute left-0 right-0 h-0.5 bg-accent-primary/80 shadow-[0_0_20px_rgba(217,119,87,0.5)]"
                            animate={{ top: ["10%", "90%", "10%"] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        />

                        {/* Detection Box Mock */}
                        <motion.div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-accent-primary/30 rounded-lg"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent-primary" />
                            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent-primary" />
                            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent-primary" />
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent-primary" />

                            <div className="absolute -bottom-12 left-0 right-0 text-center space-y-1">
                                <span className="bg-black/50 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-md block w-fit mx-auto">
                                    Align your body within the frame
                                </span>
                                <span className="bg-accent-primary/20 text-accent-primary text-[10px] px-2 py-1 rounded-full backdrop-blur-md block w-fit mx-auto font-medium">
                                    Ensure good lighting
                                </span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-3 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>
            </div>

            {/* Controls */}
            <div className="h-32 bg-black flex items-center justify-center gap-8 pb-8">
                <button className="p-4 rounded-full bg-zinc-800 text-zinc-400 hover:bg-zinc-700 transition-colors">
                    <Zap className="w-6 h-6" />
                </button>

                <button
                    onClick={handleCapture}
                    className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center relative group"
                >
                    <div className="w-16 h-16 rounded-full bg-white group-hover:scale-90 transition-transform duration-200" />
                </button>

                <button className="p-4 rounded-full bg-zinc-800 text-zinc-400 hover:bg-zinc-700 transition-colors">
                    <Scan className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
}
