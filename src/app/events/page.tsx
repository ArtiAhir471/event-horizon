"use client"

import { Button } from "@/components/ui/button"
import { Card, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar"
import {
    Search,
    Filter,
    Calendar,
    MapPin,
    Users,
    Tag,
    ArrowUpRight
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const categories = [
    "All Events", "Technology", "Design", "Business", "Marketing", "Music", "Health", "Social"
]

const events = [
    {
        id: "1",
        title: "Global Tech Summit 2024",
        description: "The world's largest gathering of tech innovators and leaders exploring the future of AI and robotics.",
        date: "Dec 15, 2024",
        location: "San Francisco, CA",
        attendees: "12k+",
        category: "Technology",
        price: "From $299",
        image: "https://images.unsplash.com/photo-1540575861501-7ad05823c9f5?w=800&q=80"
    },
    {
        id: "2",
        title: "Creative Minds Festival",
        description: "A three-day celebration of art, design, and digital creativity featuring workshops from industry giants.",
        date: "Jan 20, 2025",
        location: "London, UK",
        attendees: "5k+",
        category: "Design",
        price: "From $150",
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80"
    },
    {
        id: "3",
        title: "Eco-Future Conference",
        description: "Solving global sustainability challenges with green technology and circular economy principles.",
        date: "Feb 10, 2025",
        location: "Online",
        attendees: "25k+",
        category: "Marketing",
        price: "Free",
        image: "https://images.unsplash.com/photo-1475721027785-f7497f6602ff?w=800&q=80"
    },
    {
        id: "4",
        title: "Startup Pulse 2025",
        description: "Connect with investors and learn from unicorn founders in this exclusive networking event.",
        date: "Mar 05, 2025",
        location: "Berlin, DE",
        attendees: "2.5k+",
        category: "Business",
        price: "From $499",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80"
    }
]

export default function EventsDiscovery() {
    return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col">
            <Navbar />

            <main className="container mx-auto max-w-7xl px-6 py-12 space-y-12 flex-1">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div className="space-y-4 max-w-2xl">
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                            Discover <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent italic">Inspiration</span>
                        </h1>
                        <p className="text-slate-400 text-lg">
                            Find and join the most impactful events happening across the globe or virtually.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative w-full md:w-[300px]">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                            <Input placeholder="Search events..." className="pl-10 bg-white/5 border-white/10 focus-visible:ring-primary h-12" />
                        </div>
                        <Button variant="outline" className="h-12 border-white/10 bg-white/5 gap-2 px-6">
                            <Filter className="w-4 h-4" /> Filters
                        </Button>
                    </div>
                </motion.div>

                {/* Categories Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide no-scrollbar"
                >
                    {categories.map((cat, i) => (
                        <button
                            key={cat}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all border",
                                i === 0
                                    ? "bg-primary border-primary text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                                    : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Events Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {events.map((event, index) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="group overflow-hidden border-white/5 bg-white/[0.02] hover:border-primary/30 transition-all duration-500 h-full backdrop-blur-xl">
                                <div className="flex flex-col md:flex-row h-full">
                                    <div className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden">
                                        <img
                                            src={event.image}
                                            alt={event.title}
                                            className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute top-4 left-4">
                                            <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-primary border border-primary/20">
                                                {event.category}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex-1 p-8 flex flex-col justify-between space-y-6">
                                        <div className="space-y-3">
                                            <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                                                {event.title}
                                            </CardTitle>
                                            <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">
                                                {event.description}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-y-4">
                                            <div className="flex items-center gap-2 text-xs text-slate-300">
                                                <Calendar className="w-4 h-4 text-primary" />
                                                {event.date}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-slate-300">
                                                <MapPin className="w-4 h-4 text-primary" />
                                                {event.location}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-slate-300">
                                                <Users className="w-4 h-4 text-primary" />
                                                {event.attendees}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                                                <Tag className="w-4 h-4" />
                                                {event.price}
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4 pt-2">
                                            <Button asChild className="flex-1 h-12 gap-2 font-bold shadow-lg shadow-primary/20 transition-transform active:scale-95">
                                                <Link href={`/events/${event.id}`}>
                                                    Get Tickets <ArrowUpRight className="w-4 h-4" />
                                                </Link>
                                            </Button>
                                            <Button variant="outline" className="h-12 border-white/10 bg-white/5 font-bold px-6 hover:bg-white/10">
                                                Details
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Load More */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="flex justify-center pt-12"
                >
                    <Button variant="ghost" className="text-slate-400 hover:text-white gap-2 py-8 group">
                        View all 2,450 events
                        <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1 }}>
                            <ArrowUpRight className="w-4 h-4" />
                        </motion.span>
                    </Button>
                </motion.div>
            </main>

            <footer className="border-t border-white/5 py-12 bg-slate-950/50">
                <div className="container mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-500 text-sm">
                        Built with passion for the global event community. © 2024 EventHorizon.
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-slate-500 hover:text-white text-xs">Privacy</Link>
                        <Link href="#" className="text-slate-500 hover:text-white text-xs">Terms</Link>
                        <Link href="#" className="text-slate-500 hover:text-white text-xs">Cookies</Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}
