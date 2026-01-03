"use client"

import React from "react"

interface MetricItemProps {
    label: string
    value: string | number
    trend?: string
    color?: string
}

export function MetricItem({ label, value, trend, color = "text-emerald-400" }: MetricItemProps) {
    return (
        <div className="p-6 md:p-8 hover:bg-white/[0.02] transition-colors group">
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 group-hover:text-slate-400 transition-colors">{label}</p>
            <p className="text-2xl font-black text-white group-hover:scale-105 transition-transform origin-left">{value}</p>
            {trend && <p className={`text-[10px] font-bold ${color} mt-1`}>{trend}</p>}
        </div>
    )
}

export function MetricGrid({ children }: { children: React.ReactNode }) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/5 bg-white/[0.01]">
            {children}
        </div>
    )
}
