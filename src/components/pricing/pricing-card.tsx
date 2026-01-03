"use client"

import React from "react"
import { Box, Typography, Stack, Paper, Button, Divider } from "@mui/material"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import Link from "next/link"

const MotionBox = motion(Box)

interface PricingCardProps {
    name: string;
    price: string;
    period?: string;
    desc: string;
    features: string[];
    btn: string;
    featured?: boolean;
    delay: number;
}

export function PricingCard({ name, price, period = "", desc, features, btn, featured = false, delay }: PricingCardProps) {
    return (
        <MotionBox
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay }}
            whileHover={{ y: -10 }}
            sx={{ height: '100%' }}
        >
            <Paper
                elevation={0}
                sx={{
                    p: 6,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    bgcolor: featured ? 'rgba(59, 130, 246, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                    borderColor: featured ? 'primary.main' : 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    borderStyle: 'solid',
                    borderRadius: 6,
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s',
                    '&:hover': {
                        borderColor: featured ? 'primary.light' : 'rgba(255, 255, 255, 0.2)',
                        boxShadow: featured ? '0 20px 40px rgba(59, 130, 246, 0.1)' : '0 20px 40px rgba(0,0,0,0.3)'
                    }
                }}
            >
                {featured && (
                    <Box sx={{
                        position: 'absolute',
                        top: 0,
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        bgcolor: 'primary.main',
                        px: 3,
                        py: 0.5,
                        borderRadius: 10,
                        boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)',
                        zIndex: 10
                    }}>
                        <Typography variant="caption" sx={{ fontWeight: 900, color: 'white', letterSpacing: '0.1em' }}>MOST POPULAR</Typography>
                    </Box>
                )}

                <Stack spacing={4} sx={{ height: '100%' }}>
                    <Box>
                        <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 800, mb: 1 }}>{name}</Typography>
                        <Stack direction="row" alignItems="baseline" spacing={1}>
                            <Typography variant="h3" sx={{ fontWeight: 900 }}>{price}</Typography>
                            <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 600 }}>{period}</Typography>
                        </Stack>
                        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2, height: { xs: 'auto', md: 40 } }}>{desc}</Typography>
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)' }} />

                    <Stack spacing={2} sx={{ flex: 1 }}>
                        {features.map((f: string, i: number) => (
                            <Stack key={i} direction="row" spacing={2} alignItems="flex-start">
                                <Box sx={{
                                    width: 20,
                                    height: 20,
                                    borderRadius: '50%',
                                    bgcolor: featured ? 'primary.main' : 'rgba(255, 255, 255, 0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    mt: 0.2,
                                    pointerEvents: 'none',
                                    flexShrink: 0
                                }}>
                                    <Check size={12} color="white" />
                                </Box>
                                <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500, textAlign: 'left' }}>{f}</Typography>
                            </Stack>
                        ))}
                    </Stack>

                    <Button
                        variant={featured ? "contained" : "outlined"}
                        component={Link}
                        href="/register"
                        fullWidth
                        size="large"
                        sx={{
                            py: 1.5,
                            fontWeight: 900,
                            borderRadius: 3,
                            boxShadow: featured ? '0 10px 20px rgba(59, 130, 246, 0.2)' : 'none',
                            borderColor: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            '&:hover': {
                                transform: 'translateY(-2px)',
                                boxShadow: featured ? '0 15px 30px rgba(59, 130, 246, 0.3)' : '0 10px 20px rgba(255,255,255,0.05)'
                            },
                            transition: 'all 0.3s'
                        }}
                    >
                        {btn}
                    </Button>
                </Stack>
            </Paper>
        </MotionBox>
    )
}
