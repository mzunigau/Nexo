import { withAuth } from 'next-auth/middleware'

export default withAuth(
  function middleware(req) {
    // Additional logic if needed
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl

        if (pathname.startsWith('/dashboard') || pathname.startsWith('/account')) {
          return !!token
        }

        if (pathname.startsWith('/admin')) {
          return token?.role === 'ADMIN'
        }

        return true
      },
    },
  }
)

export const config = {
  matcher: ['/dashboard/:path*', '/account/:path*', '/admin/:path*'],
}