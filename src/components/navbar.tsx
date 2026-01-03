"use client"

import React from "react"
import {
    Box,
    Button,
    Stack,
    Typography,
    Link as MuiLink,
    IconButton,
    useMediaQuery,
    useTheme
} from "@mui/material"
import Link from "next/link"
import { motion } from "framer-motion"

const MotionBox = motion(Box)

export function Navbar() {
    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.down('md'))

    return (
        <MotionBox
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                px: { xs: 3, md: 6 },
                py: 2,
                backdropFilter: 'blur(16px)',
                bgcolor: 'rgba(2, 6, 23, 0.6)',
                position: 'sticky',
                top: 0,
                zIndex: 1100,
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
            }}
        >
            <MuiLink
                component={Link}
                href="/"
                sx={{
                    fontSize: '1.6rem',
                    fontWeight: 900,
                    textDecoration: 'none',
                    background: 'linear-gradient(to right, #60a5fa, #c084fc)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.05em',
                    '&:hover': {
                        transform: 'scale(1.02)',
                    },
                    transition: 'transform 0.2s'
                }}
            >
                EventHorizon
            </MuiLink>

            {!isMobile && (
                <Stack direction="row" spacing={4}>
                    <NavLink href="/events" label="Explore Events" />
                    <NavLink href="/pricing" label="Pricing" />
                    <NavLink href="/organiser" label="Organiser Hub" />
                    <NavLink href="/attendee" label="Attendee Portal" />
                </Stack>
            )}

            <Stack direction="row" spacing={2} alignItems="center">
                <Button
                    variant="text"
                    component={Link}
                    href="/login"
                    sx={{
                        color: 'text.secondary',
                        fontSize: '0.875rem',
                        fontWeight: 700,
                        display: { xs: 'none', sm: 'flex' },
                        '&:hover': { color: 'white', bgcolor: 'transparent' }
                    }}
                >
                    Log in
                </Button>
                <Button
                    variant="contained"
                    component={Link}
                    href="/register"
                    sx={{
                        borderRadius: 10,
                        px: 3,
                        fontSize: '0.875rem',
                        fontWeight: 800,
                        boxShadow: '0 4px 15px rgba(59, 130, 246, 0.2)',
                        '&:hover': {
                            boxShadow: '0 6px 20px rgba(59, 130, 246, 0.4)',
                        }
                    }}
                >
                    Get Started
                </Button>
            </Stack>
        </MotionBox>
    )
}

function NavLink({ href, label }: { href: string, label: string }) {
    return (
        <MuiLink
            component={Link}
            href={href}
            sx={{
                color: 'text.secondary',
                fontSize: '0.875rem',
                fontWeight: 700,
                textDecoration: 'none',
                position: 'relative',
                '&::after': {
                    content: '""',
                    position: 'absolute',
                    width: '0',
                    height: '2px',
                    bottom: '-4px',
                    left: '0',
                    bgcolor: 'primary.light',
                    transition: 'width 0.3s',
                },
                '&:hover': {
                    color: 'white',
                    '&::after': {
                        width: '100%',
                    }
                },
                transition: 'color 0.2s'
            }}
        >
            {label}
        </MuiLink>
    )
}
