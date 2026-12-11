export function SectionLabel({
  index,
  children,
  className = "",
}: {
  index: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="font-mono text-[10px] tracking-[0.1em] text-lime">({index})</span>
      <span className="eyebrow">{children}</span>
      <span aria-hidden className="h-px w-8 bg-white/15 sm:w-12" />
    </div>
  );
}
