"use client"

import { useEffect, useState } from "react"
import { motion, animate, useMotionValue, useTransform } from "framer-motion"
import SlideWrapper from "./SlideWrapper"
import { WrappedStats } from "@/lib/types"

interface SlideProps {
    stats: WrappedStats
}

export default function Slide4Streak({ stats }: SlideProps) {
    const count = useMotionValue(0)
    const rounded = useTransform(count, latest => Math.round(latest))

    useEffect(() => {
        const controls = animate(count, stats.longestStreak, {
            duration: 2.5,
            ease: [0.22, 1, 0.36, 1],
        })
        return controls.stop
    }, [count, stats.longestStreak])

    const getFlavorText = (streak: number) => {
        if (streak < 3) return "Every day you code is a win. 🎯"
        if (streak < 7) return "A whole work week! Impressive. 📅"
        if (streak < 14) return "Two solid weeks. You're on fire. 🔥"
        return "Legendary consistency. Frame this. 🏆"
    }

    const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

    return (
        <SlideWrapper gradient="radial-gradient(ellipse at 50% 0%, rgba(239,68,68,0.08), transparent 60%)">
            <div className="flex flex-col items-center">
                <p className="mb-6 text-xs font-bold tracking-[0.2em] text-[#64748b] uppercase">
                    YOUR LONGEST STREAK
                </p>

                <motion.h1
                    className="text-8xl md:text-[128px] font-black text-[#ef4444] py-4"
                >
                    <motion.span>{rounded}</motion.span>
                </motion.h1>

                <p className="mt-2 text-2xl font-bold text-slate-100 mb-8">
                    days in a row
                </p>

                <div className="flex gap-2 mb-8">
                    {weekdays.map((day, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1 + i * 0.08 }}
                            className={`h-8 w-8 rounded-lg flex items-center justify-center text-[10px] font-bold ${(stats.longestStreak % 7) > i ? 'bg-[#ef4444] text-white' : 'bg-[#1a1f27] text-slate-600 border border-[#252b35] border-solid'
                                }`}
                        >
                            {day[0]}
                        </motion.div>
                    ))}
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2 }}
                    className="max-w-[340px] text-lg text-slate-500 font-medium"
                >
                    {getFlavorText(stats.longestStreak)}
                </motion.p>
            </div>
        </SlideWrapper>
    )
}
