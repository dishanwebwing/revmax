export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M2 38V29a5 5 0 0 1 10 0v9H9v-9a2 2 0 0 0-4 0v9Z" fill="#82AD28" />
      <path d="M11 38V21a7 7 0 0 1 14 0v17h-4V21a3 3 0 0 0-6 0v17Z" fill="#A3D733" />
      <path d="M22 38V11a8 8 0 0 1 16 0v27h-5V11a3 3 0 0 0-6 0v27Z" fill="#C1FF3E" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.6rem] font-semibold tracking-[-0.05em] text-white">
          Rev<span className="text-lime">Max</span>{" "}
        </span>
        <span className="mt-1 whitespace-nowrap font-display text-[0.6875rem] font-medium tracking-[0.01em] text-[#b3c2c2]">
          Hospitality Advisors
        </span>
      </span>
    </span>
  );
}
