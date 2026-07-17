"use client";

import { useState } from "react";
import { SiDiscord } from "react-icons/si";

export default function DiscordCard({ username }: { username: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  function fallbackCopy(text: string) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }

  async function handleCopy() {
    let success = false;
    try {
      await navigator.clipboard.writeText(username);
      success = true;
    } catch {
      success = fallbackCopy(username);
    }
    setStatus(success ? "copied" : "failed");
    setTimeout(() => setStatus("idle"), 1800);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="group relative flex w-full cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-left backdrop-blur-xl transition-all duration-200 hover:border-accent/30 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl text-foreground transition-colors duration-200 group-hover:text-accent">
        <SiDiscord aria-hidden="true" />
      </span>

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-sm font-semibold text-foreground">Discord</span>
        <span className="truncate font-mono text-xs text-muted">
          {username}
        </span>
      </span>

      <span
        className={`shrink-0 font-mono text-[10px] tracking-wider transition-colors duration-200 ${
          status === "failed"
            ? "text-red-400"
            : "text-muted group-hover:text-accent"
        }`}
      >
        {status === "copied" && "COPIED"}
        {status === "failed" && "COPY FAILED"}
        {status === "idle" && "COPY"}
      </span>
    </button>
  );
}
