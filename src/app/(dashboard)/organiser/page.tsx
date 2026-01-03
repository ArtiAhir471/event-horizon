"use client"

import React from "react"
import {
    Box,
    Typography,
    Button,
    Grid,
    Paper,
    Stack,
    Avatar,
    Divider
} from "@mui/material"
import Link from "next/link"
import {
    Users,
    CreditCard,
    Activity,
    TrendingUp,
    ArrowUpRight,
    Plus
} from "lucide-react"

import { useGetEventsQuery } from "@/lib/features/api/apiSlice"

export default function OrganiserDashboard() {
    const { data: events, isLoading } = useGetEventsQuery(undefined)

    // Calculate stats
    const activeEventsCount = events?.length || 0
    const totalRevenue = events?.reduce((acc: number, curr: any) => acc + (Number(curr.revenue) || 0), 0) || 0
    const totalRevenueFormatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(totalRevenue)

    return (
        <Stack spacing={4} sx={{ animation: 'fade-in-up 0.5s ease' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: 'white', letterSpacing: '-0.02em' }}>Dashboard Overview</Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>Welcome back, here is what&apos;s happening with your events today.</Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button variant="outlined" sx={{
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        color: 'white',
                        bgcolor: 'rgba(255, 255, 255, 0.02)',
                        '&:hover': { borderColor: 'rgba(255, 255, 255, 0.2)', bgcolor: 'rgba(255, 255, 255, 0.05)' }
                    }}>
                        Download Report
                    </Button>
                    <Button
                        variant="contained"
                        component={Link}
                        href="/organiser/events/new"
                        startIcon={<Plus size={18} />}
                        sx={{ fontWeight: 800 }}
                    >
                        New Event
                    </Button>
                </Stack>
            </Box>

            {/* Stats Grid */}
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                    <StatsCard
                        title="Total Revenue"
                        value={isLoading ? "Loading..." : totalRevenueFormatted}
                        change={isLoading ? "..." : "+0%"}
                        icon={CreditCard}
                        status="up"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                    <StatsCard title="Active Attendees" value="2,350" change="+180.1%" icon={Users} status="up" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                    <StatsCard title="Ticket Sales" value="12,234" change="+19%" icon={TrendingUp} status="up" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                    <StatsCard
                        title="Active Sessions"
                        value={isLoading ? "..." : activeEventsCount.toString()}
                        change="+1"
                        icon={Activity}
                        status="up"
                    />
                </Grid>
            </Grid>

            {/* Charts and Tables */}
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, lg: 7 }}>
                    <Paper sx={{ p: 4, height: '100%', bgcolor: 'rgba(255, 255, 255, 0.02)' }}>
                        <Stack spacing={4}>
                            <Box>
                                <Typography variant="h6" sx={{ fontWeight: 800 }}>Sales Revenue</Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>Visualizing your daily revenue across all active events.</Typography>
                            </Box>
                            <Box sx={{ height: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2, borderTop: '1px solid rgba(255, 255, 255, 0.05)', pt: 4 }}>
                                <TrendingUp size={48} style={{ opacity: 0.1, color: '#7c3aed' }} />
                                <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>Chart data visualization will appear here</Typography>
                            </Box>
                        </Stack>
                    </Paper>
                </Grid>
                <Grid size={{ xs: 12, lg: 5 }}>
                    <Paper sx={{ p: 4, height: '100%', bgcolor: 'rgba(255, 255, 255, 0.02)' }}>
                        <Stack spacing={4}>
                            <Box>
                                <Typography variant="h6" sx={{ fontWeight: 800 }}>Recent Sales</Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>You made 265 sales this week.</Typography>
                            </Box>
                            <Stack spacing={3}>
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <Avatar sx={{
                                            width: 40,
                                            height: 40,
                                            fontSize: '0.875rem',
                                            fontWeight: 800,
                                            bgcolor: 'rgba(255, 255, 255, 0.05)',
                                            color: 'text.secondary',
                                            border: '1px solid rgba(255, 255, 255, 0.1)'
                                        }}>
                                            {String.fromCharCode(64 + i)}
                                        </Avatar>
                                        <Box sx={{ flex: 1 }}>
                                            <Typography variant="body2" sx={{ fontWeight: 700 }}>User {i}</Typography>
                                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>purchased VIP Pass</Typography>
                                        </Box>
                                        <Typography variant="body2" sx={{ fontWeight: 800, color: '#10b981' }}>+$249.00</Typography>
                                    </Box>
                                ))}
                            </Stack>
                            <Button
                                fullWidth
                                endIcon={<ArrowUpRight size={14} />}
                                sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 700 }}
                            >
                                View all transactions
                            </Button>
                        </Stack>
                    </Paper>
                </Grid>
            </Grid>
        </Stack>
    )
}

function StatsCard({ title, value, change, icon: Icon, status }: any) {
    return (
        <Paper
            sx={{
                p: 3,
                bgcolor: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                transition: 'all 0.3s',
                '&:hover': { borderColor: 'primary.main', bgcolor: 'rgba(124, 58, 237, 0.03)' }
            }}
        >
            <Stack spacing={2}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.secondary', letterSpacing: '0.05em' }}>{title}</Typography>
                    <Icon size={18} color="#7c3aed" style={{ opacity: 0.7 }} />
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900 }}>{value}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: status === 'up' ? '#10b981' : '#f87171' }}>{change}</Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>from last month</Typography>
                    </Box>
                </Box>
            </Stack>
        </Paper>
    )
}
