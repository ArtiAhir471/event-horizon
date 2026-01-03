"use client"

import React from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import {
    Box,
    Button,
    Typography,
    AppBar,
    Toolbar,
    TextField,
    IconButton,
    Badge,
    Avatar,
    Stack
} from "@mui/material"
import { Bell, Search, Plus } from "lucide-react"

import Link from "next/link"

export default function OrganiserLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#020617' }}>
            {/* Desktop Sidebar */}
            <Box sx={{
                display: { xs: 'none', md: 'block' },
                width: 280,
                position: 'fixed',
                height: '100vh',
                zIndex: 1200
            }}>
                <Sidebar />
            </Box>

            {/* Main Content Area */}
            <Box sx={{
                flexGrow: 1,
                ml: { xs: 0, md: '280px' },
                display: 'flex',
                flexDirection: 'column'
            }}>
                {/* Header */}
                <AppBar
                    position="sticky"
                    elevation={0}
                    sx={{
                        bgcolor: 'rgba(2, 6, 23, 0.5)',
                        backdropFilter: 'blur(12px)',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                        color: 'white'
                    }}
                >
                    <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 4 } }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1, maxWidth: 500 }}>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Search events, analytics, attendees..."
                                slotProps={{
                                    input: {
                                        startAdornment: <Search size={18} style={{ marginRight: 12, color: '#64748b' }} />,
                                        sx: {
                                            borderRadius: 2.5,
                                            height: 40,
                                            bgcolor: 'rgba(255, 255, 255, 0.03)',
                                            '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.05)' },
                                            '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.15) !important' }
                                        }
                                    }
                                }}
                            />
                        </Box>

                        <Stack direction="row" spacing={2} alignItems="center">
                            <Button
                                variant="contained"
                                component={Link}
                                href="/organiser/events/new"
                                startIcon={<Plus size={16} />}
                                sx={{
                                    display: { xs: 'none', lg: 'flex' },
                                    fontWeight: 800,
                                    fontSize: '0.75rem',
                                    borderRadius: 2.5
                                }}
                            >
                                Create New Event
                            </Button>
                            <IconButton sx={{ color: 'text.secondary', bgcolor: 'rgba(255, 255, 255, 0.03)', '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.06)' } }}>
                                <Badge color="error" variant="dot" overlap="circular">
                                    <Bell size={20} />
                                </Badge>
                            </IconButton>
                            <Avatar
                                sx={{
                                    width: 36,
                                    height: 36,
                                    background: 'linear-gradient(to tr, #3b82f6, #9333ea)',
                                    cursor: 'pointer',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    transition: 'transform 0.2s',
                                    '&:hover': { transform: 'scale(1.05)' }
                                }}
                            />
                        </Stack>
                    </Toolbar>
                </AppBar>

                {/* Page Content */}
                <Box component="main" sx={{ p: { xs: 3, md: 6 } }}>
                    {children}
                </Box>
            </Box>
        </Box>
    )
}
