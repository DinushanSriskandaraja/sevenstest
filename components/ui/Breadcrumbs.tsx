import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  dark = false,
}: {
  items: BreadcrumbItem[];
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol
        className={`flex flex-wrap items-center gap-2 text-sm ${
          dark ? "text-neutral-400" : "text-[#525252]"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`transition-colors hover:text-[#ed4716] ${
              dark ? "text-neutral-300" : "text-[#161616]"
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`transition-colors hover:text-[#ed4716] ${
                    dark ? "text-neutral-300" : "text-[#161616]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={dark ? "text-white font-medium" : "text-[#161616] font-medium"}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
