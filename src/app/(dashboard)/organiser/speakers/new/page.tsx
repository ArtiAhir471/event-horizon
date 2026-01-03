"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import {
    Mic2,
    ArrowLeft,
    Save,
    Twitter,
    Linkedin,
    Globe,
    Mail,
    UserPlus
} from "lucide-react"
import Link from "next/link"

export default function NewSpeakerPage() {
    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Button variant="ghost" asChild className="text-slate-500 hover:text-white">
                <Link href="/organiser/speakers" className="flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to Speakers
                </Link>
            </Button>

            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-black tracking-tight text-white text-center">Onboard New Speaker</h2>
                <p className="text-slate-400 text-center max-w-lg mx-auto">Create a profile and send an invitation to join your event lineup.</p>
            </div>

            <Card className="border-white/10 glass bg-slate-900/40 shadow-2xl">
                <CardHeader className="border-b border-white/5 bg-white/[0.02]">
                    <CardTitle className="flex items-center gap-3">
                        <UserPlus className="w-5 h-5 text-primary" /> Profile Details
                    </CardTitle>
                    <CardDescription>Enter the professional information for the speaker.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                    <div className="flex justify-center mb-8">
                        <div className="w-24 h-24 rounded-3xl bg-slate-800 border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-1 group cursor-pointer hover:border-primary/50 transition-all">
                            <Mic2 className="w-8 h-8 text-slate-500 group-hover:text-primary transition-colors" />
                            <span className="text-[10px] font-bold text-slate-500 uppercase">Photo</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Full Name</label>
                            <Input placeholder="e.g. Dr. Jane Smith" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Email Address</label>
                            <Input type="email" placeholder="jane@example.com" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Professional Title</label>
                        <Input placeholder="e.g. Head of Engineering @ Tech Corp" />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Short Bio</label>
                        <textarea
                            className="w-full min-h-[120px] rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                            placeholder="Tell the audience about their background..."
                        />
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/5">
                        <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Social Accounts</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <Twitter className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                <Input placeholder="Twitter URL" className="pl-10" />
                            </div>
                            <div className="relative">
                                <Linkedin className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                <Input placeholder="LinkedIn URL" className="pl-10" />
                            </div>
                            <div className="relative col-span-2">
                                <Globe className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                <Input placeholder="Personal Website" className="pl-10" />
                            </div>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="p-8 border-t border-white/5 bg-white/[0.02] flex justify-between">
                    <Button variant="ghost" className="text-slate-500">Clear All</Button>
                    <div className="flex gap-3">
                        <Button variant="outline" className="glass">Save as Draft</Button>
                        <Button className="gap-2 px-8">
                            <Mail className="w-4 h-4" /> Send Invitation
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </div>
    )
}
