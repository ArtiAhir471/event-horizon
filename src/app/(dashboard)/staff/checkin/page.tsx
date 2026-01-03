"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import {
    Scan,
    CheckCircle2,
    XCircle,
    User,
    Ticket,
    ChevronLeft
} from "lucide-react"
import Link from "next/link"

export default function StaffCheckinPage() {
    const [isScanning, setIsScanning] = useState(true)
    const [checkinStatus, setCheckinStatus] = useState<"idle" | "success" | "error">("idle")

    const simulateScan = () => {
        setIsScanning(false)
        setTimeout(() => {
            setCheckinStatus("success")
        }, 1500)
    }

    const reset = () => {
        setIsScanning(true)
        setCheckinStatus("idle")
    }

    return (
        <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center justify-center">
            <div className="w-full max-w-md space-y-8">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" asChild className="text-slate-400">
                        <Link href="/organiser"><ChevronLeft className="w-6 h-6" /></Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold">Staff Check-in</h1>
                        <p className="text-slate-500 text-sm">Event: Global Tech Summit 2024</p>
                    </div>
                </div>

                <Card className="border-white/10 glass bg-slate-900/50 shadow-2xl overflow-hidden min-h-[500px] flex flex-col justify-center">
                    {isScanning ? (
                        <CardContent className="flex flex-col items-center justify-center space-y-8 p-12">
                            <div className="relative w-64 h-64 border-2 border-primary/30 rounded-3xl flex items-center justify-center bg-primary/5">
                                <div className="absolute inset-0 border-4 border-primary rounded-3xl animate-[pulse_2s_infinite]" />
                                <div className="w-full h-1 bg-primary absolute top-1/2 left-0 animate-scan" />
                                <Scan className="w-24 h-24 text-primary opacity-50" />
                            </div>
                            <div className="text-center space-y-2">
                                <h2 className="text-xl font-bold">Ready to Scan</h2>
                                <p className="text-slate-500 text-sm">Align the attendee QR code within the frame above.</p>
                            </div>
                            <Button onClick={simulateScan} size="lg" className="w-full rounded-xl h-14 font-black text-lg gap-2">
                                <Scan className="w-5 h-5" /> Simulate Scan
                            </Button>
                        </CardContent>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 animate-in zoom-in-95 duration-500">
                            {checkinStatus === "idle" && <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>}

                            {checkinStatus === "success" && (
                                <div className="text-center space-y-12">
                                    <div className="space-y-4">
                                        <div className="w-24 h-24 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto">
                                            <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                                        </div>
                                        <div>
                                            <h2 className="text-4xl font-black text-emerald-400 uppercase tracking-tighter">Verified</h2>
                                            <p className="text-slate-400">Successfully checked in</p>
                                        </div>
                                    </div>

                                    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left space-y-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-slate-800" />
                                            <div>
                                                <h4 className="font-bold text-lg">Alex Rivera</h4>
                                                <p className="text-xs text-primary font-bold uppercase tracking-widest">VIP Pass #GTS-2910</p>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/5 text-sm">
                                            <div>
                                                <span className="text-slate-500 block text-[10px] uppercase font-bold">Session</span>
                                                <span className="text-white">Main Hall Keynote</span>
                                            </div>
                                            <div>
                                                <span className="text-slate-500 block text-[10px] uppercase font-bold">Access</span>
                                                <span className="text-emerald-400 font-bold">ALL AREAS</span>
                                            </div>
                                        </div>
                                    </div>

                                    <Button onClick={reset} size="lg" className="w-full rounded-xl h-14 font-bold">
                                        Scan Next Attendee
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                </Card>

                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-xl font-bold">1,245</div>
                        <div className="text-[10px] text-slate-500 uppercase font-black">In Venue</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-xl font-bold">2,100</div>
                        <div className="text-[10px] text-slate-500 uppercase font-black">Expected</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-xl font-bold">855</div>
                        <div className="text-[10px] text-slate-500 uppercase font-black">Remaining</div>
                    </div>
                </div>
            </div>


        </div>
    )
}
