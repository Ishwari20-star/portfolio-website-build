const socials = [
  { href: 'https://github.com', label: 'GitHub' },
  { href: 'https://www.linkedin.com', label: 'LinkedIn' },
  { href: 'https://read.cv', label: 'Read.cv' },
  { href: 'https://dribbble.com', label: 'Dribbble' },
]

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-20 md:py-28">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-widest text-background/60">
            Have a project in mind?
          </p>
          <a
            href="mailto:hello@elenamarsh.com"
            className="w-fit text-4xl font-semibold tracking-tighter underline decoration-background/30 decoration-2 underline-offset-8 transition-colors hover:decoration-background md:text-6xl"
          >
            hello@elenamarsh.com
          </a>
        </div>

        <div className="flex flex-col gap-6 border-t border-background/15 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/70 transition-colors hover:text-background"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-mono text-xs text-background/60">
            © {new Date().getFullYear()} Elena Marsh · Lisbon, PT
          </p>
        </div>
      </div>
    </footer>
  )
}
