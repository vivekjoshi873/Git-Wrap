"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import SlideWrapper from "./SlideWrapper"
import { WrappedStats } from "@/lib/types"

interface SlideProps {
    stats: WrappedStats
}

export default function Slide1Intro({ stats }: SlideProps) {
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
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    }

    return (
        <SlideWrapper gradient="radial-gradient(ellipse at 50% 0%, rgba(110,231,183,0.1), transparent 60%)">
            <div className="flex flex-col items-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                    className="relative mb-6"
                >
                    <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-solid border-[#6ee7b7]" style={{ animation: 'float 4s ease-in-out infinite' }}>
                        <Image
                            src={stats.avatarUrl}
                            alt={stats.username}
                            width={80}
                            height={80}
                            className="object-cover"
                        />
                    </div>
                </motion.div>

                <p className="font-mono text-lg tracking-widest text-[#6ee7b7] mb-2">
                    @{stats.username} on GitHub
                </p>

                <motion.div variants={container} initial="hidden" animate="show" className="space-y-2 mt-4">
                    <motion.p variants={item} className="text-[28px] font-bold text-slate-500">
                        Let's see how your
                    </motion.p>
                    <motion.p variants={item} className="text-5xl font-black text-slate-50">
                        2025 looked.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="mt-16 flex flex-col items-center gap-2"
                >
                    <span className="text-sm text-slate-500">Press Next or use arrows →</span>
                    <motion.div
                        animate={{ y: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7 13L12 18L17 13M7 6L12 11L17 6" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </motion.div>
                </motion.div>
            </div>
        </SlideWrapper>
    )
}
