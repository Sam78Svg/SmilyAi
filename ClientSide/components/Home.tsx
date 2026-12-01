import { Link } from "react-router-dom"

export default function Home() {
    return (
        <main className="relative z-10 flex min-h-screen items-center justify-center px-5 pb-20 pt-28 text-center text-white sm:px-8 sm:pt-32">
            <section className="mx-auto flex max-w-3xl flex-col items-center">
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#8FE3B0]/25 bg-[#8FE3B0]/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#A7F0C3]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8FE3B0]" />
                    YOUR AI WORKSPACE
                </span>
                <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                    Welcome to <span className="text-[#A7F0C3]">SmilyAI</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
                    Bring your AI tools together and make room for what you want to create.
                </p>
                <Link
                    to="/chat"
                    className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#8FE3B0] px-6 py-3 text-sm font-semibold text-[#10231A] transition hover:bg-[#A7F0C3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FE3B0]"
                >
                    Open your workspace
                </Link>
            </section>
        </main>
    )
}
