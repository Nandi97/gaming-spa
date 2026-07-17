import type { IconType } from "react-icons";
import { FaXbox } from "react-icons/fa6";
import { SiInstagram, SiTiktok, SiTwitch, SiYoutube } from "react-icons/si";
import DiscordCard from "./components/DiscordCard";
import LinkCard from "./components/LinkCard";

type LinkItem = {
  platform: string;
  handle: string;
  href: string;
  icon: IconType;
  primary?: boolean;
};

const DISCORD_USERNAME = "nandi9797";

const topLinks: LinkItem[] = [
  {
    platform: "Twitch",
    handle: "twitch.tv/nandi9797",
    href: "https://www.twitch.tv/nandi9797",
    icon: SiTwitch,
    primary: true,
  },
  {
    platform: "Xbox",
    handle: "alvinkigen97",
    href: "https://www.xbox.com/en-CA/play/user/alvinkigen97",
    icon: FaXbox,
  },
];

const moreLinks: LinkItem[] = [
  {
    platform: "YouTube",
    handle: "youtube.com/@alvinkigen4737",
    href: "https://www.youtube.com/@alvinkigen4737",
    icon: SiYoutube,
  },
  {
    platform: "Instagram",
    handle: "@kigen_gmng",
    href: "https://www.instagram.com/kigen_gmng/",
    icon: SiInstagram,
  },
  {
    platform: "TikTok",
    handle: "@kigen_jpg",
    href: "https://www.tiktok.com/@kigen_jpg",
    icon: SiTiktok,
  },
];

const tags = ["FPS", "CO-OP", "VARIETY", "LIVE TUE–SAT"];

export default function Home() {
  return (
    <div className="bg-grain relative flex min-h-screen w-full flex-col items-center overflow-hidden">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute select-none whitespace-nowrap text-[26vw] font-bold leading-none tracking-tighter text-white/[0.025] sm:text-[20vw]"
        style={{ top: "8%" }}
        aria-hidden="true"
      >
        KIGTECH
      </div>

      <main className="relative z-10 flex w-full flex-1 flex-col items-center px-5 pb-16 pt-20 sm:pt-24">
        {/* Profile */}
        <div className="animate-float-slow relative mb-5">
          <div
            className="animate-pulse-glow absolute inset-0 -z-10 rounded-full bg-accent/30 blur-2xl"
            aria-hidden="true"
          />
          <div className="flex h-24 w-24 items-center justify-center rounded-full border border-accent/30 bg-white/5 text-2xl font-bold tracking-wide text-accent shadow-[0_0_40px_-8px_rgba(45,255,194,0.55)] backdrop-blur-xl sm:h-28 sm:w-28">
            KG
          </div>
          <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--background)] bg-accent">
            <span className="animate-live-dot h-full w-full rounded-full bg-accent" />
          </span>
        </div>

        <p className="mb-2 font-mono text-xs tracking-[0.3em] text-accent">
          [:ONLINE_NOW]
        </p>

        <h1 className="text-center text-4xl font-bold uppercase tracking-tight text-foreground sm:text-5xl">
          Kigtech Gaming
        </h1>

        <p className="mt-3 max-w-xs text-center text-sm leading-relaxed text-muted sm:max-w-sm">
          Full-time streamer chasing clutch plays and chaotic co-op runs.
          Everything you need, one tap away.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] tracking-[0.15em] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-10 flex w-full max-w-md flex-col gap-3">
          {topLinks.map((link) => (
            <LinkCard key={link.platform} {...link} />
          ))}
          <DiscordCard username={DISCORD_USERNAME} />
          {moreLinks.map((link) => (
            <LinkCard key={link.platform} {...link} />
          ))}
        </div>
      </main>

      <footer className="relative z-10 flex flex-col items-center gap-1 pb-8 text-center">
        <p className="font-mono text-[11px] tracking-widest text-muted">
          [:EST. 2026] KIGTECH GAMING
        </p>
        <p className="font-mono text-[10px] text-muted/70">
          All content links open in a new tab
        </p>
      </footer>
    </div>
  );
}
