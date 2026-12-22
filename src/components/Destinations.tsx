import { DESTINATIONS } from "@/lib/site";

/** Destinations grouped by state, as short lists instead of one long paragraph. */
export function Destinations({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid gap-x-10 ${className}`}>
      {DESTINATIONS.map((group) => (
        <div key={group.state} className="grid grid-cols-[7.25rem_minmax(0,1fr)] gap-x-3 border-t border-(--line) py-3.5 sm:grid-cols-[10rem_minmax(0,1fr)]">
          <dt className="font-display text-[1.125rem] font-semibold tracking-[-0.02em]">{group.state}</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-2 gap-y-2">
              {group.places.map((place) => (
                <li key={place} className="rounded-full border border-(--line) px-2.5 py-0.5 text-base whitespace-nowrap">{place}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
