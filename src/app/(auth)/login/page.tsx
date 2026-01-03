"use client"

import React from "react"
import {
    Button,
    Box,
    Typography,
    TextField,
    Link as MuiLink,
    Grid,
    Stack,
    Divider,
    Paper
} from "@mui/material"
import { Zap, Mail, Lock, Github, Chrome } from "lucide-react"
import Link from "next/link"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
    const router = useRouter()
    const [formData, setFormData] = React.useState({ email: '', password: '' })
    const [isLoading, setIsLoading] = React.useState(false)
    const [error, setError] = React.useState('')

    const handleLogin = async () => {
        setIsLoading(true)
        setError('')

        try {
            const res = await signIn('credentials', {
                email: formData.email,
                password: formData.password,
                redirect: false,
            })

            if (res?.error) {
                setError('Invalid credentials. Please try again.')
            } else if (res?.ok) {
                router.push('/organiser') // Redirect to dashboard
                router.refresh()
            }
        } catch (err) {
            setError('Something went wrong. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    const handleSocialLogin = (provider: string) => {
        signIn(provider, { callbackUrl: '/organiser' })
    }

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: '#020617' }}>
            {/* Split Screen Concept: Interactive Visual on Left, Minimal Form on Right */}

            {/* Left Side: Branding / Visual */}
            <Box sx={{
                display: { xs: 'none', lg: 'flex' },
                width: '50%',
                position: 'relative',
                overflow: 'hidden',
                alignItems: 'center',
                justifyContent: 'center',
                p: { lg: 8, xl: 12 },
                bgcolor: '#020617'
            }}>
                {/* Background Decoration */}
                <Box sx={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    opacity: 0.1,
                    backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                }} />

                <Stack spacing={4} sx={{ position: 'relative', zIndex: 10 }}>
                    <Box sx={{
                        width: 64,
                        height: 64,
                        bgcolor: 'primary.main',
                        borderRadius: 3,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 40px rgba(124, 58, 237, 0.4)'
                    }}>
                        <Zap size={32} color="white" />
                    </Box>
                    <Stack spacing={1}>
                        <Typography variant="h2" sx={{ fontWeight: 900, fontSize: '3.5rem', letterSpacing: '-0.04em', color: 'white' }}>
                            Experience <br />
                            <Typography component="span" variant="inherit" sx={{ fontStyle: 'italic', color: 'primary.light' }}>Excellence.</Typography>
                        </Typography>
                        <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 500, maxWidth: 450 }}>
                            Sign in to your unified command center for event ticketing, logistics, and real-time analytics.
                        </Typography>
                    </Stack>

                    <Paper sx={{ p: 4, bgcolor: 'rgba(255,255,255,0.02)' }}>
                        <Stack spacing={3}>
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>RATED #1 BY ENTERPRISE ORGANISERS</Typography>
                            <Grid container spacing={4}>
                                <Grid size={4}><Typography variant="h5" sx={{ fontWeight: 900 }}>99.9%</Typography><Typography variant="caption" sx={{ color: 'text.secondary' }}>UPTIME</Typography></Grid>
                                <Grid size={4}><Typography variant="h5" sx={{ fontWeight: 900 }}>50ms</Typography><Typography variant="caption" sx={{ color: 'text.secondary' }}>LATENCY</Typography></Grid>
                                <Grid size={4}><Typography variant="h5" sx={{ fontWeight: 900 }}>24/7</Typography><Typography variant="caption" sx={{ color: 'text.secondary' }}>SUPPORT</Typography></Grid>
                            </Grid>
                        </Stack>
                    </Paper>
                </Stack>
            </Box>

            {/* Right Side: Professional Minimal Form */}
            <Box sx={{
                width: { xs: '100%', lg: '50%' },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 4, md: 8, xl: 15 }
            }}>
                <Stack spacing={5} sx={{ width: '100%', maxWidth: 400 }}>
                    <Stack spacing={1}>
                        <Typography variant="h4" sx={{ fontWeight: 900, color: 'white', fontStyle: 'italic', letterSpacing: '-0.05em' }}>EventHorizon</Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>Welcome back</Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>Sign in to continue to your dashboard.</Typography>
                        {error && <Typography variant="body2" sx={{ color: 'error.main', fontWeight: 600 }}>{error}</Typography>}
                    </Stack>

                    <Stack spacing={3}>
                        <Stack spacing={1}>
                            <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: '0.1em' }}>EMAIL ADDRESS</Typography>
                            <TextField
                                fullWidth
                                placeholder="name@company.com"
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                slotProps={{
                                    input: {
                                        startAdornment: <Mail size={18} style={{ marginRight: 12, color: '#64748b' }} />,
                                        sx: {
                                            height: 52,
                                            bgcolor: 'rgba(255,255,255,0.03)',
                                            borderRadius: 3,
                                            '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                                            '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2) !important' },
                                            '&.Mui-focused fieldset': { borderColor: 'primary.main !important' }
                                        }
                                    }
                                }}
                            />
                        </Stack>
                        <Stack spacing={1}>
                            <Stack direction="row" justifyContent="space-between">
                                <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: '0.1em' }}>PASSWORD</Typography>
                                <MuiLink href="#" sx={{ color: 'primary.main', fontSize: '0.75rem', fontWeight: 800, textDecoration: 'none' }}>Forgot password?</MuiLink>
                            </Stack>
                            <TextField
                                fullWidth
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                slotProps={{
                                    input: {
                                        startAdornment: <Lock size={18} style={{ marginRight: 12, color: '#64748b' }} />,
                                        sx: {
                                            height: 52,
                                            bgcolor: 'rgba(255,255,255,0.03)',
                                            borderRadius: 3,
                                            '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                                            '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2) !important' },
                                            '&.Mui-focused fieldset': { borderColor: 'primary.main !important' }
                                        }
                                    }
                                }}
                            />
                        </Stack>
                        <Button
                            variant="contained"
                            size="large"
                            onClick={handleLogin}
                            disabled={isLoading}
                            sx={{ py: 2, fontWeight: 900, borderRadius: 3, letterSpacing: '0.05em' }}
                        >
                            {isLoading ? "Signing In..." : "Sign In to Portal"}
                        </Button>
                    </Stack>

                    <Divider sx={{ '&::before, &::after': { borderColor: 'rgba(255,255,255,0.05)' } }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 800 }}>OR CONTINUE WITH</Typography>
                    </Divider>

                    <Stack direction="row" spacing={2}>
                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<Chrome size={20} />}
                            onClick={() => handleSocialLogin('google')}
                            sx={{ height: 48, borderRadius: 3, borderColor: 'rgba(255,255,255,0.1)', color: 'white', fontWeight: 800, '&:hover': { borderColor: 'rgba(255,255,255,0.2)', bgcolor: 'rgba(255,255,255,0.05)' } }}
                        >
                            Google
                        </Button>
                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<Github size={20} />}
                            onClick={() => handleSocialLogin('github')}
                            sx={{ height: 48, borderRadius: 3, borderColor: 'rgba(255,255,255,0.1)', color: 'white', fontWeight: 800, '&:hover': { borderColor: 'rgba(255,255,255,0.2)', bgcolor: 'rgba(255,255,255,0.05)' } }}
                        >
                            Github
                        </Button>
                    </Stack>

                    <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary' }}>
                        Don&apos;t have an account? <MuiLink component={Link} href="/register" sx={{ color: 'primary.main', fontWeight: 700, textDecoration: 'none' }}>Sign up now</MuiLink>
                    </Typography>
                </Stack>
            </Box>
        </Box>
    )
}
