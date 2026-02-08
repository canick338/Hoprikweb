"use client";

import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const projects = [
    {
        title: "Hoprik Web",
        description: "Мое личное портфолио, созданное на Next.js и Tailwind CSS.",
        tags: ["Next.js", "React", "Tailwind"],
        link: "https://github.com/hoprik/hoprikweb-nextjs", // Assuming this is the repo
        image: "/hoprik.png" // Using the existing image as placeholder
    },
    // Add more projects here as placeholders or from the old data
    {
        title: "Project Alpha",
        description: "Высокопроизводительная серверная система для обработки данных.",
        tags: ["Python", "FastAPI", "Redis"],
        link: "#",
        image: null
    }
];

export function ProjectList() {
    return (
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-20">
            <h2 className="text-3xl font-bold tracking-tight mb-8 text-white">Избранные проекты</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <Card className="group h-full overflow-hidden bg-black/40 backdrop-blur-xl border-white/10 hover:border-white/20 transition-colors">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1">
                                        <CardTitle className="text-white">{project.title}</CardTitle>
                                        <div className="flex gap-2">
                                            {project.tags.map(tag => (
                                                <span key={tag} className="text-xs text-white/60 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <Link href={project.link} className="opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowUpRight className="w-5 h-5 text-white/50 hover:text-white" />
                                    </Link>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-white/70">
                                    {project.description}
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
