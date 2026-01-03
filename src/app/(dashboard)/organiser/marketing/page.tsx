"use client"
import React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import {
    Mail,
    Share2,
    Megaphone,
    Ticket,
    TrendingUp,
    Plus,
    Send,
    Facebook,
    Twitter,
    Linkedin,
    Calendar,
    Target,
    BarChart
} from "lucide-react"

import { StatCard } from "@/components/dashboard/stat-card"

export default function MarketingHubPage() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Marketing Hub</h2>
                    <p className="text-slate-400">Amplify your event's reach through automated campaigns and smart promotions.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="glass gap-2">
                        <Calendar className="w-4 h-4" /> Schedule
                    </Button>
                    <Button className="gap-2">
                        <Plus className="w-4 h-4" /> New Campaign
                    </Button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid gap-6 md:grid-cols-4">
                <StatCard title="Email Open Rate" value="42.8%" trend="+5.2%" label="Industry Avg: 21%" icon={Mail} color="text-blue-400" />
                <StatCard title="Social Reach" value="285K" trend="+12%" label="Across 4 platforms" icon={Share2} color="text-purple-400" />
                <StatCard title="Promo Conversions" value="1,240" trend="+18%" label="From 5 active codes" icon={Ticket} color="text-emerald-400" />
                <StatCard title="Ad Spend ROI" value="4.5x" trend="+0.3x" label="Total Spend: $12k" icon={TrendingUp} color="text-yellow-400" />
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Email Campaigns */}
                <Card className="lg:col-span-2 glass border-white/5 bg-slate-900/40">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Email Campaigns</CardTitle>
                            <CardDescription>Automated sequences for registration and engagement.</CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" className="text-primary font-bold">View Archive</Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { name: "Early Bird Reminder", status: "Active", sent: "12,400", open: "45%", clicks: "12%", date: "Ongoing" },
                            { name: "Speaker Announcement", status: "Scheduled", sent: "25,000", open: "-", clicks: "-", date: "Dec 10, 09:00 AM" },
                            { name: "Weekly Newsletter", status: "Completed", sent: "18,200", open: "38%", clicks: "8%", date: "Nov 30" },
                        ].map((campaign, i) => (
                            <div key={i} className="group p-4 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-between hover:bg-white/[0.05] transition-all">
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-lg ${campaign.status === "Active" ? "bg-emerald-500/10" : "bg-slate-800"} border border-white/5`}>
                                        <Mail className={`w-5 h-5 ${campaign.status === "Active" ? "text-emerald-400" : "text-slate-500"}`} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm">{campaign.name}</h4>
                                        <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                                            <span>{campaign.status}</span>
                                            <span className="w-1 h-1 bg-slate-800 rounded-full" />
                                            <span>{campaign.date}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="hidden md:grid grid-cols-3 gap-8 text-center px-4 border-l border-white/5">
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase font-bold">Sent</p>
                                        <p className="text-sm font-bold text-white">{campaign.sent}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase font-bold">Open</p>
                                        <p className="text-sm font-bold text-blue-400">{campaign.open}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase font-bold">Clicks</p>
                                        <p className="text-sm font-bold text-emerald-400">{campaign.clicks}</p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" className="hover:text-primary"><Send className="w-4 h-4" /></Button>
                            </div>
                        ))}
                    </CardContent>
                    <CardFooter className="border-t border-white/5 p-4">
                        <Button variant="outline" className="w-full glass gap-2">
                            Create Custom Automation
                        </Button>
                    </CardFooter>
                </Card>

                {/* Promo Codes */}
                <Card className="glass border-white/5 bg-slate-900/40">
                    <CardHeader>
                        <CardTitle>Promo Codes</CardTitle>
                        <CardDescription>Active discounts and tracking.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { code: "BLACKFRIDAY", discount: "25%", uses: "450/1000", revenue: "$112k" },
                            { code: "SPEAKER20", discount: "20%", uses: "125/Unlimited", revenue: "$31k" },
                            { code: "EARLYBIRD", discount: "15%", uses: "880/900", revenue: "$220k" },
                        ].map((promo, i) => (
                            <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.02] space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="font-mono font-black text-primary text-sm tracking-tighter">{promo.code}</span>
                                    <span className="text-[10px] font-bold text-emerald-400">-{promo.discount}</span>
                                </div>
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase">
                                        <span>Redemptions</span>
                                        <span>Revenue</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-xs">
                                        <span>{promo.uses}</span>
                                        <span className="text-white">{promo.revenue}</span>
                                    </div>
                                    <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary"
                                            style={{ width: `${(parseInt(promo.uses.split('/')[0]) / (parseInt(promo.uses.split('/')[1]) || 1000)) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full gap-2">
                            <Plus className="w-4 h-4" /> Generate New Code
                        </Button>
                    </CardFooter>
                </Card>
            </div>

            {/* Social Media Integration */}
            <section className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">Social Media Sync</h3>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="glass h-8 px-3 text-[10px] font-bold uppercase tracking-widest"><Megaphone className="w-3 h-3 mr-2" /> Post to All</Button>
                    </div>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    <SocialCard platform="Twitter" followers="24.5K" engagement="4.2%" icon={Twitter} color="text-[#1DA1F2]" bg="hover:bg-[#1DA1F2]/10" />
                    <SocialCard platform="LinkedIn" followers="8.2K" engagement="12.8%" icon={Linkedin} color="text-[#0A66C2]" bg="hover:bg-[#0A66C2]/10" />
                    <SocialCard platform="Facebook" followers="45.1K" engagement="2.1%" icon={Facebook} color="text-[#1877F2]" bg="hover:bg-[#1877F2]/10" />
                </div>
            </section>
        </div>
    )
}

function SocialCard({ platform, followers, engagement, icon: Icon, color, bg }: any) {
    return (
        <Card className={`glass border-white/5 bg-slate-900/40 transition-all cursor-pointer ${bg}`}>
            <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl bg-slate-800 border border-white/5 ${color}`}>
                        <Icon className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-white">{platform}</h4>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{followers} Active Fans</p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-emerald-400 font-black text-xl">{engagement}</div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Engagement</div>
                </div>
            </div>
        </Card>
    )
}
