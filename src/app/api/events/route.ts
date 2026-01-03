import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/firebase-admin'

/**
 * GET /api/events
 * Public endpoint to fetch all events from Firestore
 */
export async function GET(request: NextRequest) {
    try {
        const eventsRef = db.collection('events');
        const snapshot = await eventsRef.orderBy('date', 'asc').get();

        const events = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        return NextResponse.json({
            success: true,
            data: events,
            count: events.length
        })
    } catch (error) {
        console.error('Error fetching events:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to fetch events' },
            { status: 500 }
        )
    }
}

/**
 * POST /api/events
 * Kept for flexibility, though /api/organizer/events is preferred for auth
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { title, description, date, location, category, price, organizerId } = body

        if (!title || !date || !location || !organizerId) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields' },
                { status: 400 }
            )
        }

        const newEvent = {
            title,
            description: description || null,
            date,
            location,
            category: category || null,
            price: price ? parseFloat(price) : 0,
            organizerId,
            createdAt: new Date().toISOString()
        }

        const res = await db.collection('events').add(newEvent);

        return NextResponse.json({
            success: true,
            data: { id: res.id, ...newEvent }
        }, { status: 201 })
    } catch (error) {
        console.error('Error creating event:', error)
        return NextResponse.json(
            { success: false, error: 'Failed to create event' },
            { status: 500 }
        )
    }
}
