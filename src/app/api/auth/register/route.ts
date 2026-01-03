import { NextResponse } from 'next/server'
import { db } from '@/lib/firebase-admin'
import bcrypt from 'bcryptjs'

export async function POST(req: Request) {
    try {
        const { name, email, password } = await req.json()
        console.log('[REGISTER_POST] Start:', { name, email })

        if (!email || !password || !name) {
            console.log('[REGISTER_POST] Missing fields')
            return new NextResponse('Missing required fields', { status: 400 })
        }

        // Check if user already exists in Firestore
        const usersRef = db.collection('users');
        const snapshot = await usersRef.where('email', '==', email).get();

        if (!snapshot.empty) {
            return new NextResponse('User already exists', { status: 409 })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12)

        // Create new user in Firestore
        const newUser = {
            name,
            email,
            password: hashedPassword,
            role: 'organizer',
            createdAt: new Date().toISOString()
        }

        const res = await usersRef.add(newUser);
        console.log('[REGISTER_POST] Success:', res.id)

        // Return user without password
        return NextResponse.json({
            id: res.id,
            name,
            email
        })
    } catch (error: any) {
        console.error('[REGISTER_POST] Error:', error)
        return new NextResponse(`Internal Error: ${error.message}`, { status: 500 })
    }
}
