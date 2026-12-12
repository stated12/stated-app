"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const LINKS = [
  { href: "/explore", label: "Explore" },
  { href: "/challenges", label: "Challenges" },
  { href: "/principles", label: "Principles" },
  { href: "/books", label: "Books" },
  { href: "/business", label: "Business" },
];

// Pages that have their own full-screen layout and no site header.
const HIDE = ["/login", "/signup", "/forgot-password", "/reset-password", "/dashboard", "/admin", "/onboarding", "/auth", "/logout"];

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    let alive = true;
    try {
      const supabase = createClient();
      supabase.auth.getUser().then(({ data }) => { if (alive) setSignedIn(!!data?.user); }).catch(() => {});
    } catch { /* signed-out view is fine */ }
    return () => { alive = false; };
  }, [pathname]);

  if (HIDE.some((h) => pathname === h || pathname.startsWith(h + "/"))) return null;

  const isActive = (h: string) => pathname === h || pathname.startsWith(h + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-[#e8e2d6] bg-[#fbf8f3]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Stated home">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#124338] font-display text-lg font-bold text-[#f4d27a]">S</span>
          <span className="font-display text-2xl font-bold tracking-tight text-[#1a1812]">stated</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${isActive(l.href) ? "text-[#124338]" : "text-[#5c5547] hover:text-[#1a1812]"}`}
            >
              {l.label}
              {isActive(l.href) && <span className="absolute inset-x-3.5 -bottom-[17px] h-0.5 bg-[#c47a12]" />}
            </Link>
          ))}
          <span className="mx-2 h-5 w-px bg-[#e8e2d6]" />
          {signedIn ? (
            <Link href="/dashboard" className="rounded-full bg-[#124338] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0d322a]">My dashboard</Link>
          ) : (
            <>
              <Link href="/login" className="px-3.5 py-2 text-sm font-medium text-[#5c5547] hover:text-[#1a1812]">Log in</Link>
              <Link href="/signup" className="rounded-full bg-[#124338] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0d322a]">Start free</Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link href={signedIn ? "/dashboard" : "/signup"} className="whitespace-nowrap rounded-full bg-[#124338] px-4 py-2 text-sm font-semibold text-white">
            {signedIn ? "Dashboard" : "Start free"}
          </Link>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="-mr-2 p-2 text-[#1a1812]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d={open ? "M6 6l12 12M6 18L18 6" : "M3 7h18M3 12h18M3 17h18"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#e8e2d6] bg-[#fbf8f3] px-4 pb-4 pt-2 shadow-lg md:hidden" aria-label="Mobile">
          <Link href="/" className="block rounded-lg px-3 py-3 text-base font-semibold text-[#124338]">Home</Link>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`block rounded-lg px-3 py-3 text-base font-medium ${isActive(l.href) ? "bg-[#eef7f3] text-[#124338]" : "text-[#2b2822]"}`}>{l.label}</Link>
          ))}
          {!signedIn && <Link href="/login" className="block rounded-lg px-3 py-3 text-base font-medium text-[#2b2822]">Log in</Link>}
        </nav>
      )}
    </header>
  );
}
