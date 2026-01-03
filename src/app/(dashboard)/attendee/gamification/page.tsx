import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    Trophy,
    Star,
    Zap,
    Medal,
    Target,
    Users,
    ChevronRight,
    Flame,
    Award
} from "lucide-react"

import { cn } from "@/lib/utils"

export default function GamificationPage() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Event Quests & Growth</h2>
                    <p className="text-slate-400">Complete challenges, earn XP, and climb the global leaderboard.</p>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 bg-primary/10 rounded-2xl border border-primary/20 shadow-[0_0_30px_rgba(124,58,237,0.1)]">
                    <div className="text-right">
                        <p className="text-[10px] text-primary font-bold uppercase tracking-widest">Global Rank</p>
                        <p className="text-xl font-black text-white">#42</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                        <Trophy className="w-5 h-5 text-white" />
                    </div>
                </div>
            </div>

            {/* Level & XP Overview */}
            <Card className="glass border-white/5 bg-gradient-to-br from-slate-900/80 to-slate-950/90 overflow-hidden relative group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Flame className="w-64 h-64 text-primary" />
                </div>
                <CardContent className="p-8 space-y-8 relative z-10">
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full border-4 border-slate-800 flex items-center justify-center bg-slate-900">
                                <span className="text-4xl font-black text-primary">12</span>
                            </div>
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest text-white">Level</div>
                        </div>
                        <div className="flex-1 space-y-4">
                            <div className="flex justify-between items-end">
                                <div>
                                    <h3 className="text-2xl font-bold text-white tracking-tight">Horizon Explorer</h3>
                                    <p className="text-slate-400 text-sm">2,450 / 3,000 XP to next level</p>
                                </div>
                                <div className="flex items-center gap-2 text-primary font-bold">
                                    <Zap className="w-4 h-4" /> Power Active
                                </div>
                            </div>
                            {/* XP Bar */}
                            <div className="h-4 w-full bg-slate-900 rounded-full border border-white/5 p-1">
                                <div className="h-full bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-full shadow-[0_0_15px_rgba(124,58,237,0.4)]" style={{ width: '82%' }} />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-white/5">
                        <QuestStat label="Badges Earned" value="14 / 50" icon={Medal} />
                        <QuestStat label="Challenges Done" value="28" icon={Target} />
                        <QuestStat label="Achievements" value="8" icon={Award} />
                        <QuestStat label="Social Points" value="1,240" icon={Users} />
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Challenges List */}
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-xl font-bold px-2 flex items-center gap-2 text-white">
                        Active Quests <ChevronRight className="w-5 h-5 text-slate-700" />
                    </h3>
                    <div className="space-y-4">
                        {[
                            { title: "Network Pioneer", desc: "Connect with 5 attendees from different countries", xp: "+500 XP", progress: 80, badge: true },
                            { title: "Speaker Groupie", desc: "Attend 3 Keynotes in the Main Hall", xp: "+250 XP", progress: 66, badge: false },
                            { title: "Booth Hopper", desc: "Visit 10 Virtual Expo Booths today", xp: "+150 XP", progress: 30, badge: false },
                        ].map((quest, i) => (
                            <Card key={i} className="glass border-white/5 bg-slate-900/40 hover:border-white/20 transition-all group overflow-hidden">
                                <CardContent className="p-6 flex items-center gap-6">
                                    <div className={cn(
                                        "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border transition-all",
                                        quest.progress > 50 ? "bg-primary/10 border-primary/30 text-primary" : "bg-slate-800 border-white/10 text-slate-500"
                                    )}>
                                        <Target className="w-7 h-7" />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-bold text-lg text-white group-hover:text-primary transition-colors">{quest.title}</h4>
                                            <span className="text-xs font-black text-primary uppercase tracking-widest">{quest.xp}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 max-w-sm">{quest.desc}</p>
                                        <div className="flex items-center gap-4 pt-3">
                                            <div className="flex-1 h-1.5 bg-slate-950 rounded-full overflow-hidden">
                                                <div className="h-full bg-primary" style={{ width: `${quest.progress}%` }} />
                                            </div>
                                            <span className="text-[10px] font-bold text-slate-500">{quest.progress}%</span>
                                        </div>
                                    </div>
                                    {quest.badge && (
                                        <div className="p-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500">
                                            <Award className="w-6 h-6" />
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Leaderboard Mini */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold px-2 text-white">Leaderboard</h3>
                    <Card className="glass border-white/5 bg-slate-900/60 overflow-hidden">
                        <CardContent className="p-0">
                            <div className="divide-y divide-white/5">
                                {[1, 2, 3, 4, 5, 6].map((i) => (
                                    <div key={i} className={cn(
                                        "p-5 flex items-center gap-4 transition-colors",
                                        i === 1 ? "bg-primary/10" : i % 2 === 0 ? "bg-black/20" : ""
                                    )}>
                                        <div className={cn(
                                            "w-6 text-sm font-black italic",
                                            i === 1 ? "text-yellow-500" : i === 2 ? "text-slate-300" : i === 3 ? "text-amber-600" : "text-slate-700"
                                        )}>
                                            #{i}
                                        </div>
                                        <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
                                            <img src={`https://i.pravatar.cc/100?img=${i + 50}`} alt="User" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-sm font-bold text-white truncate">User {i}</h4>
                                            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Horizon Expert</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-black text-sm text-primary">{(10 - i) * 1250} XP</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Button variant="ghost" className="w-full h-12 text-xs text-slate-500 uppercase tracking-widest hover:text-white">
                                View Full Standings
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

function QuestStat({ label, value, icon: Icon }: any) {
    return (
        <div className="space-y-1">
            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <Icon className="w-3 h-3" /> {label}
            </div>
            <p className="text-xl font-black text-white">{value}</p>
        </div>
    )
}
