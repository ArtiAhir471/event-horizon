"use client"

import React, { useState } from "react"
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
    Plus,
    Save,
    Trash2
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const steps = [
    { id: 1, name: "Basics", icon: Type },
    { id: 2, name: "Location & Date", icon: Calendar },
    { id: 3, name: "Tickets", icon: Users },
    { id: 4, name: "Review", icon: CheckCircle2 },
]

export default function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = React.use(params)
    const [currentStep, setCurrentStep] = useState(1)
    const [isDeleting, setIsDeleting] = useState(false)

    const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length))
    const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1))

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
            {/* Delete Confirmation Overlay */}
            <AnimatePresence>
                {isDeleting && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="max-w-md w-full glass border-white/5 bg-slate-900/90 p-8 rounded-3xl shadow-2xl text-center space-y-6"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-red-500/20 text-red-500 flex items-center justify-center mx-auto border border-red-500/20">
                                <Trash2 className="w-8 h-8" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-black text-white">Delete this experience?</h3>
                                <p className="text-slate-400 text-sm">This action is irreversible. All registrations, speaker bios, and sponsor data for <span className="text-white font-bold">Global Tech Summit</span> will be permanently erased.</p>
                            </div>
                            <div className="flex flex-col gap-3 pt-4">
                                <Button
                                    variant="destructive"
                                    className="h-12 font-bold bg-red-600 hover:bg-red-700"
                                    onClick={() => {
                                        // Mock delete logic
                                        window.location.href = '/organiser/events'
                                    }}
                                >
                                    Confirm Strategic Erasure
                                </Button>
                                <Button
                                    variant="ghost"
                                    className="text-slate-500 hover:text-white"
                                    onClick={() => setIsDeleting(false)}
                                >
                                    Cancel & Return
                                </Button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex items-center justify-between">
                <Button variant="ghost" asChild className="text-slate-500 hover:text-white">
                    <Link href={`/organiser/events/${id}`} className="flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                    </Link>
                </Button>
                <Button
                    variant="destructive"
                    onClick={() => setIsDeleting(true)}
                    className="gap-2 bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500 hover:text-white"
                >
                    <Trash2 className="w-4 h-4" /> Delete Event
                </Button>
            </div>

            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-black tracking-tight text-white text-center">Edit Event: Global Tech Summit</h2>
                <p className="text-slate-400 text-center max-w-lg mx-auto">Update your event details, schedule, or ticketing tiers.</p>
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
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle>Step {currentStep}: {steps[currentStep - 1].name}</CardTitle>
                            <CardDescription>Enter the core details for your event landing page.</CardDescription>
                        </div>
                        <Button className="gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold h-10 px-6">
                            <Save className="w-4 h-4" /> Save Draft
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Event Title</label>
                                <Input defaultValue="Global Tech Summit 2024" className="h-12 text-lg" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Description</label>
                                <textarea
                                    className="w-full min-h-[150px] rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none"
                                    defaultValue="The Global Tech Summit is the premier destination for innovators, disruptors, and visionaries. This year, we're diving deep into the intersection of Generative AI, Quantum Computing, and Digital Ethics."
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Category</label>
                                    <Input defaultValue="Technology" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Tags (comma separated)</label>
                                    <Input defaultValue="AI, Quantum, Future" />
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
                                        <Input type="date" className="pl-10" defaultValue="2024-12-15" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Start Time</label>
                                    <Input type="time" defaultValue="09:00" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300">Venue Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                                    <Input defaultValue="San Francisco, CA" className="pl-10" />
                                </div>
                            </div>
                            <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 group">
                                <img
                                    src="https://images.unsplash.com/photo-1540575861501-7ad05823c9f5?w=1600&q=80"
                                    className="w-full h-full object-cover opacity-50"
                                    alt="Current Banner"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="secondary" className="gap-2">
                                        <ImageIcon className="w-4 h-4" /> Change Cover Image
                                    </Button>
                                </div>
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
                                    { name: "VIP Experience", price: "$599", qty: 100 }
                                ].map((tier, i) => (
                                    <div key={i} className="p-4 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-between group hover:border-primary/30 transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                <Users className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-white text-sm">{tier.name}</h5>
                                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{tier.qty} available</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <p className="text-lg font-black text-white">{tier.price}</p>
                                            <Button variant="ghost" size="icon" className="text-slate-500 hover:text-white">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {currentStep === 4 && (
                        <div className="space-y-8">
                            <Card className="bg-emerald-500/5 border-emerald-500/20 p-6 flex flex-col items-center text-center space-y-4">
                                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                                    <CheckCircle2 className="w-8 h-8" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-white">Review Your Changes</h4>
                                    <p className="text-sm text-slate-400">Please verify all information before finalizing the update.</p>
                                </div>
                            </Card>

                            <div className="grid grid-cols-2 gap-8 px-4">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Event Title</p>
                                    <p className="font-bold text-white">Global Tech Summit 2024</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Date</p>
                                    <p className="font-bold text-white">Dec 15, 2024</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Location</p>
                                    <p className="font-bold text-white">San Francisco, CA</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Tickets</p>
                                    <p className="font-bold text-white">3 Active Tiers</p>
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
                        {currentStep === steps.length ? "Update & Sync" : "Next Step"} <ArrowRight className="w-4 h-4" />
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}

function MoreHorizontal({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
            <circle cx="5" cy="12" r="1" />
        </svg>
    )
}
