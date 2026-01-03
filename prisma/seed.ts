import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Starting database seed...')

    // Create sample users
    const organizer1 = await prisma.user.upsert({
        where: { email: 'organizer@eventhorizon.com' },
        update: {},
        create: {
            email: 'organizer@eventhorizon.com',
            name: 'John Organizer',
            role: 'organizer',
        },
    })

    const organizer2 = await prisma.user.upsert({
        where: { email: 'sarah@events.com' },
        update: {},
        create: {
            email: 'sarah@events.com',
            name: 'Sarah Events',
            role: 'organizer',
        },
    })

    const attendee1 = await prisma.user.upsert({
        where: { email: 'attendee@example.com' },
        update: {},
        create: {
            email: 'attendee@example.com',
            name: 'Jane Attendee',
            role: 'attendee',
        },
    })

    console.log('✅ Created users')

    // Create sample events
    const event1 = await prisma.event.create({
        data: {
            title: 'Global Tech Summit 2026',
            description: 'The premier technology conference bringing together innovators, developers, and industry leaders from around the world.',
            date: new Date('2026-06-15T09:00:00Z'),
            location: 'San Francisco Convention Center',
            category: 'Technology',
            price: 299.99,
            imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
            organizerId: organizer1.id,
        },
    })

    const event2 = await prisma.event.create({
        data: {
            title: 'Digital Marketing Masterclass',
            description: 'Learn cutting-edge digital marketing strategies from industry experts.',
            date: new Date('2026-07-20T10:00:00Z'),
            location: 'New York Hilton Midtown',
            category: 'Marketing',
            price: 199.99,
            imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800',
            organizerId: organizer1.id,
        },
    })

    const event3 = await prisma.event.create({
        data: {
            title: 'AI & Machine Learning Workshop',
            description: 'Hands-on workshop covering the latest in AI and ML technologies.',
            date: new Date('2026-08-10T09:00:00Z'),
            location: 'Austin Convention Center',
            category: 'Technology',
            price: 349.99,
            imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
            organizerId: organizer2.id,
        },
    })

    const event4 = await prisma.event.create({
        data: {
            title: 'Startup Pitch Night',
            description: 'Watch innovative startups pitch their ideas to top investors.',
            date: new Date('2026-05-25T18:00:00Z'),
            location: 'Silicon Valley Innovation Hub',
            category: 'Business',
            price: 49.99,
            imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800',
            organizerId: organizer2.id,
        },
    })

    console.log('✅ Created events')

    // Create speakers for events
    await prisma.speaker.createMany({
        data: [
            {
                name: 'Dr. Emily Chen',
                role: 'Chief AI Officer, TechCorp',
                bio: 'Leading expert in artificial intelligence with 15+ years of experience.',
                imageUrl: 'https://i.pravatar.cc/150?img=1',
                eventId: event1.id,
            },
            {
                name: 'Michael Rodriguez',
                role: 'VP of Engineering, StartupXYZ',
                bio: 'Serial entrepreneur and technology innovator.',
                imageUrl: 'https://i.pravatar.cc/150?img=12',
                eventId: event1.id,
            },
            {
                name: 'Sarah Johnson',
                role: 'Digital Marketing Director',
                bio: 'Award-winning marketer with expertise in social media and content strategy.',
                imageUrl: 'https://i.pravatar.cc/150?img=5',
                eventId: event2.id,
            },
            {
                name: 'Prof. David Kim',
                role: 'AI Researcher, MIT',
                bio: 'Published researcher in machine learning and neural networks.',
                imageUrl: 'https://i.pravatar.cc/150?img=8',
                eventId: event3.id,
            },
        ],
    })

    console.log('✅ Created speakers')

    // Create sponsors
    await prisma.sponsor.createMany({
        data: [
            {
                name: 'TechGiant Inc',
                tier: 'Platinum',
                contribution: 50000,
                logoUrl: 'https://via.placeholder.com/200x100?text=TechGiant',
                eventId: event1.id,
            },
            {
                name: 'CloudServices Co',
                tier: 'Gold',
                contribution: 25000,
                logoUrl: 'https://via.placeholder.com/200x100?text=CloudServices',
                eventId: event1.id,
            },
            {
                name: 'StartupFund Ventures',
                tier: 'Silver',
                contribution: 10000,
                logoUrl: 'https://via.placeholder.com/200x100?text=StartupFund',
                eventId: event1.id,
            },
            {
                name: 'Marketing Pro Tools',
                tier: 'Gold',
                contribution: 20000,
                logoUrl: 'https://via.placeholder.com/200x100?text=MarketingPro',
                eventId: event2.id,
            },
            {
                name: 'AI Solutions Ltd',
                tier: 'Platinum',
                contribution: 45000,
                logoUrl: 'https://via.placeholder.com/200x100?text=AISolutions',
                eventId: event3.id,
            },
        ],
    })

    console.log('✅ Created sponsors')

    // Create sample tickets
    const ticket1 = await prisma.ticket.create({
        data: {
            eventId: event1.id,
            userId: attendee1.id,
            ticketType: 'VIP',
            price: 299.99,
            qrCode: 'QR-' + Math.random().toString(36).substring(7).toUpperCase(),
            status: 'active',
        },
    })

    await prisma.ticket.create({
        data: {
            eventId: event2.id,
            userId: attendee1.id,
            ticketType: 'General',
            price: 199.99,
            qrCode: 'QR-' + Math.random().toString(36).substring(7).toUpperCase(),
            status: 'active',
        },
    })

    console.log('✅ Created tickets')

    // Create attendance records
    await prisma.attendance.create({
        data: {
            userId: attendee1.id,
            eventId: event1.id,
            checkedIn: true,
            checkedInAt: new Date(),
        },
    })

    await prisma.attendance.create({
        data: {
            userId: attendee1.id,
            eventId: event2.id,
            checkedIn: false,
        },
    })

    console.log('✅ Created attendance records')

    console.log('🎉 Database seeded successfully!')
    console.log('\n📊 Summary:')
    console.log(`   - Users: ${await prisma.user.count()}`)
    console.log(`   - Events: ${await prisma.event.count()}`)
    console.log(`   - Speakers: ${await prisma.speaker.count()}`)
    console.log(`   - Sponsors: ${await prisma.sponsor.count()}`)
    console.log(`   - Tickets: ${await prisma.ticket.count()}`)
    console.log(`   - Attendances: ${await prisma.attendance.count()}`)
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error('❌ Seed failed:', e)
        await prisma.$disconnect()
        process.exit(1)
    })
