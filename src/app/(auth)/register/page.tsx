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
import { Zap, Mail, Lock, User, Github, Chrome } from "lucide-react"
import Link from "next/link"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
    const router = useRouter()
    const [formData, setFormData] = React.useState({ name: '', email: '', password: '' })
    const [isLoading, setIsLoading] = React.useState(false)
    const [error, setError] = React.useState('')

    const handleSubmit = async () => {
        setIsLoading(true)
        setError('')
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (!res.ok) {
                const data = await res.text()
                throw new Error(data || 'Registration failed')
            }

            // Redirect to login on success
            router.push('/login?registered=true')
        } catch (err: any) {
            setError(err.message)
        } finally {
            setIsLoading(false)
        }
    }

    const handleSocialRegister = (provider: string) => {
        signIn(provider, { callbackUrl: '/organiser' })
    }

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: '#020617' }}>
            {/* Left Side: Visual/Branding */}
            <Box sx={{
                display: { xs: 'none', lg: 'flex' },
                width: '50%',
                position: 'relative',
                overflow: 'hidden',
                alignItems: 'center',
                justifyContent: 'center',
                p: 6,
                bgcolor: '#020617'
            }}>
                <Box sx={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: '-10%',
                        left: '-10%',
                        width: '50%',
                        height: '50%',
                        background: 'rgba(124, 58, 237, 0.2)',
                        filter: 'blur(120px)',
                        borderRadius: '50%',
                        animation: 'pulse 4s infinite ease-in-out'
                    },
                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: '-10%',
                        right: '-10%',
                        width: '50%',
                        height: '50%',
                        background: 'rgba(59, 130, 246, 0.1)',
                        filter: 'blur(120px)',
                        borderRadius: '50%'
                    }
                }} />
                <Stack spacing={4} sx={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: 400 }}>
                    <Box sx={{
                        width: 80,
                        height: 80,
                        bgcolor: 'rgba(124, 58, 237, 0.2)',
                        border: '1px solid rgba(124, 58, 237, 0.3)',
                        borderRadius: 6,
                        mx: 'auto',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 50px rgba(124, 58, 237, 0.3)'
                    }}>
                        <Zap size={40} color="#7c3aed" />
                    </Box>
                    <Stack spacing={2}>
                        <Typography variant="h2" sx={{ fontSize: '2.5rem', fontWeight: 900, color: 'white', letterSpacing: '-0.02em' }}>
                            Join the event <br />
                            <Typography component="span" variant="h2" sx={{ color: 'primary.main', fontStyle: 'italic', fontSize: 'inherit', fontWeight: 'inherit' }}>revolution.</Typography>
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.125rem' }}>
                            Create a workspace for your next flagship event or join as an attendee to start networking.
                        </Typography>
                    </Stack>
                    <Grid container spacing={2} sx={{ pt: 4 }}>
                        <Grid size={6}>
                            <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'rgba(255,255,255,0.02)' }}>
                                <Typography variant="h4" sx={{ fontWeight: 900, color: 'white' }}>12M+</Typography>
                                <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: '0.1em' }}>USERS</Typography>
                            </Paper>
                        </Grid>
                        <Grid size={6}>
                            <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'rgba(255,255,255,0.02)' }}>
                                <Typography variant="h4" sx={{ fontWeight: 900, color: 'white' }}>2k+</Typography>
                                <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: '0.1em' }}>BRANDS</Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                </Stack>
            </Box>

            {/* Right Side: Form */}
            <Box sx={{
                width: { xs: '100%', lg: '50%' },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: { xs: 4, md: 6 },
                position: 'relative',
                overflow: 'hidden'
            }}>
                <Stack spacing={4} sx={{ width: '100%', maxWidth: 400, position: 'relative', zIndex: 10 }}>
                    <Stack spacing={1} sx={{ textAlign: { xs: 'center', lg: 'left' } }}>
                        <Typography variant="h4" sx={{ fontWeight: 900, color: 'white', fontStyle: 'italic', letterSpacing: '-0.05em' }}>
                            EventHorizon
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                            Create your account
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            Welcome! Please enter your details to get started.
                        </Typography>
                        {error && <Typography variant="body2" sx={{ color: 'error.main', fontWeight: 600 }}>{error}</Typography>}
                    </Stack>

                    <Stack spacing={2}>
                        <Grid container spacing={2}>
                            <Grid size={6}>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    startIcon={<Chrome size={18} />}
                                    onClick={() => handleSocialRegister('google')}
                                    sx={{
                                        height: 48,
                                        borderColor: 'rgba(255,255,255,0.1)',
                                        color: 'white',
                                        fontSize: '0.75rem',
                                        fontWeight: 800,
                                        '&:hover': { borderColor: 'rgba(255,255,255,0.2)', bgcolor: 'rgba(255,255,255,0.05)' }
                                    }}
                                >
                                    Google
                                </Button>
                            </Grid>
                            <Grid size={6}>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    startIcon={<Github size={18} />}
                                    onClick={() => handleSocialRegister('github')}
                                    sx={{
                                        height: 48,
                                        borderColor: 'rgba(255,255,255,0.1)',
                                        color: 'white',
                                        fontSize: '0.75rem',
                                        fontWeight: 800,
                                        '&:hover': { borderColor: 'rgba(255,255,255,0.2)', bgcolor: 'rgba(255,255,255,0.05)' }
                                    }}
                                >
                                    Github
                                </Button>
                            </Grid>
                        </Grid>

                        <Divider sx={{
                            py: 2,
                            '&::before, &::after': { borderColor: 'rgba(255,255,255,0.05)' }
                        }}>
                            <Typography variant="caption" sx={{ px: 2, fontWeight: 900, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.2em' }}>
                                OR EMAIL
                            </Typography>
                        </Divider>

                        <Stack spacing={3}>
                            <Stack spacing={1}>
                                <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: '0.1em', px: 1 }}>
                                    FULL NAME
                                </Typography>
                                <TextField
                                    fullWidth
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    slotProps={{
                                        input: {
                                            startAdornment: <User size={18} style={{ marginRight: 12, color: '#64748b' }} />,
                                            sx: {
                                                height: 48,
                                                bgcolor: 'rgba(255,255,255,0.03)',
                                                borderRadius: '12px',
                                                '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                                                '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2) !important' },
                                                '&.Mui-focused fieldset': { borderColor: 'primary.main !important' }
                                            }
                                        }
                                    }}
                                />
                            </Stack>
                            <Stack spacing={1}>
                                <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: '0.1em', px: 1 }}>
                                    EMAIL ADDRESS
                                </Typography>
                                <TextField
                                    fullWidth
                                    placeholder="john@example.com"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    slotProps={{
                                        input: {
                                            startAdornment: <Mail size={18} style={{ marginRight: 12, color: '#64748b' }} />,
                                            sx: {
                                                height: 48,
                                                bgcolor: 'rgba(255,255,255,0.03)',
                                                borderRadius: '12px',
                                                '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                                                '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2) !important' },
                                                '&.Mui-focused fieldset': { borderColor: 'primary.main !important' }
                                            }
                                        }
                                    }}
                                />
                            </Stack>
                            <Stack spacing={1}>
                                <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: '0.1em', px: 1 }}>
                                    PASSWORD
                                </Typography>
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
                                                height: 48,
                                                bgcolor: 'rgba(255,255,255,0.03)',
                                                borderRadius: '12px',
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
                                onClick={handleSubmit}
                                disabled={isLoading}
                                sx={{
                                    height: 48,
                                    boxShadow: '0 0 30px rgba(124, 58, 237, 0.3)',
                                    fontSize: '0.875rem',
                                    fontWeight: 900,
                                    letterSpacing: '0.1em'
                                }}
                            >
                                {isLoading ? "Creating Account..." : "Register Account"}
                            </Button>
                        </Stack>
                    </Stack>

                    <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary' }}>
                        Already have an account? <MuiLink component={Link} href="/login" sx={{ color: 'primary.main', fontWeight: 700, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Sign in</MuiLink>
                    </Typography>

                    <Typography variant="caption" sx={{ textAlign: 'center', color: 'rgba(255,255,255,0.2)', fontWeight: 900, letterSpacing: '0.2em', pt: 4 }}>
                        BY CONTINUING, YOU AGREE TO OUR <br /> TERMS OF SERVICE AND PRIVACY POLICY.
                    </Typography>
                </Stack>
            </Box>
        </Box>
    )
}
