import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/firebase-admin'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

/**
 * GET /api/organizer/events/[id]
 * Get a specific event from Firestore
 */
export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const session = await getServerSession(authOptions)

        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const eventDoc = await db.collection('events').doc(id).get();

        if (!eventDoc.exists) {
            return NextResponse.json({ error: 'Event not found' }, { status: 404 })
        }

        const eventData = eventDoc.data();

        // Ensure user owns this event
        if (eventData?.organizerEmail !== session.user.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
        }

        return NextResponse.json({ id: eventDoc.id, ...eventData })
    } catch (error) {
        console.error('[EVENT_GET]', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

/**
 * PATCH /api/organizer/events/[id]
 * Update an existing event in Firestore
 */
export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const session = await getServerSession(authOptions)

        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const eventRef = db.collection('events').doc(id);
        const eventDoc = await eventRef.get();

        if (!eventDoc.exists) {
            return NextResponse.json({ error: 'Event not found' }, { status: 404 })
        }

        const eventData = eventDoc.data();
        if (eventData?.organizerEmail !== session.user.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
        }

        const body = await req.json()
        const updateData = {
            ...body,
            updatedAt: new Date().toISOString()
        }

        await eventRef.update(updateData);

        return NextResponse.json({ id, ...eventData, ...updateData })
    } catch (error) {
        console.error('[EVENT_PATCH]', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

/**
 * DELETE /api/organizer/events/[id]
 * Delete an event from Firestore
 */
export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const session = await getServerSession(authOptions)

        if (!session?.user?.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const eventRef = db.collection('events').doc(id);
        const eventDoc = await eventRef.get();

        if (!eventDoc.exists) {
            return NextResponse.json({ error: 'Event not found' }, { status: 404 })
        }

        if (eventDoc.data()?.organizerEmail !== session.user.email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
        }

        await eventRef.delete();

        return NextResponse.json({ message: 'Event deleted successfully' }, { status: 200 })
    } catch (error) {
        console.error('[EVENT_DELETE]', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
