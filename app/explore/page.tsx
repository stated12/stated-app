"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import Image from "next/image";
import CommitmentFeed from "@/components/CommitmentFeed";
import SiteHeader from "@/components/SiteHeader";
import { LATEST_PRINCIPLES } from "@/lib/principles/latest";

type Profile = {
  id: string;
  username: string;
  display_name: string | null;
  avatar_url: string | null;
};

type Company = {
  id: string;
  username: string;
  name: string | null;
  logo_url: string | null;
};

export default function ExplorePage() {

  const supabase = createClient();

  const [people, setPeople] = useState<Profile[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExplore();
  }, []);

  async function loadExplore() {

    try {

      /* FEATURED PEOPLE */

      const { data: peopleData } = await supabase
        .from("profiles")
        .select("id, username, display_name, avatar_url")
        .order("created_at", { ascending: false })
        .limit(4);

      /* FEATURED COMPANIES */

      const { data: companyData } = await supabase
        .from("companies")
        .select("id, username, name, logo_url")
        .order("created_at", { ascending: false })
        .limit(4);

      if (peopleData) setPeople(peopleData);
      if (companyData) setCompanies(companyData);

    } catch (error) {

      console.error("Explore load error:", error);

    }

    setLoading(false);
  }

  function personAvatar(profile: Profile) {

    if (profile?.avatar_url) return profile.avatar_url;

    return `https://ui-avatars.com/api/?name=${encodeURIComponent(
      profile?.display_name || profile?.username || "User"
    )}&background=2563eb&color=fff`;

  }

  function companyAvatar(company: Company) {

    if (company?.logo_url) return company.logo_url;

    return `https://ui-avatars.com/api/?name=${encodeURIComponent(
      company?.name || company?.username || "Company"
    )}&background=2563eb&color=fff`;

  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="h-6 w-40 bg-gray-200 rounded animate-pulse"></div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-white p-4 rounded-xl shadow animate-pulse h-24"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const chips = [
    { href: "#commitments", label: "Commitments" },
    { href: "#principles", label: "Principles" },
    { href: "#people", label: "People" },
    { href: "#companies", label: "Companies" },
    { href: "/challenges", label: "Challenges" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader active="/explore" />

      <section className="border-b border-gray-200" style={{ background: "linear-gradient(180deg,#eef5ff 0%,#f9fafb 100%)" }}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">Explore Stated</h1>
          <p className="mt-3 max-w-2xl text-gray-600">Public commitments, the people keeping them, and the principles they stand for. Free to browse, no signup needed.</p>
          <form action="/search" method="GET" className="mt-6 flex max-w-xl overflow-hidden rounded-xl border border-gray-300 bg-white shadow-sm">
            <input type="text" name="q" placeholder="Search commitments, people, companies..." className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none" />
            <button type="submit" className="shrink-0 bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700">Search</button>
          </form>
          <div className="mt-5 flex flex-wrap gap-2">
            {chips.map((c) => (
              <a key={c.label} href={c.href} className="rounded-full border border-gray-200 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 hover:border-blue-300 hover:text-blue-700">{c.label}</a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-10">

        <section id="commitments" className="scroll-mt-20">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-xl font-semibold">Latest commitments</h2>
            <Link href="/search" className="text-sm text-blue-600 hover:underline">Search all →</Link>
          </div>
          <CommitmentFeed endpoint="/api/feed" showFilters={false} />
        </section>

        <section id="principles" className="scroll-mt-20">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-semibold">Stated Principles</h2>
              <p className="text-sm text-gray-500">Fifty people, fifty perspectives, fifty principles, in their own words.</p>
            </div>
            <Link href="/principles" className="text-sm text-blue-600 hover:underline">All features →</Link>
          </div>
          <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {LATEST_PRINCIPLES.slice(0, 4).map((p) => (
              <Link key={p.slug} href={`/principles/${p.slug}`} className="w-64 shrink-0 snap-start overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md sm:w-auto">
                <div className="flex justify-center bg-gradient-to-b from-stone-50 to-white pt-6">
                  <div className="h-32 w-32 overflow-hidden rounded-full ring-4 ring-white shadow-md">
                    <Image src={p.photo} alt={p.name} width={256} height={256} className="h-32 w-32 object-cover" />
                  </div>
                </div>
                <div className="p-4 text-center">
                  <p className="font-semibold leading-snug">{p.name}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-gray-500">{p.role}</p>
                  <p className="mt-2 line-clamp-3 text-sm italic text-gray-700">&ldquo;{p.tagline}&rdquo;</p>
                  <p className="mt-3 text-xs text-gray-400">{p.principleCount} principles · {p.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="people" className="scroll-mt-20">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-xl font-semibold">New people</h2>
            <Link href="/explore/people" className="text-sm text-blue-600 hover:underline">View all →</Link>
          </div>
          {people.length === 0 ? (
            <p className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-sm text-gray-500">No public profiles yet. <Link href="/signup" className="text-blue-600 underline">Be the first</Link>.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {people.map((person) => (
                <Link key={person.id} href={`/u/${person.username}`} className="rounded-xl border border-gray-200 bg-white p-4 text-center transition hover:shadow-md">
                  <img src={personAvatar(person)} alt={person.display_name || person.username} className="mx-auto mb-2 h-14 w-14 rounded-full object-cover" />
                  <div className="truncate font-medium">{person.display_name || person.username}</div>
                  <div className="truncate text-sm text-gray-500">@{person.username}</div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section id="companies" className="scroll-mt-20">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-xl font-semibold">New companies</h2>
            <Link href="/explore/companies" className="text-sm text-blue-600 hover:underline">View all →</Link>
          </div>
          {companies.length === 0 ? (
            <p className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-sm text-gray-500">No companies listed yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {companies.map((company) => (
                <Link key={company.id} href={`/c/${company.username}`} className="rounded-xl border border-gray-200 bg-white p-4 text-center transition hover:shadow-md">
                  <img src={companyAvatar(company)} alt={company.name || company.username} className="mx-auto mb-2 h-14 w-14 rounded-full object-cover" />
                  <div className="truncate font-medium">{company.name || company.username}</div>
                  <div className="truncate text-sm text-gray-500">@{company.username}</div>
                </Link>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
