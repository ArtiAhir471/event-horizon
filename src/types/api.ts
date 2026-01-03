// API Response Types for EventHorizon Platform

// ============================================
// USER TYPES
// ============================================

export interface User {
    id: string
    email: string
    name: string
    role: 'attendee' | 'organiser' | 'staff' | 'admin'
    avatar?: string
    bio?: string
    company?: string
    jobTitle?: string
    interests?: string[]
    createdAt: string
    updatedAt: string
}

export interface UserProfile extends User {
    eventsAttended: number
    eventsOrganized: number
    networkingScore: number
    badges: Badge[]
    level: number
    xp: number
}

// ============================================
// EVENT TYPES
// ============================================

export interface Event {
    id: string
    title: string
    description: string
    tagline?: string
    category: string
    date: string
    startTime: string
    endTime: string
    location: string
    venue?: string
    isVirtual: boolean
    isHybrid: boolean
    imageUrl: string
    bannerUrl?: string
    organizerId: string
    organizer?: User
    capacity: number
    attendeeCount: number
    price: number
    currency: string
    status: 'draft' | 'published' | 'ongoing' | 'completed' | 'cancelled'
    tags: string[]
    rating?: number
    reviewCount?: number
    createdAt: string
    updatedAt: string
}

export interface EventDetail extends Event {
    speakers: Speaker[]
    sponsors: Sponsor[]
    agenda: AgendaSession[]
    tickets: TicketTier[]
    faqs: FAQ[]
    gallery: string[]
}

// ============================================
// TICKET TYPES
// ============================================

export interface TicketTier {
    id: string
    eventId: string
    name: string
    description: string
    price: number
    currency: string
    quantity: number
    sold: number
    available: number
    features: string[]
    earlyBird: boolean
    earlyBirdEndDate?: string
    status: 'active' | 'sold_out' | 'inactive'
}

export interface Ticket {
    id: string
    eventId: string
    event?: Event
    userId: string
    user?: User
    ticketTierId: string
    ticketTier?: TicketTier
    qrCode: string
    ticketNumber: string
    price: number
    currency: string
    status: 'active' | 'used' | 'cancelled' | 'refunded'
    purchasedAt: string
    checkedInAt?: string
}

// ============================================
// SPEAKER TYPES
// ============================================

export interface Speaker {
    id: string
    name: string
    role: string
    company: string
    bio: string
    imageUrl: string
    socialLinks: {
        twitter?: string
        linkedin?: string
        website?: string
    }
    eventId: string
    sessions: AgendaSession[]
}

// ============================================
// SPONSOR TYPES
// ============================================

export interface Sponsor {
    id: string
    name: string
    tier: 'platinum' | 'gold' | 'silver' | 'bronze'
    logoUrl: string
    websiteUrl: string
    description: string
    contribution: number
    boothNumber?: string
    leads: number
    eventId: string
    status: 'active' | 'inactive'
}

// ============================================
// AGENDA TYPES
// ============================================

export interface AgendaSession {
    id: string
    eventId: string
    title: string
    description: string
    date: string
    startTime: string
    endTime: string
    duration: number
    track: string
    room: string
    speakerId?: string
    speaker?: Speaker
    type: 'keynote' | 'workshop' | 'panel' | 'networking' | 'break'
    capacity?: number
    attendeeCount?: number
    isLive: boolean
    recordingUrl?: string
    tags: string[]
}

// ============================================
// NETWORKING TYPES
// ============================================

export interface Connection {
    id: string
    userId: string
    connectedUserId: string
    connectedUser?: User
    status: 'pending' | 'accepted' | 'rejected'
    matchScore?: number
    createdAt: string
}

export interface Message {
    id: string
    senderId: string
    sender?: User
    receiverId: string
    receiver?: User
    content: string
    read: boolean
    createdAt: string
}

export interface ChatConversation {
    id: string
    participants: User[]
    lastMessage?: Message
    unreadCount: number
    updatedAt: string
}

// ============================================
// GAMIFICATION TYPES
// ============================================

export interface Badge {
    id: string
    name: string
    description: string
    iconUrl: string
    category: string
    rarity: 'common' | 'rare' | 'epic' | 'legendary'
    earnedAt?: string
}

export interface Quest {
    id: string
    title: string
    description: string
    xpReward: number
    progress: number
    total: number
    completed: boolean
    deadline?: string
    category: string
}

export interface Leaderboard {
    rank: number
    user: User
    score: number
    level: number
    badges: number
}

// ============================================
// ANALYTICS TYPES
// ============================================

export interface EventAnalytics {
    eventId: string
    totalRevenue: number
    ticketsSold: number
    attendeeCount: number
    checkInRate: number
    demographics: {
        region: string
        count: number
        percentage: number
    }[]
    dailyRegistrations: {
        date: string
        count: number
    }[]
    ticketSalesByTier: {
        tier: string
        sold: number
        revenue: number
    }[]
    engagementMetrics: {
        sessionAttendance: number
        networkingConnections: number
        chatMessages: number
        resourceDownloads: number
    }
}

// ============================================
// MARKETING TYPES
// ============================================

export interface EmailCampaign {
    id: string
    name: string
    subject: string
    content: string
    status: 'draft' | 'scheduled' | 'sent' | 'active'
    sentCount: number
    openRate: number
    clickRate: number
    scheduledAt?: string
    sentAt?: string
}

export interface PromoCode {
    id: string
    code: string
    discount: number
    discountType: 'percentage' | 'fixed'
    maxUses: number
    usedCount: number
    validFrom: string
    validUntil: string
    status: 'active' | 'expired' | 'disabled'
}

// ============================================
// RESOURCE TYPES
// ============================================

export interface Resource {
    id: string
    eventId: string
    title: string
    description: string
    type: 'slide' | 'video' | 'whitepaper' | 'document' | 'other'
    fileUrl: string
    thumbnailUrl?: string
    fileSize: number
    downloads: number
    uploadedAt: string
}

// ============================================
// API RESPONSE WRAPPERS
// ============================================

export interface ApiResponse<T> {
    success: boolean
    data?: T
    error?: string
    message?: string
}

export interface PaginatedResponse<T> {
    success: boolean
    data: T[]
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
    }
}

// ============================================
// FORM TYPES
// ============================================

export interface CreateEventInput {
    title: string
    description: string
    tagline?: string
    category: string
    date: string
    startTime: string
    endTime: string
    location: string
    venue?: string
    isVirtual: boolean
    isHybrid: boolean
    capacity: number
    imageUrl?: string
    tags: string[]
}

export interface CreateTicketTierInput {
    eventId: string
    name: string
    description: string
    price: number
    quantity: number
    features: string[]
    earlyBird?: boolean
    earlyBirdEndDate?: string
}

export interface CheckInInput {
    ticketId: string
    qrCode: string
}

// ============================================
// NOTIFICATION TYPES
// ============================================

export interface Notification {
    id: string
    userId: string
    type: 'event_reminder' | 'ticket_purchased' | 'connection_request' | 'message' | 'announcement'
    title: string
    message: string
    read: boolean
    actionUrl?: string
    createdAt: string
}

// ============================================
// SETTINGS TYPES
// ============================================

export interface UserSettings {
    userId: string
    emailNotifications: boolean
    pushNotifications: boolean
    marketingEmails: boolean
    networkingVisible: boolean
    profilePublic: boolean
    theme: 'light' | 'dark' | 'auto'
}

export interface OrganiserSettings {
    userId: string
    organizationName: string
    organizationLogo?: string
    website?: string
    description?: string
    teamMembers: TeamMember[]
    apiKeys: ApiKey[]
}

export interface TeamMember {
    id: string
    userId: string
    user?: User
    role: 'owner' | 'admin' | 'manager' | 'viewer'
    permissions: string[]
    addedAt: string
}

export interface ApiKey {
    id: string
    name: string
    key: string
    createdAt: string
    lastUsed?: string
    expiresAt?: string
}

// ============================================
// FAQ TYPES
// ============================================

export interface FAQ {
    id: string
    question: string
    answer: string
    category: string
    order: number
}
