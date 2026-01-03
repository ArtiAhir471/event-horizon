import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    Users,
    Mic2,
    Plus,
    Mail,
    FileText,
    CheckCircle2,
    Clock,
    MoreVertical,
    Calendar,
    Twitter,
    Linkedin,
    Monitor,
    ChevronRight
} from "lucide-react"
import Link from "next/link"

const speakers = [
    { name: "Dr. Elena Vance", role: "Chief Scientist @ AI Labs", sessions: 2, status: "Confirmed", topics: ["AI", "Robotics"] },
    { name: "Marcus Thorne", role: "CTO @ Quant Co", sessions: 1, status: "Confirmed", topics: ["Quantum", "Security"] },
    { name: "Sarah Chen", role: "Product Design Head @ Prism", sessions: 1, status: "Pending Bio", topics: ["UI/UX"] },
    { name: "David Kim", role: "Founding Partner @ Nexus", sessions: 0, status: "Invited", topics: ["Startups"] },
]

export default function SpeakerManagementPage() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Speaker & Content Hub</h2>
                    <p className="text-slate-400">Manage speaker profiles, session scheduling, and content approvals.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="glass gap-2">
                        <Mail className="w-4 h-4" /> Message Speakers
                    </Button>
                    <Button asChild className="gap-2 px-6">
                        <Link href="/organiser/speakers/new">
                            <Plus className="w-4 h-4" /> Add Speaker
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Grid of Speakers */}
            <h3 className="font-bold text-lg px-2 flex items-center gap-2">
                Official Speakers <span className="text-slate-500 font-normal">({speakers.length})</span>
            </h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                {speakers.map((speaker, i) => (
                    <Card key={i} className="glass border-white/5 bg-slate-900/40 hover:border-white/20 transition-all group overflow-hidden">
                        <div className="p-6 flex gap-6">
                            <div className="relative shrink-0">
                                <div className="w-24 h-24 rounded-2xl bg-slate-800 border-2 border-white/5 overflow-hidden group-hover:border-primary/50 transition-all">
                                    <img src={`https://i.pravatar.cc/300?img=${i + 60}`} alt={speaker.name} className="object-cover w-full h-full" />
                                </div>
                                <div className={`absolute -bottom-2 -right-2 p-1.5 rounded-full border-2 border-slate-900 ${speaker.status === 'Confirmed' ? 'bg-emerald-500' : speaker.status === 'Invited' ? 'bg-primary' : 'bg-yellow-500'
                                    }`}>
                                    <CheckCircle2 className="w-3 h-3 text-white" />
                                </div>
                            </div>

                            <div className="flex-1 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-xl font-bold text-white mb-0.5">{speaker.name}</h4>
                                        <p className="text-xs text-slate-500 font-medium">{speaker.role}</p>
                                    </div>
                                    <div className="flex gap-1">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-600 hover:text-primary"><Twitter className="w-4 h-4" /></Button>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-600 hover:text-primary"><Linkedin className="w-4 h-4" /></Button>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-600"><MoreVertical className="w-4 h-4" /></Button>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {speaker.topics.map((t) => (
                                        <span key={t} className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest text-slate-400">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-6 pt-2 border-t border-white/5">
                                    <div className="flex items-center gap-2 text-xs text-slate-400">
                                        <Calendar className="w-3.5 h-3.5 text-primary" /> {speaker.sessions} Sessions
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-slate-400">
                                        <FileText className="w-3.5 h-3.5 text-primary" /> Assets Pending
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-widest ml-auto">
                                        Detail View <ChevronRight className="w-3 h-3" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid gap-8 lg:grid-cols-3 pt-8">
                {/* Session List Mini */}
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-xl font-bold flex items-center justify-between">
                        Upcoming Sessions
                        <Button variant="ghost" size="sm" className="text-primary text-xs font-bold uppercase tracking-widest">Full Agenda</Button>
                    </h3>
                    <div className="space-y-4">
                        {[
                            { time: "Dec 15, 10:00 AM", title: "Opening Keynote: The AI Renaissance", speaker: "Dr. Elena Vance", hall: "Grand Hall" },
                            { time: "Dec 15, 02:00 PM", title: "Scale Architecture for 2025", speaker: "Marcus Thorne", hall: "Tech Lounge" }
                        ].map((session, i) => (
                            <Card key={i} className="glass border-white/5 bg-slate-900/20 hover:bg-white/[0.02] cursor-pointer group">
                                <CardContent className="p-4 flex items-center gap-6">
                                    <div className="text-center px-4 py-2 bg-white/5 rounded-xl border border-white/10 shrink-0">
                                        <p className="text-[10px] text-slate-500 font-bold uppercase">Dec</p>
                                        <p className="text-xl font-black text-white">15</p>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold group-hover:text-primary transition-colors">{session.title}</h4>
                                        <div className="flex items-center gap-4 mt-1 text-xs text-slate-500 font-medium">
                                            <span className="flex items-center gap-1"><Mic2 className="w-3 h-3" /> {session.speaker}</span>
                                            <span className="flex items-center gap-1"><Monitor className="w-3 h-3" /> {session.hall}</span>
                                        </div>
                                    </div>
                                    <Clock className="w-5 h-5 text-slate-800" />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Call for Papers / Invites */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold">CFP Applications</h3>
                    <Card className="glass border-white/5 bg-slate-900/60 p-6 flex flex-col justify-between h-[300px]">
                        <div className="space-y-4">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                                <Mic2 className="w-6 h-6 text-primary" />
                            </div>
                            <h4 className="text-2xl font-black text-white leading-none">Open Call for Papers</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Accepting submissions for late-breaking research and lightning talks.
                            </p>
                            <div className="space-y-2 pt-2">
                                <div className="flex justify-between text-xs font-bold">
                                    <span className="text-slate-500">Submissions</span>
                                    <span className="text-white">142</span>
                                </div>
                                <div className="h-1 bg-slate-800 rounded-full">
                                    <div className="h-full bg-primary w-3/4 rounded-full" />
                                </div>
                            </div>
                        </div>
                        <Button className="w-full">Review Submissions</Button>
                    </Card>
                </div>
            </div>
        </div>
    )
}
