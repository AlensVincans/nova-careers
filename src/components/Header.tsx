import Link from "next/link";
import { ArrowUpRight, Asterisk } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-nova-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="Nova Careers homepage"
        >
          <Asterisk
            size={32}
            strokeWidth={3}
            aria-hidden="true"
          />

          <span className="text-xl font-bold tracking-tight">
            nova<span className="font-normal">.careers</span>
          </span>
        </Link>

        <a
          href="#about"
          className="group flex items-center gap-2 text-sm font-medium transition-colors hover:text-nova-muted"
        >
          Company website
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </header>
  );
}