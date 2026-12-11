import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BHAVANA } from "@/lib/principles/bhavana-angadi";

export const metadata: Metadata = {
  title: "Stated Principles -- What Remarkable People Stand For",
  description:
    "A living archive of principles, beliefs, and lessons from founders, investors, policymakers, creators, and leaders -- stated publicly, in their own words. Fifty people, fifty journeys, one free book of human wisdom.",
  metadataBase: new URL("https://app.stated.in"),
  openGraph: {
    title: "Stated Principles -- What Remarkable People Stand For",
    description:
      "Fifty people, fifty journeys, one free book of human wisdom -- stated publicly, in their own words.",
    url: "https://app.stated.in/principles",
    siteName: "Stated",
    images: [{ url: "/patel-portrait.jpg", width: 750, height: 750, alt: "Stated Principles" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stated Principles",
    description: "Fifty people, fifty journeys, one free book of human wisdom.",
    images: ["/patel-portrait.jpg"],
  },
  alternates: { canonical: "https://app.stated.in/principles" },
};

// ── DATA ──────────────────────────────────────────────────────────────────────
// Ordered latest first -- newest issue always leads.
const published = [
  // Shown only after the featured person has approved the page (see lib/principles/bhavana-angadi.ts).
  ...(BHAVANA.approved
    ? [{
        slug: BHAVANA.slug,
        name: BHAVANA.name,
        role: "Founder, Kraanthi \u00b7 Author, Only Peace \u00b7 Climate Action Advocate",
        issue: BHAVANA.issue,
        date: BHAVANA.date,
        photo: BHAVANA.portrait,
        tagline: "Let\u2019s lead by example, making eco-friendly choices our default.",
        tags: BHAVANA.tags.slice(0, 3),
        readTime: BHAVANA.readTime,
        principleCount: BHAVANA.principles.length,
      }]
    : []),
  {
    slug:     "justice-subodh-shah",
    name:     "Justice Subodh G. Shah",
    role:     "Former Judge, High Court of Gujarat \u00b7 Court Computerisation Pioneer \u00b7 Legal Educator",
    issue:    "028",
    date:     "November 2026",
    photo:    "/subodh-shah-portrait.jpg",
    tagline:  "Justice must be both principled and effective.",
    tags:     ["Judiciary", "Constitutional Values", "Courts & Technology"],
    readTime: 25,
    principleCount: 12,
  },
  {
    slug:     "abhijit-sen",
    name:     "Abhijit Sen",
    role:     "Former CFO, Citi India Subcontinent \u00b7 Board Member \u00b7 Governance Expert \u00b7 Mentor",
    issue:    "027",
    date:     "October 2026",
    photo:    "/abhijit-portrait.jpg",
    tagline:  "Uphold, without any compromise, ethical values and principles.",
    tags:     ["Financial Leadership", "Governance & Risk", "Boards & Mentorship"],
    readTime: 33,
    principleCount: 25,
  },
  {
    slug:     "angelos-tsavdaris",
    name:     "Angelos Tsavdaris",
    role:     "President, Hellenic-Indian Chamber of Commerce and Economy",
    issue:    "026",
    date:     "October 2026",
    photo:    "/tsavdaris-portrait.jpg",
    tagline:  "Honour people\u2019s trust through actions for which you are prepared to take responsibility.",
    tags:     ["Leadership & Trust", "Human Dignity", "International Cooperation"],
    readTime: 16,
    principleCount: 13,
  },
  {
    slug:     "dr-sahdev-singh",
    name:     "Dr. Sahdev Singh",
    role:     "Deputy Secretary, Government of India \u00b7 Ministry of Agriculture & Farmers Welfare",
    issue:    "025",
    date:     "October 2026",
    photo:    "/sahdev-portrait.jpg",
    tagline:  "A public position is a responsibility, not a privilege.",
    tags:     ["Public Service", "Governance & Law", "Agriculture"],
    readTime: 17,
    principleCount: 17,
  },
  {
    slug:     "dr-heera-lal-patel-ias",
    name:     "Dr. Heera Lal Patel, IAS",
    role:     "Secretary, National Integration, Government of Uttar Pradesh \u00b7 Climate Action Leader \u00b7 Author",
    issue:    "024",
    date:     "September 2026",
    photo:    "/patel-portrait.jpg",
    tagline:  "If the problem is with us, so is the solution.",
    tags:     ["People-Centric Governance", "Climate Action", "Grassroots Transformation"],
    readTime: 19,
    principleCount: 21,
  },
  {
    slug:     "umashanker-yadav",
    name:     "Umashanker Yadav",
    role:     "Founder Director, Ahmedabad International Literature Festival (AILF) \u00b7 Entrepreneur \u00b7 Filmmaker \u00b7 Writer",
    issue:    "023",
    date:     "September 2026",
    photo:    "/yadav-portrait.jpg",
    tagline:  "Stories make ideas human.",
    tags:     ["Literature & Culture", "Cinema & Storytelling", "Entrepreneurship with Purpose"],
    readTime: 15,
    principleCount: 17,
  },
  {
    slug:     "prof-ravinder-rena",
    name:     "Prof. Dr. Ravinder Rena",
    role:     "Professor of Economics \u00b7 DUT Business School, Durban University of Technology",
    issue:    "022",
    date:     "September 2026",
    photo:    "/rena-portrait.jpg",
    tagline:  "The true measure of a life is not what we accumulate, but what we give back.",
    tags:     ["Economics & Development", "Higher Education", "Public Policy"],
    readTime: 15,
    principleCount: 16,
  },
  {
    slug:     "barbara-vercruysse",
    name:     "Barbara Vercruysse",
    role:     "Global Kindness Advocate \u00b7 President, PWI Brussels (PWN Global) \u00b7 Author",
    issue:    "021",
    date:     "September 2026",
    photo:    "/barbara-portrait.jpg",
    tagline:  "Kindness and strength were never opposites. They were always the same muscle.",
    tags:     ["Kindness in Leadership", "Psychological Safety", "Author"],
    readTime: 14,
    principleCount: 17,
  },
  {
    slug:     "rajendra-shah",
    name:     "Rajendra Shah",
    role:     "Education Entrepreneur \u00b7 Connector, Mentor & Platform Builder",
    issue:    "020",
    date:     "September 2026",
    photo:    "/shah-portrait.jpg",
    tagline:  "The right people will have the right products and services, and not the reverse.",
    tags:     ["Education", "Mentorship", "Partnerships"],
    readTime: 8,
    principleCount: 16,
  },
  {
    slug:     "adapa-sharath-kumar-ask",
    name:     "Adapa Sharath Kumar (ASK)",
    role:     "Board Advisor & Board Member \u00b7 Entrepreneur \u00b7 Institution Builder",
    issue:    "019",
    date:     "September 2026",
    photo:    "/ask-portrait.jpg",
    tagline:  "Titles are rented. Character is owned.",
    tags:     ["Board Advisory", "Governance", "Institution Building"],
    readTime: 18,
    principleCount: 18,
  },
  {
    slug:     "dr-mariam-shaikh",
    name:     "Dr. Mariam Shaikh",
    role:     "Global 200 Women Power Leaders 2024 \u00b7 Founder & CEO, MS Education Consultants",
    issue:    "018",
    date:     "September 2026",
    photo:    "/mariam-portrait.jpg",
    tagline:  "Success is not only about how far you go. It is also about how many lives become better because you chose to move forward.",
    tags:     ["Education Consulting", "Women's Empowerment", "Mentorship"],
    readTime: 10,
    principleCount: 12,
  },
  {
    slug:     "prof-dr-pramod-kumar-rajput",
    name:     "Prof. Dr. Pramod Kumar Rajput",
    role:     "Former Sr. Vice President, Cadila Pharma Ltd. \u00b7 Director, CliMed Research Solutions",
    issue:    "017",
    date:     "September 2026",
    photo:    "/rajput-portrait.jpg",
    tagline:  "Don't measure your life only by what you achieve, but by what you give.",
    tags:     ["Pharma Leadership", "Mentorship", "Author"],
    readTime: 17,
    principleCount: 21,
  },
  {
    slug:     "air-marshal-anil-khosla",
    name:     "Air Marshal Anil Khosla",
    role:     "Indian Air Force (Retd.) \u00b7 Former Vice Chief of the Air Staff",
    issue:    "016",
    date:     "September 2026",
    photo:    "/khosla-portrait.jpg",
    tagline:  "Self-discipline is doing the right things when nobody is watching.",
    tags:     ["Indian Air Force", "Leadership", "Team Building"],
    readTime: 15,
    principleCount: 9,
  },
  {
    slug:     "sushil-rao-chilkuri",
    name:     "Sushil Rao Chilkuri",
    role:     "38 Years in Journalism \u00b7 Former Editor, Special Reports, The Times of India",
    issue:    "015",
    date:     "September 2026",
    photo:    "/sushilrao-portrait.jpg",
    tagline:  "You are the voice of the people.",
    tags:     ["Journalism", "Media Ethics", "Interviews"],
    readTime: 24,
    principleCount: 20,
  },
  {
    slug:     "dr-jalpan-lala",
    name:     "Dr. (Hon) Jalpan Lala",
    role:     "Global Branding Strategist \u00b7 Founder, BrandBrews \u00b7 VP, HBL Atrium",
    issue:    "014",
    date:     "September 2026",
    photo:    "/jalpan-portrait.jpg",
    tagline:  "Don't spend your life proving you are capable. Spend it building a life that proves it for you.",
    tags:     ["Personal Branding", "Entrepreneurship", "Women in Business"],
    readTime: 18,
    principleCount: 20,
  },
  {
    slug:     "maj-gen-ranjan-mahajan",
    name:     "Maj Gen Ranjan Mahajan",
    role:     "Indian Army (Retd.) \u00b7 Five Tenures in Kashmir \u00b7 Author, Kashmir in the Line of Fire",
    issue:    "013",
    date:     "September 2026",
    photo:    "/mahajan-portrait.jpg",
    tagline:  "Leadership is not primarily about authority. It is about responsibility for people.",
    tags:     ["Leadership", "Kashmir", "Author"],
    readTime: 14,
    principleCount: 10,
  },
  {
    slug:     "anil-swarup",
    name:     "Shri Anil Swarup",
    role:     "Founder Chairman, Nexus of Good \u00b7 Former Secretary, School Education & Coal, Govt. of India",
    issue:    "012",
    date:     "August 2026",
    photo:    "/swarup-portrait.jpg",
    tagline:  "Good can happen because good is happening.",
    tags:     ["Public Service", "Governance Reform", "Nexus of Good"],
    readTime: 8,
    principleCount: 8,
  },
  {
    slug:     "maj-gen-ak-bardalai",
    name:     "Maj Gen (Dr) A.K. Bardalai",
    role:     "Indian Army (Retd.) \u00b7 UN Peace Operations Scholar",
    issue:    "011",
    date:     "August 2026",
    photo:    "/bardalai-portrait.jpg",
    tagline:  "Trust is not given upfront; it is earned through credibility, and credibility comes only with proof.",
    tags:     ["UN Peacekeeping", "Leadership", "Truth"],
    readTime: 14,
    principleCount: 20,
  },
  {
    slug:     "amb-sanjiv-kohli",
    name:     "Amb Sanjiv Kohli",
    role:     "Indian Foreign Service, IFS \u00b7 Former High Commissioner & Ambassador",
    issue:    "010",
    date:     "August 2026",
    photo:    "/kohli-portrait.jpg",
    tagline:  "Leadership is not about possessing authority. It will be tested around how that authority is exercised.",
    tags:     ["Diplomacy", "Leadership", "India"],
    readTime: 9,
    principleCount: 8,
  },
  {
    slug:     "dr-snigdhaa-majumder",
    name:     "Dr. Snigdhaa Majumder",
    role:     "Business Strategy, Customer Experience & Leadership Advisor",
    issue:    "009",
    date:     "August 2026",
    photo:    "/snigdhaa-portrait.jpg",
    tagline:  "Do not abandon yourself while becoming successful.",
    tags:     ["Leadership", "Business Strategy", "Identity"],
    readTime: 20,
    principleCount: 20,
  },
  {
    slug:     "peter-toutain-dorbec",
    name:     "Peter Toutain-Dorbec",
    role:     "Artist \u00b7 Photographer \u00b7 Author \u00b7 Poet \u00b7 Publisher",
    issue:    "008",
    date:     "August 2026",
    photo:    "/peter-portrait.jpg",
    tagline:  "What unites human beings is far greater than what separates us.",
    tags:     ["Photography", "Human Dignity", "120+ Countries"],
    readTime: 28,
    principleCount: 9,
  },
  {
    slug:     "pop-sudhir-aggarwal",
    name:     "PoP Sudhir Aggarwal",
    role:     "CHRO and Director, Digital Transformation, Orbit Techsol India",
    issue:    "007",
    date:     "July 2026",
    photo:    "/sudhir-portrait.jpg",
    tagline:  "One and only one can work upon and build one's own attitude.",
    tags:     ["CHRO", "Digital Transformation", "Attitude"],
    readTime: 10,
    principleCount: 6,
  },
  {
    slug:     "lt-general-shokin-chauhan",
    name:     "Lt General Shokin Chauhan",
    role:     "Indian Army (Retd.) \u00b7 Former Defence Attach\u00e9 to Nepal",
    issue:    "006",
    date:     "July 2026",
    photo:    "/shokin-portrait.jpg",
    tagline:  "Leadership is an act of service before it is an exercise of authority.",
    tags:     ["Leadership", "Integrity", "Service"],
    readTime: 32,
    principleCount: 16,
  },
  {
    slug:     "eric-anthony-jones",
    name:     "Eric Anthony Jones",
    role:     "Founder, The Peacemakers Movement\u2122 \u00b7 Former Attorney & ABA Commissioner",
    issue:    "005",
    date:     "July 2026",
    photo:    "/eric-portrait.jpg",
    tagline:  "Context without accountability becomes excuse. Accountability without context becomes distortion.",
    tags:     ["Identity", "Accountability", "Peacebuilding"],
    readTime: 22,
    principleCount: 5,
  },
  {
    slug:     "deacon-kennedy-sserugo",
    name:     "Deacon Kennedy Sserugo",
    role:     "Founder, Kennedy Development Foundation & Pad Aid Uganda",
    issue:    "004",
    date:     "July 2026",
    photo:    "/kennedy-portrait.jpg",
    tagline:  "Everything spoken of being wrong should be formalized for the masses to learn.",
    tags:     ["Community Builder", "Period Poverty", "Child Protection"],
    readTime: 8,
    principleCount: 6,
  },
  {
    slug:     "col-mandhir-singh",
    name:     "Colonel Mandhir Singh",
    role:     "Indian Army (Retd.) \u00b7 Commando Instructor \u00b7 Independent Director, MDI Gurgaon",
    issue:    "003",
    date:     "July 2026",
    photo:    "/mandhir-portrait.jpg",
    tagline:  "Army was never a career for me. It was a way of life.",
    tags:     ["Leadership", "Patriotism", "Accountability"],
    readTime: 13,
    principleCount: 6,
  },
  {
    slug:     "dr-lenin-raghuvanshi",
    name:     "Dr. Lenin Raghuvanshi",
    role:     "Founder, People's Vigilance Committee on Human Rights (PVCHR) \u00b7 Author",
    issue:    "002",
    date:     "July 2026",
    photo:    "/lenin-portrait.jpg",
    tagline:  "Human dignity is not a reward to be earned -- it is a birthright that must be protected for everyone.",
    tags:     ["Human Rights", "Dignity", "Civil Society"],
    readTime: 7,
    principleCount: 5,
  },
  {
    slug:     "shilpa-s",
    name:     "Shilpa S",
    role:     "CMD, SheRocks India \u00b7 Startup Ecosystem Enabler \u00b7 Investor for MSMEs",
    issue:    "001",
    date:     "June 2026",
    photo:    "/shilpa-portrait.jpg",
    tagline:  "We finish what we start. Not for the applause -- but for the integrity of the promise.",
    tags:     ["Leadership", "Execution", "Integrity"],
    readTime: 6,
    principleCount: 5,
  },
];

const BOOK_GOAL = 50;
const publishedCount = published.length;
const progressPercent = Math.round((publishedCount / BOOK_GOAL) * 100);

const formatSteps = [
  { n: "1", title: "We ask five questions",           desc: "Curated to reveal principles, not opinions. Designed for depth, not headlines." },
  { n: "2", title: "They state what they stand for",  desc: "In their own words. Unfiltered. Publicly attributed. On record." },
  { n: "3", title: "We add context and interpretation", desc: "What it means, why it matters, and how readers can apply it." },
  { n: "4", title: "Readers reflect and act",         desc: "Create a commitment inspired by a principle. State it publicly on Stated." },
];

// ── MAILTO -- pre-filled nomination email ─────────────────────────────────────
const NOMINATION_EMAIL = "hello@stated.in";
const NOMINATION_SUBJECT = "Stated Principles -- Nomination";
const NOMINATION_BODY = `Hi Stated Team,

I would like to nominate someone for the Stated Principles series.

--- ABOUT THE PERSON BEING NOMINATED ---
Full Name: 
Current Role & Company: 
LinkedIn / Website: 
Why they should be featured (2-3 lines): 

--- ABOUT ME (THE PERSON NOMINATING) ---
My Full Name: 
My Email: 
My Phone / WhatsApp: 
My Company / Organisation: 

Note: If you are nominating yourself, fill the first section only and leave the second section blank.

Thank you,`;

const MAILTO_LINK = `mailto:${NOMINATION_EMAIL}?subject=${encodeURIComponent(
  NOMINATION_SUBJECT
)}&body=${encodeURIComponent(NOMINATION_BODY)}`;

// ── PAGE ──────────────────────────────────────────────────────────────────────
export default function PrinciplesIndexPage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Mono:wght@300;400&display=swap');
        .serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        .mono  { font-family: 'DM Mono', monospace; }
      `}</style>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        className="border-b border-gray-200 px-6 py-20"
        style={{ background: "linear-gradient(180deg,#fafaf8 0%,#ffffff 100%)" }}
      >
        <div className="max-w-4xl mx-auto">

          <div className="flex items-center gap-2 mb-5">
            <span className="w-5 h-px bg-amber-600 inline-block" />
            <span className="mono text-amber-600 text-xs tracking-widest uppercase">
              Stated Principles
            </span>
          </div>

          <h1 className="serif text-5xl md:text-7xl font-light text-gray-900 leading-none tracking-tight mb-5">
            What remarkable<br />people{" "}
            <em className="italic text-amber-600">stand for.</em>
          </h1>

          <p className="text-gray-500 text-base md:text-lg font-light leading-relaxed max-w-xl mb-6">
            A living archive of principles, beliefs, and lessons from founders, investors,
            policymakers, creators, and leaders -- stated publicly, in their own words.
          </p>

          <p className="text-gray-500 text-base md:text-lg font-light leading-relaxed max-w-xl mb-10">
            Fifty distinguished individuals, from soldiers to artists, from human rights defenders
            to founders. Fifty journeys, fifty perspectives, told in full. When all fifty are
            complete, they will become <strong className="text-gray-900 font-medium">one book</strong> -- printed
            and distributed free, to students, young people, emerging leaders, and the
            institutions that shape them.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={MAILTO_LINK}
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-all no-underline"
            >
              Nominate someone
            </a>
            <a
              href={MAILTO_LINK}
              className="inline-flex items-center gap-2 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 text-sm font-medium px-6 py-3 rounded-lg transition-all no-underline"
            >
              Nominate yourself
            </a>
          </div>
        </div>
      </section>

      {/* ── THE BOOK / PROGRESS ─────────────────────────────────────────── */}
      <section className="px-6 py-14 border-b border-amber-100" style={{ background: "#fffbeb" }}>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-5">
            <span className="w-5 h-px bg-amber-600 inline-block" />
            <span className="mono text-amber-600 text-xs tracking-widest uppercase">
              The Stated Principles Book
            </span>
          </div>

          <h2 className="serif text-3xl md:text-4xl font-light text-gray-900 leading-tight tracking-tight mb-4">
            50 People &middot; 50 Journeys &middot; 50 Perspectives &middot;{" "}
            <em className="italic text-amber-600">One Book of Human Wisdom.</em>
          </h2>

          <p className="text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-2xl mb-8">
            This series is not only a digital archive. It is the foundation of a book, compiled
            from fifty people across fifty different walks of life, each stating what they stand
            for in their own words. Once complete, the book will be printed and given away for
            free to students, youth, emerging leaders, and institutions who need real wisdom,
            not filtered advice.
          </p>

          <div className="max-w-2xl">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-sm font-semibold text-gray-900">
                {publishedCount} of {BOOK_GOAL} published
              </span>
              <span className="mono text-xs text-amber-600 uppercase tracking-wider">
                {progressPercent}% complete
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-amber-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── PUBLISHED FEATURES ────────────────────────────────────────── */}
      <section className="px-6 py-16" style={{ background: "#fafaf8" }}>
        <div className="max-w-4xl mx-auto">

          <div className="flex items-center gap-2 mb-8">
            <span className="w-5 h-px bg-amber-600 inline-block" />
            <span className="mono text-amber-600 text-xs tracking-widest uppercase">Features</span>
          </div>

          {published.map((f) => (
            <Link
              key={f.slug}
              href={`/principles/${f.slug}`}
              className="block mb-5 rounded-2xl overflow-hidden border border-gray-200 bg-white hover:shadow-xl hover:-translate-y-0.5 transition-all no-underline"
            >
              <div className="grid md:grid-cols-[280px_1fr]">

                {/* Photo (portraits are circular, so show them as a circle, never cropped) */}
                <div className="relative flex items-center justify-center bg-gradient-to-br from-stone-100 to-amber-50 p-8" style={{ minHeight: 280 }}>
                  <div className="relative h-52 w-52 overflow-hidden rounded-full bg-white shadow-lg ring-4 ring-white">
                    <Image src={f.photo} alt={f.name} fill sizes="208px" className="object-cover" />
                  </div>
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-white border border-amber-200 text-amber-700 px-3 py-1 rounded-full shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
                    <span className="mono text-xs tracking-wider uppercase">Issue {f.issue}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col justify-center">

                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-3 h-px bg-amber-600 inline-block" />
                    <span className="mono text-amber-600 text-xs tracking-widest uppercase">
                      Stated Principles &middot; {f.date}
                    </span>
                  </div>

                  <h2 className="serif text-4xl font-light text-gray-900 leading-none tracking-tight mb-2">
                    {f.name}
                  </h2>

                  <p className="text-sm text-gray-400 font-light mb-4 leading-relaxed">{f.role}</p>

                  <blockquote className="serif text-lg font-light text-gray-600 italic leading-relaxed mb-5 pl-4 border-l-2 border-amber-300">
                    "{f.tagline}"
                  </blockquote>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {f.tags.map((t) => (
                      <span
                        key={t}
                        className="mono text-xs text-gray-400 bg-gray-50 border border-gray-200 px-2.5 py-0.5 rounded uppercase tracking-wider"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 flex-wrap gap-3">
                    <span className="text-xs text-gray-400 font-light">
                      {f.principleCount} principles &middot; {f.readTime} min read
                    </span>
                    <span className="bg-gray-900 text-white text-xs font-semibold px-4 py-2 rounded-lg">
                      Read feature
                    </span>
                  </div>

                </div>
              </div>
            </Link>
          ))}

        </div>
      </section>

      {/* ── ABOUT THE FORMAT ──────────────────────────────────────────── */}
      <section className="bg-white border-t border-gray-200 px-6 py-16">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-14 items-start">

          <div>
            <div className="flex items-center gap-2 mb-5">
              <span className="w-5 h-px bg-amber-600 inline-block" />
              <span className="mono text-amber-600 text-xs tracking-widest uppercase">
                About the format
              </span>
            </div>
            <h2 className="serif text-4xl font-light text-gray-900 leading-tight tracking-tight mb-5">
              Not an interview.<br />A public record of<br />
              <em className="italic text-amber-600">what someone stands for.</em>
            </h2>
            <div className="text-sm text-gray-500 font-light leading-relaxed space-y-3">
              <p>
                Most interviews are forgotten the day after they are published.
                Stated Principles is designed to last -- because it captures beliefs and
                principles, not opinions about current events.
              </p>
              <p>
                Every feature is archived permanently. Every principle can inspire a
                commitment. Every quote becomes a public record tied to the person who stated it.
              </p>
              <p>
                And every feature is one more voice toward a book meant to outlast any single
                post, one that a student or a young leader can hold in their hands.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {formatSteps.map(({ n, title, desc }) => (
              <div
                key={n}
                className="flex gap-4 items-start bg-gray-50 border border-gray-200 rounded-xl p-4"
              >
                <span className="serif text-xl font-light text-amber-600 flex-shrink-0 leading-none mt-0.5">
                  {n}
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">{title}</h4>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── NOMINATE ──────────────────────────────────────────────────── */}
      <section
        className="px-6 py-16 border-t border-amber-100"
        style={{ background: "#fffbeb" }}
      >
        <div className="max-w-2xl mx-auto">

          <div className="flex items-center gap-2 mb-5">
            <span className="w-5 h-px bg-amber-600 inline-block" />
            <span className="mono text-amber-600 text-xs tracking-widest uppercase">
              Nominate someone
            </span>
          </div>

          <h2 className="serif text-3xl md:text-4xl font-light text-gray-900 mb-4 leading-tight">
            Know someone whose principles deserve to be stated?
          </h2>

          <p className="text-sm text-gray-500 font-light leading-relaxed mb-8">
            We feature founders, investors, policymakers, creators, executives, and professionals
            who have something worth standing for. Click below to send us a nomination -- we will
            reach out within 5 working days.
          </p>

          {/* What happens when you click */}
          <div className="bg-white border border-amber-200 rounded-xl p-5 mb-7">
            <div className="mono text-xs text-amber-600 uppercase tracking-wider mb-3">
              What you will be asked
            </div>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
              {[
                "Full name of the person",
                "Their current role and company",
                "LinkedIn or website",
                "Why they should be featured",
                "Your name and contact",
                "Your email and phone",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-gray-500 font-light">
                  <span className="w-1 h-1 rounded-full bg-amber-400 flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 font-light mt-3 italic">
              Nominating yourself? Just fill in your own details and leave the nominator section blank.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={MAILTO_LINK}
              className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold px-7 py-3.5 rounded-lg transition-all no-underline"
            >
              Nominate via email
            </a>
            <a
              href={MAILTO_LINK}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 text-sm font-medium px-7 py-3.5 rounded-lg transition-all no-underline"
            >
              Nominate yourself
            </a>
          </div>

          <p className="text-xs text-gray-400 font-light mt-4">
            Or write directly to{" "}
            <a
              href="mailto:hello@stated.in"
              className="text-amber-600 hover:underline"
            >
              hello@stated.in
            </a>
          </p>

        </div>
      </section>

    </div>
  );
}
