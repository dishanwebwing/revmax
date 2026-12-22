import { ArrowUpRight } from "lucide-react";

export function Arrow() {
  return (
    <span className="arrow" aria-hidden="true">
      <ArrowUpRight strokeWidth={2} />
      <ArrowUpRight strokeWidth={2} />
    </span>
  );
}
