"use client";
import { useState } from "react";
import Link from "next/link";

const LINKS = [
  { href: "/explore", label: "Explore" },
  { href: "/challenges", label: "Challenges" },
  { href: "/principles", label: "Principles" },
  { href: "/books", label: "Books" },
  { href: "/business", label: "Business" },
];

export default function SiteHeader({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);
  const cls = (h: string) =>
    `text-sm font-medium px-4 py-2 rounded-lg transition-all ${active === h ? "bg-blue-50 text-blue-700" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`;
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">✓</div>
          <span className="font-display text-xl font-bold tracking-tight text-gray-900">stated</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => <Link key={l.href} href={l.href} className={cls(l.href)}>{l.label}</Link>)}
          <Link href="/login" className={cls("/login")}>Login</Link>
          <Link href="/signup" className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">Sign up</Link>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <Link href="/signup" className="whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Sign up</Link>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="-mr-1 p-2 text-gray-700">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d={open ? "M6 6l12 12M6 18L18 6" : "M3 6h18M3 12h18M3 18h18"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="flex flex-col gap-1 border-t border-gray-100 bg-white px-4 py-3 shadow-lg md:hidden">
          {LINKS.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100">{l.label}</Link>)}
          <Link href="/login" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100">Login</Link>
        </div>
      )}
    </header>
  );
}
