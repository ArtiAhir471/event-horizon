"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import {
    Building2,
    ArrowLeft,
    Save,
    Globe,
    Mail,
    Phone,
    Trophy,
    CheckCircle2
} from "lucide-react"
import Link from "next/link"

export default function NewSponsorPage() {
    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Button variant="ghost" asChild className="text-slate-500 hover:text-white">
                <Link href="/organiser/sponsors" className="flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to Sponsors
                </Link>
            </Button>

            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-black tracking-tight text-white text-center">New Partner Onboarding</h2>
                <p className="text-slate-400 text-center max-w-lg mx-auto">Add a new sponsor to your event and configure their benefits.</p>
            </div>

            <Card className="border-white/10 glass bg-slate-900/40 shadow-2xl">
                <CardHeader className="border-b border-white/5 bg-white/[0.02]">
                    <CardTitle className="flex items-center gap-3">
                        <Building2 className="w-5 h-5 text-primary" /> Company Profile
                    </CardTitle>
                    <CardDescription>Setup the public-facing details for this sponsor.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                    <div className="flex justify-center mb-8">
                        <div className="w-32 h-20 rounded-2xl bg-slate-800 border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-1 group cursor-pointer hover:border-primary/50 transition-all">
                            <Building2 className="w-6 h-6 text-slate-500 group-hover:text-primary transition-colors" />
                            <span className="text-[10px] font-bold text-slate-500 uppercase">Logo (SVG/PNG)</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-300">Company Name</label>
                        <Input placeholder="e.g. Acme Corp" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Contact Person</label>
                            <Input placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Contact Email</label>
                            <Input type="email" placeholder="john@acme.com" />
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/5">
                        <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Sponsorship Level</h4>
                        <div className="grid grid-cols-3 gap-3">
                            {["Platinum", "Gold", "Silver"].map((tier) => (
                                <div key={tier} className="p-4 rounded-xl border border-white/10 bg-white/[0.02] flex items-center justify-center cursor-pointer hover:border-primary transition-all group">
                                    <span className="text-xs font-bold text-slate-400 group-hover:text-white">{tier}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-white/5">
                        <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Digital Presence</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <Globe className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                <Input placeholder="Website URL" className="pl-10" />
                            </div>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                <Input placeholder="Contact Email" className="pl-10" />
                            </div>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="p-8 border-t border-white/5 bg-white/[0.02] flex justify-between">
                    <Button variant="ghost" className="text-slate-500">Cancel</Button>
                    <div className="flex gap-3">
                        <Button variant="outline" className="glass">Save Draft</Button>
                        <Button className="gap-2 px-8">
                            <CheckCircle2 className="w-4 h-4" /> Finalize & Invite
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </div>
    )
}
