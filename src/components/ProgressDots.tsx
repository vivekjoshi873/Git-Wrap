"use client"

import { motion } from "framer-motion"

interface ProgressDotsProps {
    total: number
    current: number
}

export default function ProgressDots({ total, current }: ProgressDotsProps) {
    return (
        <div className="flex gap-1.5 items-center">
            {Array.from({ length: total }).map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        width: current === i ? 24 : 8,
                        backgroundColor: current === i ? 'var(--accent)' : 'var(--border)',
                        borderColor: current === i ? 'var(--accent)' : 'var(--border)'
                    }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="h-2 rounded-full border border-solid"
                />
            ))}
        </div>
    )
}
