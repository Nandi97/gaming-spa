import type { IconType } from "react-icons";

export default function LinkCard({
  platform,
  handle,
  href,
  icon: Icon,
  primary,
}: {
  platform: string;
  handle: string;
  href: string;
  icon: IconType;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border px-5 py-4 backdrop-blur-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] ${
        primary
          ? "border-accent/40 bg-accent/10 hover:bg-accent/15 hover:shadow-[0_0_30px_-8px_rgba(45,255,194,0.6)]"
          : "border-white/10 bg-white/[0.04] hover:border-accent/30 hover:bg-white/[0.07]"
      }`}
    >
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xl transition-colors duration-200 ${
          primary
            ? "border-accent/40 bg-accent/15 text-accent"
            : "border-white/10 bg-white/5 text-foreground group-hover:text-accent"
        }`}
      >
        <Icon aria-hidden="true" />
      </span>

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
          {platform}
          {primary && (
            <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-black">
              LIVE
            </span>
          )}
        </span>
        <span className="truncate font-mono text-xs text-muted">
          {handle}
        </span>
      </span>

      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-4 w-4 shrink-0 -translate-x-1 text-muted opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100"
      >
        <path
          d="M7 17L17 7M17 7H9M17 7V15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
