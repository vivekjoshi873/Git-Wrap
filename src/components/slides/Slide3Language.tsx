"use client"

import { motion } from "framer-motion"
import SlideWrapper from "./SlideWrapper"
import { WrappedStats } from "@/lib/types"
import { getLanguageColor } from "@/utils/formatters"

interface SlideProps {
    stats: WrappedStats
}

export default function Slide3Language({ stats }: SlideProps) {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            }
        }
    }

    const item = {
        hidden: { scaleX: 0, opacity: 0 },
        show: { scaleX: 1, opacity: 1 }
    }

    const languageColor = getLanguageColor(stats.topLanguage)

    return (
        <SlideWrapper gradient="radial-gradient(ellipse at 50% 0%, rgba(251,191,36,0.08), transparent 60%)">
            <div className="flex flex-col items-center">
                <p className="mb-6 text-xs font-bold tracking-[0.2em] text-[#64748b] uppercase">
                    YOUR WEAPON OF CHOICE
                </p>

                <div className="flex flex-col items-center gap-4 mb-4">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, type: 'spring', bounce: 0.5 }}
                        style={{ backgroundColor: languageColor }}
                        className="h-20 w-20 rounded-full shadow-[0_0_40px_rgba(251,191,36,0.2)]"
                    />
                    <h2 className="text-6xl md:text-7xl font-black text-[#fbbf24] py-4">
                        {stats.topLanguage.split('').map((char, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + i * 0.05 }}
                                className="inline-block"
                            >
                                {char}
                            </motion.span>
                        ))}
                    </h2>
                </div>

                <motion.div variants={container} initial="hidden" animate="show" className="w-[300px] mt-8 flex flex-col gap-3">
                    {stats.languageBreakdown.map((lang, index) => (
                        <div key={lang.language} className="flex flex-col gap-1">
                            <div className="flex justify-between text-[11px] font-bold text-slate-500 uppercase tracking-widest px-1">
                                <span>{lang.language}</span>
                                <span>{lang.percentage}%</span>
                            </div>
                            <div className="h-2 w-full bg-[#1a1f27] rounded-full overflow-hidden">
                                <motion.div
                                    variants={item}
                                    transition={{ duration: 1, ease: 'easeOut' }}
                                    style={{ width: `${lang.percentage}%`, backgroundColor: getLanguageColor(lang.language) }}
                                    className="h-full rounded-full origin-left"
                                />
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </SlideWrapper>
    )
}
