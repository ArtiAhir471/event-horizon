"use client"

import React from "react"
import {
    Box,
    Typography,
    Button,
    TextField,
    Stack,
    Grid,
    Paper,
    Chip,
    IconButton,
    InputAdornment
} from "@mui/material"
import {
    Search,
    Filter,
    Calendar,
    MapPin,
    Users,
    MoreVertical,
    Plus
} from "lucide-react"
import Link from "next/link"

const events = [
    {
        id: "1",
        title: "Global Tech Summit 2024",
        date: "Dec 15, 2024",
        location: "San Francisco, CA",
        attendees: "1,240 / 2,000",
        status: "Published",
        revenue: "$45,231",
        color: "#3b82f6"
    },
    {
        id: "2",
        title: "Design Vanguard 2025",
        date: "Jan 12, 2025",
        location: "London, UK",
        attendees: "850 / 1,500",
        status: "Draft",
        revenue: "$12,400",
        color: "#a855f7"
    },
    {
        id: "3",
        title: "Eco-Future Expo",
        date: "Feb 05, 2025",
        location: "Virtual",
        attendees: "3,100 / 5,000",
        status: "Published",
        revenue: "$8,500",
        color: "#10b981"
    }
]

import { useGetEventsQuery } from "@/lib/features/api/apiSlice"

export default function MyEventsPage() {
    const { data, isLoading, isError } = useGetEventsQuery(undefined)
    return (
        <Stack spacing={4} sx={{ animation: 'fade-in-up 0.5s ease' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: 'white' }}>My Events</Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>Coordinate and track all your active experiences.</Typography>
                </Box>
                <Button
                    variant="contained"
                    component={Link}
                    href="/organiser/events/new"
                    startIcon={<Plus size={18} />}
                    sx={{ fontWeight: 800 }}
                >
                    Create New Event
                </Button>
            </Box>

            <Paper sx={{ p: 2, bgcolor: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search by event name, location..."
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
                        <Button variant="outlined" sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', color: 'white', borderRadius: 2.5, px: 3 }}>
                            <Filter size={18} style={{ marginRight: 8 }} /> Filters
                        </Button>
                        <Button variant="outlined" sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', color: 'white', borderRadius: 2.5, px: 3 }}>
                            Latest
                        </Button>
                    </Stack>
                </Stack>
            </Paper>

            <Grid container spacing={4}>
                {isLoading && <Typography sx={{ color: 'text.secondary', width: '100%', textAlign: 'center', mt: 4 }}>Loading events...</Typography>}
                {isError && <Typography sx={{ color: 'error.main', width: '100%', textAlign: 'center', mt: 4 }}>Failed to load events.</Typography>}

                {data && data.length === 0 && (
                    <Typography sx={{ color: 'text.secondary', width: '100%', textAlign: 'center', mt: 4 }}>
                        No events found. Create your first event!
                    </Typography>
                )}

                {data && data.map((event: any) => (
                    <Grid key={event.id} size={{ xs: 12, md: 6, lg: 4 }}>
                        <Paper sx={{
                            p: 4,
                            bgcolor: 'rgba(255, 255, 255, 0.02)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            transition: 'all 0.3s',
                            '&:hover': { transform: 'translateY(-4px)', borderColor: 'rgba(124, 58, 237, 0.2)', bgcolor: 'rgba(255, 255, 255, 0.04)' },
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <Box sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: 4,
                                height: '100%',
                                bgcolor: event.color || '#3b82f6'
                            }} />

                            <Stack spacing={4}>
                                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                    <Box>
                                        <Chip
                                            label={event.status || 'Draft'}
                                            size="small"
                                            sx={{
                                                mb: 1.5,
                                                fontWeight: 900,
                                                fontSize: '0.625rem',
                                                bgcolor: event.status === 'Published' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                                                color: event.status === 'Published' ? '#10b981' : 'text.secondary',
                                                border: '1px solid rgba(255, 255, 255, 0.05)'
                                            }}
                                        />
                                        <Typography variant="h6" sx={{ fontWeight: 900, mb: 1 }}>{event.title}</Typography>
                                    </Box>
                                    <IconButton size="small" sx={{ color: 'text.secondary' }}>
                                        <MoreVertical size={18} />
                                    </IconButton>
                                </Stack>

                                <Grid container spacing={2}>
                                    <Grid size={6}>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Calendar size={14} color="#7c3aed" />
                                            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>{event.date ? new Date(event.date).toLocaleDateString() : 'TBD'}</Typography>
                                        </Stack>
                                    </Grid>
                                    <Grid size={6}>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <MapPin size={14} color="#7c3aed" />
                                            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>{event.location}</Typography>
                                        </Stack>
                                    </Grid>
                                    <Grid size={6}>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Users size={14} color="#7c3aed" />
                                            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>{event.attendees || '0 / 100'}</Typography>
                                        </Stack>
                                    </Grid>
                                    <Grid size={6}>
                                        <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 900 }}>{event.revenue ? `$${event.revenue}` : '$0.00'}</Typography>
                                    </Grid>
                                </Grid>

                                <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        component={Link}
                                        href={`/organiser/events/${event.id}`}
                                        sx={{ borderRadius: 2, fontWeight: 800, fontSize: '0.8125rem' }}
                                    >
                                        Manage
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        sx={{ borderRadius: 2, borderColor: 'rgba(255, 255, 255, 0.1)', color: 'white', fontWeight: 800 }}
                                    >
                                        Preview
                                    </Button>
                                </Stack>
                            </Stack>
                        </Paper>
                    </Grid>
                ))}
            </Grid>
        </Stack>
    )
}
