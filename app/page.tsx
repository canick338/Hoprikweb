import { Hero } from "@/components/hero";
import { BentoGrid } from "@/components/bento-grid";
import Navbar from "@/components/navbar";

export default function Home() {
    return (
        <main className="min-h-screen bg-transparent selection:bg-white selection:text-black relative overflow-hidden">
            <Navbar />
            <div className="absolute inset-0 bg-grid pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
            <Hero />
            <BentoGrid />
            <footer className="py-10 text-center text-sm text-muted-foreground border-t border-border/40">
                <p>© {new Date().getFullYear()} Hoprik. All rights reserved.</p>
                <p className="mt-2 text-xs">Built with Next.js, Tailwind, and Framer Motion.</p>
            </footer>
        </main>
    );
}