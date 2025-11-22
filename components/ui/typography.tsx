import { cn } from "@/lib/utils";

export function HeroTitle({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <h1
            className={cn(
                "font-serif text-5xl md:text-7xl font-bold tracking-tighter text-foreground",
                className
            )}
        >
            {children}
        </h1>
    );
}

export function SectionHeader({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <h2
            className={cn(
                "font-serif text-2xl md:text-3xl font-bold tracking-tight text-foreground/90",
                className
            )}
        >
            {children}
        </h2>
    );
}

export function BodyText({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <p
            className={cn(
                "font-sans text-base leading-relaxed text-foreground/70",
                className
            )}
        >
            {children}
        </p>
    );
}
