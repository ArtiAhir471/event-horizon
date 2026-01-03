"use client"

import React, { useState } from "react"
import {
    Box,
    Typography,
    Button,
    TextField,
    Stack,
    Grid,
    Paper,
    Tab,
    Tabs,
    IconButton,
    Chip,
    InputAdornment
} from "@mui/material"
import {
    Search,
    Star,
    MapPin,
    Mic2,
    PlayCircle,
    Clock,
    Filter
} from "lucide-react"

const sessions = [
    {
        time: "09:00 AM",
        title: "Opening Keynote: Horizon of Human Intelligence",
        speaker: "Dr. Elena Vance",
        location: "Main Stage",
        tags: ["Plenary"],
        live: false,
        saved: true
    },
    {
        time: "10:30 AM",
        title: "Scale with Intent: Global Infrastructure in 2025",
        speaker: "Marcus Thorne",
        location: "Hall A",
        tags: ["Technical", "Cloud"],
        live: true,
        saved: false
    },
    {
        time: "01:00 PM",
        title: "The Art of Creative Coding",
        speaker: "Sarah Jenkins",
        location: "Workshop Lab",
        tags: ["Interactive"],
        live: false,
        saved: false
    },
    {
        time: "02:30 PM",
        title: "Decentralized Future & Web3 Realities",
        speaker: "Panel Discussion",
        location: "Stage B",
        tags: ["Blockchain"],
        live: false,
        saved: true
    },
]

export default function AttendeeAgendaPage() {
    const [selectedDay, setSelectedDay] = useState(0)

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setSelectedDay(newValue)
    }

    return (
        <Stack spacing={4} sx={{ animation: 'fade-in-up 0.5s ease' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: 'white' }}>Event Agenda</Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>Customize your experience and stay on schedule.</Typography>
                </Box>
                <Tabs
                    value={selectedDay}
                    onChange={handleTabChange}
                    sx={{
                        bgcolor: 'rgba(255, 255, 255, 0.03)',
                        borderRadius: 3,
                        p: 0.5,
                        '& .MuiTabs-indicator': { height: '100%', borderRadius: 2.5, zIndex: 0, bgcolor: 'primary.main' },
                        '& .MuiTab-root': { zIndex: 1, minHeight: 40, px: 3, fontWeight: 800, fontSize: '0.75rem', borderRadius: 2.5, color: 'text.secondary', '&.Mui-selected': { color: 'white' } }
                    }}
                >
                    <Tab label="Dec 15" />
                    <Tab label="Dec 16" />
                    <Tab label="Dec 17" />
                </Tabs>
            </Box>

            <Paper sx={{ p: 2, bgcolor: 'rgba(255, 255, 255, 0.02)' }}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search sessions or speakers..."
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search size={18} color="#64748b" />
                                    </InputAdornment>
                                ),
                                sx: {
                                    borderRadius: 2.5,
                                    bgcolor: 'rgba(255, 255, 255, 0.03)',
                                    '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.05)' }
                                }
                            }
                        }}
                    />
                    <Stack direction="row" spacing={2} sx={{ shrink: 0 }}>
                        <Button variant="outlined" startIcon={<Filter size={18} />} sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', color: 'white', borderRadius: 2.5 }}>
                            Tracks
                        </Button>
                        <Button variant="outlined" startIcon={<Star size={18} />} sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', color: 'white', borderRadius: 2.5 }}>
                            My Schedule
                        </Button>
                    </Stack>
                </Stack>
            </Paper>

            <Stack spacing={4} sx={{ position: 'relative', '&::before': { content: '""', position: 'absolute', left: { xs: 24, md: 104 }, top: 0, bottom: 0, width: '1px', bgcolor: 'rgba(255, 255, 255, 0.05)' } }}>
                {sessions.map((session, i) => (
                    <Box key={i} sx={{ pl: { xs: 8, md: 20 }, position: 'relative' }}>
                        {/* Time Marker */}
                        <Box sx={{ position: 'absolute', left: 0, top: 4, width: 80, display: { xs: 'none', md: 'block' }, textAlign: 'right', pr: 4 }}>
                            <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: '0.05em' }}>{session.time}</Typography>
                        </Box>
                        {/* Dot */}
                        <Box sx={{
                            position: 'absolute',
                            left: { xs: 20, md: 100 },
                            top: 10,
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            bgcolor: session.live ? 'primary.main' : 'rgba(255, 255, 255, 0.1)',
                            boxShadow: session.live ? '0 0 10px rgba(124, 58, 237, 0.8)' : 'none',
                            zIndex: 1,
                            border: '2px solid #020617'
                        }} />

                        <Paper sx={{
                            p: 4,
                            bgcolor: session.live ? 'rgba(124, 58, 237, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                            border: session.live ? '1px solid rgba(124, 58, 237, 0.2)' : '1px solid rgba(255, 255, 255, 0.05)',
                            transition: 'all 0.3s',
                            '&:hover': { transform: 'translateX(4px)', borderColor: 'rgba(255, 255, 255, 0.15)' }
                        }}>
                            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, justifyContent: 'space-between', gap: 4 }}>
                                <Stack spacing={2} sx={{ flex: 1 }}>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        {session.live && <Chip label="LIVE NOW" size="small" sx={{ bgcolor: '#ef4444', color: 'white', fontWeight: 900, fontSize: '0.625rem', height: 20, animation: 'pulse 2s infinite' }} />}
                                        {session.tags.map(tag => (
                                            <Chip key={tag} label={tag} size="small" sx={{ bgcolor: 'rgba(255, 255, 255, 0.05)', color: 'text.secondary', fontWeight: 700, fontSize: '0.625rem', height: 20 }} />
                                        ))}
                                    </Stack>
                                    <Typography variant="h6" sx={{ fontWeight: 900 }}>{session.title}</Typography>
                                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={4}>
                                        <Stack direction="row" spacing={1} alignItems="center"><Mic2 size={16} color="#7c3aed" /><Typography variant="body2" sx={{ color: 'text.secondary' }}>{session.speaker}</Typography></Stack>
                                        <Stack direction="row" spacing={1} alignItems="center"><MapPin size={16} color="#7c3aed" /><Typography variant="body2" sx={{ color: 'text.secondary' }}>{session.location}</Typography></Stack>
                                        <Stack direction="row" spacing={1} alignItems="center" sx={{ display: { xs: 'flex', md: 'none' } }}><Clock size={16} color="#7c3aed" /><Typography variant="body2" sx={{ color: 'text.secondary' }}>{session.time}</Typography></Stack>
                                    </Stack>
                                </Stack>
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <IconButton sx={{
                                        width: 48,
                                        height: 48,
                                        bgcolor: session.saved ? 'rgba(124, 58, 237, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                                        color: session.saved ? 'primary.main' : 'text.secondary',
                                        '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.06)' }
                                    }}>
                                        <Star size={20} fill={session.saved ? "#7c3aed" : "none"} />
                                    </IconButton>
                                    <Button variant="contained" size="large" sx={{ py: 1.5, px: 4, fontWeight: 900, fontSize: '0.875rem' }}>
                                        {session.live ? <><PlayCircle size={18} style={{ marginRight: 8 }} /> Join Now</> : "View Details"}
                                    </Button>
                                </Stack>
                            </Box>
                        </Paper>
                    </Box>
                ))}
            </Stack>
        </Stack>
    )
}
