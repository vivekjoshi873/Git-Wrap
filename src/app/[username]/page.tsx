"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useGitHubData } from "@/hooks/useGitHubData"
import LoadingScreen from "@/components/LoadingScreen"
import ProgressDots from "@/components/ProgressDots"

// Slides
import Slide1Intro from "@/components/slides/Slide1Intro"
import Slide2Commits from "@/components/slides/Slide2Commits"
import Slide3Language from "@/components/slides/Slide3Language"
import Slide4Streak from "@/components/slides/Slide4Streak"
import Slide5Stars from "@/components/slides/Slide5Stars"
import Slide6BusiestDay from "@/components/slides/Slide6BusiestDay"
import Slide7TopRepo from "@/components/slides/Slide7TopRepo"
import Slide8Final from "@/components/slides/Slide8Final"

export default function WrappedPage() {
    const params = useParams()
    const username = params?.username as string
    const router = useRouter()
    const { stats, loading, error } = useGitHubData(username)
    const [currentSlide, setCurrentSlide] = useState(0)
    const totalSlides = 8

    const nextSlide = useCallback(() => {
        if (currentSlide < totalSlides - 1) {
            setCurrentSlide(prev => prev + 1)
        }
    }, [currentSlide, totalSlides])

    const prevSlide = useCallback(() => {
        if (currentSlide > 0) {
            setCurrentSlide(prev => prev - 1)
        }
    }, [currentSlide])

    const downloadCard = async () => {
        const el = document.getElementById('share-card-container')
        if (!el) return
        const { toPng } = await import('html-to-image')
        const dataUrl = await toPng(el, {
            quality: 1.0,
            pixelRatio: 3
        })
        const link = document.createElement('a')
        link.download = `github-wrapped-${username}.png`
        link.href = dataUrl
        link.click()
    }

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight" || e.key === " ") nextSlide()
            if (e.key === "ArrowLeft") prevSlide()
            if (e.key === "Escape") router.push("/")
        }
        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [nextSlide, prevSlide, router])

    const CurrentSlideComponent = useMemo(() => {
        if (!stats) return null
        switch (currentSlide) {
            case 0: return <Slide1Intro stats={stats} />
            case 1: return <Slide2Commits stats={stats} />
            case 2: return <Slide3Language stats={stats} />
            case 3: return <Slide4Streak stats={stats} />
            case 4: return <Slide5Stars stats={stats} />
            case 5: return <Slide6BusiestDay stats={stats} />
            case 6: return <Slide7TopRepo stats={stats} />
            case 7: return <Slide8Final stats={stats} onDownload={downloadCard} />
            default: return null
        }
    }, [currentSlide, stats, username]) // Removed invalid onDownload ref

    if (loading) return <LoadingScreen username={username} />

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#080b0f] px-6 text-center">
                <div className="dot-grid opacity-[0.1]" />
                <div className="max-w-md">
                    <h2 className="text-3xl font-black text-slate-50 mb-4 tracking-tight">
                        Whoops!
                    </h2>
                    <p className="text-slate-500 text-lg mb-8">
                        {error.includes('404')
                            ? `Hmm, we couldn't find @${username} on GitHub.`
                            : "Something went wrong while generating your wrapped experience."}
                    </p>
                    <button
                        onClick={() => router.push('/')}
                        className="px-8 py-3 rounded-full font-bold text-sm bg-[#1a1f27] text-[#6ee7b7] border border-solid border-[#252b35] hover:bg-[#252b35] transition-colors"
                    >
                        ← Try another username
                    </button>
                </div>
            </div>
        )
    }

    if (!stats) return null

    return (
        <main className="fixed inset-0 bg-[#080b0f] overflow-hidden">
            {/* Top Bar */}
            <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6 px-8 pointer-events-none">
                <div className="font-mono text-[13px] tracking-[0.2em] text-[#6ee7b7] uppercase pointer-events-auto cursor-pointer" onClick={() => router.push('/')}>
                    gh wrapped
                </div>
                <ProgressDots total={totalSlides} current={currentSlide} />
                <div className="hidden md:block pointer-events-auto">
                    <button
                        onClick={() => setCurrentSlide(totalSlides - 1)}
                        className="text-xs font-bold text-slate-500 hover:text-slate-50 transition-colors uppercase tracking-[0.1em]"
                    >
                        Skip to end →
                    </button>
                </div>
            </div>

            {/* Slide Container */}
            <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(e, { offset }) => {
                    if (offset.x < -80) nextSlide()
                    if (offset.x > 80) prevSlide()
                }}
                className="h-full w-full cursor-grab active:cursor-grabbing"
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        className="h-full w-full"
                    >
                        <div className="h-full w-full flex items-center justify-center">
                            {CurrentSlideComponent}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </motion.div>

            {/* Navigation Buttons */}
            <div className="fixed bottom-10 left-0 right-0 z-50 flex items-center justify-center gap-4 px-6">
                {currentSlide > 0 && (
                    <button
                        onClick={prevSlide}
                        className="px-8 py-4 rounded-full font-bold text-sm bg-[#1a1f27] text-slate-500 border border-solid border-[#252b35] hover:text-slate-50 transition-all active:scale-95 shadow-lg"
                    >
                        ← Back
                    </button>
                )}
                <button
                    onClick={currentSlide === 7 ? downloadCard : nextSlide}
                    className="px-8 py-4 min-w-[140px] rounded-full font-bold text-sm text-[#080b0f] transition-all hover:scale-[1.04] active:scale-[0.96] shadow-xl"
                    style={{ background: 'linear-gradient(135deg, #6ee7b7, #818cf8)' }}
                >
                    {currentSlide === totalSlides - 1 ? 'Download Card ↓' : 'Next →'}
                </button>
            </div>
        </main>
    )
}
