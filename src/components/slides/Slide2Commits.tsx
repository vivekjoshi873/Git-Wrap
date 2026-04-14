"use client"

import { useEffect, useState } from "react"
import { motion, animate, useMotionValue, useTransform } from "framer-motion"
import SlideWrapper from "./SlideWrapper"
import { WrappedStats } from "@/lib/types"
import { formatNumber } from "@/utils/formatters"

interface SlideProps {
    stats: WrappedStats
}

export default function Slide2Commits({ stats }: SlideProps) {
    const count = useMotionValue(0)
    const rounded = useTransform(count, latest => formatNumber(Math.round(latest)))

    useEffect(() => {
        const controls = animate(count, stats.totalCommits, {
            duration: 2.5,
            ease: [0.22, 1, 0.36, 1],
        })
        return controls.stop
    }, [count, stats.totalCommits])

    const getTier = (count: number) => {
        if (count < 100) return "You're just getting started. Keep shipping! 🌱"
        if (count < 500) return "Solid effort. Consistency is key. 💪"
        if (count < 1000) return "You're in the top tier of contributors. 🔥"
        return "Absolutely elite. GitHub should pay you. 👑"
    }

    return (
        <SlideWrapper gradient="radial-gradient(ellipse at 50% 0%, rgba(129,140,248,0.12), transparent 60%)">
            <div className="flex flex-col items-center">
                <p className="mb-4 text-sm font-bold tracking-[0.15em] text-[#64748b] uppercase">
                    YOU MADE
                </p>

                <motion.h1
                    className="text-8xl md:text-9xl font-black text-gradient py-4"
                >
                    <motion.span>{rounded}</motion.span>
                </motion.h1>

                <p className="mt-2 text-3xl font-bold text-slate-100 mb-8">
                    commits
                </p>

                <motion.p
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2 }}
                    className="max-w-[340px] text-lg text-slate-500 font-medium"
                >
                    {getTier(stats.totalCommits)}
                </motion.p>
            </div>
        </SlideWrapper>
    )
}
