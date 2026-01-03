"use client"

import React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"

interface StatCardProps {
    title: string
    value: string | number
    trend?: string
    label?: string
    icon: LucideIcon
    color?: string
}

export function StatCard({ title, value, trend, label, icon: Icon, color = "text-primary" }: StatCardProps) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <Card className="glass border-white/5 bg-slate-900/40 hover:border-primary/50 transition-colors group">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{title}</CardTitle>
                    <div className={`p-2 rounded-lg bg-white/5 border border-white/5`}>
                        <Icon className={`h-4 w-4 ${color} opacity-70 group-hover:opacity-100 transition-opacity`} />
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex items-baseline gap-2">
                        <div className="text-2xl font-black text-white">{value}</div>
                        {trend && <div className="text-[10px] font-bold text-emerald-400">{trend}</div>}
                    </div>
                    {label && <p className="text-[10px] text-slate-500 mt-2 font-medium tracking-tight">{label}</p>}
                </CardContent>
            </Card>
        </motion.div>
    )
}
