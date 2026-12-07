import { ArrowDownRight } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-32 md:pb-36">
      <div className="flex flex-col gap-10">
        <p
          className="animate-rise flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground"
          style={{ animationDelay: '0ms' }}
        >
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          Available for work — Spring 2027
        </p>

        <h1
          className="animate-rise max-w-5xl text-5xl font-semibold leading-none tracking-tighter text-balance md:text-7xl lg:text-8xl"
          style={{ animationDelay: '80ms' }}
        >
          Elena Marsh designs and builds <span className="text-primary">calm software</span> for
          busy people.
        </h1>

        <div
          className="animate-rise flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          style={{ animationDelay: '160ms' }}
        >
          <p className="max-w-md text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
            Product designer and front-end engineer based in Lisbon. Eight years shaping
            interfaces for fintech, mobility, and open-source teams — from first sketch to
            shipped code.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#work"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              View selected work
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center rounded-full border border-border px-5 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
