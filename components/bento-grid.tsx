"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Github, Send, Mail, Code2, Monitor } from "lucide-react";
import Link from "next/link";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);
dayjs.extend(timezone);

function getExactAge(date: string) {
    dayjs.tz.setDefault("Europe/Moscow");
    const today = dayjs();
    const birthdateObj = dayjs(new Date(date).getTime()).utc().tz();
    return Math.trunc(today.diff(birthdateObj, "year", true) * Math.pow(10, 3)) / Math.pow(10, 3);
}

function getExperienceTime() {
    const start = dayjs("2020-01-01");
    const today = dayjs();
    return Math.trunc(today.diff(start, "year", true) * 10) / 10;
}


export function BentoGrid() {
    const age = getExactAge("2008-10-10");
    // const exp = getExperienceTime(); // Or use a static "4 года" etc. depending on phrasing. User said "уже занимается этим...". I'll format as requested.

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-10">
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4"
            >
                {/* Large About Block */}
                <motion.div variants={item} className="md:col-span-2 md:row-span-1">
                    <Card className="h-full bg-black/40 backdrop-blur-xl border-white/10 hover:border-white/20 transition-colors">
                        <CardHeader>
                            <CardTitle className="text-3xl text-white">Обо мне</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-lg text-white/70 leading-relaxed font-light">
                            <p>
                                Привет, меня зовут <span className="text-white font-medium">Хоприк</span>. Мне <span className="text-white font-medium">{age}</span> лет и увлекаюсь программированием.
                            </p>
                            <p>
                                Я занимаюсь этим уже более 4 лет и владею такими языками и технологиями, как python, java, c#, frontend, js, react, express и другие.
                            </p>
                            <p>
                                Кроме того, я интересуюсь другими IT-направлениями: 3D-моделированием, видеомонтажом, фотошопом.
                            </p>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Tech Stack */}
                <motion.div variants={item} className="md:col-span-2 md:row-start-2 md:col-start-1">
                    <Card className="h-full bg-black/40 backdrop-blur-xl border-white/10 hover:border-white/20 transition-colors">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-white">
                                <Code2 className="w-5 h-5" /> Стек технологий
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-wrap gap-2">
                            {["Python", "Java", "C#", "TypeScript", "React", "Next.js", "Express", "PostgreSQL", "Tailwind", "Framer Motion"].map((tech) => (
                                <span key={tech} className="px-3 py-1 bg-white/10 text-white rounded-full text-sm font-medium border border-white/5 hover:bg-white/20 transition-colors cursor-default">
                                    {tech}
                                </span>
                            ))}
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Socials */}
                <motion.div variants={item} className="md:col-span-1 md:row-span-1">
                    <Card className="h-full bg-black/40 backdrop-blur-xl border-white/10 hover:border-white/20 transition-colors">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-white">
                                <Monitor className="w-5 h-5" /> Контакты
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-3">
                            <Link href="https://t.me/hoprik" target="_blank" className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 transition-colors text-white/80 hover:text-white">
                                <Send className="w-5 h-5" />
                                <span>Telegram</span>
                            </Link>
                            <Link href="https://github.com/hoprik" target="_blank" className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 transition-colors text-white/80 hover:text-white">
                                <Github className="w-5 h-5" />
                                <span>GitHub</span>
                            </Link>
                            <Link href="mailto:42morozov42@gmail.com" target="_blank" className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 transition-colors text-white/80 hover:text-white">
                                <Mail className="w-5 h-5" />
                                <span>Email</span>
                            </Link>
                        </CardContent>
                    </Card>
                </motion.div>
            </motion.div>
        </section>
    );
}
