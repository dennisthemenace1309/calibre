import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { MobileShell } from "@/components/layout/mobile-shell";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Calibre | The Fit Curator",
  description: "Personal styling and wardrobe management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          outfit.variable,
          syne.variable,
          "antialiased bg-background text-foreground min-h-screen font-sans selection:bg-accent-primary/20"
        )}
      >
        <MobileShell>
          {children}
        </MobileShell>
      </body>
    </html>
  );
}
