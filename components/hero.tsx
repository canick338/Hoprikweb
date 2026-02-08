"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="min-h-[80vh] flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6">
                    Hoprik
                </h1>
                <p className="text-xl sm:text-2xl text-white/60 max-w-2xl font-light tracking-tight leading-relaxed">
                    Пиздатый разработчик, ориентированный делать код во славу гойде, производительность и современную assтетику. Рекордсмен по пиву.
                </p>
                <div className="mt-10 flex gap-4">
                    <div className="h-1 w-20 bg-white/20 rounded-full"></div>
                </div>
            </motion.div>
        </section>
    );
}
