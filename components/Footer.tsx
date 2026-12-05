import Link from "next/link";
import Logo from "./Logo";
import { panel } from "./ui";
import { services } from "@/lib/content";

export default function Footer() {
  const cols = [
    {
      title: "Explore",
      links: [
        ["/about/", "About"],
        ["/work/", "Work"],
        ["/approach/", "Approach"],
        ["/industries/", "Industries"],
      ],
    },
    { title: "Expertise", links: services.map((s) => [`/expertise/#${s.id}`, s.title]) },
    {
      title: "Connect",
      links: [
        ["/contact/", "Start a project"],
        ["/contact/#inquiry", "Send a brief"],
      ],
    },
  ];

  return (
    <footer className={`${panel} mt-3 overflow-hidden sm:mt-5`}>
      <div className="flex flex-col justify-between gap-8 border-b border-line pb-10 sm:flex-row sm:items-center">
        <Link href="/" aria-label="BlueThink home">
          <Logo />
        </Link>
        <p className="text-2xl leading-tight tracking-[-0.02em] sm:text-right">
          Ideas without boundaries.
          <br />
          <span className="text-muted">Stories without limits.</span>
        </p>
      </div>
      <div className="grid gap-8 py-10 sm:grid-cols-3">
        {cols.map((col) => (
          <div key={col.title} className="flex flex-col gap-2.5 text-sm">
            <p className="mb-1 text-[13px] text-muted">{col.title}</p>
            {col.links.map(([href, label]) => (
              <Link key={href} href={href} className="w-fit text-ink/80 transition hover:translate-x-1 hover:text-ink">
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <p
        aria-hidden="true"
        className="pointer-events-none select-none whitespace-nowrap text-center font-logo text-[clamp(4rem,17vw,15rem)] font-bold leading-[0.8] tracking-[-0.05em] text-ink/[0.05]"
      >
        BlueThink
      </p>
      <div className="flex flex-col justify-between gap-2 border-t border-line pt-6 text-[13px] text-muted sm:flex-row">
        <span>© {new Date().getFullYear()} BlueThink. All rights reserved.</span>
        <span>The Art of Limitless</span>
      </div>
    </footer>
  );
}
