import Link from "next/link";
import { Container } from "./Container";

export const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="flex flex-col gap-3 py-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <span>© 2026 Syrians in Germany – Connect. All rights reserved.</span>
        <div className="flex gap-4">
          <Link href="/terms" className="hover:text-brand-600">
            Terms
          </Link>
          <Link href="/privacy" className="hover:text-brand-600">
            Privacy
          </Link>
          <Link href="/impressum" className="hover:text-brand-600">
            Impressum
          </Link>
        </div>
      </Container>
    </footer>
  );
};
