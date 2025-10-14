import { auth } from '@clerk/nextjs/server'
import Link from 'next/link'
import MovingPizzas from '@/components/MovingPizzas'

export default async function Home() {
  const { userId } = await auth()

  return (
    <div className="relative font-sans min-h-screen flex flex-col">
      <MovingPizzas />
      {/* Header */}
      <header className="relative z-10 w-full border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">🍕 Pizza Pantry</h1>
          <nav className="flex gap-4">
            {userId ? (
              <Link
                href="/inventory"
                className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm h-10 px-5"
              >
                Go to Inventory
              </Link>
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
        <div className="max-w-3xl text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Welcome to Pizza Pantry
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8">
            Manage your pizza shop inventory with ease. Track ingredients, monitor stock levels, and never run out of supplies.
          </p>

          {!userId && (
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
          )}

          {userId && (
            <Link
              href="/inventory"
              className="inline-flex rounded-full border border-solid border-transparent transition-colors items-center justify-center bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-base h-12 px-8"
            >
              Go to Inventory →
            </Link>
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
