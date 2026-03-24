import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { Container } from "./Container";

export const Navbar = () => {
  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold text-brand-700">
          Syrians in Germany – Connect
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/profiles" className="text-slate-600 hover:text-brand-600">
            Browse
          </Link>
          <Link href="/requests" className="text-slate-600 hover:text-brand-600">
            Requests
          </Link>
          <Link href="/guidelines" className="text-slate-600 hover:text-brand-600">
            Guidelines
          </Link>
          <SignedOut>
            <Link
              href="/sign-in"
              className="rounded-md bg-brand-600 px-3 py-2 text-white shadow-sm hover:bg-brand-700"
            >
              Sign in
            </Link>
          </SignedOut>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </nav>
      </Container>
    </header>
  );
};
