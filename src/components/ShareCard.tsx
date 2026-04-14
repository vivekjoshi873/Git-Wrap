"use client"

import { forwardRef } from "react"
import { WrappedStats } from "@/lib/types"
import { formatNumber } from "@/utils/formatters"
import Image from "next/image"

interface ShareCardProps {
    stats: WrappedStats
}

const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(({ stats }, ref) => {
    return (
        <div
            ref={ref}
            style={{
                background: 'linear-gradient(135deg, #080b0f 0%, #0d1117 100%)',
            }}
            className="w-full max-w-[400px] rounded-[20px] border border-solid border-[#1a1f27] p-8 text-center"
        >
            <div className="flex justify-between items-center mb-8 px-1">
                <span className="font-mono text-[10px] tracking-widest text-slate-500 uppercase">gh wrapped 2025</span>
                <span className="font-mono text-[10px] tracking-widest text-slate-500">github.com</span>
            </div>

            <div className="flex items-center gap-4 mb-10 text-left px-2">
                <div className="h-12 w-12 rounded-full border-2 border-solid border-[#6ee7b7] overflow-hidden">
                    <Image src={stats.avatarUrl} alt={stats.username} width={48} height={48} className="object-cover" />
                </div>
                <div>
                    <h3 className="text-xl font-black text-slate-50 tracking-tight leading-none mb-1">{stats.name}</h3>
                    <p className="text-sm font-medium text-slate-500">@{stats.username}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-10">
                <StatBox value={formatNumber(stats.totalCommits)} label="commits" />
                <StatBox value={stats.topLanguage} label="top language" />
                <StatBox value={`${formatNumber(stats.totalStars)} ⭐`} label="stars earned" />
                <StatBox value={`${stats.longestStreak} days`} label="longest streak" />
            </div>

            <p className="text-[13px] font-bold text-[#6ee7b7] py-2">
                github.com/{stats.username}
            </p>
        </div>
    )
})

ShareCard.displayName = "ShareCard"

function StatBox({ value, label }: { value: string, label: string }) {
    return (
        <div className="bg-[#0f1318] border border-solid border-[#1a1f27] rounded-xl p-4 text-left">
            <div className="text-gradient text-[26px] font-black tracking-tighter mb-1 truncate">
                {value}
            </div>
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                {label}
            </div>
        </div>
    )
}

export default ShareCard
