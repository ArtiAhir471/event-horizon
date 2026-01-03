"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    Ticket,
    ArrowUpRight,
    TrendingUp,
    Download,
    Plus,
    CircleDollarSign,
    Users,
    Clock,
    ChevronRight
} from "lucide-react"

import { StatCard } from "@/components/dashboard/stat-card"

export default function TicketingManagementPage() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Ticketing & Sales</h2>
                    <p className="text-slate-400">Monitor revenue streams and manage ticket inventory across all event categories.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="glass gap-2">
                        <Download className="w-4 h-4" /> Export Ledger
                    </Button>
                    <Button className="gap-2">
                        <Plus className="w-4 h-4" /> Create Ticket Tier
                    </Button>
                </div>
            </div>

            {/* Sales Analytics Overview */}
            <div className="grid gap-6 md:grid-cols-4">
                <StatCard title="Gross Volume" value="$285,420" label="+$42k this week" icon={CircleDollarSign} color="text-emerald-400" />
                <StatCard title="Tickets Sold" value="1,240 / 2,500" label="49.6% Capacity" icon={Ticket} color="text-primary" />
                <StatCard title="Avg. Order Value" value="$228.50" label="Higher than last event" icon={TrendingUp} color="text-blue-400" />
                <StatCard title="Refund Rate" value="0.8%" label="24 requests total" icon={Clock} color="text-red-400" />
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Ticket Tiers List */}
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="font-bold text-lg px-2">Inventory Management</h3>
                    {[
                        { name: "Super Early Bird", sold: 500, total: 500, price: "$199", status: "Sold Out", progress: 100 },
                        { name: "Standard Admission", sold: 642, total: 1500, price: "$299", status: "Active", progress: 42.8 },
                        { name: "VIP Experience", sold: 98, total: 500, price: "$599", status: "Active", progress: 19.6 }
                    ].map((tier, i) => (
                        <Card key={i} className="glass border-white/5 bg-slate-900/40 relative overflow-hidden group">
                            <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <h4 className="font-bold text-xl">{tier.name}</h4>
                                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${tier.status === "Sold Out" ? "bg-red-500/10 text-red-500" : "bg-emerald-500/10 text-emerald-400"
                                            }`}>
                                            {tier.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500">{tier.sold} of {tier.total} tickets issued</p>
                                </div>

                                <div className="flex items-center gap-12">
                                    <div className="text-right">
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Price</p>
                                        <p className="text-2xl font-black text-white">{tier.price}</p>
                                    </div>
                                    <div className="text-right min-w-[100px]">
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Revenue</p>
                                        <p className="text-xl font-bold text-emerald-400">
                                            ${(tier.sold * parseInt(tier.price.replace('$', ''))).toLocaleString()}
                                        </p>
                                    </div>
                                    <Button variant="ghost" size="icon" className="group-hover:text-primary transition-colors">
                                        <ChevronRight className="w-5 h-5" />
                                    </Button>
                                </div>
                            </div>
                            {/* Visual Inventory Bar */}
                            <div className="h-1.5 w-full bg-slate-950">
                                <div
                                    className={`h-full transition-all duration-1000 ${tier.status === 'Sold Out' ? 'bg-slate-700' : 'bg-primary'}`}
                                    style={{ width: `${tier.progress}%` }}
                                />
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Recent Orders / Feed */}
                <div className="space-y-6">
                    <h3 className="font-bold text-lg px-2">Recent Stream</h3>
                    <Card className="glass border-white/5 bg-slate-900/20">
                        <CardContent className="p-0">
                            <div className="divide-y divide-white/5">
                                {[1, 2, 3, 4, 5, 6].map((i) => (
                                    <div key={i} className="p-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors cursor-pointer group">
                                        <div className="w-10 h-10 rounded-full bg-slate-800 shrink-0 flex items-center justify-center border border-white/10 group-hover:border-primary/50 transition-colors">
                                            <Users className="w-5 h-5 text-slate-500" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between">
                                                <h4 className="text-sm font-bold text-white truncate">Marcus Rivera</h4>
                                                <span className="text-emerald-400 text-xs font-bold">$599.00</span>
                                            </div>
                                            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-medium">VIP Pass • 3m ago</p>
                                        </div>
                                        <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all" />
                                    </div>
                                ))}
                            </div>
                            <Button variant="ghost" className="w-full text-xs text-slate-500 h-12 uppercase tracking-tighter">
                                View All Ledger Entries
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
