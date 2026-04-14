"use client"

import { motion } from "framer-motion"
import SlideWrapper from "./SlideWrapper"
import { WrappedStats } from "@/lib/types"

interface SlideProps {
    stats: WrappedStats
}

export default function Slide6BusiestDay({ stats }: SlideProps) {
    const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const fullWeekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

    return (
        <SlideWrapper gradient="radial-gradient(ellipse at 50% 0%, rgba(110,231,183,0.08), transparent 60%)">
            <div className="flex flex-col items-center">
                <p className="mb-6 text-xs font-bold tracking-[0.2em] text-[#64748b] uppercase">
                    YOUR MOST PRODUCTIVE DAY
                </p>

                <motion.h2
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, type: 'spring' }}
                    className="text-6xl md:text-8xl font-black text-[#6ee7b7] py-4 mb-4"
                >
                    {stats.busiestDay}
                </motion.h2>

                <div className="flex items-end justify-center gap-2 h-32 mb-8 mt-4">
                    {weekdays.map((day, i) => {
                        const isBusiest = fullWeekdays[i] === stats.busiestDay
                        const randomHeight = Math.floor(Math.random() * 40) + 40
                        return (
                            <div key={day} className="flex flex-col items-center gap-2">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: isBusiest ? '100%' : `${randomHeight}%` }}
                                    transition={{ delay: 0.5 + i * 0.1, duration: 1, ease: 'easeOut' }}
                                    className={`w-10 rounded-t-sm ${isBusiest ? 'bg-[#6ee7b7] shadow-[0_0_20px_rgba(110,231,183,0.3)]' : 'bg-[#1a1f27] border border-solid border-[#252b35]'}`}
                                />
                                <span className={`text-[10px] font-bold uppercase tracking-wider ${isBusiest ? 'text-[#6ee7b7]' : 'text-slate-600'}`}>
                                    {day}
                                </span>
                            </div>
                        )
                    })}
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="max-w-[340px] text-lg text-slate-500 font-medium"
                >
                    You code most on {stats.busiestDay}s. Your future team will love this.
                </motion.p>
            </div>
        </SlideWrapper>
    )
}
