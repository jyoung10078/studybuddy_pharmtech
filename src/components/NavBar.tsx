"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
  const path = usePathname();
  return (
    <nav className="shell mast">
      <Link href="/" className="brand">
        <svg width="31" height="31" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
          {[0, 6, 12].map(x => <rect key={x} x={4+x} y="5" width="12" height="22" rx="6" transform="rotate(30 16 16)" />)}
        </svg>
        Study Buddy
      </Link>
      {path === "/study" ? <span>PTCB exam prep</span> : (
        <Link href="/study" className="back">
          {path === "/" ? "Study library →" : "← Study library"}
        </Link>
      )}
    </nav>
  );
}
