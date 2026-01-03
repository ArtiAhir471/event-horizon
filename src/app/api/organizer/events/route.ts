import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/firebase-admin'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

/**
 * GET /api/organizer/events
 * Get all events for the authenticated organizer from Firestore
 */
export async function GET() {
    try {
        const session = await getServerSession(authOptions)

        if (!session?.user?.email) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        const eventsRef = db.collection('events');
        const snapshot = await eventsRef.where('organizerEmail', '==', session.user.email).get();

        const events = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        return NextResponse.json(events)
    } catch (error) {
        console.error('[EVENTS_GET]', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

/**
 * POST /api/organizer/events
 * Create a new event in Firestore
 */
export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions)

        if (!session?.user?.email) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        const body = await req.json()
        const {
            title,
            description,
            date,
            location,
            price,
            category,
            imageUrl,
            speakers,
            sponsors,
        } = body

        if (!title || !date || !location) {
            return NextResponse.json(
                { error: 'Missing required fields: title, date, location' },
                { status: 400 }
            )
        }

        const newEvent = {
            title,
            description: description || null,
            date,
            location,
            price: price ? parseFloat(price) : 0,
            category: category || null,
            imageUrl: imageUrl || null,
            organizerEmail: session.user.email,
            speakers: speakers || [],
            sponsors: sponsors || [],
            createdAt: new Date().toISOString()
        }

        const res = await db.collection('events').add(newEvent);

        return NextResponse.json({ id: res.id, ...newEvent }, { status: 201 })
    } catch (error) {
        console.error('[EVENTS_POST]', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
