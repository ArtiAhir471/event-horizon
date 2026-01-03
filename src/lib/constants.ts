// Constants for EventHorizon Platform

// ============================================
// APP CONFIGURATION
// ============================================

export const APP_NAME = 'EventHorizon'
export const APP_DESCRIPTION = 'Next-Generation Event Management Platform'
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

// ============================================
// EVENT CATEGORIES
// ============================================

export const EVENT_CATEGORIES = [
    'Technology',
    'Business',
    'Design',
    'Marketing',
    'Health & Wellness',
    'Education',
    'Music & Entertainment',
    'Sports & Fitness',
    'Food & Drink',
    'Arts & Culture',
    'Networking',
    'Community',
    'Other',
] as const

export type EventCategory = typeof EVENT_CATEGORIES[number]

// ============================================
// EVENT STATUSES
// ============================================

export const EVENT_STATUSES = {
    DRAFT: 'draft',
    PUBLISHED: 'published',
    ONGOING: 'ongoing',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled',
} as const

export type EventStatus = typeof EVENT_STATUSES[keyof typeof EVENT_STATUSES]

// ============================================
// TICKET STATUSES
// ============================================

export const TICKET_STATUSES = {
    ACTIVE: 'active',
    USED: 'used',
    CANCELLED: 'cancelled',
    REFUNDED: 'refunded',
} as const

export type TicketStatus = typeof TICKET_STATUSES[keyof typeof TICKET_STATUSES]

// ============================================
// USER ROLES
// ============================================

export const USER_ROLES = {
    ATTENDEE: 'attendee',
    ORGANISER: 'organiser',
    STAFF: 'staff',
    ADMIN: 'admin',
} as const

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES]

// ============================================
// SPONSOR TIERS
// ============================================

export const SPONSOR_TIERS = {
    PLATINUM: 'platinum',
    GOLD: 'gold',
    SILVER: 'silver',
    BRONZE: 'bronze',
} as const

export type SponsorTier = typeof SPONSOR_TIERS[keyof typeof SPONSOR_TIERS]

export const SPONSOR_TIER_COLORS = {
    platinum: '#E5E4E2',
    gold: '#FFD700',
    silver: '#C0C0C0',
    bronze: '#CD7F32',
} as const

// ============================================
// SESSION TYPES
// ============================================

export const SESSION_TYPES = {
    KEYNOTE: 'keynote',
    WORKSHOP: 'workshop',
    PANEL: 'panel',
    NETWORKING: 'networking',
    BREAK: 'break',
} as const

export type SessionType = typeof SESSION_TYPES[keyof typeof SESSION_TYPES]

// ============================================
// RESOURCE TYPES
// ============================================

export const RESOURCE_TYPES = {
    SLIDE: 'slide',
    VIDEO: 'video',
    WHITEPAPER: 'whitepaper',
    DOCUMENT: 'document',
    OTHER: 'other',
} as const

export type ResourceType = typeof RESOURCE_TYPES[keyof typeof RESOURCE_TYPES]

// ============================================
// NOTIFICATION TYPES
// ============================================

export const NOTIFICATION_TYPES = {
    EVENT_REMINDER: 'event_reminder',
    TICKET_PURCHASED: 'ticket_purchased',
    CONNECTION_REQUEST: 'connection_request',
    MESSAGE: 'message',
    ANNOUNCEMENT: 'announcement',
} as const

export type NotificationType = typeof NOTIFICATION_TYPES[keyof typeof NOTIFICATION_TYPES]

// ============================================
// BADGE RARITIES
// ============================================

export const BADGE_RARITIES = {
    COMMON: 'common',
    RARE: 'rare',
    EPIC: 'epic',
    LEGENDARY: 'legendary',
} as const

export type BadgeRarity = typeof BADGE_RARITIES[keyof typeof BADGE_RARITIES]

export const BADGE_RARITY_COLORS = {
    common: '#94a3b8',
    rare: '#3b82f6',
    epic: '#a855f7',
    legendary: '#f59e0b',
} as const

// ============================================
// PRICING TIERS
// ============================================

export const PRICING_TIERS = [
    {
        name: 'Starter',
        price: 0,
        period: 'month',
        description: 'Perfect for small events and first-time organizers',
        features: [
            'Up to 100 attendees',
            'Basic ticketing',
            'Email support',
            'Event analytics',
            'Mobile check-in',
        ],
        cta: 'Start Free',
        popular: false,
    },
    {
        name: 'Professional',
        price: 99,
        period: 'month',
        description: 'For growing events that need advanced features',
        features: [
            'Up to 1,000 attendees',
            'Advanced ticketing',
            'Virtual Expo & Booths',
            'AI Networking Matchmaking',
            'Priority support',
            'Custom branding',
            'Analytics dashboard',
        ],
        cta: 'Get Started',
        popular: true,
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        description: 'Unlimited scale with dedicated support',
        features: [
            'Unlimited attendees',
            'White-label solution',
            'Dedicated account manager',
            'Custom integrations',
            'SLA guarantee',
            'Advanced security',
            'API access',
        ],
        cta: 'Contact Sales',
        popular: false,
    },
] as const

// ============================================
// PAGINATION
// ============================================

export const DEFAULT_PAGE_SIZE = 20
export const MAX_PAGE_SIZE = 100

// ============================================
// FILE UPLOAD
// ============================================

export const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
export const ALLOWED_DOCUMENT_TYPES = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
]

// ============================================
// VALIDATION
// ============================================

export const PASSWORD_MIN_LENGTH = 8
export const USERNAME_MIN_LENGTH = 3
export const USERNAME_MAX_LENGTH = 30

// ============================================
// SOCIAL LINKS
// ============================================

export const SOCIAL_PLATFORMS = {
    TWITTER: 'twitter',
    LINKEDIN: 'linkedin',
    FACEBOOK: 'facebook',
    INSTAGRAM: 'instagram',
    GITHUB: 'github',
    WEBSITE: 'website',
} as const

// ============================================
// CURRENCY
// ============================================

export const SUPPORTED_CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'AUD', 'CAD'] as const
export type Currency = typeof SUPPORTED_CURRENCIES[number]

export const CURRENCY_SYMBOLS = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹',
    AUD: 'A$',
    CAD: 'C$',
} as const

// ============================================
// TIME ZONES
// ============================================

export const COMMON_TIMEZONES = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'London (GMT)' },
    { value: 'Europe/Paris', label: 'Paris (CET)' },
    { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
    { value: 'Asia/Kolkata', label: 'India (IST)' },
    { value: 'Australia/Sydney', label: 'Sydney (AEDT)' },
] as const

// ============================================
// GAMIFICATION
// ============================================

export const XP_REWARDS = {
    EVENT_ATTENDANCE: 100,
    SESSION_ATTENDANCE: 50,
    NETWORKING_CONNECTION: 25,
    MESSAGE_SENT: 10,
    RESOURCE_DOWNLOAD: 15,
    PROFILE_COMPLETE: 200,
    FIRST_EVENT: 500,
    BOOTH_VISIT: 20,
    QUEST_COMPLETE: 150,
} as const

export const LEVEL_THRESHOLDS = [
    0, 1000, 2500, 5000, 10000, 20000, 35000, 50000, 75000, 100000,
] as const

// ============================================
// ANALYTICS
// ============================================

export const ANALYTICS_METRICS = {
    TOTAL_REVENUE: 'total_revenue',
    TICKETS_SOLD: 'tickets_sold',
    ATTENDEE_COUNT: 'attendee_count',
    CHECK_IN_RATE: 'check_in_rate',
    ENGAGEMENT_RATE: 'engagement_rate',
    NPS_SCORE: 'nps_score',
} as const

// ============================================
// EMAIL TEMPLATES
// ============================================

export const EMAIL_TEMPLATES = {
    TICKET_CONFIRMATION: 'ticket_confirmation',
    EVENT_REMINDER: 'event_reminder',
    SPEAKER_INVITATION: 'speaker_invitation',
    SPONSOR_WELCOME: 'sponsor_welcome',
    ATTENDEE_WELCOME: 'attendee_welcome',
    PASSWORD_RESET: 'password_reset',
} as const

// ============================================
// API ENDPOINTS
// ============================================

export const API_ROUTES = {
    EVENTS: '/api/events',
    TICKETS: '/api/tickets',
    USERS: '/api/users',
    AUTH: '/api/auth',
    CHECKOUT: '/api/checkout',
    ANALYTICS: '/api/analytics',
    NOTIFICATIONS: '/api/notifications',
} as const

// ============================================
// RATE LIMITING
// ============================================

export const RATE_LIMITS = {
    API_REQUESTS_PER_MINUTE: 60,
    LOGIN_ATTEMPTS_PER_HOUR: 5,
    EMAIL_SENDS_PER_DAY: 100,
} as const

// ============================================
// CACHE DURATIONS (in seconds)
// ============================================

export const CACHE_DURATIONS = {
    SHORT: 60, // 1 minute
    MEDIUM: 300, // 5 minutes
    LONG: 3600, // 1 hour
    VERY_LONG: 86400, // 24 hours
} as const

// ============================================
// ERROR MESSAGES
// ============================================

export const ERROR_MESSAGES = {
    GENERIC: 'Something went wrong. Please try again.',
    UNAUTHORIZED: 'You are not authorized to perform this action.',
    NOT_FOUND: 'The requested resource was not found.',
    VALIDATION_ERROR: 'Please check your input and try again.',
    NETWORK_ERROR: 'Network error. Please check your connection.',
    SERVER_ERROR: 'Server error. Please try again later.',
} as const

// ============================================
// SUCCESS MESSAGES
// ============================================

export const SUCCESS_MESSAGES = {
    EVENT_CREATED: 'Event created successfully!',
    TICKET_PURCHASED: 'Ticket purchased successfully!',
    PROFILE_UPDATED: 'Profile updated successfully!',
    MESSAGE_SENT: 'Message sent successfully!',
    CONNECTION_SENT: 'Connection request sent!',
} as const
