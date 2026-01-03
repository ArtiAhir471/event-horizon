import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import GitHubProvider from "next-auth/providers/github"
import CredentialsProvider from "next-auth/providers/credentials"
import { db } from "@/lib/firebase-admin"
import bcrypt from "bcryptjs"

export const authOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
        }),
        GitHubProvider({
            clientId: process.env.GITHUB_ID || "",
            clientSecret: process.env.GITHUB_SECRET || "",
        }),
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null

                try {
                    const usersRef = db.collection('users');
                    const snapshot = await usersRef.where('email', '==', credentials.email).get();

                    if (snapshot.empty) return null;

                    const userDoc = snapshot.docs[0];
                    const user = userDoc.data();

                    const isPasswordValid = await bcrypt.compare(
                        credentials.password,
                        user.password
                    );

                    if (!isPasswordValid) {
                        // Fallback for plain text if you have existing users (not recommended for production)
                        if (user.password !== credentials.password) {
                            return null;
                        }
                    }

                    return {
                        id: userDoc.id,
                        name: user.name,
                        email: user.email,
                        image: user.image,
                        role: user.role || 'organizer',
                    };
                } catch (error) {
                    console.error("[AUTH] Error during authorization:", error)
                    return null
                }
            }
        })
    ],
    pages: {
        signIn: '/login',
        signOut: '/',
        error: '/login',
    },
    session: {
        strategy: "jwt" as const,
    },
    callbacks: {
        async jwt({ token, user }: { token: any; user?: any }) {
            if (user) {
                token.role = user.role
                token.id = user.id
            }
            return token
        },
        async session({ session, token }: { session: any; token: any }) {
            if (session.user) {
                session.user.role = token.role;
                session.user.id = token.id;
            }
            return session
        }
    }
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
