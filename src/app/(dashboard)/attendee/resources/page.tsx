import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
    FileText,
    Video,
    Download,
    Search,
    Filter,
    PlayCircle,
    Image as ImageIcon,
    BookOpen,
    ArrowRight
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export default function ResourceCenterPage() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white">Resource Center</h2>
                    <p className="text-slate-400">Access session decks, recordings, and official event handouts.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative w-64 ring-primary/20 focus-within:ring-4 rounded-xl transition-all">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                        <Input placeholder="Search materials..." className="pl-9 glass border-white/10" />
                    </div>
                    <Button variant="outline" className="glass h-11"><Filter className="w-4 h-4" /></Button>
                </div>
            </div>

            {/* Featured Resource / Recommendation */}
            <Card className="glass border-white/5 bg-gradient-to-r from-primary/10 to-transparent p-1 overflow-hidden group">
                <CardContent className="p-0 flex flex-col md:flex-row items-center">
                    <div className="w-full md:w-1/3 aspect-video md:h-auto overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1540575861501-7ad05823c9f5?w=800&q=80" alt="Featured" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                            <PlayCircle className="w-16 h-16 text-white" />
                        </div>
                    </div>
                    <div className="flex-1 p-8 space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-primary text-[10px] font-black uppercase tracking-widest text-white">Recommended</span>
                            <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Keynote Deck</span>
                        </div>
                        <h3 className="text-3xl font-black text-white leading-tight">The AI Renaissance: Comprehensive Slide Deck</h3>
                        <p className="text-slate-400 leading-relaxed">Download the complete presentation from Dr. Elena Vance's opening keynote. Includes high-res charts and the full 5-year roadmap.</p>
                        <div className="flex gap-4 pt-2">
                            <Button className="font-bold gap-2 rounded-xl h-12 px-6">
                                <Download className="w-4 h-4" /> Download PDF (42MB)
                            </Button>
                            <Button variant="ghost" className="font-bold gap-2 h-12 px-6 hover:text-primary">
                                Watch Recording <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Resource List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                        {["All", "Slides", "Videos", "Whitepapers"].map((cat) => (
                            <button key={cat} className={cn(
                                "text-sm font-bold uppercase tracking-widest transition-colors",
                                cat === "All" ? "text-primary pb-4 border-b-2 border-primary -mb-4.5" : "text-slate-500 hover:text-slate-300"
                            )}>
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { title: "Sponsor Showcase: Nebula Cloud", type: "Brochure", icon: FileText, size: "12MB" },
                            { title: "Day 1 Highlights Reel", type: "Video", icon: Video, size: "1.2GB" },
                            { title: "Future of Digital Ethics", type: "Whitepaper", icon: BookOpen, size: "8MB" },
                            { title: "GTS 2024 Event Photos", type: "Images", icon: ImageIcon, size: "240MB" },
                            { title: "Workshop: UI Masterclass", type: "Source Code", icon: FileText, size: "15MB" },
                            { title: "Quantum Security Basics", type: "PDF Slides", icon: FileText, size: "22MB" },
                        ].map((res, i) => (
                            <Card key={i} className="glass border-white/5 bg-slate-900/40 hover:bg-white/[0.02] cursor-pointer group transition-all">
                                <CardContent className="p-4 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center border border-white/10 group-hover:border-primary/50 transition-colors">
                                        <res.icon className="w-6 h-6 text-slate-500 group-hover:text-primary" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-bold text-white truncate">{res.title}</h4>
                                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{res.type} • {res.size}</p>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-600 hover:text-primary">
                                        <Download className="w-5 h-5" />
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Curated Reading / Info */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold px-2">Knowledge Base</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-3 hover:border-white/20 transition-all cursor-pointer group">
                                <h4 className="font-bold text-white group-hover:text-primary transition-colors italic">"Why event technology is pivoting to AI-first interactive experiences"</h4>
                                <p className="text-xs text-slate-500 line-clamp-2">Exploring the shift from passive observation to active participation in modern hybrid conferences...</p>
                                <div className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-widest pt-2">
                                    Read full article <ArrowRight className="w-3 h-3" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
