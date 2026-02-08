import { getRepos } from "@/lib/github";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import Navbar from "@/components/navbar";

export default async function ProjectsPage() {
    const projects = await getRepos("hoprik");

    return (
        <main className="min-h-screen bg-transparent">
            <Navbar />
            <div className="container mx-auto px-4 py-32">
                <h1 className="text-4xl font-bold text-white mb-10 text-center">Мои Проекты</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project: any, index: number) => (
                        <Card key={index} className="group h-full overflow-hidden bg-black/40 backdrop-blur-xl border-white/10 hover:border-white/20 transition-colors">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1">
                                        <CardTitle className="text-white truncate">{project.title}</CardTitle>
                                        <div className="flex gap-2 flex-wrap">
                                            {project.tags.map((tag: string) => (
                                                <span key={tag} className="text-xs text-white/60 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <Link href={project.link} target="_blank" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowUpRight className="w-5 h-5 text-white/50 hover:text-white" />
                                    </Link>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-white/70 line-clamp-3 mb-4">
                                    {project.description}
                                </p>
                                <div className="flex items-center gap-1 text-white/40 text-sm mt-auto">
                                    <Star className="w-4 h-4" /> {project.stars}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </main>
    );
}
