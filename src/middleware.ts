import { withAuth } from "next-auth/middleware"

export default withAuth({
    pages: {
        signIn: '/login',
    }
})

export const config = {
    matcher: [
        "/organiser/:path*",
        "/attendee/:path*",
        "/api/organizer/:path*"
    ]
}
