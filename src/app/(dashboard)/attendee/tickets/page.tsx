import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { QrCode, Calendar, MapPin, Download, Share2, Ticket } from "lucide-react"
import Link from "next/link"

export default function MyTicketsPage() {
    const myTickets = [
        {
            id: "GTS-2910",
            event: "Global Tech Summit 2024",
            type: "VIP Pass",
            date: "Dec 15-17, 2024",
            location: "San Francisco, CA",
            status: "Valid",
            color: "from-blue-600 to-purple-600"
        },
        {
            id: "CMF-8821",
            event: "Creative Minds Festival",
            type: "Standard",
            date: "Jan 20, 2025",
            location: "London, UK",
            status: "Valid",
            color: "from-emerald-600 to-teal-500"
        }
    ]

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-white">My Tickets</h2>
                <p className="text-slate-400">Access your passes and event details for all registered experiences.</p>
            </div>

            <div className="grid gap-8">
                {myTickets.map((ticket) => (
                    <Card key={ticket.id} className="glass border-white/5 bg-slate-900/40 overflow-hidden group">
                        <div className="flex flex-col md:flex-row">
                            <div className={`w-full md:w-64 bg-gradient-to-br ${ticket.color} p-8 flex flex-col items-center justify-center relative overflow-hidden shrink-0`}>
                                <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />
                                <div className="relative z-10 p-4 bg-white rounded-xl shadow-2xl">
                                    <QrCode className="w-32 h-32 text-slate-900" />
                                </div>
                                <div className="relative z-10 mt-4 text-[10px] font-black text-white/80 tracking-widest uppercase">ID: {ticket.id}</div>
                            </div>

                            <div className="flex-1 p-8 flex flex-col justify-between space-y-6">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-primary">
                                            {ticket.type}
                                        </div>
                                        <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> {ticket.status}
                                        </span>
                                    </div>
                                    <h3 className="text-3xl font-black text-white">{ticket.event}</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-2 text-sm text-slate-400">
                                            <Calendar className="w-4 h-4 text-primary" /> {ticket.date}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-400">
                                            <MapPin className="w-4 h-4 text-primary" /> {ticket.location}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                                    <Button className="flex-1 gap-2 font-bold h-12">
                                        <Download className="w-4 h-4" /> Download PDF
                                    </Button>
                                    <Button variant="outline" className="glass gap-2 font-bold h-12">
                                        <Share2 className="w-4 h-4" /> Share Pass
                                    </Button>
                                    <Button variant="ghost" className="text-slate-500" asChild>
                                        <Link href="/events/1">View Event</Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Expired / Past Tickets */}
            <div className="pt-8 space-y-4">
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-2">Past Events</h4>
                <div className="grid gap-4 md:grid-cols-2">
                    {[1].map((i) => (
                        <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-between grayscale opacity-50">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                                    <Ticket className="w-5 h-5 text-slate-600" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-slate-300">Web3 Summit 2023</h5>
                                    <p className="text-[10px] text-slate-600">Visited June 12, 2023</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="sm" className="text-slate-600">Archive</Button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
