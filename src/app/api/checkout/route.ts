import { NextResponse } from 'next/server'
import { db } from '@/lib/firebase-admin'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

/**
 * POST /api/checkout
 * Simulates a Stripe checkout session and verifies event existence in Firestore
 */
export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions)
        const body = await req.json()
        const { eventId, ticketType, price } = body

        if (!eventId || !ticketType) {
            return new NextResponse('Missing checkout fields', { status: 400 })
        }

        // Verify event exists in Firestore
        const eventDoc = await db.collection('events').doc(eventId).get();

        if (!eventDoc.exists) {
            return new NextResponse('Event not found', { status: 404 })
        }

        // Simulating Stripe Session
        const mockSessionId = `cs_test_${Math.random().toString(36).substring(7)}`

        return NextResponse.json({
            sessionId: mockSessionId,
            url: `https://checkout.stripe.com/mock-pay/${mockSessionId}`
        })
    } catch (error) {
        console.error('[CHECKOUT_POST]', error)
        return new NextResponse('Internal Error', { status: 500 })
    }
}
