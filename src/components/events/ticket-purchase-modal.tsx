"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
    X,
    Ticket,
    CreditCard,
    ShieldCheck,
    ChevronRight,
    CheckCircle2,
    Calendar,
    MapPin,
    ArrowRight
} from "lucide-react"

interface TicketPurchaseModalProps {
    isOpen: boolean
    onClose: () => void
    eventTitle: string
}

export function TicketPurchaseModal({ isOpen, onClose, eventTitle }: TicketPurchaseModalProps) {
    const [step, setStep] = useState(1)
    const [selectedTier, setSelectedTier] = useState<string | null>(null)

    const tiers = [
        { id: 'std', name: "Standard Pass", price: 299, description: "Full access to keynotes and expo hall." },
        { id: 'vip', name: "VIP Experience", price: 599, description: "Priority seating + Speaker dinner access." }
    ]

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 text-white">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative w-full max-w-2xl glass border-white/10 bg-slate-900/90 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row"
                    >
                        {/* Sidebar: Event Info (Desktop) */}
                        <div className="hidden md:block w-1/3 bg-primary/10 border-r border-white/5 p-8 space-y-8">
                            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                                <Ticket className="w-6 h-6 text-white" />
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-xl font-black leading-tight">{eventTitle}</h3>
                                <div className="space-y-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                    <div className="flex items-center gap-2"><Calendar className="w-3 h-3" /> Dec 15, 2024</div>
                                    <div className="flex items-center gap-2"><MapPin className="w-3 h-3" /> San Francisco</div>
                                </div>
                            </div>
                            <div className="pt-8 border-t border-white/5 space-y-4">
                                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-400 uppercase">
                                    <ShieldCheck className="w-3 h-3" /> Secure Checkout
                                </div>
                                <p className="text-[10px] text-slate-500 font-medium">SSL Encrypted payment processing via Stripe.</p>
                            </div>
                        </div>

                        {/* Main Flow */}
                        <div className="flex-1 p-8 md:p-10 flex flex-col min-h-[500px]">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-black tracking-tight">
                                    {step === 1 ? "Select Admission" : step === 2 ? "Attendee Details" : "Finalize Order"}
                                </h2>
                                <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-white/10">
                                    <X className="w-5 h-5" />
                                </Button>
                            </div>

                            <div className="flex-1">
                                {step === 1 && (
                                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                                        {tiers.map((tier) => (
                                            <button
                                                key={tier.id}
                                                onClick={() => setSelectedTier(tier.id)}
                                                className={`w-full text-left p-6 rounded-2xl border-2 transition-all block group ${selectedTier === tier.id
                                                        ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                                                        : "border-white/5 bg-white/[0.02] hover:border-white/20"
                                                    }`}
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h4 className="font-bold text-lg">{tier.name}</h4>
                                                        <p className="text-sm text-slate-500 mt-1">{tier.description}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-xl font-black text-white">${tier.price}</div>
                                                        <div className="text-[10px] font-bold text-slate-600 uppercase mt-1">+ Fee</div>
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                        <div className="grid gap-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Full Name</label>
                                                <Input placeholder="John Doe" className="glass h-12" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Email Address</label>
                                                <Input placeholder="john@example.com" type="email" className="glass h-12" />
                                            </div>
                                        </div>
                                        <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 text-xs text-blue-400 leading-relaxed italic">
                                            Your QR ticket will be sent to this email immediately after successful payment.
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300 text-center py-4">
                                        <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/20 shadow-xl shadow-emerald-500/5">
                                            <CreditCard className="w-8 h-8" />
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="text-xl font-bold">Review Your Order</h3>
                                            <p className="text-sm text-slate-500">1x VIP Experience • $599.00</p>
                                        </div>
                                        <div className="bg-white/5 p-4 rounded-2xl flex justify-between items-center px-6">
                                            <span className="text-slate-400 font-bold uppercase text-[10px]">Total Due</span>
                                            <span className="text-2xl font-black text-white">$611.50</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5 flex gap-4">
                                {step > 1 && (
                                    <Button variant="ghost" onClick={() => setStep(step - 1)} className="font-bold">
                                        Back
                                    </Button>
                                )}
                                <Button
                                    className="flex-1 h-14 font-black text-lg gap-2 shadow-xl shadow-primary/20 transition-transform active:scale-95"
                                    disabled={step === 1 && !selectedTier}
                                    onClick={() => {
                                        if (step < 3) setStep(step + 1)
                                        else {
                                            // Handle purchase
                                            onClose()
                                            setStep(1)
                                        }
                                    }}
                                >
                                    {step === 3 ? "Complete Purchase" : "Continue"} <ArrowRight className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
