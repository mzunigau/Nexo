import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/auth/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/account" className="text-gray-700 hover:text-gray-900">
                Account
              </Link>
              {session.user.role === 'ADMIN' && (
                <Link href="/admin/users" className="text-gray-700 hover:text-gray-900">
                  Admin
                </Link>
              )}
              <form action="/api/auth/signout" method="post">
                <button type="submit" className="text-gray-700 hover:text-gray-900">
                  Logout
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h2 className="text-2xl font-bold mb-4">Welcome, {session.user.name || session.user.email}!</h2>
          <p className="text-gray-600">This is your protected dashboard.</p>
        </div>
      </main>
    </div>
  )
}