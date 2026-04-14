"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import SlideWrapper from "./SlideWrapper"
import ShareCard from "../ShareCard"
import { WrappedStats } from "@/lib/types"

interface SlideProps {
    stats: WrappedStats
    onDownload: () => void
}

export default function Slide8Final({ stats, onDownload }: SlideProps) {
    return (
        <SlideWrapper gradient="radial-gradient(ellipse at 30% 50%, rgba(110,231,183,0.1), transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(129,140,248,0.1), transparent 50%)">
            <div className="flex flex-col items-center w-full">
                <motion.div
                    id="share-card-container"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
                    className="w-full max-w-[400px]"
                >
                    <ShareCard stats={stats} />
                </motion.div>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-12 w-full max-w-[400px] flex flex-col gap-4"
                >
                    <button
                        onClick={onDownload}
                        className="w-full py-4 rounded-full font-bold text-lg text-[#080b0f] uppercase tracking-widest"
                        style={{
                            background: 'linear-gradient(135deg, #6ee7b7, #818cf8)',
                            transform: 'translateZ(0)'
                        }}
                    >
                        Download Card ↓
                    </button>

                    <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://gh-wrapped.vercel.app')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#6ee7b7] font-bold text-sm tracking-wide hover:underline cursor-pointer"
                    >
                        Share this on LinkedIn →
                    </a>

                    <p className="mt-4 text-[11px] font-medium text-slate-500 uppercase tracking-[0.2em]">
                        Built by Vivek Joshi · github.com/vivekjoshi873
                    </p>
                </motion.div>
            </div>
        </SlideWrapper>
    )
}
