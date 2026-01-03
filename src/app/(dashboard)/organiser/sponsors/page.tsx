"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    Building2,
    Plus,
    Users,
    BarChart3,
    Layout,
    CheckCircle2,
    ExternalLink,
    MoreVertical,
    Mail
} from "lucide-react"

import Link from "next/link"

export default function SponsorsPage() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Sponsors & Exhibitors</h2>
                    <p className="text-slate-400">Manage your event partners, their virtual booths, and lead generation tracking.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="glass gap-2">
                        <Mail className="w-4 h-4" /> Message All
                    </Button>
                    <Button asChild className="gap-2">
                        <Link href="/organiser/sponsors/new">
                            <Plus className="w-4 h-4" /> Add Sponsor
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Overview Stats */}
            <div className="grid gap-6 md:grid-cols-3">
                <Card className="glass border-white/5 bg-slate-900/40">
                    <CardHeader className="pb-2">
                        <CardDescription>Total Sponsorship</CardDescription>
                        <CardTitle className="text-3xl">$125,000</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xs text-emerald-400 font-bold uppercase tracking-widest">+15% from goal</div>
                    </CardContent>
                </Card>
                <Card className="glass border-white/5 bg-slate-900/40">
                    <CardHeader className="pb-2">
                        <CardDescription>Active Exhibitors</CardDescription>
                        <CardTitle className="text-3xl">42</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xs text-slate-500 font-bold">8 Pending Approval</div>
                    </CardContent>
                </Card>
                <Card className="glass border-white/5 bg-slate-900/40">
                    <CardHeader className="pb-2">
                        <CardDescription>Generated Leads</CardDescription>
                        <CardTitle className="text-3xl">3,450</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-xs text-primary font-bold">AVG 82 per Booth</div>
                    </CardContent>
                </Card>
            </div>

            {/* Sponsors Table/List */}
            <div className="space-y-4">
                <div className="flex items-center justify-between px-4">
                    <h3 className="font-bold text-lg">Partner List</h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>Filter:</span>
                        <select className="bg-transparent border-none focus:ring-0 text-slate-300 font-bold cursor-pointer">
                            <option>All Tiers</option>
                            <option>Platinum</option>
                            <option>Gold</option>
                            <option>Silver</option>
                        </select>
                    </div>
                </div>

                <div className="grid gap-4">
                    {[
                        { name: "Nebula Systems", tier: "Platinum", contribution: "$50,000", leads: 1205, status: "Active" },
                        { name: "Quantum Labs", tier: "Gold", contribution: "$25,000", leads: 840, status: "Active" },
                        { name: "Horizon FinTech", tier: "Gold", contribution: "$25,000", leads: 620, status: "Pending Content" },
                        { name: "CodeStream", tier: "Silver", contribution: "$10,000", leads: 450, status: "Active" }
                    ].map((sponsor, i) => (
                        <Card key={i} className="glass border-white/5 hover:border-white/20 transition-all group overflow-hidden">
                            <div className="p-6 flex flex-col md:flex-row md:items-center gap-6">
                                <div className="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-primary/50 transition-colors">
                                    <Building2 className="w-8 h-8 text-slate-500 group-hover:text-primary transition-colors" />
                                </div>

                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center gap-3">
                                        <h4 className="font-bold text-xl">{sponsor.name}</h4>
                                        <span className={`text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-0.5 rounded-full ${sponsor.tier === "Platinum" ? "bg-primary/20 text-primary border border-primary/30" :
                                            sponsor.tier === "Gold" ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" :
                                                "bg-slate-500/10 text-slate-500 border border-slate-500/20"
                                            }`}>
                                            {sponsor.tier}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs text-slate-500">
                                        <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {sponsor.leads} Leads</span>
                                        <span className="flex items-center gap-1"><BarChart3 className="w-3 h-3" /> ROI: 8.5x</span>
                                        <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-400" /> {sponsor.status}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 border-l border-white/5 pl-6">
                                    <div className="text-right">
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Contribution</p>
                                        <p className="text-lg font-black text-white">{sponsor.contribution}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary"><Layout className="w-4 h-4" /></Button>
                                        <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary"><ExternalLink className="w-4 h-4" /></Button>
                                        <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
                                    </div>
                                </div>
                            </div>
                            {/* Mini Progress Bar for Lead Goal */}
                            <div className="h-1 w-full bg-slate-900">
                                <div className="h-full bg-primary" style={{ width: `${(sponsor.leads / 1500) * 100}%` }} />
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Featured Booth Template Selection */}
            <section className="pt-8">
                <h3 className="font-bold text-lg mb-6">Virtual Booth Templates</h3>
                <div className="grid gap-6 md:grid-cols-4">
                    {[
                        { name: "Futuristic Expo", active: true },
                        { name: "Minimalist Loft", active: false },
                        { name: "3D Interactive", active: false },
                        { name: "Video Focus", active: false }
                    ].map((template, i) => (
                        <div key={i} className={`group relative aspect-video rounded-xl bg-slate-900 border-2 transition-all p-4 flex flex-col justify-end ${template.active ? "border-primary" : "border-white/10 hover:border-white/30 cursor-pointer"
                            }`}>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                            <div className="relative z-10 w-full flex justify-between items-center text-white">
                                <span className="text-xs font-bold">{template.name}</span>
                                {template.active && <CheckCircle2 className="w-4 h-4 text-primary" />}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
