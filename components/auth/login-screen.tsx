"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HeroTitle, BodyText } from "@/components/ui/typography";
import { Apple, Mail } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface LoginScreenProps {
    onLogin?: () => void; // Optional now as we redirect
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
    const [isLoading, setIsLoading] = useState(false);

    const handleGoogleLogin = async () => {
        setIsLoading(true);
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/profile`,
            },
        });
        if (error) console.error("Error logging in:", error.message);
        // No need to set loading false as we redirect
    };

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 bg-background/80 backdrop-blur-xl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md space-y-8"
            >
                <div className="text-center space-y-2">
                    <HeroTitle className="text-4xl md:text-5xl">Calibre</HeroTitle>
                    <BodyText>The Fit Curator</BodyText>
                </div>

                <div className="glass-panel rounded-3xl p-8 space-y-6 shadow-2xl">
                    <div className="space-y-4">
                        <button
                            disabled
                            className="w-full py-4 rounded-xl bg-foreground/10 text-foreground/50 font-bold text-lg flex items-center justify-center gap-3 cursor-not-allowed"
                        >
                            <Apple className="w-5 h-5" />
                            Apple (Coming Soon)
                        </button>

                        <button
                            onClick={handleGoogleLogin}
                            disabled={isLoading}
                            className="w-full py-4 rounded-xl bg-white/5 border border-foreground/10 text-foreground font-bold text-lg flex items-center justify-center gap-3 hover:bg-white/10 transition-colors disabled:opacity-50"
                        >
                            {isLoading ? (
                                <span className="animate-pulse">Connecting...</span>
                            ) : (
                                <>
                                    <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-blue-500 to-green-500" />
                                    Continue with Google
                                </>
                            )}
                        </button>

                        <button
                            disabled
                            className="w-full py-4 rounded-xl bg-transparent border border-foreground/10 text-foreground/50 font-medium flex items-center justify-center gap-3 cursor-not-allowed"
                        >
                            <Mail className="w-5 h-5" />
                            Email (Coming Soon)
                        </button>
                    </div>

                    <div className="text-center">
                        <p className="text-xs text-foreground/40">
                            By continuing, you agree to our Terms of Service and Privacy Policy.
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
