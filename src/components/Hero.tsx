import Image from "next/image";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pb-24 md:pt-20 lg:px-10"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2">

        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-nova-border px-4 py-2 text-xs font-medium uppercase tracking-wider">
            <span className="h-2 w-2 rounded-full bg-lime-500" />
            We&apos;re hiring
          </div>

          <h1
            id="hero-heading"
            className="mt-8 text-6xl font-bold leading-[0.95] tracking-tighter sm:text-7xl xl:text-8xl"
          >
            Build what&apos;s
            <br />
            next.
          </h1>

          <p className="mt-7 max-w-md text-lg leading-relaxed text-nova-muted">
            Great ideas start with great people. Join Nova and help
            us build technology that makes a meaningful difference.
          </p>

          <a
            href="#vacancies"
            className="group mt-8 inline-flex items-center gap-8 rounded-full bg-nova-accent px-6 py-4 font-semibold transition-colors hover:bg-nova-primary hover:text-white"
          >
            Explore open positions

            <ArrowDownRight
              size={20}
              aria-hidden="true"
              className="transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-nova-border">
          <Image
            src="/images/office.jpg"
            alt="Colleagues collaborating in a modern office"
            fill
            preload
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}