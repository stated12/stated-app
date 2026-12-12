import Link from "next/link";
import Image from "next/image";
import CommitmentFeed from "@/components/CommitmentFeed";
import { LATEST_PRINCIPLES } from "@/lib/principles/latest";
import { allBooks } from "@/app/books/data";

const STEPS = [
  { n: "01", t: "Commit", d: "Post what you are going to do, publicly. Your word, your name, your timestamp." },
  { n: "02", t: "Track", d: "Log progress as you move, so people see the journey and not only the destination." },
  { n: "03", t: "Prove", d: "Attach real proof: a link, a screenshot or a video. Outcomes, not good intentions." },
  { n: "04", t: "Complete", d: "Finish strong. Your credibility score rises and your public record grows." },
];

const CHALLENGES = [
  { t: "Hiring Challenge", d: "Post a real task and receive actual work as applications. Hire the best executor, not the best CV writer." },
  { t: "Cofounder Hunt", d: "See who actually builds with you before you commit. Find the right partner with proof." },
  { t: "Partner Hunt", d: "Find integration partners, resellers or allies. Judge real intent through a proposal, not a pitch." },
];

const WHY = [
  { t: "Your word, on record", d: "Public, timestamped and tied to your name. Social pressure that actually works." },
  { t: "Credibility compounds", d: "Every commitment kept raises your reputation. Over time your profile becomes the most credible thing about you." },
  { t: "Work filters everything", d: "Challenges replace resumes and cold pitches with real work submitted as proof." },
  { t: "Free to browse, forever", d: "No signup is needed to view any commitment or challenge. An open record, not a walled garden." },
  { t: "For everyone", d: "Individuals, companies, founders, NGOs, government initiatives and institutions." },
  { t: "Built in India", d: "Made for the Indian execution mindset and priced for Indian companies." },
];

export default function Home() {
  const featured = LATEST_PRINCIPLES[0];
  const principles = LATEST_PRINCIPLES.slice(0, 4);
  const books = allBooks.slice(0, 4);

  return (
    <div className="bg-[#fbf8f3] text-[#1a1812]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e8e2d6]" style={{ background: "radial-gradient(1200px 500px at 85% -10%, #f6e8c8 0%, transparent 60%), linear-gradient(180deg,#f6f0e3 0%,#fbf8f3 100%)" }}>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6cebd] bg-white/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#124338]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c47a12]" /> Public accountability, built in India
            </p>
            <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Say it publicly.<br />
              <span className="italic text-[#124338]">Do it publicly.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#5c5547]">
              Post commitments. Run hiring and partner challenges. Build a record of follow-through that people can see and trust, whether you are an individual, a founder, a company or an NGO.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup" className="rounded-full bg-[#124338] px-7 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-[#124338]/20 hover:bg-[#0d322a]">Start free. 5 commitments included</Link>
              <Link href="/challenges" className="rounded-full border border-[#1a1812]/20 bg-white/70 px-7 py-3.5 text-center text-sm font-semibold text-[#1a1812] hover:bg-white">Browse challenges</Link>
            </div>
            <form action="/search" method="GET" className="mt-6 flex max-w-lg overflow-hidden rounded-full border border-[#d6cebd] bg-white shadow-sm">
              <input type="text" name="q" placeholder="Search commitments, people, companies" className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm outline-none" aria-label="Search" />
              <button type="submit" className="shrink-0 bg-[#1a1812] px-6 text-sm font-semibold text-white hover:bg-[#2b2822]">Search</button>
            </form>
          </div>

          {featured && (
            <Link href={`/principles/${featured.slug}`} className="group relative block rounded-3xl border border-[#e8e2d6] bg-white p-7 shadow-xl shadow-[#124338]/10 transition hover:-translate-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a5640c]">Stated Principles · latest</p>
              <div className="mt-5 flex items-center gap-4">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-[#f6e8c8]">
                  <Image src={featured.photo} alt={featured.name} width={192} height={192} className="h-24 w-24 object-cover" priority />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold leading-tight">{featured.name}</p>
                  <p className="mt-1 text-sm text-[#7a7263]">{featured.role}</p>
                </div>
              </div>
              <p className="mt-6 font-display text-xl italic leading-snug text-[#2b2822]">&ldquo;{featured.tagline}&rdquo;</p>
              <p className="mt-6 text-sm font-semibold text-[#124338] group-hover:underline">Read {featured.principleCount} principles →</p>
            </Link>
          )}
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a5640c]">Stated Principles</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">What remarkable people stand for</h2>
            <p className="mt-2 max-w-xl text-[#7a7263]">Fifty people, fifty perspectives, fifty principles. Stated publicly, in their own words.</p>
          </div>
          <Link href="/principles" className="text-sm font-semibold text-[#124338] hover:underline">All features →</Link>
        </div>
        <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {principles.map((p) => (
            <Link key={p.slug} href={`/principles/${p.slug}`} className="w-64 shrink-0 snap-start rounded-2xl border border-[#e8e2d6] bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-lg sm:w-auto">
              <div className="mx-auto h-28 w-28 overflow-hidden rounded-full ring-4 ring-[#f3efe8]">
                <Image src={p.photo} alt={p.name} width={224} height={224} className="h-28 w-28 object-cover" />
              </div>
              <p className="mt-4 font-display text-lg font-bold leading-snug">{p.name}</p>
              <p className="mt-1 line-clamp-2 text-xs text-[#7a7263]">{p.role}</p>
              <p className="mt-3 line-clamp-3 text-sm italic text-[#433e33]">&ldquo;{p.tagline}&rdquo;</p>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#0d322a] px-4 py-16 text-white sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f4d27a]">How it works</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Four steps. A public record. Forever.</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="font-display text-4xl font-bold text-[#f4d27a]/80">{s.n}</p>
                <p className="mt-3 text-lg font-semibold">{s.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHALLENGES */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a5640c]">Stated Challenges</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Hire. Partner. Build. Based on work, not words.</h2>
          </div>
          <Link href="/challenges" className="text-sm font-semibold text-[#124338] hover:underline">All challenge types →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {CHALLENGES.map((c) => (
            <Link key={c.t} href="/challenges" className="rounded-2xl border border-[#e8e2d6] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <p className="font-display text-xl font-bold">{c.t}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#5c5547]">{c.d}</p>
              <p className="mt-5 text-sm font-semibold text-[#124338]">Browse open challenges →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* LIVE COMMITMENTS */}
      <section className="border-y border-[#e8e2d6] bg-white px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a5640c]">On record, right now</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Commitments from people and companies</h2>
          <p className="mt-2 text-[#7a7263]">Public. Timestamped. Cheerable.</p>
        </div>
        <div className="mt-8">
          <CommitmentFeed endpoint="/api/feed?limit=6" showFilters={false} limit={6} />
        </div>
        <div className="mt-8 text-center">
          <Link href="/explore" className="inline-block rounded-full bg-[#124338] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0d322a]">Explore all commitments</Link>
        </div>
      </section>

      {/* BOOKS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a5640c]">Stated Bookshelf</p>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Books by those who served the republic</h2>
          </div>
          <Link href="/books" className="text-sm font-semibold text-[#124338] hover:underline">Visit the bookshelf →</Link>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {books.map((b) => (
            <Link key={b.slug} href={`/books/${b.slug}`} className="group">
              <div className="overflow-hidden rounded-md shadow-md transition group-hover:-translate-y-1 group-hover:shadow-xl">
                <Image src={b.cover} alt={b.title} width={b.w} height={b.h} className="h-auto w-full" />
              </div>
              <p className="mt-3 text-sm font-semibold leading-snug">{b.title}</p>
              <p className="text-xs text-[#7a7263]">{b.author}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* BUSINESS SERIES */}
      <section className="bg-[#f3efe8] px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a5640c]">Stated Business Series</p>
            <h2 className="mt-2 font-display text-3xl font-bold">Business is built on decisions. Learn from the people who make them.</h2>
            <p className="mt-3 text-[#5c5547]">Real conversations with entrepreneurs, founders, business leaders and investors about the decisions and lessons behind building businesses.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/business" className="rounded-full bg-[#1a1812] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2b2822]">Explore the Business Series</Link>
            </div>
          </div>
          <ul className="space-y-2 rounded-2xl border border-[#e8e2d6] bg-white p-6 text-sm text-[#433e33]">
            {["Entrepreneurship and founder journeys", "Leadership and decision-making", "Innovation and emerging technologies", "Strategy, growth and investment", "Culture, ethics and business impact"].map((x) => (
              <li key={x} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c47a12]" />{x}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Most platforms reward performance.<br /><span className="italic text-[#124338]">We reward follow-through.</span></h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.t} className="rounded-2xl border border-[#e8e2d6] bg-white p-6">
              <p className="font-display text-lg font-bold">{w.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#5c5547]">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-4xl rounded-3xl bg-[#124338] px-6 py-14 text-center text-white sm:px-12">
          <h2 className="font-display text-3xl font-bold sm:text-5xl">Put your word on the <span className="italic text-[#f4d27a]">line.</span></h2>
          <p className="mx-auto mt-4 max-w-lg text-white/75">Say it where it counts. Start free and post your first commitment in under two minutes.</p>
          <Link href="/signup" className="mt-8 inline-block rounded-full bg-[#f4d27a] px-8 py-3.5 text-sm font-semibold text-[#0d322a] hover:bg-[#f8dc92]">Start free, no credit card</Link>
        </div>
      </section>
    </div>
  );
}
