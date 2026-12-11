export function SkillIcon({
  name,
  className = "",
}: {
  name: "frontend" | "backend" | "code" | "framework" | "tools";
  className?: string;
}) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} {...common}>
      {name === "frontend" ? (
        <>
          <rect x="2.5" y="4" width="19" height="13" rx="2" />
          <path d="M9 20.5h6M12 17v3.5M6 8h6M6 11h9" />
        </>
      ) : null}
      {name === "backend" ? (
        <>
          <rect x="3" y="3.5" width="18" height="7" rx="1.6" />
          <rect x="3" y="13.5" width="18" height="7" rx="1.6" />
          <path d="M6.5 7h.01M6.5 17h.01M10 7h5M10 17h5" />
        </>
      ) : null}
      {name === "code" ? (
        <>
          <path d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5M13.5 4.5l-3 15" />
        </>
      ) : null}
      {name === "framework" ? (
        <>
          <path d="M12 2.8 20.5 7.4v9.2L12 21.2 3.5 16.6V7.4L12 2.8Z" />
          <path d="M3.8 7.5 12 12l8.2-4.5M12 12v9" />
        </>
      ) : null}
      {name === "tools" ? (
        <>
          <path d="M14.5 6.5a4.5 4.5 0 0 0 5.8 5.8l-8 8a2.9 2.9 0 0 1-4.1-4.1l7.3-7.3" />
          <path d="M5.5 4.5l3.2 3.2" />
        </>
      ) : null}
    </svg>
  );
}
