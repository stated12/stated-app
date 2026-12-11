import Image from "next/image";
import Link from "next/link";
import type { Feature, Seg } from "@/lib/principles/types";
import ReadingProgress from "./ReadingProgress";
import CopyLink from "./CopyLink";

function seg(s: Seg, i: number) {
  if (typeof s === "string") return <span key={i}>{s}</span>;
  if ("b" in s) return <strong key={i} className="font-semibold text-neutral-900">{s.b}</strong>;
  return <em key={i}>{s.i}</em>;
}

export default function FeaturePage({ f }: { f: Feature }) {
  const url = `https://app.stated.in/principles/${f.slug}`;
  const total = f.principles.length;
  return (
    <main className="min-h-screen bg-[#fbfaf7] text-neutral-900">
      <ReadingProgress />

      {!f.approved && (
        <div className="bg-amber-100 px-4 py-2 text-center text-xs font-medium text-amber-900">
          Preview only. This feature is awaiting {f.shortName}&apos;s approval and is not listed or indexed.
        </div>
      )}

      <nav className="mx-auto max-w-3xl px-6 pt-8 text-sm text-neutral-500">
        <Link href="/" className="hover:text-neutral-900">Home</Link> /{" "}
        <Link href="/principles" className="hover:text-neutral-900">Stated Principles</Link> / {f.name}
      </nav>

      <header className="mx-auto max-w-3xl px-6 pt-8 text-center">
        <div className="mx-auto mb-6 h-44 w-44 overflow-hidden rounded-full ring-4 ring-white shadow-md">
          <Image src={f.portrait} alt={f.portraitAlt} width={800} height={800} className="h-44 w-44 object-cover" priority />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Stated Principles · Issue {f.issue}</p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight md:text-6xl">{f.name}</h1>
        <p className="mt-3 text-lg font-medium text-neutral-800">{f.headline}</p>
        <p className="mt-2 text-sm text-neutral-500">{f.roleLine}</p>
        <blockquote className="mx-auto mt-8 max-w-xl font-serif text-xl italic leading-relaxed text-neutral-700">
          &ldquo;{f.heroQuote}&rdquo;
        </blockquote>
      </header>

      <section className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-6 border-y border-neutral-200 px-6 py-6 text-sm sm:grid-cols-4">
        <div><p className="text-neutral-400">Format</p><p className="font-medium">In her own words</p></div>
        <div><p className="text-neutral-400">Read time</p><p className="font-medium">{f.readTime} minutes</p></div>
        <div><p className="text-neutral-400">Principles</p><p className="font-medium">{total} stated</p></div>
        <div><p className="text-neutral-400">Published</p><p className="font-medium">{f.date}</p></div>
      </section>

      <div className="mx-auto flex max-w-3xl flex-wrap gap-2 px-6 py-6 text-xs">
        {f.tags.map((t) => (
          <span key={t} className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-neutral-600">{t}</span>
        ))}
      </div>

      <section className="mx-auto max-w-3xl px-6 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">About</p>
        {f.about.map((p, i) => (
          <p key={i} className="mt-4 leading-relaxed text-neutral-700">{p}</p>
        ))}
        <dl className="mt-8 grid gap-3 sm:grid-cols-2">
          {f.facts.map((x) => (
            <div key={x.label} className="rounded-md border border-neutral-200 bg-white px-4 py-3">
              <dt className="text-xs uppercase tracking-wide text-neutral-400">{x.label}</dt>
              <dd className="mt-1 font-semibold text-neutral-900">{x.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-6">
        <details className="rounded-md border border-neutral-200 bg-white px-4 py-3">
          <summary className="cursor-pointer py-1 text-sm font-semibold">Jump to a principle ({total})</summary>
          <ol className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
            {f.principles.map((p) => (
              <li key={p.number}>
                <a href={`#p${p.number}`} className="block rounded px-2 py-1 text-neutral-700 hover:bg-neutral-100">
                  <span className="text-neutral-400">{p.number}</span> {p.title}
                </a>
              </li>
            ))}
          </ol>
        </details>
      </section>

      <section id="principles" className="mx-auto max-w-3xl px-6 py-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">{total} principles · Stated by {f.name}</p>
        <h2 className="mt-3 font-serif text-3xl">What she stands for, in her own words.</h2>
        <p className="mt-3 text-sm text-neutral-500">
          Quoted passages are her exact words. &ldquo;What this means&rdquo;, &ldquo;Why it matters&rdquo; and &ldquo;Reflect on this&rdquo; are Stated&apos;s editorial notes.
        </p>

        <div className="mt-12 space-y-20">
          {f.principles.map((p, idx) => (
            <div key={p.number}>
              <article id={`p${p.number}`} className="scroll-mt-8 border-t border-neutral-200 pt-10">
                <p className="text-sm text-neutral-400">{p.number} of {total} · {p.topic}</p>
                <h3 className="mt-2 font-serif text-2xl md:text-3xl">{p.title}</h3>
                <p className="mt-4 text-sm italic leading-relaxed text-neutral-500">
                  <span className="font-semibold not-italic text-neutral-600">The question we asked: </span>{p.question}
                </p>
                <blockquote className="mt-5 space-y-4 border-l-2 border-emerald-600/60 pl-5 text-neutral-800">
                  {p.quote.map((para, i) => (
                    <p key={i} className="leading-relaxed">{typeof para === "string" ? para : para.map(seg)}</p>
                  ))}
                </blockquote>
                <p className="mt-3 text-sm text-neutral-500">— {f.name}, stated directly</p>

                <div className="mt-8 space-y-6 rounded-md bg-white p-5 ring-1 ring-neutral-200">
                  <div><p className="text-sm font-semibold">What this means</p><p className="mt-1 leading-relaxed text-neutral-700">{p.whatThisMeans}</p></div>
                  <div><p className="text-sm font-semibold">Why it matters</p><p className="mt-1 leading-relaxed text-neutral-700">{p.whyItMatters}</p></div>
                  <div><p className="text-sm font-semibold">Reflect on this</p><p className="mt-1 leading-relaxed text-neutral-700">{p.reflect}</p></div>
                </div>

                <Link href="/signup" className="mt-8 inline-block rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium hover:border-neutral-900">
                  Create a Commitment inspired by this
                </Link>
              </article>

              {f.pullQuotes.filter((q) => q.afterIndex === idx).map((q) => (
                <div key={q.text} className="mt-20 border-t border-neutral-200 pt-16 text-center">
                  <p className="font-serif text-3xl leading-snug">&ldquo;<em>{q.text}</em>&rdquo;</p>
                  <p className="mt-4 text-sm text-neutral-500">{q.cite}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="font-serif text-3xl leading-snug">&ldquo;<em>{f.closingQuote.text}</em>&rdquo;</p>
        <p className="mt-4 text-sm text-neutral-500">{f.closingQuote.cite}</p>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-14">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Key takeaways</p>
        <h2 className="mt-3 font-serif text-3xl">{f.takeaways.length} ideas worth carrying forward</h2>
        <ol className="mt-8 space-y-6">
          {f.takeaways.map((t, i) => (
            <li key={i} className="flex gap-4">
              <span className="font-serif text-lg text-neutral-400">{i + 1}</span>
              <p className="leading-relaxed text-neutral-700"><span className="font-semibold text-neutral-900">{t.title}</span> {t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-10">
        <h3 className="font-serif text-xl">Which principle resonates with you?</h3>
        <p className="mt-2 text-neutral-700">Post a commitment inspired by {f.name}&apos;s principles. State it publicly, and make it real.</p>
        <Link href="/signup" className="mt-5 inline-block rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">Create a Commitment</Link>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16 pt-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">Share this feature</p>
        <div className="mt-3 flex flex-wrap gap-5 text-sm">
          <a className="underline" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>LinkedIn</a>
          <a className="underline" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(f.heroQuote)}`}>Twitter / X</a>
          <a className="underline" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${f.heroQuote} ${url}`)}`}>WhatsApp</a>
          <CopyLink url={url} />
        </div>
        <p className="mt-4 text-sm text-neutral-500">{f.readTime} min read · {total} principles</p>
        <Link href="/principles" className="mt-4 inline-block text-sm underline">All Stated Principles features</Link>
      </section>
    </main>
  );
}
