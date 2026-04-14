"use client"

import { useEffect, useState } from "react"
import { motion, animate, useMotionValue, useTransform } from "framer-motion"
import SlideWrapper from "./SlideWrapper"
import { WrappedStats } from "@/lib/types"
import { formatNumber } from "@/utils/formatters"

interface SlideProps {
    stats: WrappedStats
}

export default function Slide5Stars({ stats }: SlideProps) {
    const count = useMotionValue(0)
    const rounded = useTransform(count, latest => formatNumber(Math.round(latest)))

    useEffect(() => {
        const controls = animate(count, stats.totalStars, {
            duration: 2.5,
            ease: [0.22, 1, 0.36, 1],
        })
        return controls.stop
    }, [count, stats.totalStars])

    return (
        <SlideWrapper gradient="radial-gradient(ellipse at 50% 0%, rgba(251,191,36,0.1), transparent 60%)">
            <div className="flex flex-col items-center relative h-full w-full">
                {/* Star Rain */}
                {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ y: '-10vh', x: `${Math.random() * 100}%`, opacity: Math.random() * 0.4 + 0.4 }}
                        animate={{ y: '110vh' }}
                        transition={{
                            repeat: Infinity,
                            duration: Math.random() * 3 + 3,
                            delay: Math.random() * 2,
                            ease: 'linear'
                        }}
                        className="absolute"
                        style={{ color: '#fbbf24', fontSize: `${Math.random() * 8 + 8}px` }}
                    >
                        ⭐
                    </motion.div>
                ))}

                <div className="z-10 flex flex-col items-center">
                    <p className="mb-6 text-xs font-bold tracking-[0.2em] text-[#64748b] uppercase">
                        TOTAL STARS EARNED
                    </p>

                    <motion.h1
                        className="text-8xl md:text-9xl font-black text-[#fbbf24] py-4"
                    >
                        <motion.span>{rounded}</motion.span>
                    </motion.h1>

                    <p className="mt-2 text-3xl font-bold text-slate-100 mb-12">
                        stars
                    </p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2.2 }}
                        className="bg-[#0f1318] border border-solid border-[#1a1f27] rounded-xl p-4 flex items-center gap-3"
                    >
                        <span className="text-[#fbbf24] font-bold">★</span>
                        <span className="text-sm font-bold text-slate-300">
                            {stats.topRepo.name} — {stats.topRepo.stars} stars
                        </span>
                    </motion.div>
                </div>
            </div>
        </SlideWrapper>
    )
}
