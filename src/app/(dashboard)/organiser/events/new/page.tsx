"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import {
    Calendar,
    MapPin,
    Image as ImageIcon,
    Type,
    Users,
    CheckCircle2,
    ArrowRight,
    ArrowLeft,
    Plus
} from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
    { id: 1, name: "Basics", icon: Type },
    { id: 2, name: "Location & Date", icon: Calendar },
    { id: 3, name: "Tickets", icon: Users },
    { id: 4, name: "Review", icon: CheckCircle2 },
]

export default function NewEventPage() {
    const [currentStep, setCurrentStep] = useState(1)

    const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length))
    const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1))

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-white text-center">Create New Event</h2>
                <p className="text-slate-400 text-center max-w-lg mx-auto">Fill in the details below to launch your next world-class experience.</p>
            </div>

            {/* Progress Stepper */}
            <div className="flex items-center justify-between px-4 max-w-2xl mx-auto">
                {steps.map((step, i) => (
                    <div key={step.id} className="flex items-center">
                        <div className={cn(
                            "flex flex-col items-center gap-2",
                            currentStep === step.id ? "text-primary" : "text-slate-500"
                        )}>
                            <div className={cn(
                                "w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all",
                                currentStep === step.id ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(124,58,237,0.3)]" : "border-slate-800 bg-slate-900",
                                currentStep > step.id && "bg-primary border-primary text-white"
                            )}>
                                {currentStep > step.id ? <CheckCircle2 className="w-6 h-6" /> : <step.icon className="w-5 h-5" />}
                            </div>
                            <span className="text-xs font-bold uppercase tracking-tighter">{step.name}</span>
                        </div>
                        {i < steps.length - 1 && (
                            <div className={cn(
                                "w-12 md:w-24 h-0.5 mx-4 transition-colors",
                                currentStep > step.id ? "bg-primary" : "bg-slate-800"
                            )} />
                        )}
                    </div>
                ))}
            </div>

            <Card className="border-white/10 glass bg-slate-900/40 shadow-2xl overflow-hidden">
                <CardHeader className="border-b border-white/5 bg-white/[0.02]">
                    <CardTitle>Step {currentStep}: {steps[currentStep - 1].name}</CardTitle>
                    <CardDescription>Enter the core details for your event landing page.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Event Title</label>
                                <Input placeholder="e.g. Global Tech Summit 2024" className="h-12 text-lg" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Description</label>
                                <textarea
                                    className="w-full min-h-[150px] rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                                    placeholder="Tell your attendees what to expect..."
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Category</label>
                                    <Input placeholder="Conference" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Tags (comma separated)</label>
                                    <Input placeholder="React, AI, Cloud" />
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Start Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                        <Input type="date" className="pl-10" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Start Time</label>
                                    <Input type="time" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Venue Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                    <Input placeholder="Enter physical address or 'Online/Virtual'" className="pl-10" />
                                </div>
                            </div>
                            <div className="p-4 rounded-xl border border-dashed border-white/10 bg-white/[0.02] flex flex-col items-center justify-center gap-2 group cursor-pointer hover:bg-white/[0.04] transition-colors">
                                <ImageIcon className="w-10 h-10 text-slate-500 group-hover:text-primary transition-colors" />
                                <p className="text-sm text-slate-400">Drag and drop your event banner image, or <span className="text-primary font-bold">browse</span></p>
                                <p className="text-xs text-slate-500">Recommended size: 1200x600px (Max 5MB)</p>
                            </div>
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="space-y-8">
                            <div className="flex items-center justify-between">
                                <h4 className="font-bold text-lg text-white">Ticket Tiers</h4>
                                <Button variant="outline" size="sm" className="glass gap-2">
                                    <Plus className="w-4 h-4" /> Add Tier
                                </Button>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { name: "General Admission", price: "$99", qty: 500 },
                                    { name: "Early Bird", price: "$49", qty: 200 },
                                    { name: "VIP Experience", price: "$299", qty: 100 }
                                ].map((tier, i) => (
                                    <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                <Users className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-white text-sm">{tier.name}</h5>
                                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{tier.qty} available</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-black text-white">{tier.price}</p>
                                            <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold text-slate-500 hover:text-white uppercase tracking-widest">Edit</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 space-y-4">
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                    <h5 className="font-bold text-white">Tax & Fee Settings</h5>
                                </div>
                                <p className="text-xs text-slate-400">All prices include our standard 1.5% platform fee. You can choose to absorb this or pass it to attendees in the advanced settings.</p>
                            </div>
                        </div>
                    )}

                    {currentStep === 4 && (
                        <div className="space-y-8">
                            <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                                    <CheckCircle2 className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">Ready for Launch</h4>
                                    <p className="text-sm text-slate-400">Everything looks great! Review your details below before publishing.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Basics</h5>
                                    <div className="space-y-2">
                                        <p className="text-sm text-slate-400">Title</p>
                                        <p className="font-bold text-white">Global Tech Summit 2024</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm text-slate-400">Location</p>
                                        <p className="font-bold text-white">San Francisco, CA (Hybrid)</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Schedule</h5>
                                    <div className="space-y-2">
                                        <p className="text-sm text-slate-400">Starts</p>
                                        <p className="font-bold text-white">December 15, 2024 @ 09:00 AM</p>
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-sm text-slate-400">Ends</p>
                                        <p className="font-bold text-white">December 17, 2024 @ 06:00 PM</p>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-white/5 pt-6 space-y-4">
                                <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Tickets Summary</h5>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                                        <p className="text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-widest">Total Tiers</p>
                                        <p className="text-2xl font-black text-white">3</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                                        <p className="text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-widest">Capacity</p>
                                        <p className="text-2xl font-black text-white">800</p>
                                    </div>
                                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                                        <p className="text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-widest">Est. Revenue</p>
                                        <p className="text-2xl font-black text-emerald-400">$84k</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </CardContent>
                <CardFooter className="p-8 border-t border-white/5 bg-white/[0.02] flex justify-between">
                    <Button
                        variant="ghost"
                        onClick={prevStep}
                        disabled={currentStep === 1}
                        className="gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back
                    </Button>
                    <Button
                        onClick={nextStep}
                        className="gap-2 px-8"
                    >
                        {currentStep === steps.length ? "Finish & Launch" : "Next Step"} <ArrowRight className="w-4 h-4" />
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}
