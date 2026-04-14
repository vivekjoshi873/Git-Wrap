"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const messages = [
    "Fetching your commits...",
    "Counting your stars...",
    "Finding your longest streak...",
    "Calculating your top language...",
    "Building your Wrapped...",
]

interface LoadingScreenProps {
    username: string
}

export default function LoadingScreen({ username }: LoadingScreenProps) {
    const [msgIndex, setMsgIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setMsgIndex((prev) => (prev + 1) % messages.length)
        }, 800)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080b0f]">
            <div className="dot-grid opacity-20" />

            <div className="mb-8 overflow-hidden rounded-full border-2 border-solid border-[#6ee7b7] p-1">
                <div className="shimmer h-20 w-20 rounded-full" />
            </div>

            <p className="mb-4 font-mono text-sm tracking-widest text-[#6ee7b7]">
                @{username}
            </p>

            <div className="relative h-6 text-center">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={msgIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="text-lg font-medium text-slate-100"
                    >
                        {messages[msgIndex]}
                    </motion.p>
                </AnimatePresence>
            </div>

            <div className="absolute bottom-16 w-64 max-w-[80vw]">
                <div className="h-0.5 w-full rounded-full bg-[#1a1f27]">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "95%" }}
                        transition={{ duration: 3, ease: "linear" }}
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #6ee7b7, #818cf8)' }}
                    />
                </div>
            </div>
        </div>
    )
}
