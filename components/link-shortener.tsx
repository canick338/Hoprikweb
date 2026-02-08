"use client";

import { useState } from "react";
import { Copy, Link as LinkIcon, ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function LinkShortener() {
    const [url, setUrl] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setShortUrl("");

        if (!url.startsWith("http")) {
            setError("Ссылка должна начинаться с http:// или https://");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/v1/link/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url }),
            });
            const json = await res.json();
            if (json.url) {
                setShortUrl(`https://${typeof window !== 'undefined' ? window.location.host : ''}/u/${json.url}`);
            } else {
                setError("Ошибка при создании ссылки");
            }
        } catch (err) {
            setError("Произошла ошибка сети");
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(shortUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Card className="h-full bg-black/40 backdrop-blur-xl border-white/10 hover:border-white/20 transition-colors overflow-hidden">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                    <LinkIcon className="w-5 h-5" /> Сократитель ссылок
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Вставьте ссылку..."
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center justify-center gap-2 bg-white text-black font-medium py-2 rounded-lg hover:bg-white/90 transition-colors disabled:opacity-50"
                    >
                        {loading ? "Создание..." : <>Собрать <ArrowRight className="w-4 h-4" /></>}
                    </button>
                </form>

                <AnimatePresence>
                    {error && (
                        <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-red-400 text-sm"
                        >
                            {error}
                        </motion.p>
                    )}
                    {shortUrl && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white/5 border border-white/10 rounded-lg p-3 flex items-center justify-between"
                        >
                            <span className="text-white text-sm truncate max-w-[180px]">{shortUrl}</span>
                            <button
                                onClick={copyToClipboard}
                                className="p-2 hover:bg-white/10 rounded-md transition-colors text-white"
                            >
                                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </CardContent>
        </Card>
    );
}
