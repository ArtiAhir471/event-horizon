"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
    Plus,
    Clock,
    MapPin,
    Mic2,
    Calendar,
    ArrowLeft,
    MoreVertical,
    GripVertical,
    Save,
    Trash2,
    Monitor,
    Zap
} from "lucide-react"
import Link from "next/link"
import { motion, Reorder } from "framer-motion"

const initialSessions = [
    { id: "s1", time: "09:00 AM", duration: "60 min", title: "Opening Keynote: The AI Renaissance", speaker: "Dr. Elena Vance", hall: "Grand Hall", type: "Keynote" },
    { id: "s2", time: "10:30 AM", duration: "45 min", title: "Quantum Supremacy: Beyond the Hype", speaker: "Marcus Thorne", hall: "Tech Lounge", type: "Technical" },
    { id: "s3", time: "01:00 PM", duration: "90 min", title: "Networking Luncheon & Expo Tour", speaker: "Various", hall: "Exhibit Hall B", type: "Social" },
    { id: "s4", time: "03:00 PM", duration: "60 min", title: "Scale Architecture for 2025", speaker: "Marcus Thorne", hall: "Grand Hall", type: "Technical" },
]

export default function AgendaManagerPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = React.use(params)
    const [sessions, setSessions] = useState(initialSessions)
    const [isAdding, setIsAdding] = useState(false)

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild className="text-slate-500">
                        <Link href={`/organiser/events/${id}`}><ArrowLeft className="w-6 h-6" /></Link>
                    </Button>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Zap className="w-3 h-3 text-primary" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Event Configuration</span>
                        </div>
                        <h2 className="text-3xl font-black tracking-tight text-white">Agenda Manager</h2>
                    </div>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="glass gap-2 border-white/10">
                        <Calendar className="w-4 h-4" /> Multi-Day View
                    </Button>
                    <Button onClick={() => setIsAdding(true)} className="gap-2 px-6 shadow-lg shadow-primary/20">
                        <Plus className="w-4 h-4" /> Add Session
                    </Button>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-4">
                {/* Left Sidebar: Settings / Filters */}
                <div className="space-y-6">
                    <Card className="glass border-white/5 bg-slate-900/40">
                        <CardHeader>
                            <CardTitle className="text-sm font-bold">Schedule Settings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Day</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {["Day 1", "Day 2", "Day 3"].map((d, i) => (
                                        <button key={i} className={`py-2 rounded-lg text-[10px] font-bold border transition-all ${i === 0 ? "bg-primary/20 border-primary text-primary" : "bg-white/5 border-white/5 text-slate-500 hover:border-white/20"}`}>
                                            {d}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Time Zone</label>
                                <div className="text-xs font-bold text-white bg-white/5 p-3 rounded-xl border border-white/5">
                                    PST (UTC -8:00)
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass border-white/5 bg-slate-900/40">
                        <CardHeader>
                            <CardTitle className="text-sm font-bold">Conflict Monitor</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="px-6 py-4 bg-emerald-500/5 text-emerald-500 flex items-center gap-3">
                                <Zap className="w-4 h-4" />
                                <span className="text-xs font-bold">0 Schedule Conflicts</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Agenda View */}
                <div className="lg:col-span-3 space-y-4">
                    <div className="flex items-center justify-between px-2 mb-2">
                        <h3 className="font-bold text-slate-500 uppercase tracking-widest text-[10px]">Timeline (Drag to Reorder)</h3>
                        <Button variant="ghost" size="sm" className="text-[10px] font-bold uppercase tracking-widest text-primary gap-2">
                            <Save className="w-3 h-3" /> Save Changes
                        </Button>
                    </div>

                    <Reorder.Group axis="y" values={sessions} onReorder={setSessions} className="space-y-3">
                        {sessions.map((session) => (
                            <Reorder.Item
                                key={session.id}
                                value={session}
                                className="relative"
                            >
                                <Card className="glass border-white/5 bg-slate-900/20 hover:bg-white/[0.03] transition-all cursor-grab active:cursor-grabbing group overflow-hidden">
                                    <div className="flex items-center">
                                        <div className="px-3 text-slate-700 group-hover:text-primary transition-colors">
                                            <GripVertical className="w-5 h-5" />
                                        </div>
                                        <div className="p-5 flex-1 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                                            <div className="md:col-span-2 space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${session.type === 'Keynote' ? 'bg-violet-500/20 text-violet-400' :
                                                        session.type === 'Social' ? 'bg-amber-500/20 text-amber-400' :
                                                            'bg-blue-500/20 text-blue-400'
                                                        }`}>
                                                        {session.type}
                                                    </span>
                                                    <h4 className="font-bold text-white group-hover:text-primary transition-colors">{session.title}</h4>
                                                </div>
                                                <div className="flex items-center gap-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                                                    <span className="flex items-center gap-1.5"><Mic2 className="w-3 h-3 text-primary" /> {session.speaker}</span>
                                                    <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-primary" /> {session.hall}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Clock className="w-4 h-4 text-slate-600" />
                                                <div>
                                                    <p className="text-sm font-black text-white">{session.time}</p>
                                                    <p className="text-[10px] font-bold text-slate-500">{session.duration}</p>
                                                </div>
                                            </div>
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-white"><Monitor className="w-4 h-4" /></Button>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-red-400"><Trash2 className="w-4 h-4" /></Button>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-primary"><MoreVertical className="w-4 h-4" /></Button>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Conflict Indicator Line (Placeholder) */}
                                    <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-primary/50 transition-colors" />
                                </Card>
                            </Reorder.Item>
                        ))}
                    </Reorder.Group>

                    {isAdding && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="p-6 rounded-2xl border-2 border-dashed border-primary/30 bg-primary/5 flex flex-col items-center gap-4"
                        >
                            <div className="text-center">
                                <h4 className="font-bold text-white">Add Individual Session</h4>
                                <p className="text-xs text-slate-500">Configure new timeline entry.</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
                                <Input placeholder="Session Title" className="glass bg-slate-900/50" />
                                <Input placeholder="Speaker" className="glass bg-slate-900/50" />
                                <Input type="time" className="glass bg-slate-900/50" />
                                <Input placeholder="Duration (min)" className="glass bg-slate-900/50" />
                            </div>
                            <div className="flex gap-3">
                                <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                                <Button className="px-8 shadow-xl shadow-primary/20">Add to Timeline</Button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    )
}
