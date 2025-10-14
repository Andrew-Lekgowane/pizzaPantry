import { auth, currentUser } from '@clerk/nextjs/server'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import MovingPizzas from '@/components/MovingPizzas'

export default async function Home() {
  const { userId } = await auth()
  const user = userId ? await currentUser() : null

  return (
    <div className="relative font-sans min-h-screen flex flex-col">
      <MovingPizzas />
      {/* Header */}
      <header className="relative z-10 w-full border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">🍕 Pizza Pantry</h1>
          <nav className="flex gap-4 items-center">
            {userId ? (
              <>
                <Link
                  href="/inventory"
                  className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm h-10 px-5"
                >
                  Go to Inventory
                </Link>
                <UserButton />
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm h-10 px-5"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm h-10 px-5"
                >
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="relative z-10 flex-1 px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h2 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              {userId && user ? `Welcome back, ${user.firstName || 'Chef'}!` : 'Pizza Pantry'}
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
              Your all-in-one inventory management solution for pizza shops
            </p>

            {!userId ? (
              <div className="flex gap-4 items-center justify-center flex-col sm:flex-row">
                <Link
                  href="/sign-up"
                  className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 font-semibold text-base h-14 px-10 w-full sm:w-auto shadow-lg"
                >
                  Get Started Free
                </Link>
                <Link
                  href="/sign-in"
                  className="rounded-full border-2 border-orange-500 transition-colors flex items-center justify-center hover:bg-orange-50 dark:hover:bg-orange-950 font-semibold text-base h-14 px-10 w-full sm:w-auto"
                >
                  Sign In
                </Link>
              </div>
            ) : (
              <Link
                href="/inventory"
                className="inline-flex rounded-full border border-solid border-transparent transition-colors items-center justify-center bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 font-semibold text-lg h-14 px-10 shadow-lg"
              >
                Go to Inventory →
              </Link>
            )}
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl mb-4">📦</div>
              <h3 className="text-xl font-bold mb-3">Inventory Tracking</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Track all your ingredients and supplies in real-time with easy-to-use CRUD operations.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3">Smart Analytics</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Get insights on stock levels, low inventory alerts, and total inventory value at a glance.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-3">Search & Filter</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Quickly find items with powerful search, category filters, and flexible sorting options.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">Quick Adjustments</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Add or remove stock with one click using quick adjustment buttons and see live previews.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold mb-3">Audit Trail</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Complete history of all changes with user tracking, timestamps, and detailed notes.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-3">Secure & Fast</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Built with modern security practices and optimized for speed with real-time updates.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          {!userId && (
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-12 text-center text-white shadow-2xl">
              <h3 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to streamline your inventory?
              </h3>
              <p className="text-xl mb-8 opacity-90">
                Join pizza shops already managing their inventory smarter
              </p>
              <Link
                href="/sign-up"
                className="inline-flex rounded-full border-2 border-white transition-colors items-center justify-center bg-white text-orange-600 hover:bg-gray-100 font-bold text-lg h-14 px-10 shadow-lg"
              >
                Start Managing Today
              </Link>
            </div>
          )}
        </div>
      </main>

      <footer className="relative z-10 w-full border-t border-gray-200 dark:border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>Pizza Pantry - Inventory Management System</p>
        </div>
      </footer>
    </div>
  );
}
