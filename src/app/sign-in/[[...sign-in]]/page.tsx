import { SignIn } from '@clerk/nextjs'
import MovingPizzas from '@/components/MovingPizzas'

export default function Page() {
    return (
        <div className="relative flex justify-center items-center min-h-screen">
            <MovingPizzas />
            <div className="relative z-10">
                <SignIn />
            </div>
        </div>
    )
}
