import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    Calendar,
    MapPin,
    QrCode,
    ArrowRight,
    Sparkles,
    Zap
} from "lucide-react"
import Link from "next/link"

export default function AttendeeDashboard() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Welcome back, Alex!</h2>
                    <p className="text-slate-400">You have 2 upcoming events this week.</p>
                </div>
                <Button asChild className="gap-2">
                    <Link href="/events">
                        <Sparkles className="h-4 w-4" /> Discover More
                    </Link>
                </Button>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Active Ticket Card */}
                <Card className="lg:col-span-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent glass overflow-hidden relative group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                        <QrCode className="w-48 h-48" />
                    </div>
                    <CardHeader>
                        <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-2">
                            <Zap className="w-3 h-3" /> Up Next
                        </div>
                        <CardTitle className="text-3xl">Global Tech Summit 2024</CardTitle>
                        <CardDescription className="text-slate-300">Your VIP Pass is ready for check-in.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex gap-6">
                            <div className="flex items-center gap-2 text-sm text-slate-300">
                                <Calendar className="h-4 w-4 text-primary" /> Dec 15, 2024
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-300">
                                <MapPin className="h-4 w-4 text-primary" /> San Francisco, CA
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <Button asChild className="font-bold gap-2">
                                <Link href="/attendee/tickets">
                                    <QrCode className="h-4 w-4" /> View Ticket
                                </Link>
                            </Button>
                            <Button variant="outline" asChild className="glass">
                                <Link href="/attendee/resources">
                                    Event Guide
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Networking / Recommended */}
                <Card className="glass border-white/5">
                    <CardHeader>
                        <CardTitle>Recommended for You</CardTitle>
                        <CardDescription>Based on your interest in AI</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                                <div className="w-16 h-16 rounded-lg bg-slate-800 shrink-0 overflow-hidden">
                                    <img src={`https://images.unsplash.com/photo-1540575861501-7ad05823c9f5?w=200&q=80&sig=${i}`} className="object-cover w-full h-full" alt="Event" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-bold truncate group-hover:text-primary transition-colors">Neural Networks 101</h4>
                                    <p className="text-xs text-slate-500 mt-1">Virtual • Online</p>
                                    <Button variant="link" size="sm" className="p-0 h-auto text-primary text-[10px] mt-1 font-bold">
                                        View Details
                                    </Button>
                                </div>
                            </div>
                        ))}
                        <Button variant="ghost" className="w-full text-xs text-slate-500 mt-2">
                            View all recommendations <ArrowRight className="h-3 w-3 ml-2" />
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Networking Activity */}
            <div className="grid gap-8 lg:grid-cols-3">
                <Card className="lg:col-span-1 glass border-white/5">
                    <CardHeader>
                        <CardTitle>Messages</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex gap-3 items-center">
                                <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 30}`} alt="User" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center">
                                        <h4 className="text-sm font-bold">Sarah Jenkins</h4>
                                        <span className="text-[10px] text-slate-500">2m ago</span>
                                    </div>
                                    <p className="text-xs text-slate-400 truncate">Hey! Are you going to the keynote...</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2 glass border-white/5">
                    <CardHeader>
                        <CardTitle>My Schedule</CardTitle>
                        <CardDescription>Upcoming sessions for your events.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {[
                                { day: "Dec 15", time: "10:00 AM", title: "Keynote: Future of AI", event: "Global Tech Summit" },
                                { day: "Dec 15", time: "02:00 PM", title: "Workshop: UI Modernization", event: "Creative Minds" }
                            ].map((session, i) => (
                                <div key={i} className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/20 transition-all">
                                    <div className="text-center px-3 py-1 bg-primary/10 rounded-lg shrink-0 border border-primary/20">
                                        <div className="text-xs font-bold text-primary">{session.day.split(' ')[0]}</div>
                                        <div className="text-lg font-black text-white leading-none">{session.day.split(' ')[1]}</div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{session.time}</div>
                                        <h4 className="font-bold text-lg">{session.title}</h4>
                                        <p className="text-xs text-slate-500">{session.event}</p>
                                    </div>
                                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">Remind Me</Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
