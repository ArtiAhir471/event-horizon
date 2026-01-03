import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { User, Mail, Camera, Save, Shield, Bell } from "lucide-react"

export default function ProfilePage() {
    return (
        <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-white">Your Profile</h2>
                <p className="text-slate-400">Manage your personal information, networking preferences, and account security.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="space-y-6">
                    <Card className="glass border-white/5 bg-slate-900/40 p-8 flex flex-col items-center text-center">
                        <div className="relative group cursor-pointer">
                            <div className="w-32 h-32 rounded-full border-4 border-primary/20 p-1 group-hover:border-primary/50 transition-all">
                                <div className="w-full h-full rounded-full bg-slate-800 overflow-hidden">
                                    <img src="https://i.pravatar.cc/300?img=32" alt="Avatar" className="w-full h-full object-cover" />
                                </div>
                            </div>
                            <div className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-white shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                                <Camera className="w-4 h-4" />
                            </div>
                        </div>
                        <div className="mt-4 space-y-1">
                            <h3 className="text-xl font-bold text-white">Alex Rivera</h3>
                            <p className="text-sm text-slate-500">Senior UI Engineer @ Prisma</p>
                        </div>
                        <div className="mt-6 flex gap-2">
                            <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Innovator
                            </div>
                            <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary uppercase tracking-widest">
                                VIP Level 12
                            </div>
                        </div>
                    </Card>

                    <Card className="glass border-white/5 bg-slate-900/40">
                        <CardHeader>
                            <CardTitle className="text-sm">Quick Settings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-xs text-slate-300">
                                    <Shield className="w-3.5 h-3.5" /> Visibility
                                </div>
                                <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded font-black uppercase tracking-widest">Public</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-xs text-slate-300">
                                    <Bell className="w-3.5 h-3.5" /> Notifications
                                </div>
                                <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded font-black uppercase tracking-widest">Enabled</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <Card className="glass border-white/5 bg-slate-900/40">
                        <CardHeader>
                            <CardTitle>Personal Details</CardTitle>
                            <CardDescription>Update your contact information and display name.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">First Name</label>
                                    <Input defaultValue="Alex" className="glass" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Last Name</label>
                                    <Input defaultValue="Rivera" className="glass" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-600" />
                                    <Input defaultValue="alex.r@prisma.com" className="pl-10 glass" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Bio</label>
                                <textarea
                                    className="w-full min-h-[100px] rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                                    defaultValue="Passionate UI designer and coffee enthusiast. Building the next generation of digital experiences."
                                />
                            </div>
                        </CardContent>
                        <CardFooter className="border-t border-white/5 bg-white/[0.01] p-6">
                            <Button className="ml-auto gap-2">
                                <Save className="w-4 h-4" /> Save Changes
                            </Button>
                        </CardFooter>
                    </Card>

                    <Card className="glass border-white/5 bg-slate-900/40">
                        <CardHeader>
                            <CardTitle>Networking Preferences</CardTitle>
                            <CardDescription>Control how you appear to other attendees.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <label className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] cursor-pointer hover:bg-white/[0.04] transition-all">
                                <div className="flex-1">
                                    <p className="text-sm font-bold">Open to Matchmaking</p>
                                    <p className="text-xs text-slate-500 mt-0.5">Allow AI to suggest connections based on your interests.</p>
                                </div>
                                <div className="w-10 h-5 bg-primary rounded-full relative">
                                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                                </div>
                            </label>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
