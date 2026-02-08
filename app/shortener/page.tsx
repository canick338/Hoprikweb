import { LinkShortener } from "@/components/link-shortener";
import Navbar from "@/components/navbar";

export default function ShortenerPage() {
    return (
        <main className="min-h-screen bg-transparent relative overflow-hidden text-white flex flex-col">
            <div className="absolute inset-0 bg-grid pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-[500px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
            <Navbar />
            <div className="container mx-auto px-4 flex-grow flex flex-col items-center justify-center relative z-10">

                {/* Glowing background effect behind the widget */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-500/20 blur-[100px] rounded-full pointer-events-none -z-10" />

                <div className="w-full max-w-lg mb-8">
                    <h1 className="text-5xl font-bold text-center mb-6 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
                        Коротко и ясно.
                    </h1>
                    <div className="transform transition-transform duration-300 shadow-2xl shadow-blue-500/10 rounded-xl">
                        <LinkShortener />
                    </div>
                </div>
            </div>
        </main>
    );
}
