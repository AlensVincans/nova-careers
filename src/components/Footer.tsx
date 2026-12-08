import Link from "next/link";
import { ArrowUpRight, Asterisk } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-nova-primary text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link
              href="/"
              aria-label="Nova Careers homepage"
              className="inline-flex items-center gap-2"
            >
              <Asterisk
                size={32}
                strokeWidth={3}
                className="text-nova-accent"
                aria-hidden="true"
              />
              <span className="text-xl font-bold tracking-tight">
                nova<span className="font-normal">.careers</span>
              </span>
            </Link>
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-6 text-sm"
          >
            <a
              href="#about"
              className="transition-colors hover:text-nova-accent"
            >
              About
            </a>
            <a
              href="#vacancies"
              className="transition-colors hover:text-nova-accent"
            >
              Careers
            </a>
            <a
              href="#faq"
              className="transition-colors hover:text-nova-accent"
            >
              FAQ
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 transition-colors hover:text-nova-accent"
            >
              Back to top
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-neutral-700 pt-6 text-xs text-neutral-400 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Nova.</p>
          <p>Nova Careers - Demo website</p>
        </div>
      </div>
    </footer>
  );
}