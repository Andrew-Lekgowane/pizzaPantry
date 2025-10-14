import { auth, currentUser } from '@clerk/nextjs/server'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import MovingPizzas from '@/components/MovingPizzas'

export default async function Home() {
  const { userId } = await auth()
  const user = userId ? await currentUser() : null
  const userName = user?.firstName || user?.username || 'there'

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

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        {!userId ? (
          <div className="max-w-3xl text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Welcome to Pizza Pantry
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8">
              Manage your pizza shop inventory with ease. Track ingredients, monitor stock levels, and never run out of supplies.
            </p>
            <div className="flex gap-4 items-center justify-center flex-col sm:flex-row">
              <Link
                href="/sign-up"
                className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-base h-12 px-8 w-full sm:w-auto"
              >
                Get Started
              </Link>
              <Link
                href="/sign-in"
                className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-base h-12 px-8 w-full sm:w-auto"
              >
                Sign In
              </Link>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl w-full">
            <div className="text-center mb-12">
              <div className="inline-block bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
                ✓ You&apos;re logged in
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Welcome Back, {userName}! 👋
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400">
                Ready to manage your inventory?
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="text-4xl mb-4">📦</div>
                <h3 className="text-xl font-bold mb-2">Inventory Management</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Track all your items, quantities, and stock levels in one place.
                </p>
                <Link
                  href="/inventory"
                  className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:underline"
                >
                  View Inventory →
                </Link>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-bold mb-2">Real-time Updates</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Get instant updates on stock changes and low inventory alerts.
                </p>
                <Link
                  href="/inventory"
                  className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:underline"
                >
                  Get Started →
                </Link>
              </div>
            </div>

            <div className="text-center">
              <Link
                href="/inventory"
                className="inline-flex rounded-full border border-solid border-transparent transition-colors items-center justify-center bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc] font-semibold text-lg h-14 px-10 shadow-lg"
              >
                Open Inventory Dashboard →
              </Link>
            </div>
          </div>
        )}
      </main>

      <footer className="relative z-10 w-full border-t border-gray-200 dark:border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>Pizza Pantry - Inventory Management System</p>
        </div>
      </footer>
    </div>
  );
}
