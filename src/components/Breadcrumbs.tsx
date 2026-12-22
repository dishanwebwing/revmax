import Link from "next/link";

/** Phones leave out the current page, because its heading follows straight after. */
export function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.9375rem]">
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((item) => (
          <li key={item.name} className={`flex items-center gap-x-2 not-first:before:opacity-60 not-first:before:content-['/'] ${item.path ? "" : "max-sm:hidden"}`}>
            {item.path ? (
              <Link href={item.path} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{item.name}</Link>
            ) : (
              <span aria-current="page" className="inline-flex min-h-11 items-center opacity-80">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
