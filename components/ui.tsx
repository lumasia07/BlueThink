import { asset } from "@/lib/asset";

/** Shared Tailwind class recipes. */
export const panel = "relative rounded-[28px] bg-panel p-6 sm:p-10 lg:p-14 transition-colors";
export const card = "relative rounded-3xl bg-card p-6 transition-colors";
export const display =
  "font-normal tracking-[-0.035em] leading-[1.04] text-[clamp(2.1rem,4.6vw,3.9rem)] text-balance";
export const pillBtn =
  "inline-flex items-center gap-2 rounded-full border border-ink/80 px-5 py-2.5 text-sm transition hover:bg-ink hover:text-panel";
export const iconBtn =
  "relative grid size-10 place-items-center rounded-full bg-card text-ink transition hover:bg-line";

/** Small grey label above headings, e.g. "Who we are". */
export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`reveal mb-5 text-[13px] text-muted ${className}`}>{children}</p>;
}

/** "01   Tag" row used on cards. */
export function NumRow({ n, tag }: { n: string; tag?: string }) {
  return (
    <span className="flex items-baseline gap-3">
      <span className="text-[22px] leading-none text-ink">{n}</span>
      {tag && <span className="text-xs text-muted">{tag}</span>}
    </span>
  );
}

/** Rounded pill standing in for an "o" inside display headings. */
export function O() {
  return (
    <span
      aria-hidden="true"
      className="mx-[0.03em] inline-block h-[0.6em] w-[1.25em] rounded-full border-[0.08em] border-current align-[-0.02em]"
    />
  );
}

/** Logo mark that swaps colour with the theme. */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <>
      <img src={asset("/brand/mark-light.png")} alt="" className={`dark:hidden ${className}`} />
      <img src={asset("/brand/mark-dark.png")} alt="" className={`hidden dark:block ${className}`} />
    </>
  );
}
