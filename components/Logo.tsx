import { asset } from "@/lib/asset";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="logo">
      <span className="logo-mark" aria-hidden="true">
        <img className="only-light" src={asset("/brand/mark-light.png")} alt="" width={40} height={38} />
        <img className="only-dark" src={asset("/brand/mark-dark.png")} alt="" width={40} height={38} />
      </span>
      <span className="logo-type">
        <span className="logo-word">
          <span className="blue">Blue</span>Think
        </span>
        {!compact && <span className="logo-tag">The Art of Limitless</span>}
      </span>
    </span>
  );
}
