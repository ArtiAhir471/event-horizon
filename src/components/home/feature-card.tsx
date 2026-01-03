"use client"

import React from "react"
import { Box, Typography, Stack, Paper, Grid } from "@mui/material"
import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"

const MotionBox = motion(Box)

interface FeatureCardProps {
    icon: LucideIcon
    title: string
    description: string
    color: string
    delay: number
}

export function FeatureCard({ icon: Icon, title, description, color, delay }: FeatureCardProps) {
    return (
        <Grid size={{ xs: 12, md: 4 }}>
            <MotionBox
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay }}
                whileHover={{ translateY: -8 }}
                sx={{ height: '100%' }}
            >
                <Paper sx={{
                    p: 4,
                    height: '100%',
                    bgcolor: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: 4,
                    '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.04)',
                        borderColor: 'rgba(255, 255, 255, 0.15)',
                        boxShadow: `0 0 30px ${color}10`
                    },
                    transition: 'all 0.3s'
                }}>
                    <Stack spacing={3}>
                        <Box sx={{
                            width: 52,
                            height: 52,
                            borderRadius: 2,
                            bgcolor: `${color}15`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: color,
                            border: `1px solid ${color}30`
                        }}>
                            <Icon size={26} />
                        </Box>
                        <Stack spacing={1}>
                            <Typography variant="h6" sx={{ fontWeight: 800, color: 'white' }}>{title}</Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>{description}</Typography>
                        </Stack>
                    </Stack>
                </Paper>
            </MotionBox>
        </Grid>
    )
}
