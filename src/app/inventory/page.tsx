import { auth, clerkClient } from '@clerk/nextjs/server'

export default async function InventoryPage() {
    const { userId } = await auth()

    if (!userId) {
        return (
            <div className="p-8">
                <h1 className="text-2xl font-bold text-red-600">Not Authenticated</h1>
                <p>Please sign in to access this page.</p>
                <a href="/sign-in" className="text-blue-600 underline">Go to Sign In</a>
            </div>
        )
    }

    const client = await clerkClient()
    const user = await client.users.getUser(userId)

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-green-600">✓ Clerk Authentication Working!</h1>
            <div className="mt-4 p-4 bg-gray-100 rounded">
                <p><strong>User ID:</strong> {userId}</p>
                <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
                <p><strong>Email:</strong> {user.emailAddresses[0].emailAddress}</p>
            </div>
        </div>
    )
}