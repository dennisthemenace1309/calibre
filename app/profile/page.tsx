"use client";

import { useState, useEffect } from "react";
import { HeroTitle, SectionHeader, BodyText } from "@/components/ui/typography";
import { AntigravityCard } from "@/components/ui/antigravity-card";
import { LoginScreen } from "@/components/auth/login-screen";
import { Settings, LogOut, ChevronRight, User, Shield, Bell } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { User as SupabaseUser } from "@supabase/supabase-js";

export default function ProfilePage() {
    const [user, setUser] = useState<SupabaseUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check active session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
            setLoading(false);
        });

        // Listen for auth changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => subscription.unsubscribe();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    if (!user) {
        return <LoginScreen />;
    }

    return (
        <main className="min-h-screen bg-background text-foreground p-6 pb-32">
            <div className="max-w-md mx-auto space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <HeroTitle className="text-3xl">Profile</HeroTitle>
                    <button className="p-2 rounded-full hover:bg-foreground/5 transition-colors">
                        <Settings className="w-6 h-6 text-foreground/70" />
                    </button>
                </div>

                {/* User Card */}
                <AntigravityCard className="flex items-center gap-4 p-6">
                    {user.user_metadata.avatar_url ? (
                        <img src={user.user_metadata.avatar_url} alt="Avatar" className="w-20 h-20 rounded-full object-cover" />
                    ) : (
                        <div className="w-20 h-20 rounded-full bg-accent-primary/20 flex items-center justify-center text-2xl font-serif font-bold text-accent-primary">
                            {user.email?.[0].toUpperCase()}
                        </div>
                    )}
                    <div>
                        <SectionHeader className="text-xl">{user.user_metadata.full_name || "User"}</SectionHeader>
                        <BodyText className="text-sm">{user.email}</BodyText>
                        <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent-secondary/10 text-accent-secondary">
                            Premium Member
                        </div>
                    </div>
                </AntigravityCard>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                    <AntigravityCard className="p-4 text-center">
                        <div className="text-3xl font-serif font-bold text-foreground">24</div>
                        <div className="text-xs text-foreground/50 uppercase tracking-wider mt-1">Items</div>
                    </AntigravityCard>
                    <AntigravityCard className="p-4 text-center">
                        <div className="text-3xl font-serif font-bold text-accent-primary">94%</div>
                        <div className="text-xs text-foreground/50 uppercase tracking-wider mt-1">Fit Score</div>
                    </AntigravityCard>
                </div>

                {/* Settings List */}
                <div className="space-y-2">
                    <SectionHeader className="text-lg px-2">Account</SectionHeader>

                    <div className="glass-panel rounded-2xl overflow-hidden">
                        {[
                            { icon: User, label: "Personal Details" },
                            { icon: Bell, label: "Notifications" },
                            { icon: Shield, label: "Privacy & Security" },
                        ].map((item, i) => (
                            <button
                                key={item.label}
                                className={`w-full flex items-center justify-between p-4 hover:bg-foreground/5 transition-colors ${i !== 2 ? "border-b border-foreground/5" : ""
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <item.icon className="w-5 h-5 text-foreground/60" />
                                    <span className="font-medium">{item.label}</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-foreground/30" />
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="w-full py-4 rounded-xl border border-red-500/20 text-red-500 font-medium flex items-center justify-center gap-2 hover:bg-red-500/5 transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    Log Out
                </button>
            </div>
        </main>
    );
}
