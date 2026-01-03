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
  Link as MuiLink
} from "@mui/material"
import { Navbar } from "@/components/navbar"
import { ArrowRight, Calendar, BarChart3, Globe, Shield, Zap, Users } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

import { FeatureCard } from "@/components/home/feature-card"

const MotionBox = motion(Box)
const MotionTypography = motion(Typography)
const MotionStack = motion(Stack)

export default function Home() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#020617', color: 'white' }}>
      <Navbar />

      <Box component="main" sx={{ flex: 1 }}>
        {/* Hero Section */}
        <Box sx={{ position: 'relative', pt: { xs: 10, md: 15 }, pb: { xs: 8, md: 12 }, px: 2, overflow: 'hidden' }}>
          <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <MotionBox
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.15 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
              sx={{
                position: 'absolute',
                top: '-10%',
                left: '-10%',
                width: '50%',
                height: '50%',
                bgcolor: 'primary.main',
                borderRadius: '50%',
                filter: 'blur(120px)',
              }}
            />
            <MotionBox
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 0.1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
              sx={{
                position: 'absolute',
                bottom: '-10%',
                right: '-10%',
                width: '50%',
                height: '50%',
                bgcolor: '#9333ea',
                borderRadius: '50%',
                filter: 'blur(120px)',
              }}
            />
          </Box>

          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
            <Stack spacing={4} alignItems="center">
              <MotionBox
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 2,
                  py: 0.5,
                  borderRadius: 10,
                  bgcolor: 'rgba(2, 6, 23, 0.5)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: 'primary.light',
                  backdropFilter: 'blur(4px)'
                }}
              >
                <Box sx={{
                  width: 8,
                  height: 8,
                  bgcolor: 'primary.main',
                  borderRadius: '50%',
                  boxShadow: '0 0 10px #3b82f6'
                }} />
                <Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: '0.05em' }}>
                  Next-Gen Event Management
                </Typography>
              </MotionBox>

              <MotionTypography
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                variant="h1"
                sx={{
                  fontSize: { xs: '3rem', md: '5.5rem' },
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                  lineHeight: 1.05
                }}
              >
                Host Events that <br />
                <Typography component="span" variant="inherit" sx={{
                  background: 'linear-gradient(to right, #60a5fa, #c084fc, #f472b6)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'inline-block'
                }}>
                  Resonate Forever
                </Typography>
              </MotionTypography>

              <MotionTypography
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                variant="h6"
                sx={{ color: 'text.secondary', maxWidth: 700, mx: 'auto', fontWeight: 500, lineHeight: 1.6 }}
              >
                The only platform that combines enterprise-grade scalability with a designer's touch. Manage ticketing, networking, and analytics in one unified workspace.
              </MotionTypography>

              <MotionStack
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                direction={{ xs: 'column', sm: 'row' }}
                spacing={3}
                sx={{ pt: 2 }}
              >
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  href="/register"
                  endIcon={<ArrowRight />}
                  sx={{
                    px: 6,
                    py: 2,
                    fontSize: '1.125rem',
                    fontWeight: 900,
                    borderRadius: 3,
                    boxShadow: '0 10px 30px rgba(59, 130, 246, 0.4)',
                    '&:hover': {
                      boxShadow: '0 15px 40px rgba(59, 130, 246, 0.6)',
                      transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.3s'
                  }}
                >
                  Create Your Event
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    px: 6,
                    py: 2,
                    fontSize: '1.125rem',
                    fontWeight: 900,
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    borderRadius: 3,
                    bgcolor: 'rgba(255, 255, 255, 0.02)',
                    backdropFilter: 'blur(10px)',
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                      bgcolor: 'rgba(255, 255, 255, 0.05)',
                      transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.3s'
                  }}
                >
                  View Demo
                </Button>
              </MotionStack>
            </Stack>
          </Container>
        </Box>

        {/* Features Section */}
        <Box component="section" id="features" sx={{ py: 15, px: 2 }}>
          <Container maxWidth="lg">
            <Stack spacing={8}>
              <Box sx={{ textAlign: 'center', spacing: 2 }}>
                <MotionTypography
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  variant="h3"
                  sx={{ fontWeight: 900, letterSpacing: '-0.02em', mb: 2 }}
                >
                  Everything you need to scale
                </MotionTypography>
                <MotionTypography
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  variant="h6"
                  sx={{ color: 'text.secondary', maxWidth: 640, mx: 'auto', fontWeight: 500 }}
                >
                  Built from the ground up for organizers who demand perfection and attendees who expect excellence.
                </MotionTypography>
              </Box>

              <Grid container spacing={4}>
                <FeatureCard delay={0} icon={Globe} title="Global Distribution" color="#60a5fa" description="Deploy your event across 20+ regions with instant load times and local currency support." />
                <FeatureCard delay={0.1} icon={Shield} title="Enterprise Security" color="#a855f7" description="SOC2 Type II compliant. Granular RBAC and advanced data encryption at rest and in transit." />
                <FeatureCard delay={0.2} icon={Zap} title="Lightning Fast" color="#f97316" description="Sub-100ms response times for ticket purchases and real-time live interaction tools." />
                <FeatureCard delay={0.3} icon={Users} title="AI Networking" color="#ec4899" description="Intelligent matchmaking that connects attendees based on shared interests and goals." />
                <FeatureCard delay={0.4} icon={BarChart3} title="Live Analytics" color="#10b981" description="Real-time heatmaps and attendance tracking. Know exactly what's happening, when it happens." />
                <FeatureCard delay={0.5} icon={Calendar} title="Smart Agenda" color="#eab308" description="Dynamic scheduling with multi-track support, speaker management, and conflict resolution." />
              </Grid>
            </Stack>
          </Container>
        </Box>

        {/* CTA Section */}
        <Box sx={{ py: 15, px: 2 }}>
          <Container maxWidth="md">
            <MotionBox
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Paper sx={{
                p: { xs: 6, md: 10 },
                textAlign: 'center',
                background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(147, 51, 234, 0.08) 50%, rgba(236, 72, 153, 0.08) 100%)',
                borderRadius: 10,
                border: '1px solid rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(40px)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <Box sx={{
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background: 'radial-gradient(circle at center, rgba(124, 58, 237, 0.03) 0%, transparent 70%)',
                  pointerEvents: 'none'
                }} />
                <Stack spacing={4} sx={{ position: 'relative', zIndex: 1 }}>
                  <Typography variant="h3" sx={{ fontWeight: 900, letterSpacing: '-0.02em' }}>
                    Ready to launch your Next Event?
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    Join 500+ organizers already building the future of events on EventHorizon.
                  </Typography>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
                    <Button variant="contained" component={Link} href="/register" size="large" sx={{ py: 2, px: 6, fontWeight: 900, borderRadius: 3, boxShadow: '0 10px 30px rgba(59, 130, 246, 0.2)' }}>
                      Get Started for Free
                    </Button>
                    <Button variant="outlined" component={Link} href="/pricing" size="large" sx={{ py: 2, px: 6, fontWeight: 900, borderRadius: 3, borderColor: 'rgba(255,255,255,0.1)', color: 'white' }}>
                      Contact Sales
                    </Button>
                  </Stack>
                </Stack>
              </Paper>
            </MotionBox>
          </Container>
        </Box>
      </Box>

      {/* Footer */}
      <Box component="footer" sx={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', py: 10, px: 3, bgcolor: 'rgba(2, 6, 23, 0.8)' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack spacing={2}>
                <Typography sx={{
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  background: 'linear-gradient(to right, #60a5fa, #9333ea)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.05em'
                }}>
                  EventHorizon
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 300 }}>
                  Building the infrastructure for memorable experiences. Scale your events with confidence.
                </Typography>
              </Stack>
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <Stack spacing={2}>
                <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.primary', letterSpacing: '0.1em' }}>PLATFORM</Typography>
                <Stack spacing={1}>
                  <MuiLink component={Link} href="#" sx={{ color: 'text.secondary', fontSize: '0.875rem', textDecoration: 'none', '&:hover': { color: 'white' } }}>Features</MuiLink>
                  <MuiLink component={Link} href="/pricing" sx={{ color: 'text.secondary', fontSize: '0.875rem', textDecoration: 'none', '&:hover': { color: 'white' } }}>Pricing</MuiLink>
                  <MuiLink component={Link} href="#" sx={{ color: 'text.secondary', fontSize: '0.875rem', textDecoration: 'none', '&:hover': { color: 'white' } }}>API</MuiLink>
                </Stack>
              </Stack>
            </Grid>
            <Grid size={{ xs: 6, md: 3 }}>
              <Stack spacing={2}>
                <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.primary', letterSpacing: '0.1em' }}>COMPANY</Typography>
                <Stack spacing={1}>
                  <MuiLink component={Link} href="#" sx={{ color: 'text.secondary', fontSize: '0.875rem', textDecoration: 'none', '&:hover': { color: 'white' } }}>About</MuiLink>
                  <MuiLink component={Link} href="#" sx={{ color: 'text.secondary', fontSize: '0.875rem', textDecoration: 'none', '&:hover': { color: 'white' } }}>Blog</MuiLink>
                  <MuiLink component={Link} href="#" sx={{ color: 'text.secondary', fontSize: '0.875rem', textDecoration: 'none', '&:hover': { color: 'white' } }}>Contact</MuiLink>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
          <Box sx={{ mt: 10, pt: 4, borderTop: '1px solid rgba(255, 255, 255, 0.05)', textAlign: 'center' }}>
            <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.2)', fontWeight: 700, letterSpacing: '0.05em' }}>
              © 2024 EventHorizon Platform. All rights reserved. Built for the modern web.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

