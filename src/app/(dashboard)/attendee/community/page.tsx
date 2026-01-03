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
    Avatar,
    IconButton,
    Divider,
    Chip,
    InputAdornment
} from "@mui/material"
import {
    MessageSquare,
    Heart,
    Share2,
    TrendingUp,
    Flame,
    Image as ImageIcon,
    AtSign,
    Send,
    Search
} from "lucide-react"

export default function CommunityPage() {
    return (
        <Grid container spacing={4} sx={{ animation: 'fade-in-up 0.5s ease' }}>
            <Grid size={{ xs: 12, lg: 8 }}>
                <Stack spacing={4}>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 900, color: 'white' }}>Community Feed</Typography>
                        <Typography variant="body1" sx={{ color: 'text.secondary' }}>Connect with fellow attendees and join the conversation.</Typography>
                    </Box>

                    {/* Create Post */}
                    <Paper sx={{ p: 3, bgcolor: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                        <Stack spacing={2}>
                            <Stack direction="row" spacing={2}>
                                <Avatar sx={{ bgcolor: 'primary.main' }} />
                                <TextField
                                    fullWidth
                                    multiline
                                    rows={2}
                                    placeholder="What's happening at the summit?"
                                    slotProps={{
                                        input: {
                                            sx: {
                                                bgcolor: 'rgba(255, 255, 255, 0.03)',
                                                borderRadius: 2,
                                                '& fieldset': { border: 'none' },
                                                fontSize: '0.875rem'
                                            }
                                        }
                                    }}
                                />
                            </Stack>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Stack direction="row" spacing={1}>
                                    <IconButton size="small" sx={{ color: 'text.secondary' }}><ImageIcon size={18} /></IconButton>
                                    <IconButton size="small" sx={{ color: 'text.secondary' }}><AtSign size={18} /></IconButton>
                                </Stack>
                                <Button variant="contained" endIcon={<Send size={16} />} sx={{ fontWeight: 800, px: 4, borderRadius: 2 }}>
                                    Post
                                </Button>
                            </Stack>
                        </Stack>
                    </Paper>

                    {/* Feed Posts */}
                    <Stack spacing={3}>
                        {[1, 2, 3].map((post) => (
                            <Paper key={post} sx={{ p: 4, bgcolor: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                                <Stack spacing={3}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <Avatar src={`https://i.pravatar.cc/150?u=${post}`} sx={{ width: 44, height: 44, border: '2px solid rgba(124, 58, 237, 0.3)' }} />
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 800 }}>Alex Rivers</Typography>
                                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>2 hours ago • Full Stack Developer</Typography>
                                            </Box>
                                        </Stack>
                                        <IconButton size="small" sx={{ color: 'text.secondary' }}><Share2 size={16} /></IconButton>
                                    </Stack>

                                    <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.6 }}>
                                        Just watched the keynote on AI infrastructure. The demonstration of sub-10ms latency at global scale was mind-blowing! Who&apos;s going to the afternoon workshop? 🚀 #GlobalTech2024 #CloudScale
                                    </Typography>

                                    <Box sx={{ p: 2, bgcolor: 'rgba(255, 255, 255, 0.01)', borderRadius: 2, display: 'flex', gap: 1 }}>
                                        <Chip label="#Innovation" size="small" sx={{ bgcolor: 'rgba(124, 58, 237, 0.1)', color: 'primary.light', fontWeight: 700, fontSize: '0.625rem' }} />
                                        <Chip label="#AI" size="small" sx={{ bgcolor: 'rgba(59, 130, 246, 0.1)', color: '#60a5fa', fontWeight: 700, fontSize: '0.625rem' }} />
                                    </Box>

                                    <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.05)' }} />

                                    <Stack direction="row" spacing={4}>
                                        <Button startIcon={<Heart size={18} />} sx={{ color: post === 1 ? '#ef4444' : 'text.secondary', fontWeight: 700 }}>24</Button>
                                        <Button startIcon={<MessageSquare size={18} />} sx={{ color: 'text.secondary', fontWeight: 700 }}>12</Button>
                                    </Stack>
                                </Stack>
                            </Paper>
                        ))}
                    </Stack>
                </Stack>
            </Grid>

            {/* Right Sidebar */}
            <Grid size={{ xs: 12, lg: 4 }}>
                <Stack spacing={4}>
                    <Paper sx={{ p: 3, bgcolor: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                        <Typography variant="h6" sx={{ fontWeight: 900, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Flame size={20} color="#f97316" /> Trending Topics
                        </Typography>
                        <Stack spacing={2.5}>
                            {[
                                { tag: "#GlobalTech2024", posts: "1.2k posts" },
                                { tag: "#AIInfrastucture", posts: "840 posts" },
                                { tag: "#Web3Future", posts: "520 posts" },
                                { tag: "#DeveloperExperience", posts: "410 posts" }
                            ].map((topic, i) => (
                                <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box>
                                        <Typography variant="body2" sx={{ fontWeight: 800, color: 'primary.light' }}>{topic.tag}</Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>{topic.posts}</Typography>
                                    </Box>
                                    <TrendingUp size={16} color="#10b981" />
                                </Box>
                            ))}
                        </Stack>
                    </Paper>

                    <Paper sx={{ p: 3, bgcolor: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                        <Typography variant="h6" sx={{ fontWeight: 900, mb: 3 }}>Active Attendees</Typography>
                        <Stack spacing={2}>
                            {[1, 2, 3, 4, 5].map((u) => (
                                <Stack key={u} direction="row" spacing={2} alignItems="center">
                                    <Box sx={{ position: 'relative' }}>
                                        <Avatar src={`https://i.pravatar.cc/150?u=user${u}`} sx={{ width: 36, height: 36 }} />
                                        <Box sx={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, bgcolor: '#10b981', border: '2px solid #020617', borderRadius: '50%' }} />
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" sx={{ fontWeight: 800, display: 'block' }}>User Profile {u}</Typography>
                                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>Senior Engineer @ Horizon</Typography>
                                    </Box>
                                </Stack>
                            ))}
                        </Stack>
                        <Button fullWidth sx={{ mt: 3, color: 'text.secondary', fontWeight: 800, fontSize: '0.75rem' }}>View All Networking</Button>
                    </Paper>
                </Stack>
            </Grid>
        </Grid>
    )
}
