"use client"

import { motion } from "framer-motion"
import SlideWrapper from "./SlideWrapper"
import { WrappedStats } from "@/lib/types"
import { getLanguageColor } from "@/utils/formatters"

interface SlideProps {
    stats: WrappedStats
}

export default function Slide7TopRepo({ stats }: SlideProps) {
    const languageColor = getLanguageColor(stats.topRepo.language)

    return (
        <SlideWrapper gradient="radial-gradient(ellipse at 50% 0%, rgba(129,140,248,0.12), transparent 60%)">
            <div className="flex flex-col items-center w-full">
                <p className="mb-8 text-xs font-bold tracking-[0.2em] text-[#64748b] uppercase">
                    YOUR CROWN JEWEL
                </p>

                <motion.div
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    style={{
                        background: 'linear-gradient(135deg, #0f1318, #141922)',
                        animation: 'pulse-glow 3s ease-in-out infinite'
                    }}
                    className="w-full rounded-2xl border border-solid border-[#1a1f27] p-8 text-left"
                >
                    <h3 className="text-3xl font-black text-slate-50 mb-2">
                        {stats.topRepo.name}
                    </h3>

                    <div
                        style={{
                            backgroundColor: `${languageColor}33`,
                            color: languageColor,
                            borderColor: `${languageColor}88`
                        }}
                        className="inline-block px-3 py-1 rounded-full text-[10px] uppercase font-bold border border-solid mb-4"
                    >
                        {stats.topRepo.language}
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-2 min-h-[40px]">
                        {stats.topRepo.description}
                    </p>

                    <div className="flex gap-6 mt-8">
                        <div className="flex items-center gap-1.5 font-bold text-[#fbbf24]">
                            <span className="text-xl">⭐</span>
                            <span className="text-lg">{stats.topRepo.stars}</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-bold text-[#818cf8]">
                            <span className="text-xl">🍴</span>
                            <span className="text-lg">{stats.topRepo.forks}</span>
                        </div>
                    </div>

                    <a
                        href={stats.topRepo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-8 text-[#6ee7b7] text-sm font-bold hover:underline"
                    >
                        View on GitHub →
                    </a>
                </motion.div>
            </div>
        </SlideWrapper>
    )
}
