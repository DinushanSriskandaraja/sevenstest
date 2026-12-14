export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-on-accent shadow-xs">
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 6.5H18.5L10.5 19.5"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={`flex flex-col leading-none ${
          dark ? "text-on-dark" : "text-ink"
        }`}
      >
        <span className="text-[13px] font-bold tracking-[0.04em]">
          Sevens
        </span>
        <span
          className={`text-[10px] font-medium tracking-[0.08em] ${
            dark ? "text-on-dark-muted" : "text-body"
          }`}
        >
          Solutions
        </span>
      </span>
    </span>
  );
}
