"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
    Users,
    Search,
    Filter,
    Download,
    Mail,
    CheckCircle2,
    Clock,
    MoreVertical,
    ShieldCheck
} from "lucide-react"

const attendees = [
    { id: "A101", name: "Alex Rivera", email: "alex.r@google.com", ticket: "VIP Pass", status: "Checked In", time: "09:12 AM" },
    { id: "A102", name: "Sarah Jenkins", email: "s.jenkins@meta.com", ticket: "Standard", status: "Checked In", time: "10:05 AM" },
    { id: "A103", name: "Marcus Thorne", email: "marcus.t@quant.co", ticket: "VIP Pass", status: "Registered", time: "-" },
    { id: "A104", name: "Elena Vance", email: "evance@mit.edu", ticket: "Standard", status: "Registered", time: "-" },
    { id: "A105", name: "David Kim", email: "d.kim@samsung.com", ticket: "Standard", status: "Cancelled", time: "-" },
    { id: "A106", name: "Rachel Green", email: "r.green@rl.com", ticket: "VIP Pass", status: "Checked In", time: "08:45 AM" },
]

export default function AttendeeManagementPage() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Attendee Manifest</h2>
                    <p className="text-slate-400">Manage registrations, check-in status, and communication for your 12,500+ attendees.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="glass gap-2">
                        <Download className="w-4 h-4" /> Export CSV
                    </Button>
                    <Button className="gap-2">
                        <Mail className="w-4 h-4" /> Bulk Email
                    </Button>
                </div>
            </div>

            {/* Manifest Controls */}
            <Card className="glass border-white/5 bg-slate-900/40">
                <CardContent className="p-6 flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                        <Input placeholder="Search by name, email, or order ID..." className="pl-10 glass border-white/5 h-11" />
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <Button variant="outline" className="glass gap-2 flex-1 md:flex-none">
                            <Filter className="w-4 h-4" /> Filter By
                        </Button>
                        <Button variant="outline" className="glass gap-2 flex-1 md:flex-none">
                            <Clock className="w-4 h-4" /> History
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Table Replacement (Mobile Friendly Cards for "Premium" feel) */}
            <div className="grid gap-4">
                <div className="hidden lg:grid grid-cols-6 px-6 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 border-b border-white/5">
                    <div className="col-span-2">Attendee / ID</div>
                    <div>Ticket Type</div>
                    <div>Status</div>
                    <div>Check-in Time</div>
                    <div className="text-right">Actions</div>
                </div>

                {attendees.map((person) => (
                    <Card key={person.id} className="glass border-white/5 hover:bg-white/[0.02] transition-colors group">
                        <div className="p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-6 items-center gap-4">
                            <div className="lg:col-span-2 flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs ring-2 ring-white/5">
                                    {person.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="min-w-0">
                                    <p className="font-bold text-sm text-white truncate">{person.name}</p>
                                    <p className="text-[10px] text-slate-500 truncate">{person.email} • #{person.id}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${person.ticket === "VIP Pass" ? "bg-primary/10 text-primary border border-primary/20" : "bg-slate-500/10 text-slate-400 border border-white/5"
                                    }`}>
                                    {person.ticket}
                                </span>
                            </div>

                            <div>
                                <div className="flex items-center gap-2">
                                    {person.status === "Checked In" ? (
                                        <>
                                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                            <span className="text-xs font-medium text-emerald-400">Checked In</span>
                                        </>
                                    ) : person.status === "Registered" ? (
                                        <>
                                            <Clock className="w-4 h-4 text-primary" />
                                            <span className="text-xs font-medium text-primary">Registered</span>
                                        </>
                                    ) : (
                                        <>
                                            <MoreVertical className="w-4 h-4 text-red-500 rotate-90" />
                                            <span className="text-xs font-medium text-red-500">Cancelled</span>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="text-xs text-slate-500 font-mono">
                                {person.time}
                            </div>

                            <div className="flex justify-end items-center gap-2">
                                <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold uppercase tracking-widest hover:text-primary hover:bg-primary/5">Details</Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500"><MoreVertical className="w-4 h-4" /></Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="flex items-center justify-between px-2 pt-4">
                <p className="text-xs text-slate-500 font-medium">Showing 6 of 12,450 attendees</p>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="glass px-4" disabled>Previous</Button>
                    <Button variant="outline" size="sm" className="glass px-4">Next Page</Button>
                </div>
            </div>
        </div>
    )
}
