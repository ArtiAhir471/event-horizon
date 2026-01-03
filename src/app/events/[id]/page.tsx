"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Navbar } from "@/components/navbar"
import {
    Calendar,
    MapPin,
    Clock,
    Share2,
    Heart,
    CheckCircle2,
    Mic2,
    Play,
    Zap
} from "lucide-react"
import { motion } from "framer-motion"
import { TicketPurchaseModal } from "@/components/events/ticket-purchase-modal"

const MotionBox = motion.div
const MotionSection = motion.section

export default function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = React.use(params)
    const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false)

    return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col">
            <Navbar />

            <TicketPurchaseModal
                isOpen={isPurchaseModalOpen}
                onClose={() => setIsPurchaseModalOpen(false)}
                eventTitle="Global Tech Summit 2024"
            />

            {/* Hero Banner Section */}
            <section className="relative h-[65vh] min-h-[450px] flex items-end overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <motion.img
                        initial={{ scale: 1.1, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.5 }}
                        transition={{ duration: 1.5 }}
                        src="https://images.unsplash.com/photo-1540575861501-7ad05823c9f5?w=1600&q=80"
                        alt="Event Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                </div>

                <div className="container mx-auto max-w-7xl px-6 pb-16 relative z-10 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex gap-3"
                    >
                        <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-bold uppercase tracking-widest backdrop-blur-md">Technology</span>
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-widest backdrop-blur-md">Early Bird Live</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-5xl md:text-8xl font-extrabold tracking-tighter leading-none"
                    >
                        Global Tech <br />
                        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent italic">Summit 2024</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-wrap items-center gap-6 text-slate-300"
                    >
                        <div className="flex items-center gap-2"><Calendar className="w-5 h-5 text-blue-400" /> Dec 15 - 17, 2024</div>
                        <div className="flex items-center gap-2"><MapPin className="w-5 h-5 text-blue-400" /> San Francisco, CA</div>
                        <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-blue-400" /> 09:00 AM - 06:00 PM PST</div>
                    </motion.div>
                </div>
            </section>

            <main className="container mx-auto max-w-7xl px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16 flex-1">
                {/* Left Column: Details */}
                <div className="lg:col-span-2 space-y-16">
                    {/* About */}
                    <MotionSection
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h2 className="text-3xl font-bold flex items-center gap-3">
                            <Zap className="w-8 h-8 text-blue-400" /> About the Event
                        </h2>
                        <div className="space-y-4 text-slate-400 leading-relaxed text-lg">
                            <p>
                                The Global Tech Summit is the premier destination for innovators, disruptors, and visionaries. This year, we're diving deep into the intersection of Generative AI, Quantum Computing, and Digital Ethics.
                            </p>
                            <p>
                                Join 12,000+ attendees from over 50 countries for three days of high-octane keynotes, hands-on workshops, and unparalleled networking opportunities. Whether you're a developer, a founder, or a tech enthusiast, GTS 2024 is where the future is being built.
                            </p>
                        </div>
                    </MotionSection>

                    {/* Speakers */}
                    <MotionSection
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h2 className="text-3xl font-bold">Featured Keynotes</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                            {[1, 2, 3].map((i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -10 }}
                                    className="group text-center space-y-4"
                                >
                                    <div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-white/5 group-hover:border-blue-500/30 transition-all shadow-xl">
                                        <img
                                            src={`https://i.pravatar.cc/300?img=${i + 15}`}
                                            alt="Speaker"
                                            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                                            <Button size="sm" variant="secondary" className="rounded-full">View Bio</Button>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-xl">Dr. Alex Rivera</h4>
                                        <p className="text-xs text-blue-400 font-bold uppercase tracking-widest mt-1">Lead Architect, QuantumX</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </MotionSection>

                    {/* Schedule Preview */}
                    <MotionSection
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h2 className="text-3xl font-bold">Interactive Agenda</h2>
                        <div className="space-y-4">
                            {[
                                { time: "09:00 AM", title: "Opening Keynote: The AI Renaissance", speaker: "Elena Vance" },
                                { time: "11:00 AM", title: "Quantum Supremacy: Beyond the Hype", speaker: "Marcus Thorne" },
                                { time: "02:00 PM", title: "Building Ethical Digital Bridges", speaker: "Sarah Chen" }
                            ].map((session, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ x: 10 }}
                                    className="flex gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all group cursor-pointer"
                                >
                                    <div className="text-blue-400 font-black whitespace-nowrap pt-1 text-lg">{session.time}</div>
                                    <div className="space-y-1">
                                        <h4 className="text-xl font-bold group-hover:text-blue-400 transition-colors">{session.title}</h4>
                                        <p className="text-sm text-slate-500 flex items-center gap-2">
                                            <Mic2 className="w-3 h-3" /> {session.speaker}
                                        </p>
                                    </div>
                                    <Button variant="ghost" size="icon" className="ml-auto text-slate-500 group-hover:text-white transition-colors">
                                        <Play className="w-5 h-5" />
                                    </Button>
                                </motion.div>
                            ))}
                        </div>
                    </MotionSection>
                </div>

                {/* Right Column: Tickets */}
                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="sticky top-28"
                    >
                        <Card className="border-white/10 bg-white/[0.03] backdrop-blur-2xl shadow-2xl overflow-hidden">
                            <CardHeader className="bg-blue-500/10 border-b border-white/10 p-6">
                                <div className="flex justify-between items-center">
                                    <CardTitle className="text-white">Register Now</CardTitle>
                                    <div className="text-[10px] px-2 py-1 bg-red-500/20 text-red-400 rounded font-bold animate-pulse">Ends in 02:45:12</div>
                                </div>
                                <CardDescription className="text-slate-400 mt-2">Secure your spot at the tech event of the year.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-6 space-y-6">
                                <div className="space-y-4">
                                    <TicketOption
                                        name="Standard Pass"
                                        price="$299"
                                        features={["All Keynotes", "Expo Hall Access", "Standard Swag"]}
                                        active={false}
                                    />
                                    <TicketOption
                                        name="VIP Experience"
                                        price="$599"
                                        features={["Front Row Seating", "Networking Lounge", "Speaker Dinner", "Premium Swag Bag"]}
                                        active={true}
                                    />
                                </div>

                                <div className="space-y-3 pt-4 border-t border-white/5">
                                    <div className="flex justify-between text-sm text-slate-400">
                                        <span>Subtotal</span>
                                        <span className="text-white">$599.00</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-slate-400">
                                        <span>Booking Fee</span>
                                        <span className="text-white">$12.50</span>
                                    </div>
                                    <div className="flex justify-between text-2xl font-black pt-4 text-white">
                                        <span>Total</span>
                                        <span className="text-blue-400">$611.50</span>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="p-6 pt-0">
                                <Button
                                    size="lg"
                                    onClick={() => setIsPurchaseModalOpen(true)}
                                    className="w-full h-14 text-lg font-black shadow-xl shadow-blue-500/20 transition-transform active:scale-95"
                                >
                                    Purchase Tickets
                                </Button>
                            </CardFooter>
                        </Card>

                        <div className="mt-8 space-y-6 px-4">
                            <div className="space-y-3">
                                <h4 className="font-bold flex items-center gap-2 text-slate-200">
                                    <Share2 className="w-4 h-4 text-blue-400" /> Share with your team
                                </h4>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 text-white">Twitter</Button>
                                    <Button variant="outline" size="sm" className="flex-1 border-white/10 bg-white/5 hover:bg-white/10 text-white">LinkedIn</Button>
                                </div>
                            </div>
                            <Button variant="ghost" className="w-full gap-2 text-slate-500 hover:text-pink-400 transition-colors">
                                <Heart className="w-4 h-4" /> Add to Wishlist
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </main>

            {/* Networking Simulated Area */}
            <section className="bg-slate-900/30 py-24 border-t border-white/5">
                <div className="container mx-auto max-w-7xl px-6 text-center space-y-12">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-extrabold">Join the Community</h2>
                        <p className="text-slate-400 max-w-xl mx-auto">12,000+ attendees are already connecting. Match with experts, book 1-on-1s, and build your network.</p>
                    </div>
                    <div className="flex flex-center justify-center -space-x-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                            <motion.img
                                key={i}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.05 }}
                                src={`https://i.pravatar.cc/100?img=${i + 30}`}
                                alt="Attendee"
                                className="w-16 h-16 rounded-full border-4 border-slate-950 hover:z-20 hover:scale-125 transition-all cursor-pointer shadow-2xl"
                            />
                        ))}
                        <div className="w-16 h-16 rounded-full border-4 border-slate-950 bg-blue-500 flex items-center justify-center text-sm font-black shadow-2xl">
                            +12k
                        </div>
                    </div>
                    <Button variant="outline" className="h-14 px-10 rounded-full border-white/10 bg-white/5 hover:bg-white/10 font-bold text-lg">Enter Networking Hub</Button>
                </div>
            </section>

            <footer className="py-12 bg-slate-950 border-t border-white/5">
                <div className="container mx-auto max-w-7xl px-6 text-center text-slate-600 text-sm">
                    © 2024 EventHorizon Platform. Managed with precision.
                </div>
            </footer>
        </div>
    )
}

function TicketOption({ name, price, features, active }: any) {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${active ? "border-blue-500 bg-blue-500/5 shadow-[0_0_20px_rgba(59,130,246,0.1)]" : "border-white/5 bg-white/[0.02] opacity-60"
                }`}
        >
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h4 className={`font-bold ${active ? "text-white" : "text-slate-400"}`}>{name}</h4>
                    <div className={`text-3xl font-black mt-1 ${active ? "text-white" : "text-slate-500"}`}>{price}</div>
                </div>
                {active && <CheckCircle2 className="w-6 h-6 text-blue-400" />}
            </div>
            <ul className="space-y-1.5 mt-4">
                {features.map((f: string, i: number) => (
                    <li key={i} className="text-xs text-slate-500 flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${active ? "bg-blue-400" : "bg-slate-700"}`} /> {f}
                    </li>
                ))}
            </ul>
        </motion.div>
    )
}
