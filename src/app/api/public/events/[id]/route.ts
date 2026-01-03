import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/firebase-admin'

/**
 * GET /api/public/events/[id]
 * Get a specific event by ID (public access) from Firestore
 */
export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const eventDoc = await db.collection('events').doc(id).get();

        if (!eventDoc.exists) {
            return NextResponse.json(
                { error: 'Event not found' },
                { status: 404 }
            )
        }

        const eventData = eventDoc.data();

        // In Firestore, we store everything nested or we'd need to fetch related docs.
        // Given the previous implementation, we assume speakers and sponsors are arrays within the doc.
        // We might want to fetch organizer info if it's stored separately, but for now we return what's there.

        return NextResponse.json({ id: eventDoc.id, ...eventData })
    } catch (error) {
        console.error('[PUBLIC_EVENT_GET]', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
