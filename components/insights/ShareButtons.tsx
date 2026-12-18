"use client";

import { useState } from "react";
import { trackSocialClick, trackWhatsAppClick } from "@/lib/analytics";

export function ShareButtons({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted">
        Share:
      </span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackSocialClick("linkedin", "article_share")}
        className="rounded border border-line px-3 py-1.5 text-xs font-medium text-ink hover:border-forest hover:text-forest"
      >
        LinkedIn
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackSocialClick("facebook", "article_share")}
        className="rounded border border-line px-3 py-1.5 text-xs font-medium text-ink hover:border-forest hover:text-forest"
      >
        Facebook
      </a>
      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("article_share")}
        className="rounded border border-line px-3 py-1.5 text-xs font-medium text-ink hover:border-forest hover:text-forest"
      >
        WhatsApp
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="rounded border border-line px-3 py-1.5 text-xs font-medium text-ink hover:border-forest hover:text-forest"
      >
        {copied ? "Link Copied" : "Copy Link"}
      </button>
    </div>
  );
}
