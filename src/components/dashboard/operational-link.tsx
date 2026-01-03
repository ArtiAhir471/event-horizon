"use client"

import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, LucideIcon } from "lucide-react"
import { motion } from "framer-motion"

interface OperationalLinkProps {
    icon: LucideIcon
    label: string
    count?: string
    href: string
    color?: string
}

export function OperationalLink({ icon: Icon, label, count, href, color = "text-primary" }: OperationalLinkProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.01, x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
            <Link href={href} className="block group">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 group-hover:border-primary/50 group-hover:bg-white/[0.05] transition-all flex items-center justify-between cursor-pointer shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl bg-slate-800 border border-white/5 ${color} group-hover:bg-primary/20 transition-colors`}>
                            <Icon className="w-5 h-5 shadow-sm" />
                        </div>
                        <div>
                            <h4 className="font-bold text-white group-hover:text-primary transition-colors">{label}</h4>
                            {count && <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{count}</p>}
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-slate-700 group-hover:text-primary transition-colors">
                        <LayoutDashboard className="w-4 h-4" />
                    </Button>
                </div>
            </Link>
        </motion.div>
    )
}
