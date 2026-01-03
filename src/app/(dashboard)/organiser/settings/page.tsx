import React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
    Shield,
    Link as LinkIcon,
    CreditCard,
    Bell,
    Users,
    Globe,
    Zap,
    Check,
    Lock,
    Settings,
    Mail,
    ChevronRight,
    HelpCircle
} from "lucide-react"

export default function OrganiserSettingsPage() {
    return (
        <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
            <div>
                <h2 className="text-4xl font-black tracking-tight text-white mb-2">Workspace Control</h2>
                <p className="text-slate-400 text-lg">Platform-wide settings, team permissions, and enterprise connectivity.</p>
            </div>

            <div className="grid gap-10 lg:grid-cols-4">
                {/* Navigation Sidebar (Local) */}
                <div className="lg:col-span-1 space-y-2">
                    <SettingNav active icon={Settings} label="General" />
                    <SettingNav icon={Users} label="Team & RBAC" />
                    <SettingNav icon={LinkIcon} label="Integrations" />
                    <SettingNav icon={Lock} label="Security" />
                    <SettingNav icon={CreditCard} label="Billing & Plans" />
                    <SettingNav icon={Bell} label="Notifications" />
                </div>

                <div className="lg:col-span-3 space-y-8">
                    {/* General Settings */}
                    <Card className="glass border-white/5 bg-slate-900/40 overflow-hidden">
                        <CardHeader className="border-b border-white/5 bg-white/[0.01] p-8">
                            <CardTitle className="text-2xl">Organizational Branding</CardTitle>
                            <CardDescription>How your workspace appears to attendees and partners across the platform.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 space-y-8">
                            <div className="flex items-center gap-8">
                                <div className="w-24 h-24 rounded-2xl bg-slate-800 border-2 border-dashed border-white/10 flex items-center justify-center group hover:border-primary/50 cursor-pointer transition-all shrink-0">
                                    <Globe className="w-8 h-8 text-slate-600 group-hover:text-primary transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="font-bold text-white">Workspace Identity</h4>
                                    <p className="text-sm text-slate-500 max-w-sm">Upload your organization logo. PNG, SVG or JPG (min 256x256px).</p>
                                    <div className="flex gap-2">
                                        <Button size="sm" variant="ghost" className="text-xs h-8 px-3 border border-white/10">Upload Image</Button>
                                        <Button size="sm" variant="ghost" className="text-xs h-8 px-3 text-red-400/70 hover:text-red-400">Remove</Button>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Organization Name</label>
                                    <Input defaultValue="Horizon Enterprise Group" className="glass h-12" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Primary Domain</label>
                                    <Input defaultValue="events.horizon-eg.com" className="glass h-12" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-500 uppercase tracking-widest">Workspace Description</label>
                                <textarea
                                    className="w-full min-h-[120px] rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all placeholder:text-slate-700"
                                    placeholder="Enter your organization mission statement..."
                                    defaultValue="Leading the frontier of digital experiences and immersive global summits since 2021."
                                />
                            </div>
                        </CardContent>
                        <CardFooter className="bg-white/[0.01] border-t border-white/5 p-6 flex justify-between items-center px-8">
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <HelpCircle className="w-4 h-4 text-slate-600" />
                                Changes take up to 2m to propagate to CDN.
                            </div>
                            <Button className="font-bold px-8">Save Changes</Button>
                        </CardFooter>
                    </Card>

                    {/* Team Section */}
                    <Card className="glass border-white/5 bg-slate-900/40">
                        <CardHeader className="p-8">
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Team Collaboration</CardTitle>
                                    <CardDescription>Invite team members and assign roles to manage your events.</CardDescription>
                                </div>
                                <Button variant="outline" className="glass gap-2"><Users className="w-4 h-4" /> Add Member</Button>
                            </div>
                        </CardHeader>
                        <CardContent className="p-8 pt-0 space-y-4">
                            {[
                                { name: "Marcus Thorne", email: "marcus@horizon.com", role: "Owner", access: "Full Control" },
                                { name: "Sarah Jenkins", email: "s.jenkins@meta.com", role: "Manager", access: "Events & Attendees" },
                                { name: "Elena Vance", email: "evance@mit.edu", role: "Analyst", access: "Read-only Reports" },
                            ].map((user, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/5">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs ring-2 ring-white/5">
                                            {user.name[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white">{user.name}</p>
                                            <p className="text-xs text-slate-500">{user.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-8">
                                        <div className="text-right">
                                            <p className="text-xs font-bold text-slate-400">{user.role}</p>
                                            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{user.access}</p>
                                        </div>
                                        <Button variant="ghost" size="icon" className="text-slate-500 hover:text-white"><Settings className="w-4 h-4" /></Button>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* API & Webhooks */}
                    <Card className="glass border-white/5 bg-slate-100/5 overflow-hidden">
                        <div className="p-8 flex items-center justify-between">
                            <div className="flex items-center gap-6">
                                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                                    <Zap className="w-8 h-8 text-primary shadow-glow shadow-primary/40" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-white">Developer API</h4>
                                    <p className="text-sm text-slate-400">Connect Horizon with your internal workflows and CRMs.</p>
                                </div>
                            </div>
                            <Button className="glass bg-white/10 hover:bg-white/20 border-white/20">Manage API Keys <ChevronRight className="ml-2 w-4 h-4" /></Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}

function SettingNav({ icon: Icon, label, active = false }: any) {
    return (
        <button className={`w-full flex items-center justify-between p-3 rounded-xl transition-all group ${active ? "bg-primary/10 text-primary border border-primary/20" : "text-slate-500 hover:text-slate-200 hover:bg-white/5 border border-transparent"
            }`}>
            <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${active ? "text-primary" : "group-hover:text-primary transition-colors"}`} />
                <span className="text-sm font-bold">{label}</span>
            </div>
            {active && <Check className="w-4 h-4" />}
        </button>
    )
}
