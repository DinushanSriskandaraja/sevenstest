export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M5 6.5C5 5.67157 5.67157 5 6.5 5H22.2C23.09 5 23.62 5.99 23.12 6.73L13.1 22.1C12.78 22.59 12.1 22.72 11.62 22.39L8.9 20.52C8.44 20.2 8.31 19.57 8.62 19.1L15.1 9.5H6.5C5.67157 9.5 5 8.82843 5 8V6.5Z"
          fill="url(#sevensCobaltGrad)"
        />
        <defs>
          <linearGradient
            id="sevensCobaltGrad"
            x1="5"
            y1="5"
            x2="23"
            y2="23"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#60A5FA" />
          </linearGradient>
        </defs>
      </svg>
      <span
        className={`flex flex-col leading-none ${
          dark ? "text-white" : "text-[#0b1221]"
        }`}
      >
        <span className="text-[15px] font-bold tracking-tight">Sevens</span>
        <span
          className={`text-[11px] font-medium tracking-wide ${
            dark ? "text-slate-400" : "text-[#4b5870]"
          }`}
        >
          Solutions
        </span>
      </span>
    </span>
  );
}
