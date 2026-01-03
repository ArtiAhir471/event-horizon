"use client"

import React from "react"
import {
    Box,
    Stack,
    Typography,
    Link as MuiLink,
    Button,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider
} from "@mui/material"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    LayoutDashboard,
    CalendarDays,
    Ticket,
    Users2,
    BarChart,
    Settings,
    Megaphone,
    LogOut,
    Zap,
    Mic2,
    Building2
} from "lucide-react"

const routes = [
    {
        label: "Dashboard",
        icon: LayoutDashboard,
        href: "/organiser",
        color: "#38bdf8", // Sky 400
    },
    {
        label: "My Events",
        icon: CalendarDays,
        href: "/organiser/events",
        color: "#a78bfa", // Violet 400
    },
    {
        label: "Ticketing",
        icon: Ticket,
        href: "/organiser/tickets",
        color: "#f472b6", // Pink 400
    },
    {
        label: "Attendees",
        icon: Users2,
        href: "/organiser/attendees",
        color: "#fb923c", // Orange 400
    },
    {
        label: "Speakers",
        icon: Mic2,
        href: "/organiser/speakers",
        color: "#f87171", // Red 400
    },
    {
        label: "Sponsors",
        icon: Building2,
        href: "/organiser/sponsors",
        color: "#34d399", // Emerald 400
    },
    {
        label: "Marketing",
        icon: Megaphone,
        href: "/organiser/marketing",
        color: "#c084fc", // Purple 400
    },
    {
        label: "Analytics",
        icon: BarChart,
        href: "/organiser/analytics",
        color: "#fbbf24", // Yellow 400
    },
    {
        label: "Settings",
        icon: Settings,
        href: "/organiser/settings",
        color: "#94a3b8",
    },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <Box
            sx={{
                height: '100%',
                width: 280,
                bgcolor: '#0f172a', // Slate 900
                borderRight: '1px solid rgba(255, 255, 255, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                color: 'white'
            }}
        >
            <Box sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{
                    width: 32,
                    height: 32,
                    bgcolor: 'primary.main',
                    borderRadius: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <Zap size={20} color="white" />
                </Box>
                <Typography variant="h6" sx={{
                    fontWeight: 900,
                    letterSpacing: '-0.02em',
                    background: 'linear-gradient(to right, #60a5fa, #a855f7)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Horizon HQ
                </Typography>
            </Box>

            <List sx={{ flex: 1, px: 2, py: 0 }}>
                <Stack spacing={0.5}>
                    {routes.map((route) => {
                        const active = pathname === route.href
                        return (
                            <ListItem key={route.href} disablePadding>
                                <ListItemButton
                                    component={Link}
                                    href={route.href}
                                    sx={{
                                        borderRadius: 3,
                                        bgcolor: active ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                                        '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.03)' },
                                        transition: 'all 0.2s',
                                        py: 1.5,
                                        px: 2
                                    }}
                                >
                                    <ListItemIcon sx={{ minWidth: 40, color: active ? 'white' : route.color }}>
                                        <route.icon size={22} />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={route.label}
                                        primaryTypographyProps={{
                                            fontSize: '0.875rem',
                                            fontWeight: active ? 800 : 500,
                                            color: active ? 'white' : 'text.secondary'
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        )
                    })}
                </Stack>
            </List>

            <Box sx={{ p: 2, borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <Button
                    fullWidth
                    startIcon={<LogOut size={18} />}
                    sx={{
                        justifyContent: 'flex-start',
                        color: 'text.secondary',
                        py: 1.5,
                        px: 2,
                        borderRadius: 3,
                        '&:hover': { color: '#f87171', bgcolor: 'rgba(248, 113, 113, 0.05)' }
                    }}
                >
                    Sign Out
                </Button>
            </Box>
        </Box>
    )
}
