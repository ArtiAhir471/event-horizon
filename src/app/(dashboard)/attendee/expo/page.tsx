"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    Building2,
    ArrowUpRight,
    Box,
    ChevronLeft,
    ChevronRight,
    Maximize2,
    Video,
    FileText,
    MessageSquare,
    Users
} from "lucide-react"
import { cn } from "@/lib/utils"

const booths = [
    { id: 1, name: "Nebula Systems", tier: "Platinum", desc: "Redefining the edge of cloud computing with neural-optimized hardware.", visitors: "1.2k", color: "from-blue-600/20" },
    { id: 2, name: "Quantum Labs", tier: "Gold", desc: "Quantum encryption solutions for the next decade of digital security.", visitors: "850", color: "from-purple-600/20" },
    { id: 3, name: "Horizon FinTech", tier: "Gold", desc: "Automating global commerce with decentralized liquidity protocols.", visitors: "620", color: "from-pink-600/20" },
    { id: 4, name: "CodeStream", tier: "Silver", desc: "The world's most intelligent IDE, powered by collaborative AI.", visitors: "450", color: "from-emerald-600/20" },
]

export default function ExpoHallPage() {
    const [activeBooth, setActiveBooth] = useState(0)

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Virtual Expo Hall</h2>
                    <p className="text-slate-400">Walk through our immersive partner exhibition and discover the future of tech.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold text-white">2,140 Attendees Online</span>
                </div>
            </div>

            {/* Main 3D Simulation Area */}
            <Card className="glass border-white/5 bg-slate-900/60 overflow-hidden relative min-h-[500px] flex group">
                {/* Background Simulation / Video */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1577412647305-991150c7d163?w=1600&q=80"
                        className="w-full h-full object-cover opacity-30 grayscale-[0.5] transition-transform duration-1000 group-hover:scale-105"
                        alt="3D Expo Hall"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/20 to-slate-950/90" />
                </div>

                {/* Navigation Controls */}
                <div className="absolute top-1/2 -translate-y-1/2 left-4 z-20">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-12 w-12 rounded-full glass hover:bg-primary/20 hover:text-primary"
                        onClick={() => setActiveBooth(prev => Math.max(0, prev - 1))}
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </Button>
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 right-4 z-20">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-12 w-12 rounded-full glass hover:bg-primary/20 hover:text-primary"
                        onClick={() => setActiveBooth(prev => Math.min(booths.length - 1, prev + 1))}
                    >
                        <ChevronRight className="w-6 h-6" />
                    </Button>
                </div>

                {/* Booth Detail Overlay (Simulating being "At the Booth") */}
                <div className="relative z-10 w-full flex flex-col items-center justify-end pb-12 px-6 lg:px-24">
                    <div className="w-full max-w-4xl space-y-8">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 animate-in slide-in-from-bottom-8 duration-500">
                            <div className="space-y-4 flex-1">
                                <div className="flex gap-3">
                                    <span className="px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-[10px] font-black uppercase tracking-widest">
                                        {booths[activeBooth].tier} Partner
                                    </span>
                                    <div className="flex items-center gap-2 px-2 py-1 bg-white/5 rounded-full text-[10px] text-slate-500 font-bold border border-white/5">
                                        <Box className="w-3 h-3" /> 3D Hub Active
                                    </div>
                                </div>
                                <h1 className="text-4xl md:text-6xl font-black text-white leading-none">{booths[activeBooth].name}</h1>
                                <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
                                    {booths[activeBooth].desc}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Button className="h-14 px-8 rounded-2xl font-black text-lg gap-3 shadow-2xl shadow-primary/30 group/btn">
                                    Enter Booth <ArrowUpRight className="w-5 h-5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                </Button>
                                <Button variant="outline" className="h-14 w-14 rounded-2xl glass">
                                    <Maximize2 className="w-6 h-6" />
                                </Button>
                            </div>
                        </div>

                        {/* Quick Actions Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-12 duration-700">
                            <BoothQuickAction icon={Video} label="Live Demo" active />
                            <BoothQuickAction icon={MessageSquare} label="Chat Now" />
                            <BoothQuickAction icon={FileText} label="Resources" />
                            <BoothQuickAction icon={Users} label="Team" />
                        </div>
                    </div>
                </div>
            </Card>

            {/* Directory & Mini Map */}
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-xl font-bold">Partner Directory</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        {booths.map((booth, i) => (
                            <div
                                key={booth.id}
                                onClick={() => setActiveBooth(i)}
                                className={cn(
                                    "p-6 rounded-2xl border transition-all cursor-pointer flex gap-4 items-center group",
                                    activeBooth === i ? "bg-primary/10 border-primary ring-4 ring-primary/10" : "bg-white/5 border-white/5 hover:border-white/20"
                                )}
                            >
                                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center shrink-0">
                                    <Building2 className={cn("w-6 h-6", activeBooth === i ? "text-primary" : "text-slate-500")} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-white group-hover:text-primary transition-colors">{booth.name}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{booth.tier}</span>
                                        <span className="w-1 h-1 rounded-full bg-slate-700" />
                                        <span className="text-[10px] text-slate-500 font-bold">{booth.visitors} Visited</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <Card className="glass border-white/5 bg-slate-900/40 p-6 flex flex-col justify-between">
                    <div className="space-y-4">
                        <h3 className="font-bold">Hall Mini Map</h3>
                        <div className="aspect-square rounded-2xl bg-slate-950 border border-white/5 relative overflow-hidden flex items-center justify-center">
                            {/* Grid Lines */}
                            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />

                            {/* Booth Blobs */}
                            <div className="relative w-full h-full p-8 grid grid-cols-2 gap-4">
                                {booths.map((booth, i) => (
                                    <div
                                        key={booth.id}
                                        className={cn(
                                            "rounded-lg border-2 transition-all flex items-center justify-center font-black text-[10px] uppercase",
                                            activeBooth === i ? "bg-primary border-primary shadow-[0_0_20px_rgba(124,58,237,0.5)] scale-110" : "bg-white/5 border-white/10 text-slate-600"
                                        )}
                                    >
                                        B{i + 1}
                                    </div>
                                ))}
                            </div>

                            {/* Current Position Marker */}
                            <div className="absolute bottom-4 right-4 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                                <span className="text-[10px] font-bold text-slate-500 uppercase">You are here</span>
                            </div>
                        </div>
                    </div>
                    <Button variant="ghost" className="w-full mt-4 text-xs text-slate-500">Expand Navigation System</Button>
                </Card>
            </div>
        </div>
    )
}

function BoothQuickAction({ icon: Icon, label, active }: any) {
    return (
        <div className={cn(
            "flex-1 p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all cursor-pointer",
            active
                ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105"
                : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:border-white/20"
        )}>
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
        </div>
    )
}
