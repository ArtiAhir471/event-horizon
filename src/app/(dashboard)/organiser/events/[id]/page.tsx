"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import {
    Calendar,
    Users,
    Tag,
    Share2,
    ExternalLink,
    Settings,
    Mic2,
    Building2,
    CreditCard,
    ArrowLeft,
    CheckCircle2,
    Clock,
    MoreHorizontal,
    LayoutDashboard,
    Zap
} from "lucide-react"
import Link from "next/link"
import { MetricGrid, MetricItem } from "@/components/dashboard/metric-grid"
import { OperationalLink } from "@/components/dashboard/operational-link"

export default function EventManagementDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = React.use(params)
    const [isPublished, setIsPublished] = React.useState(true)

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header / Breadcrumb */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild className="text-slate-500">
                        <Link href="/organiser/events"><ArrowLeft className="w-6 h-6" /></Link>
                    </Button>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Management Hub</span>
                            <span className="w-1 h-1 bg-slate-800 rounded-full" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">ID: #{id || "GTS-2024"}</span>
                        </div>
                        <h2 className="text-3xl font-black tracking-tight text-white flex items-center gap-3">
                            Global Tech Summit 2024
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${isPublished
                                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                                }`}>
                                {isPublished ? 'Active' : 'Draft'}
                            </span>
                        </h2>
                    </div>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" asChild className="glass gap-2 px-6">
                        <Link href={`/events/${id || '1'}`}>
                            Preview Site <ExternalLink className="w-4 h-4" />
                        </Link>
                    </Button>
                    <Button variant="outline" asChild className="gap-2 px-6 border-white/10 hover:bg-white/5">
                        <Link href={`/organiser/events/${id || '1'}/edit`}>
                            <Settings className="w-4 h-4" /> Edit Event
                        </Link>
                    </Button>
                    <Button
                        onClick={() => setIsPublished(!isPublished)}
                        className={`gap-2 px-6 ${!isPublished ? 'bg-emerald-600 hover:bg-emerald-700' : ''}`}
                    >
                        {isPublished ? 'Unpublish' : 'Publish Changes'}
                    </Button>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Stats Panel */}
                <Card className="lg:col-span-2 glass border-white/5 bg-slate-900/40 overflow-hidden">
                    <CardHeader className="p-8 border-b border-white/5 bg-white/[0.01]">
                        <CardTitle className="text-xl">Event Pulse</CardTitle>
                        <CardDescription>Consolidated metrics specifically for this experience.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <MetricGrid>
                            <MetricItem label="Total Registrants" value="12,450" trend="+150 today" />
                            <MetricItem label="Net Revenue" value="$428K" trend="92% of Goal" />
                            <MetricItem label="Agenda Progress" value="95%" trend="18/20 Sessions" />
                            <MetricItem label="Lead Score" value="A+" trend="High Engagement" />
                        </MetricGrid>
                        <div className="p-8 space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold mb-2">
                                    <span className="text-slate-500 uppercase tracking-widest">Ticket Allotment</span>
                                    <span className="text-white">85% Capacity Used</span>
                                </div>
                                <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden flex">
                                    <div className="h-full bg-primary" style={{ width: "60%" }} />
                                    <div className="h-full bg-blue-500" style={{ width: "25%" }} />
                                </div>
                                <div className="flex gap-4 mt-3">
                                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold"><div className="w-2 h-2 rounded-full bg-primary" /> VIP Pass (60%)</div>
                                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold"><div className="w-2 h-2 rounded-full bg-blue-500" /> Standard (25%)</div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Sub-navigation Quick Links */}
                <div className="space-y-6">
                    <h3 className="font-bold text-slate-500 uppercase tracking-widest text-[10px] px-2">Operational Hubs</h3>
                    <OperationalLink icon={Mic2} label="Speaker Portal" count="24 Speakers" href="/organiser/speakers" color="text-violet-400" />
                    <OperationalLink icon={Building2} label="Sponsor Hub" count="12 Redemptions" href="/organiser/sponsors" color="text-blue-400" />
                    <OperationalLink icon={CreditCard} label="Ticketing Engine" count="$1.2M Target" href="/organiser/tickets" color="text-emerald-400" />
                    <OperationalLink icon={Users} label="Attendee Audit" count="12.4k Records" href="/organiser/attendees" color="text-amber-400" />
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Recent Event Activity Log */}
                <Card className="lg:col-span-2 glass border-white/5 bg-slate-900/40 h-full">
                    <CardHeader className="pb-0">
                        <CardTitle>Change Log</CardTitle>
                        <CardDescription>Recent modifications by your team members.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                        {[
                            { user: "Marcus T.", action: "Updated speaker bio", target: "Dr. Elena Vance", time: "2m ago" },
                            { user: "Sarah J.", action: "Increased ticket supply", target: "VIP PASS Tier 2", time: "15m ago" },
                            { user: "System", action: "Broadcast email sent", target: "Speaker Update Sequence", time: "1h ago" },
                            { user: "Marcus T.", action: "Added new sponsor", target: "Nebula Systems", time: "3h ago" },
                        ].map((log, i) => (
                            <div key={i} className="flex items-center justify-between text-sm group">
                                <div className="flex items-center gap-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-primary transition-colors" />
                                    <div>
                                        <span className="font-bold text-white">{log.user}</span>
                                        <span className="text-slate-500 mx-2">{log.action}</span>
                                        <span className="text-primary font-medium">{log.target}</span>
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold text-slate-600 uppercase">{log.time}</span>
                            </div>
                        ))}
                    </CardContent>
                    <CardFooter className="border-t border-white/5 bg-white/[0.01]">
                        <Button variant="ghost" className="w-full text-xs text-slate-500 gap-2">
                            View Full Audit Trail <MoreHorizontal className="w-4 h-4" />
                        </Button>
                    </CardFooter>
                </Card>

                {/* Event Schedule Config */}
                <Card className="glass border-white/5 bg-slate-900/40 flex flex-col justify-between">
                    <CardHeader>
                        <CardTitle>Agenda Manager</CardTitle>
                        <CardDescription>Build out your session timeline.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
                        <div className="w-16 h-16 rounded-3xl bg-slate-800 border border-white/10 flex items-center justify-center">
                            <Calendar className="w-8 h-8 text-slate-600" />
                        </div>
                        <div className="space-y-1">
                            <h4 className="font-bold">Next Session: Keynote</h4>
                            <p className="text-xs text-slate-500">Dec 15, 10:00 AM in Main Hall</p>
                        </div>
                        <Button asChild className="w-full glass">
                            <Link href={`/organiser/events/${id || '1'}/agenda`}>
                                Edit Full Agenda
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

