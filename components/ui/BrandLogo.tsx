import Image from "next/image";

interface BrandLogoProps {
  dark?: boolean;
  variant?: "full" | "icon";
  priority?: boolean;
}

export function BrandLogo({
  dark = false,
  variant = "full",
  priority = false,
}: BrandLogoProps) {
  if (variant === "icon") {
    return (
      <span className="inline-flex shrink-0 items-center select-none">
        <Image
          src={dark ? "/logo/sevens-icon-sky.png" : "/logo/sevens-icon-navy.png"}
          alt="Sevens Solutions"
          width={40}
          height={40}
          priority={priority}
          className="h-9 w-9 rounded-lg object-contain"
        />
      </span>
    );
  }

  if (dark) {
    return (
      <span className="inline-flex items-center gap-3 select-none">
        <Image
          src="/logo/sevens-icon-sky.png"
          alt=""
          width={36}
          height={36}
          priority={priority}
          className="h-9 w-9 shrink-0 object-contain"
        />
        <span aria-hidden="true" className="h-7 w-px bg-white/25" />
        <span className="relative h-8 w-[120px] shrink-0 overflow-hidden">
          <Image
            src="/logo/sevens-logo-mono-white.png"
            alt="Sevens Solutions"
            width={1080}
            height={1080}
            priority={priority}
            className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[144%] max-w-none -translate-x-1/2 -translate-y-1/2"
          />
        </span>
      </span>
    );
  }

  return (
    <span className="relative inline-block h-9 w-[150px] shrink-0 overflow-hidden select-none sm:h-10 sm:w-[167px]">
      <Image
        src="/logo/sevens-logo-horizontal-light.png"
        alt="Sevens Solutions"
        width={1600}
        height={560}
        priority={priority}
        className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[162.6%] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </span>
  );
}
