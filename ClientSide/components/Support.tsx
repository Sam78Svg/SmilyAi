import { Link } from "react-router-dom"

const resources = [
    {
        number: "01",
        title: "Getting started",
        description: "Learn how SmilyAI brings your models and creative tools together.",
        link: "/about",
        action: "Explore SmilyAI",
    },
    {
        number: "02",
        title: "Open your workspace",
        description: "Choose a workspace and start exploring the tools available to you.",
        link: "/chat",
        action: "Go to workspace",
    },
    {
        number: "03",
        title: "Account access",
        description: "Sign in to your account or create one to get started.",
        link: "/login",
        action: "Manage account",
    },
]

export default function Support() {
    return (
        <main className="relative z-10 min-h-screen px-5 pb-20 pt-28 text-white sm:px-8 sm:pt-32">
            <section className="mx-auto max-w-5xl">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#8FE3B0]">
                        SMILYAI HELP
                    </p>
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                        How can we help?
                    </h1>
                    <p className="mt-4 text-base leading-7 text-white/65 sm:text-lg">
                        Find your way around SmilyAI with these quick links.
                    </p>
                </div>
                <div className="mt-10 grid gap-4 md:grid-cols-3">
                    {resources.map(({ number, title, description, link, action }) => (
                        <Link
                            key={title}
                            to={link}
                            className="group flex min-h-52 flex-col rounded-2xl border border-white/10 bg-[#0A1021]/65 p-6 transition duration-200 hover:-translate-y-1 hover:border-[#8FE3B0]/35 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FE3B0]"
                        >
                            <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#8FE3B0]/20 bg-[#8FE3B0]/10 text-sm font-semibold text-[#A7F0C3]">
                                {number}
                            </span>
                            <h2 className="mt-5 text-lg font-semibold">{title}</h2>
                            <p className="mt-2 text-sm leading-6 text-white/60">{description}</p>
                            <span className="mt-auto pt-5 text-sm font-medium text-[#A7F0C3] transition group-hover:text-white">
                                {action}
                                <svg aria-hidden="true" className="ml-1 inline h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </span>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    )
}
