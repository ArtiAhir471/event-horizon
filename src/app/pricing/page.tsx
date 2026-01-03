"use client"

import React from "react"
import {
    Box,
    Button,
    Container,
    Stack,
    Typography,
    Grid,
    Paper,
    Divider
} from "@mui/material"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Check, Zap, Shield, Globe, Users } from "lucide-react"
import { motion } from "framer-motion"

import { PricingCard } from "@/components/pricing/pricing-card"

const MotionBox = motion(Box)
const MotionTypography = motion(Typography)

export default function PricingPage() {
    return (
        <Box sx={{ minHeight: '100vh', bgcolor: '#020617', color: 'white', display: 'flex', flexDirection: 'column' }}>
            <Navbar />

            <Box sx={{ py: { xs: 10, md: 15 }, px: 3, position: 'relative', overflow: 'hidden', flex: 1 }}>
                <MotionBox
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 0.15, scale: 1 }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: 1000,
                        height: 600,
                        bgcolor: 'primary.main',
                        filter: 'blur(120px)',
                        borderRadius: '50%',
                        zIndex: -1
                    }}
                />

                <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
                    <Stack spacing={2} sx={{ mb: 10 }}>
                        <MotionTypography
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            variant="h1"
                            sx={{ fontSize: { xs: '2.5rem', md: '4.5rem' }, fontWeight: 900, letterSpacing: '-0.05em' }}
                        >
                            Propel Your Events into the <br />
                            <Typography component="span" variant="inherit" sx={{
                                background: 'linear-gradient(to right, #60a5fa, #c084fc)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                fontStyle: 'italic'
                            }}>Next Dimension</Typography>
                        </MotionTypography>
                        <MotionTypography
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            variant="h6"
                            sx={{ color: 'text.secondary', maxWidth: 700, mx: 'auto', fontWeight: 500 }}
                        >
                            Flexible plans designed for visionary organizers. From intimate workshops to global mega-summits.
                        </MotionTypography>
                    </Stack>

                    <Grid container spacing={4} alignItems="stretch">
                        <Grid size={{ xs: 12, md: 4 }}>
                            <PricingCard
                                delay={0}
                                name="Starter"
                                price="$0"
                                desc="Perfect for small meetups and community events."
                                features={["Up to 100 Attendees", "Basic Networking", "Standard Ticketing (2% fee)", "Community Support"]}
                                btn="Get Started Free"
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <PricingCard
                                delay={0.2}
                                name="Professional"
                                price="$299"
                                period="/month"
                                desc="Advanced features for growing events."
                                features={["Up to 5,000 Attendees", "Virtual Expo & Booths", "AI Networking Matchmaking", "1.5% Ticketing Fee", "Priority 24/7 Support"]}
                                btn="Start 14-Day Trial"
                                featured
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <PricingCard
                                delay={0.4}
                                name="Enterprise"
                                price="Custom"
                                desc="Precision control and white-glove service."
                                features={["Unlimited Attendees", "White-label Portal", "dedicated Success Manager", "SSO & Advanced Security", "0.5% Ticketing Fee"]}
                                btn="Contact Sales"
                            />
                        </Grid>
                    </Grid>

                    {/* Trust Section */}
                    <Box sx={{ mt: 15 }}>
                        <MotionBox
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <Paper sx={{
                                p: { xs: 6, md: 10 },
                                borderRadius: 10,
                                bgcolor: 'rgba(255, 255, 255, 0.02)',
                                border: '1px solid rgba(255, 255, 255, 0.05)',
                                display: 'flex',
                                flexDirection: { xs: 'column', md: 'row' },
                                alignItems: 'center',
                                gap: 8,
                                textAlign: { xs: 'center', md: 'left' },
                                backdropFilter: 'blur(20px)'
                            }}>
                                <Box sx={{ flex: 1 }}>
                                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>Trusted by 2,000+ Organizers</Typography>
                                    <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                                        Join the world's leading brands in creating tomorrow's most memorable digital and hybrid experiences.
                                    </Typography>
                                </Box>
                                <Grid container spacing={4} sx={{ shrink: 0, width: { xs: '100%', md: 'auto' } }}>
                                    <Grid size={6}><TrustItem icon={Globe} label="140+ Countries" /></Grid>
                                    <Grid size={6}><TrustItem icon={Users} label="12M Users" /></Grid>
                                    <Grid size={6}><TrustItem icon={Shield} label="SOC2 Certified" /></Grid>
                                    <Grid size={6}><TrustItem icon={Zap} label="99.9% Uptime" /></Grid>
                                </Grid>
                            </Paper>
                        </MotionBox>
                    </Box>
                </Container>
            </Box>

            {/* Footer */}
            <Box component="footer" sx={{ py: 10, borderTop: '1px solid rgba(255, 255, 255, 0.05)', bgcolor: 'rgba(2, 6, 23, 0.8)', textAlign: 'center' }}>
                <Container maxWidth="lg">
                    <Typography sx={{
                        fontSize: '1.5rem',
                        fontWeight: 900,
                        background: 'linear-gradient(to right, #60a5fa, #c084fc)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        mb: 4,
                        letterSpacing: '-0.05em'
                    }}>
                        EventHorizon
                    </Typography>
                    <Stack direction="row" spacing={4} justifyContent="center" sx={{ mb: 6, flexWrap: 'wrap', gap: 2 }}>
                        {['Privacy Policy', 'Terms of Service', 'Documentation', 'API Status'].map(item => (
                            <Typography key={item} variant="body2" sx={{ color: 'text.secondary', cursor: 'pointer', '&:hover': { color: 'white' } }}>{item}</Typography>
                        ))}
                    </Stack>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.2)', fontWeight: 900, letterSpacing: '0.2em' }}>
                        © 2024 HORIZON ENTERPRISE GROUP. ALL RIGHTS RESERVED.
                    </Typography>
                </Container>
            </Box>
        </Box>
    )
}


interface TrustItemProps {
    icon: React.ElementType;
    label: string;
}

function TrustItem({ icon: Icon, label }: TrustItemProps) {
    return (
        <Stack spacing={1} alignItems="center">
            <MotionBox
                whileHover={{ scale: 1.1, rotate: 5 }}
                sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.05)', color: 'primary.light', border: '1px solid rgba(255, 255, 255, 0.05)' }}
            >
                <Icon size={32} />
            </MotionBox>
            <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary', letterSpacing: '0.1em' }}>{label}</Typography>
        </Stack>
    )
}
