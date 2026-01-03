"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
    MessageSquare,
    Search,
    Users,
    Zap,
    Star,
    UserPlus,
    MoreHorizontal,
    Send,
    Sparkles
} from "lucide-react"
import { cn } from "@/lib/utils"

const recommendedMatches = [
    { id: 1, name: "Sarah Chen", role: "AI Researcher", interests: ["Deep Learning", "Ethical AI"], active: true },
    { id: 2, name: "Marcus Thorne", role: "CTO @ Quant Co", interests: ["Quantum Computing", "Scale"], active: true },
    { id: 3, name: "Dr. Elena Vance", role: "Chief Scientist", interests: ["Robotics", "Startups"], active: false },
]

const recentChats = [
    { id: 1, name: "Sarah Chen", lastMessage: "Let's catch up at the keynote!", time: "2m ago", unread: true },
    { id: 2, name: "Developer Group", lastMessage: "Who's going to the workshop?", time: "15m ago", unread: false },
]

export default function NetworkingPage() {
    const [selectedChat, setSelectedChat] = useState<number | null>(1)

    return (
        <div className="h-[calc(100vh-160px)] flex gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Left Column: People & Connections */}
            <div className="w-80 flex flex-col gap-6 shrink-0">
                <Card className="glass border-white/5 bg-slate-900/40">
                    <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">Network</CardTitle>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                            <Input placeholder="Search people..." className="pl-9 h-9 text-xs glass" />
                        </div>

                        <div className="space-y-1">
                            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1 mb-2">Recommended for you</h4>
                            {recommendedMatches.map((person) => (
                                <div key={person.id} className="group p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="relative">
                                            <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
                                                <img src={`https://i.pravatar.cc/100?img=${person.id + 20}`} alt={person.name} />
                                            </div>
                                            {person.active && (
                                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full" />
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs font-bold truncate text-white">{person.name}</p>
                                            <p className="text-[10px] text-slate-500 truncate">{person.role}</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-primary">
                                        <UserPlus className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="flex-1 glass border-white/5 bg-slate-900/40 overflow-hidden flex flex-col">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-bold flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-primary" /> Chats
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 overflow-y-auto custom-scrollbar">
                        {recentChats.map((chat) => (
                            <div
                                key={chat.id}
                                onClick={() => setSelectedChat(chat.id)}
                                className={cn(
                                    "p-4 border-b border-white/5 cursor-pointer transition-colors flex gap-3",
                                    selectedChat === chat.id ? "bg-primary/5 border-l-4 border-l-primary" : "hover:bg-white/[0.02]"
                                )}
                            >
                                <div className="w-10 h-10 rounded-full bg-slate-800 shrink-0 overflow-hidden grayscale-[0.5]">
                                    <img src={`https://i.pravatar.cc/100?img=${chat.id + 40}`} alt="" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="text-sm font-bold text-white truncate">{chat.name}</h4>
                                        <span className="text-[10px] text-slate-500">{chat.time}</span>
                                    </div>
                                    <p className={cn("text-xs truncate", chat.unread ? "text-slate-200 font-medium" : "text-slate-500")}>
                                        {chat.lastMessage}
                                    </p>
                                </div>
                                {chat.unread && (
                                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                                )}
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Right Column: Chat Interface */}
            <Card className="flex-1 glass border-white/5 bg-slate-900/20 shadow-2xl relative flex flex-col h-full overflow-hidden">
                {selectedChat ? (
                    <>
                        <div className="p-4 border-b border-white/5 flex items-center justify-between glass z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-primary/20 overflow-hidden">
                                    <img src="https://i.pravatar.cc/100?img=21" alt="Sarah Chen" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-white">Sarah Chen</h3>
                                    <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white"><Zap className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white"><Star className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white font-bold">Details</Button>
                            </div>
                        </div>

                        <div className="flex-1 p-6 overflow-y-auto space-y-6">
                            <div className="flex justify-center">
                                <span className="px-3 py-1 rounded-full bg-white/5 text-[10px] text-slate-500 font-bold uppercase tracking-widest">Today</span>
                            </div>

                            <div className="flex gap-4 max-w-[80%]">
                                <div className="w-8 h-8 rounded-full bg-slate-800 shrink-0 overflow-hidden mt-1">
                                    <img src="https://i.pravatar.cc/100?img=21" alt="" />
                                </div>
                                <div className="space-y-2">
                                    <div className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/10 text-sm text-slate-200 leading-relaxed">
                                        Hey! I saw your profile and noticed you're also working on large language models for event personalization. Would love to chat about it!
                                    </div>
                                    <span className="text-[10px] text-slate-500 ml-1">10:12 AM</span>
                                </div>
                            </div>

                            <div className="flex flex-row-reverse gap-4 max-w-[80%] ml-auto">
                                <div className="w-8 h-8 rounded-full bg-primary shrink-0 flex items-center justify-center font-bold text-xs mt-1">
                                    ME
                                </div>
                                <div className="space-y-2 text-right">
                                    <div className="p-4 rounded-2xl rounded-tr-none bg-primary text-sm text-white font-medium leading-relaxed shadow-lg shadow-primary/20">
                                        Absolutely! That sounds great. Are you attending the "GenAI Expo" later today?
                                    </div>
                                    <span className="text-[10px] text-slate-500 mr-1">10:15 AM • Seen</span>
                                </div>
                            </div>

                            <div className="flex gap-4 max-w-[80%]">
                                <div className="w-8 h-8 rounded-full bg-slate-800 shrink-0 overflow-hidden mt-1">
                                    <img src="https://i.pravatar.cc/100?img=21" alt="" />
                                </div>
                                <div className="space-y-2">
                                    <div className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/10 text-sm text-slate-200 leading-relaxed">
                                        Yes, I'll be there. Maybe we can grab a coffee at the Networking Lounge around 2 PM?
                                    </div>
                                    <span className="text-[10px] text-slate-500 ml-1">10:16 AM</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 pb-8 glass border-t border-white/5">
                            <div className="flex gap-4 items-center">
                                <div className="flex-1 relative">
                                    <Input
                                        placeholder="Type your message..."
                                        className="glass border-white/10 h-14 pl-4 pr-12 focus-visible:ring-primary/50"
                                    />
                                    <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 text-primary">
                                        <Send className="h-5 w-5" />
                                    </Button>
                                </div>
                                <Button size="icon" className="h-14 w-14 rounded-xl shrink-0">
                                    <Sparkles className="w-6 h-6" />
                                </Button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-4">
                        <div className="w-20 h-20 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center mb-4">
                            <MessageSquare className="w-10 h-10 text-slate-700" />
                        </div>
                        <h3 className="text-xl font-bold">Select a conversation</h3>
                        <p className="text-slate-500 max-w-sm">Connect with attendees, speakers, and sponsors to build your professional network.</p>
                    </div>
                )}
            </Card>
        </div>
    )
}
