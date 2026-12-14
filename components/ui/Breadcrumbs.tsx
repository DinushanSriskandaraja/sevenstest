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
          dark ? "text-on-dark-subtle" : "text-body"
        }`}
      >
        <li>
          <Link
            href="/"
            className={`transition-colors hover:text-forest ${
              dark ? "text-on-dark-muted" : "text-ink"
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
                  className={`transition-colors hover:text-forest ${
                    dark ? "text-on-dark-muted" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={dark ? "text-white font-medium" : "text-ink font-medium"}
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
