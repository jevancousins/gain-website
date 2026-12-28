"use client";

import { usePathname } from "next/navigation";

// Paid-traffic landing pages carry their own slim header and a link-free
// footer, so the main site nav and footer are suppressed on them.
const LANDING_PREFIXES = ["/6-week", "/new-year"];

export function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (LANDING_PREFIXES.some((p) => pathname === p || pathname?.startsWith(`${p}/`))) return null;
  return <>{children}</>;
}
