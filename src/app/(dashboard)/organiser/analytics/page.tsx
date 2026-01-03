"use client"

import React from "react"
import {
    Box,
    Typography,
    Button,
    Grid,
    Paper,
    Stack,
    LinearProgress,
    Divider
} from "@mui/material"
import {
    TrendingUp,
    Users,
    Globe,
    Activity,
    Download,
    BarChart3
} from "lucide-react"

export default function AnalyticsPage() {
    return (
        <Stack spacing={4} sx={{ animation: 'fade-in-up 0.5s ease' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: 'white' }}>Event Intelligence</Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary' }}>Deep insights into attendee behavior and financial performance.</Typography>
                </Box>
                <Button variant="outlined" startIcon={<Download size={18} />} sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', color: 'white', fontWeight: 800 }}>
                    Export Data
                </Button>
            </Box>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, lg: 8 }}>
                    <Paper sx={{ p: 4, height: '100%', bgcolor: 'rgba(255, 255, 255, 0.02)' }}>
                        <Stack spacing={4}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <Box>
                                    <Typography variant="h6" sx={{ fontWeight: 800 }}>Growth Velocity</Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>Comparison of registrations vs attendance rates over the last 90 days.</Typography>
                                </Box>
                                <Stack direction="row" spacing={1} alignItems="center" sx={{ bgcolor: 'rgba(255, 255, 255, 0.03)', px: 2, py: 0.5, borderRadius: 2 }}>
                                    <TrendingUp size={14} color="#10b981" />
                                    <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 900 }}>+42.8%</Typography>
                                </Stack>
                            </Box>
                            <Box sx={{ height: 350, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {/* Mock Chart Background */}
                                <Box sx={{ position: 'absolute', inset: 0, opacity: 0.1, display: 'flex', gap: 1, alignItems: 'flex-end', pb: 2 }}>
                                    {[20, 45, 30, 70, 50, 85, 40, 60, 90, 55, 35, 75].map((h, i) => (
                                        <Box key={i} sx={{ flex: 1, height: `${h}%`, bgcolor: 'primary.main', borderRadius: '4px 4px 0 0' }} />
                                    ))}
                                </Box>
                                <Typography variant="body2" sx={{ color: 'text.secondary', zIndex: 1, fontStyle: 'italic' }}>Growth chart visualization active</Typography>
                            </Box>
                        </Stack>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, lg: 4 }}>
                    <Stack spacing={3} sx={{ height: '100%' }}>
                        <Paper sx={{ p: 4, flex: 1, bgcolor: 'rgba(124, 58, 237, 0.05)', border: '1px solid rgba(124, 58, 237, 0.1)' }}>
                            <Stack spacing={2}>
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'primary.main' }}><Activity size={24} color="white" /></Box>
                                    <Typography variant="h6" sx={{ fontWeight: 900 }}>Live Interaction</Typography>
                                </Stack>
                                <Typography variant="h3" sx={{ fontWeight: 900 }}>8,421</Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>Concurrent users across all virtual session stages.</Typography>
                                <Box sx={{ pt: 2 }}>
                                    <Typography variant="caption" sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, fontWeight: 800 }}>
                                        Server Capacity <span>85%</span>
                                    </Typography>
                                    <LinearProgress variant="determinate" value={85} sx={{ height: 6, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.05)' }} />
                                </Box>
                            </Stack>
                        </Paper>

                        <Paper sx={{ p: 4, flex: 1, bgcolor: 'rgba(255, 255, 255, 0.02)' }}>
                            <Stack spacing={3}>
                                <Typography variant="h6" sx={{ fontWeight: 800 }}>Demographics</Typography>
                                <Stack spacing={2}>
                                    <Box>
                                        <Typography variant="caption" sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5, fontWeight: 700, color: 'text.secondary' }}>
                                            North America <span>$124k</span>
                                        </Typography>
                                        <LinearProgress variant="determinate" value={65} sx={{ height: 4, borderRadius: 2, bgcolor: 'rgba(255, 255, 255, 0.05)' }} />
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5, fontWeight: 700, color: 'text.secondary' }}>
                                            Europe <span>$85k</span>
                                        </Typography>
                                        <LinearProgress variant="determinate" value={45} sx={{ height: 4, borderRadius: 2, bgcolor: 'rgba(255, 255, 255, 0.05)' }} />
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5, fontWeight: 700, color: 'text.secondary' }}>
                                            Asia <span>$32k</span>
                                        </Typography>
                                        <LinearProgress variant="determinate" value={20} sx={{ height: 4, borderRadius: 2, bgcolor: 'rgba(255, 255, 255, 0.05)' }} />
                                    </Box>
                                </Stack>
                            </Stack>
                        </Paper>
                    </Stack>
                </Grid>
            </Grid>
        </Stack>
    )
}
