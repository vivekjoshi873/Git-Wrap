"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"

interface SlideWrapperProps {
    children: ReactNode
    gradient: string
}

export default function SlideWrapper({ children, gradient }: SlideWrapperProps) {
    return (
        <div
            className="relative flex h-full w-full items-center justify-center overflow-hidden"
            style={{ background: gradient }}
        >
            <div className="dot-grid opacity-[0.06]" />
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.05, y: -30 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full max-w-[480px] p-8 text-center"
            >
                {children}
            </motion.div>
        </div>
    )
}
