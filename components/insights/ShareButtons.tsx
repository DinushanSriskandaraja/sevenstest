"use client";

import { useState } from "react";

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
      <span className="text-xs font-semibold uppercase tracking-wider text-[#737373]">
        Share:
      </span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded border border-[#e5e5e5] px-3 py-1.5 text-xs font-medium text-[#161616] hover:border-[#ed4716] hover:text-[#ed4716]"
      >
        LinkedIn
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded border border-[#e5e5e5] px-3 py-1.5 text-xs font-medium text-[#161616] hover:border-[#ed4716] hover:text-[#ed4716]"
      >
        Facebook
      </a>
      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded border border-[#e5e5e5] px-3 py-1.5 text-xs font-medium text-[#161616] hover:border-[#ed4716] hover:text-[#ed4716]"
      >
        WhatsApp
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="rounded border border-[#e5e5e5] px-3 py-1.5 text-xs font-medium text-[#161616] hover:border-[#ed4716] hover:text-[#ed4716]"
      >
        {copied ? "Link Copied" : "Copy Link"}
      </button>
    </div>
  );
}
