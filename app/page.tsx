import { AntigravityCard } from "@/components/ui/antigravity-card";
import { BodyText, HeroTitle, SectionHeader } from "@/components/ui/typography";
import { Shirt, Ruler, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 md:p-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-accent-teal/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-accent-gold/5 blur-[100px]" />
      </div>

      <div className="text-center mb-16 space-y-6 max-w-3xl">
        <HeroTitle>CALIBRE</HeroTitle>
        <SectionHeader className="text-accent-teal">The Fit Curator</SectionHeader>
        <BodyText>
          A modern, AI-driven wardrobe management system. Experience the future of personal styling with physics-based interactions and precise body measurement.
        </BodyText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        <Link href="/curator" className="w-full">
          <AntigravityCard className="h-full flex flex-col items-center text-center space-y-4 hover:border-accent-teal/50 transition-colors">
            <div className="p-4 rounded-full bg-void border border-card-border">
              <Shirt className="w-8 h-8 text-accent-teal" />
            </div>
            <SectionHeader>The Curator</SectionHeader>
            <BodyText className="text-sm">
              Digital wardrobe inventory with AI categorization and drag-and-drop styling.
            </BodyText>
          </AntigravityCard>
        </Link>

        <Link href="/caliper" className="w-full">
          <AntigravityCard className="h-full flex flex-col items-center text-center space-y-4 hover:border-accent-gold/50 transition-colors" liftAmount={15}>
            <div className="p-4 rounded-full bg-void border border-card-border">
              <Ruler className="w-8 h-8 text-accent-gold" />
            </div>
            <SectionHeader>The Caliper</SectionHeader>
            <BodyText className="text-sm">
              Virtual tailor and body scanning with precise 3D visualization.
            </BodyText>
          </AntigravityCard>
        </Link>

        <Link href="/engine" className="w-full">
          <AntigravityCard className="h-full flex flex-col items-center text-center space-y-4 hover:border-accent-teal/50 transition-colors">
            <div className="p-4 rounded-full bg-void border border-card-border">
              <Sparkles className="w-8 h-8 text-accent-teal" />
            </div>
            <SectionHeader>The Engine</SectionHeader>
            <BodyText className="text-sm">
              Personalized style suggestions and fit confidence scoring.
            </BodyText>
          </AntigravityCard>
        </Link>
      </div>
    </main>
  );
}
