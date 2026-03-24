import Link from "next/link";
import { Container } from "@/components/Container";

export default function HomePage() {
  return (
    <Container className="py-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Syrians in Germany – Connect
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-900">
            Build meaningful connections with respect, privacy, and safety.
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Create a profile, browse verified community members, and send contact requests. Telegram usernames are
            only revealed after a request is accepted.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/sign-up"
              className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
            >
              Get started
            </Link>
            <Link
              href="/profiles"
              className="rounded-md border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-brand-200"
            >
              Browse profiles
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-brand-100 bg-white p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">How it works</h2>
          <ol className="mt-4 grid gap-4 text-sm text-slate-600">
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-brand-500" />
              Sign up with verified email and complete your 18+ profile.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-brand-500" />
              Filter by city, state, and age range to find the right match.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-brand-500" />
              Send a request. Telegram details unlock only after acceptance.
            </li>
          </ol>
        </div>
      </div>
      <div className="mt-16 grid gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:grid-cols-3">
        {[
          {
            title: "Safety-first",
            description: "Block or report users instantly. Admins can review and disable profiles."
          },
          {
            title: "Community guidelines",
            description: "No explicit content. Respectful communication and 18+ only."
          },
          {
            title: "Privacy by design",
            description: "Telegram usernames stay hidden until both sides agree."
          }
        ].map((item) => (
          <div key={item.title}>
            <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}
