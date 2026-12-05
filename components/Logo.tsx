import { Mark } from "./ui";

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-3">
      <Mark className="h-11 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="font-logo text-2xl font-bold tracking-[-0.03em]">
          <span className="text-accent">Blue</span>Think
        </span>
        <span className="mt-1.5 text-[10px] uppercase tracking-[0.26em] text-muted">The Art of Limitless</span>
      </span>
    </span>
  );
}
