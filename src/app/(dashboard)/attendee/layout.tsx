"use client"

import React from "react"
import {
    Box,
    Stack,
    Typography,
    AppBar,
    Toolbar,
    IconButton,
    Avatar,
    Badge,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Button
} from "@mui/material"
import {
    Ticket,
    MessageSquare,
    User,
    Settings,
    Bell,
    LayoutDashboard,
    Users2,
    Box as BoxIcon,
    Trophy,
    FileText,
    Calendar
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function AttendeeLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#020617' }}>
            {/* Sidebar */}
            <Box sx={{
                display: { xs: 'none', md: 'flex' },
                width: 260,
                position: 'fixed',
                height: '100vh',
                bgcolor: '#0f172a',
                borderRight: '1px solid rgba(255, 255, 255, 0.05)',
                flexDirection: 'column',
                zIndex: 1200
            }}>
                <Box sx={{ p: 4, mb: 2 }}>
                    <Typography variant="h6" sx={{
                        fontWeight: 900,
                        color: 'primary.main',
                        fontStyle: 'italic',
                        letterSpacing: '-0.05em'
                    }}>
                        My Horizon
                    </Typography>
                </Box>

                <List sx={{ flex: 1, px: 2 }}>
                    <Stack spacing={0.5}>
                        <SidebarItem icon={LayoutDashboard} label="Overview" href="/attendee" active={pathname === "/attendee"} />
                        <SidebarItem icon={Calendar} label="Agenda" href="/attendee/agenda" active={pathname === "/attendee/agenda"} />
                        <SidebarItem icon={Users2} label="Networking" href="/attendee/networking" active={pathname === "/attendee/networking"} />
                        <SidebarItem icon={MessageSquare} label="Community" href="/attendee/community" active={pathname === "/attendee/community"} />
                        <SidebarItem icon={BoxIcon} label="Virtual Expo" href="/attendee/expo" active={pathname === "/attendee/expo"} />
                        <SidebarItem icon={Trophy} label="Challenges" href="/attendee/gamification" active={pathname === "/attendee/gamification"} />
                        <SidebarItem icon={FileText} label="Resource Center" href="/attendee/resources" active={pathname === "/attendee/resources"} />
                        <SidebarItem icon={Ticket} label="My Tickets" href="/attendee/tickets" active={pathname === "/attendee/tickets"} />
                    </Stack>
                </List>

                <Box sx={{ p: 2, borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <Stack spacing={0.5}>
                        <SidebarItem icon={User} label="Profile" href="/attendee/profile" active={pathname === "/attendee/profile"} />
                        <SidebarItem icon={Settings} label="Settings" href="/attendee/profile" active={false} />
                    </Stack>
                </Box>
            </Box>

            {/* Main Area */}
            <Box sx={{ flexGrow: 1, ml: { xs: 0, md: '260px' }, display: 'flex', flexDirection: 'column' }}>
                <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'rgba(2, 6, 23, 0.5)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 4 } }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: 'white' }}>Attendee Portal</Typography>
                        <Stack direction="row" spacing={2} alignItems="center">
                            <IconButton sx={{ color: 'text.secondary' }}>
                                <Badge color="primary" variant="dot">
                                    <Bell size={20} />
                                </Badge>
                            </IconButton>
                            <Avatar sx={{ width: 32, height: 32, bgcolor: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)' }} />
                        </Stack>
                    </Toolbar>
                </AppBar>

                <Box component="main" sx={{ p: { xs: 3, md: 6 } }}>
                    {children}
                </Box>
            </Box>
        </Box>
    )
}

function SidebarItem({ icon: Icon, label, href, active }: any) {
    return (
        <ListItem disablePadding>
            <ListItemButton
                component={Link}
                href={href}
                sx={{
                    borderRadius: 3,
                    bgcolor: active ? 'rgba(124, 58, 237, 0.1)' : 'transparent',
                    color: active ? 'white' : 'text.secondary',
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)', color: 'white' },
                    transition: 'all 0.2s'
                }}
            >
                <ListItemIcon sx={{ minWidth: 40, color: active ? 'primary.main' : 'inherit' }}>
                    <Icon size={20} />
                </ListItemIcon>
                <ListItemText primary={label} primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: active ? 800 : 600 }} />
            </ListItemButton>
        </ListItem>
    )
}
