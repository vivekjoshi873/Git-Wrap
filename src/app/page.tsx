"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"

export default function LandingPage() {
  const [inputValue, setInputValue] = useState("")
  const [isError, setIsError] = useState(false)
  const router = useRouter()

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!inputValue.trim()) {
      setIsError(true)
      setTimeout(() => setIsError(false), 500)
      return
    }
    router.push(`/${inputValue.trim()}`)
  }

  const examples = ["torvalds", "gaearon", "vivekjoshi873"]

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#080b0f] overflow-hidden">
      {/* Background elements */}
      <div className="dot-grid opacity-[0.15]" />

      {/* Floating Orbs */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute top-[20%] left-[15%] w-64 h-64 bg-[#6ee7b7]/10 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[20%] right-[15%] w-80 h-80 bg-[#818cf8]/10 rounded-full blur-[140px]"
      />
      <motion.div
        animate={{ y: [0, -25, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 2 }}
        className="absolute top-[40%] right-[30%] w-48 h-48 bg-[#fbbf24]/10 rounded-full blur-[100px]"
      />

      <div className="relative z-10 w-full max-w-[560px] px-6 text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <div className="h-[1px] flex-1 bg-[#1a1f27]" />
          <span className="font-mono text-[13px] tracking-[0.2em] text-[#6ee7b7] uppercase">gh wrapped</span>
          <div className="h-[1px] flex-1 bg-[#1a1f27]" />
        </motion.div>

        {/* Headline */}
        <h1 className="flex flex-col gap-2 mb-8">
          <motion.span
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold text-[#f1f5f9] tracking-tight"
          >
            Your GitHub year,
          </motion.span>
          <motion.span
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="text-5xl md:text-7xl font-extrabold text-[#6ee7b7] tracking-tight"
          >
            beautifully wrapped.
          </motion.span>
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-[#64748b] text-lg leading-relaxed mb-12 max-w-[460px] mx-auto"
        >
          Enter any GitHub username and get a beautiful year-in-review. <br />
          No login required.
        </motion.p>

        {/* Input Form */}
        <motion.form
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1, x: isError ? [0, -10, 10, -10, 10, 0] : 0 }}
          transition={{ duration: 0.7, delay: 1, x: { duration: 0.4 } }}
          onSubmit={handleSubmit}
          className={`flex items-center gap-2 bg-[#0f1318] border ${isError ? 'border-red-500' : 'border-[#1a1f27]'} rounded-full p-1.5 pl-6 focus-within:border-[#6ee7b7]/50 transition-colors shadow-2xl`}
        >
          <input
            type="text"
            placeholder="vivekjoshi873"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-[#f1f5f9] text-base font-mono placeholder-[#252b35]"
          />
          <button
            type="submit"
            className="bg-gradient-to-br from-[#6ee7b7] to-[#818cf8] px-6 py-3 rounded-full text-[#080b0f] font-bold text-sm tracking-wide transition-transform hover:scale-[1.04] active:scale-[0.96]"
            style={{ background: 'linear-gradient(135deg, #6ee7b7, #818cf8)' }}
          >
            Generate →
          </button>
        </motion.form>

        {/* Examples */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <span className="text-xs font-medium text-slate-500 uppercase tracking-widest">Try:</span>
          {examples.map(ex => (
            <button
              key={ex}
              onClick={() => setInputValue(ex)}
              className="px-3.5 py-1.5 rounded-full border border-solid border-[#252b35] bg-[#1a1f27] text-[#6ee7b7] text-[12px] font-bold hover:bg-[#252b35] transition-colors"
            >
              {ex}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-8 w-full text-center px-4">
        <p className="text-[#64748b] text-[12px] font-medium tracking-wide">
          Built by <span className="text-slate-100">Vivek Joshi</span> · GitHub REST API · No login required
        </p>
        <a
          href="https://github.com/vivekjoshi873/gh-wrapped"
          target="_blank"
          className="inline-block mt-2 text-[#64748b] text-[11px] font-medium hover:text-[#6ee7b7] transition-colors underline underline-offset-4"
        >
          View Source
        </a>
      </footer>
    </main>
  )
}
