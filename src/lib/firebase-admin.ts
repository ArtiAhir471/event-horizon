import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';


if (!process.env.FIREBASE_PROJECT_ID) {
    throw new Error('❌ Missing FIREBASE ENV VARIABLES. Please check your .env file. See SETUP_ENV.txt for instructions.');
}

const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
};

if (!getApps().length) {
    try {
        initializeApp({
            credential: cert(serviceAccount),
        });
    } catch (error: any) {
        console.error('Firebase Admin Init Error:', error);
    }
}

export const db = getFirestore();
