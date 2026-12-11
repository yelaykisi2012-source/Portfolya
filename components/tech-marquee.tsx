const tools = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PHP",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "Vercel",
];

export function TechMarquee() {
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-white/[0.07] py-5">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {tools.map((tool) => (
              <li
                key={`${copy}-${tool}`}
                className="flex items-center gap-8 pr-8 font-mono text-[10.5px] uppercase tracking-[0.22em] text-bone-dim"
              >
                {tool}
                <span className="h-1 w-1 rounded-full bg-lime/70" />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
