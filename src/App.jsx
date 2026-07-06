import React, { useState, useEffect, useRef } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { EditProvider, useEdit, EditableText, EditableNumber } from './context/EditContext';
import {
  SectionWrapper,
  SectionHeader,
  ScrollReveal,
  StatCard,
  ChartCard,
  PerformanceMetric,
  AudienceItem,
  CampaignMetric,
  PlatformBadge,
  BravoLogo,
  AgencyCredits,
  slugify,
  cn
} from './components/Helpers';
import {
  Ru,
  mg,
  jm,
  qP,
  YP,
  GP,
  KP,
  VP,
  XP,
  ZP,
  FP,
  KK,
  QP,
  _m,
  WP,
  JP,
  eD,
  tD,
  nD,
  bu,
  rD,
  $l,
  aD,
  iD,
  lD,
  JD,
  googleAdsSummary,
  googleAdsStats,
  googleAdsTrend,
  campaignBreakdown,
  googleAdsHighlights
} from './data/reportData';

const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid #e7e5e4",
  fontSize: 12,
  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  backgroundColor: "#ffffff",
  color: "#1a1714"
};

// ==========================================
// COMPONENT: Header / Navbar (QD)
// ==========================================
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    jm.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <header className={cn(
      "fixed inset-x-0 top-0 z-50 transition-all duration-300",
      scrolled 
        ? "border-b border-stone-200/70 bg-[#faf8f5]/85 shadow-[0_1px_20px_rgba(26,23,20,0.06)] backdrop-blur-xl" 
        : "bg-transparent"
    )}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="focus:outline-none">
          <AgencyCredits className={cn("text-lg", !scrolled && "drop-shadow")} />
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {jm.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus:outline-none",
                activeSection === item.id
                  ? "bg-ink text-gold-200"
                  : scrolled
                    ? "text-stone-600 hover:bg-stone-200/60"
                    : "text-stone-200 hover:bg-white/10"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => setMobileMenuOpen(prev => !prev)}
          className={cn(
            "rounded-md p-2 lg:hidden focus:outline-none",
            scrolled ? "text-stone-700" : "text-white"
          )}
          aria-label="Menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileMenuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-stone-200 bg-white px-5 py-3 lg:hidden shadow-lg animate-fadeIn">
          <div className="grid grid-cols-2 gap-2">
            {jm.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={cn(
                  "rounded-lg px-3 py-2 text-left text-sm font-medium focus:outline-none",
                  activeSection === item.id
                    ? "bg-ink text-gold-200"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

// ==========================================
// COMPONENT: Hero Section (WD)
// ==========================================
function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <img
          src={mg.heroEspresso}
          alt="Espresso machine"
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/92 to-[#2a1c10]/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(212,161,74,0.22),transparent_55%)]" />
        <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      </div>
      
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-32 sm:px-8">
        <div className="max-w-3xl animate-slideUp">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/30 bg-gold-400/5 px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-gold-200 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-400" />
              3-Year Digital Marketing Report
            </span>
          </div>

          <p className="mb-3 font-display text-lg font-medium italic text-gold-200/90">
            Prepared for
          </p>

          <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-[5.5rem]">
            Bravo Repairs
            <span className="block gold-text">Centre</span>
          </h1>

          <div className="mt-8 h-px w-24 bg-gradient-to-r from-gold-400/70 to-transparent" />

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-stone-300">
            <EditableText id="cover-intro">
              Organic Social Media, SEO & Facebook Advertising performance — three years of compounding growth in the Australian coffee machine service & sales market.
            </EditableText>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-stone-400">
            <span className="font-medium text-stone-200">{Ru.period}</span>
            <span className="hidden h-1 w-1 rounded-full bg-gold-500 sm:block" />
            <span>
              Prepared by{" "}
              <span className="font-semibold text-gold-300">{Ru.agency}</span>
            </span>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] sm:grid-cols-4">
            {qP.map((item) => {
              const editId = `hero-${slugify(item.label)}`;
              return (
                <div key={item.label} className="bg-ink/40 p-5 backdrop-blur-sm transition-colors hover:bg-white/[0.04]">
                  <div className="font-display text-3xl font-semibold text-white sm:text-4xl">
                    <EditableNumber value={item.value} suffix={item.suffix} editId={editId} />
                  </div>
                  <div className="mt-2 text-[0.7rem] font-medium uppercase tracking-wider leading-tight text-stone-400">
                    <EditableText id={`${editId}-label`}>{item.label}</EditableText>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-7 mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <BravoLogo light className="text-sm opacity-90 text-white" />
        <span className="hidden items-center gap-2 text-xs uppercase tracking-[0.2em] text-stone-500 sm:flex">
          Scroll <span className="animate-bounce">↓</span>
        </span>
      </div>
    </section>
  );
}

// ==========================================
// COMPONENT: Executive Summary (ek)
// ==========================================
function Summary() {
  return (
    <SectionWrapper id="summary" className="bg-gold-50/40">
      <SectionHeader
        eyebrow="Executive Summary"
        title="Three years of building an organic digital foundation"
        subtitle="One Stop Digital delivered organic social media management for Bravo Repairs Centre across Facebook, Instagram and LinkedIn — growing brand awareness and relevance in the Australian coffee machine service and sales market."
      />

      <div className="grid items-stretch gap-8 lg:grid-cols-2">
        <ScrollReveal className="flex">
          <div className="flex flex-col justify-between rounded-3xl border border-stone-200/80 bg-white p-8 shadow-luxe">
            <p className="text-lg leading-relaxed text-stone-600">
              <EditableText id="summary-goal">
                The goal was to grow Bravo Repairs Centre’s organic presence, increase brand awareness, and build a stronger foundation for future conversion-focused paid campaigns — particularly as the business looks to grow coffee machine sales through bravorepairs.com.au.
              </EditableText>
            </p>
            
            <blockquote className="relative mt-8 rounded-2xl bg-gradient-to-br from-gold-50 to-gold-100/50 p-7 ring-1 ring-gold-200/60">
              <span className="absolute -top-3 left-6 font-display text-5xl leading-none text-gold-400">“</span>
              <p className="font-display text-base font-medium italic leading-relaxed text-ink">
                <EditableText id="summary-quote">
                  Over three years, One Stop Digital has posted 502+ pieces of original content on Instagram alone, achieving over 81,700 Facebook media views and 56,600+ unique page impressions — all through 100% organic social media management.
                </EditableText>
              </p>
            </blockquote>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120} className="flex">
          <div className="relative w-full overflow-hidden rounded-3xl shadow-sm min-h-[260px]">
            <img
              src={mg.barista}
              alt="Barista using coffee machine"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 to-transparent" />
          </div>
        </ScrollReveal>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {JD.map((item, idx) => (
          <ScrollReveal key={item.name} delay={idx * 100}>
            <div className="group h-full rounded-2xl border border-stone-200/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-luxe">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-2xl ring-1 ring-gold-200/50 transition-colors group-hover:bg-gold-100">
                {item.icon}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                <EditableText id={`summary-platform-${slugify(item.name)}`}>{item.name}</EditableText>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                <EditableText id={`summary-desc-${slugify(item.name)}`}>{item.desc}</EditableText>
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}

// ==========================================
// COMPONENT: Facebook Performance (qK)
// ==========================================
function FacebookPerformance() {
  return (
    <SectionWrapper id="facebook" className="bg-white">
      <SectionHeader
        eyebrow="Facebook Performance"
        title="The strongest organic channel"
        subtitle="Over the reporting period the page accumulated 81,765 media views — a 100%+ improvement versus the previous period. Page follows grew 125% to 815, reflecting compounding audience trust."
      />

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {YP.map((stat, idx) => (
          <ScrollReveal key={stat.label} delay={idx * 80}>
            <StatCard {...stat} accent="sky" />
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <ChartCard
          title="Performance Timeline"
          subtitle="Page media views & unique impressions by month — activity surged from mid-2024."
        >
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={GP} margin={{ left: -10, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="fbViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="fbImp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0eeec" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="views" name="Media Views" stroke="#0ea5e9" strokeWidth={2.5} fill="url(#fbViews)" />
                <Area type="monotone" dataKey="impressions" name="Unique Impressions" stroke="#6366f1" strokeWidth={2.5} fill="url(#fbImp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </ScrollReveal>
    </SectionWrapper>
  );
}

// ==========================================
// COMPONENT: Instagram Performance (YK)
// ==========================================
function InstagramPerformance() {
  return (
    <SectionWrapper id="instagram" className="bg-gold-50/40">
      <SectionHeader
        eyebrow="Instagram Performance"
        title="502 posts building long-term visibility"
        subtitle="Instagram was used as a consistent content channel. From mid-2025 reach climbed from very low numbers to around 300–500+ people per month, showing earlier posting strengthened the account."
      />

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {KP.map((stat, idx) => (
          <ScrollReveal key={stat.label} delay={idx * 60}>
            <StatCard {...stat} accent="rose" />
          </ScrollReveal>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <ScrollReveal className="lg:col-span-3">
          <ChartCard
            title="Monthly Reach Growth"
            subtitle="Net-new audience development (benchmarked from a fresh Sept 2023 start)."
          >
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={VP} margin={{ left: -12, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="igReach" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eae7e4" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="reach" name="People Reached" stroke="#f43f5e" strokeWidth={2.5} fill="url(#igReach)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollReveal>

        <ScrollReveal delay={120} className="lg:col-span-2">
          <div className="flex h-full flex-col justify-center rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50 to-orange-50 p-7">
            <span className="text-3xl">📈</span>
            <h3 className="mt-3 text-lg font-bold text-stone-900">
              <EditableText id="ig-context-title">Growth Context</EditableText>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              <EditableText id="ig-context-p">
                Instagram organic metrics are benchmarked from a fresh start point (September 2023), as the prior account history was not available for comparison. All growth shown represents
              </EditableText>{" "}
              <span className="font-semibold text-rose-700">
                <EditableText id="ig-context-p-highlight">net-new audience development.</EditableText>
              </span>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}

// ==========================================
// COMPONENT: LinkedIn Performance (GK)
// ==========================================
function LinkedInPerformance() {
  return (
    <SectionWrapper id="linkedin" className="bg-white">
      <SectionHeader
        eyebrow="LinkedIn Performance"
        title="Building B2B trust & authority"
        subtitle="With 551 posts published, LinkedIn positioned Bravo Repairs Centre as a professional, reliable name. From mid-2025 impressions improved, with monthly peaks reaching over 200."
      />

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {XP.map((stat, idx) => (
          <ScrollReveal key={stat.label} delay={idx * 60}>
            <StatCard {...stat} accent="sky" />
          </ScrollReveal>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <ScrollReveal delay={120} className="lg:col-span-2">
          <div className="flex h-full flex-col justify-center rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 to-blue-50 p-7">
            <span className="text-3xl">💼</span>
            <h3 className="mt-3 text-lg font-bold text-stone-900">
              <EditableText id="li-strategy-title">LinkedIn Strategy</EditableText>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              <EditableText id="li-strategy-desc">
                Content about business coffee needs, vending machines and workplace coffee solutions connected well with the LinkedIn audience — building brand trust and B2B awareness in the commercial market.
              </EditableText>
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal className="lg:col-span-3">
          <ChartCard
            title="Monthly Impressions"
            subtitle="Impressions climbed steadily, peaking above 200 from mid-2025."
          >
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ZP} margin={{ left: -12, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="liBar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0284c7" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0eeec" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#f5f5f4" }} />
                  <Bar dataKey="impressions" name="Impressions" fill="url(#liBar)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}

// ==========================================
// COMPONENT: Project Strategy (VK)
// ==========================================
function ProjectSummary() {
  return (
    <SectionWrapper id="project" className="relative overflow-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(212,161,74,0.12),transparent_45%)]" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" />
      
      <SectionHeader
        light
        eyebrow="3-Year Project Summary"
        title="The strategy behind the numbers"
        subtitle="Copywriting, creative direction and consistent scheduling — all written in Australian English with a strong focus on local coffee culture."
      />

      <ScrollReveal>
        <div className="overflow-x-auto rounded-3xl border border-stone-700 bg-stone-800/60">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-12 gap-2 border-b border-stone-700 bg-stone-800 px-6 py-4 text-xs font-bold uppercase tracking-[0.15em] text-gold-300">
              <div className="col-span-3">Post Type</div>
              <div className="col-span-6">Copywriting Tactic</div>
              <div className="col-span-3">Purpose</div>
            </div>
            {FP.map((row, idx) => (
              <div key={row.type} className={cn("grid grid-cols-12 gap-2 px-6 py-4 text-sm", idx % 2 ? "bg-stone-800/30" : "")}>
                <div className="col-span-3 font-semibold text-white">
                  <EditableText id={`strategy-type-${slugify(row.type)}`}>{row.type}</EditableText>
                </div>
                <div className="col-span-6 text-stone-300">
                  <EditableText id={`strategy-tactic-${slugify(row.type)}`}>{row.tactic}</EditableText>
                </div>
                <div className="col-span-3 text-gold-200/90">
                  <EditableText id={`strategy-purpose-${slugify(row.type)}`}>{row.purpose}</EditableText>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <ScrollReveal>
          <div className="h-full rounded-3xl border border-stone-700 bg-stone-800/60 p-7">
            <h3 className="text-lg font-bold text-white">
              <EditableText id="dir-visual-title">Visual Design & Creative Direction</EditableText>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              <EditableText id="dir-visual-desc">All visuals reflected the dual nature of the brand: technical expertise paired with approachable Australian warmth.</EditableText>
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {KK.map((item) => (
                <div key={item.label} className="rounded-2xl border border-stone-700 bg-stone-900/60 p-4 text-center">
                  <div className="text-2xl">{item.icon}</div>
                  <div className="mt-2 text-xs font-medium leading-tight text-stone-300">
                    <EditableText id={`dir-badge-${slugify(item.label)}`}>{item.label}</EditableText>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 rounded-2xl border border-gold-400/20 bg-gold-400/5 p-5">
              <p className="text-sm font-semibold text-gold-300">
                <EditableText id="dir-publish-title">Publishing & Scheduling</EditableText>
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-300">
                <EditableText id="dir-publish-p1">Content calendars were built monthly with</EditableText>{" "}
                <span className="font-bold text-white">
                  <EditableText id="dir-publish-p1-bold">18 posts + 10 Stories</EditableText>
                </span>{" "}
                <EditableText id="dir-publish-p2">per month, mixing promotional, educational, testimonial and conversational posts — published at Australian-optimised times (AEST/AEDT).</EditableText>
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="h-full rounded-3xl border border-stone-700 bg-stone-800/60 p-7">
            <h3 className="text-lg font-bold text-white">
              <EditableText id="dir-prod-title">Products & Services Featured</EditableText>
            </h3>
            <p className="mt-2 text-sm text-stone-400">
              <EditableText id="dir-prod-sub">In content over the last 6 months</EditableText>
            </p>
            <ul className="mt-5 space-y-2.5">
              {QP.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-stone-200">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-400/20 text-xs text-gold-300">☕</span>
                  <EditableText id={`dir-prod-item-${idx}`}>{item}</EditableText>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}

// ==========================================
// COMPONENT: SEO Performance (XK)
// ==========================================
function SEOPerformance() {
  return (
    <SectionWrapper id="seo" className="bg-white">
      <SectionHeader
        eyebrow="SEO Performance"
        title="From page three to page one"
        subtitle="Since the SEO campaign began in July 2022, the focus has been on improving Bravo Repairs' visibility, rankings and lead generation through organic search."
      />

      <ScrollReveal>
        <div className="grid gap-6 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-8 lg:grid-cols-3 lg:items-center">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
              <EditableText id="seo-score-t1">Avg Position — Feb 2025</EditableText>
            </p>
            <p className="mt-1 text-5xl font-black text-stone-400 line-through decoration-stone-300">
              <EditableNumber value={_m.before} decimals editId="seo-pos-before" />
            </p>
            <p className="mt-1 text-sm text-stone-500">
              <EditableText id="seo-score-t1-sub">≈ Page 3 of Google</EditableText>
            </p>
          </div>

          <div className="flex flex-col items-center">
            <span className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-bold text-white">
              ▲ <EditableText id="seo-pos-improvement">{_m.improvement}</EditableText> better
            </span>
            <svg className="mt-3 h-8 w-24 text-emerald-500" viewBox="0 0 100 24" fill="none">
              <path d="M2 12h88m0 0l-10-8m10 8l-10 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              <EditableText id="seo-score-t2">Avg Position — June 2026</EditableText>
            </p>
            <p className="mt-1 text-6xl font-black text-emerald-600">
              <EditableNumber value={_m.after} decimals editId="seo-pos-after" />
            </p>
            <p className="mt-1 text-sm font-semibold text-emerald-700">
              <EditableText id="seo-score-t2-sub">Page 1 of Google</EditableText>
            </p>
          </div>
        </div>
      </ScrollReveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ScrollReveal>
          <ChartCard
            title="Organic Keyword Distribution"
            subtitle="Campaign start vs. June 2026 — a 59% growth in Top 3 rankings."
          >
            <div className="w-full h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WP} margin={{ left: -12, right: 8, top: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0eeec" vertical={false} />
                  <XAxis dataKey="band" tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#f5f5f4" }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="start" name="Campaign Start" fill="#d6d3d1" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="now" name="June 2026" fill="#10b981" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="flex h-full flex-col justify-center gap-4 rounded-3xl border border-stone-200 bg-stone-50 p-7">
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-black text-emerald-600">
                <EditableNumber value={35} editId="seo-stat-highlight" />
              </span>
              <span className="text-sm text-stone-600">
                <EditableText id="seo-stat-highlight-desc1">keywords now in the</EditableText>{" "}
                <strong><EditableText id="seo-stat-highlight-desc2">Top 3</EditableText></strong>{" "}
                <EditableText id="seo-stat-highlight-desc3">— up from 22 (a 59% gain).</EditableText>
              </span>
            </div>
            
            <div className="h-px bg-stone-200" />
            
            <p className="text-sm leading-relaxed text-stone-600">
              <EditableText id="seo-stat-block-p">
                Strategy focused on improving keyword quality over volume. Top 3 positions generate the highest visibility, strongest click-through rates and the greatest opportunity to drive qualified leads.
              </EditableText>
            </p>
            
            <p className="rounded-xl bg-gold-50 p-3 text-xs leading-relaxed text-gold-700">
              <EditableText id="seo-stat-block-note">
                Note: Google Search Console only retains performance data from February 2025 onwards — earlier improvements are confirmed via keyword tracking dating back to July 2022.
              </EditableText>
            </p>
          </div>
        </ScrollReveal>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ScrollReveal>
          <ChartCard
            title="Organic Sessions"
            subtitle="Consistent long-term growth (FY25–26 is partial-year data)."
          >
            <div className="w-full h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={JP} margin={{ left: -4, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="sessGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0ea5e9" />
                      <stop offset="100%" stopColor="#7dd3fc" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0eeec" vertical={false} />
                  <XAxis dataKey="period" tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#f5f5f4" }} />
                  <Bar dataKey="sessions" name="Organic Sessions" fill="url(#sessGrad)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <ChartCard
            title="Key Events (Conversions)"
            subtitle="Enquiries & lead-generating actions per financial year."
          >
            <div className="w-full h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={eD} margin={{ left: -4, right: 8, top: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0eeec" vertical={false} />
                  <XAxis dataKey="period" tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="events" name="Key Events" stroke="#f59e0b" strokeWidth={3} dot={{ r: 5, fill: "#f59e0b" }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <p className="mt-6 rounded-2xl border border-stone-200 bg-stone-50 p-5 text-sm leading-relaxed text-stone-600">
          <EditableText id="seo-footer-note">
            While the current year’s metrics are slightly lower than the previous period, the reporting year is not yet complete. Google has also introduced multiple core updates and AI-powered search changes, creating ranking fluctuations across many industries. Despite this, Bravo Repairs maintains strong organic visibility and continues to generate valuable enquiries.
          </EditableText>
        </p>
      </ScrollReveal>
    </SectionWrapper>
  );
}

// ==========================================
// COMPONENT: Local SEO Performance (ZK)
// ==========================================
function LocalSEOPerformance() {
  return (
    <SectionWrapper id="local" className="bg-gold-50/40">
      <SectionHeader
        eyebrow="Local SEO Performance"
        title="A commanding Google Business Profile"
        subtitle="Between Dec 2024 and June 2026, the Business Profile delivered consistent visibility across Google Search and Google Maps — helping customers discover and engage with the business."
      />

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {tD.map((stat, idx) => (
          <ScrollReveal key={stat.label} delay={idx * 70}>
            <StatCard {...stat} accent="emerald" />
          </ScrollReveal>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <ScrollReveal className="lg:col-span-3">
          <ChartCard
            title="Monthly Direct Phone Calls"
            subtitle="Up 58% — from 143 (Dec 2024) to 226 (May 2026). 4,247 total calls."
          >
            <div className="w-full h-[290px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={nD} margin={{ left: -12, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="callGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#059669" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eae7e4" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} domain={[100, 240]} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="calls" name="Phone Calls" stroke="url(#callGrad)" strokeWidth={3} dot={{ r: 4, fill: "#10b981" }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollReveal>

        <ScrollReveal delay={120} className="lg:col-span-2">
          <div className="flex h-full flex-col justify-center gap-5 rounded-3xl border border-stone-200 bg-white p-7">
            <div>
              <div className="flex items-center gap-1 text-2xl text-amber-400">
                ★★★★<span className="text-amber-200">★</span>
              </div>
              <p className="mt-1 text-sm text-stone-600">
                <span className="text-lg font-bold text-stone-900">
                  <EditableNumber value={4.27} decimals editId="local-stars" />
                </span>{" "}
                <EditableText id="local-stars-sub">average from</EditableText>{" "}
                <span className="font-semibold">
                  <EditableText id="local-reviews-cnt">105 reviews</EditableText>
                </span>
              </p>
            </div>
            
            <div className="h-px bg-stone-200" />
            
            <p className="text-sm leading-relaxed text-stone-600">
              <EditableText id="local-card-p1">The profile drove</EditableText>{" "}
              <span className="font-bold text-emerald-700">
                <EditableText id="local-card-p1-bold">5,484 website visits</EditableText>
              </span>{" "}
              <EditableText id="local-card-p2">— highly qualified local traffic sourced directly from Google Search and Maps, ready to explore services and submit enquiries.</EditableText>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </SectionWrapper>
  );
}

// ==========================================
// COMPONENT: Google Ads Performance (gAds)
// ==========================================
function GoogleAdsPerformance() {
  return (
    <SectionWrapper id="google-ads" className="bg-white">
      <SectionHeader
        eyebrow="Google Ads Performance"
        title="20 years of compounding paid search"
        subtitle="A full account-lifetime view of Bravo Repairs' Google Ads — active since August 2005, with branded search and retargeting driving exceptional, budget-limited returns."
      />

      <ScrollReveal>
        <div className="mb-8 rounded-2xl border border-stone-200 bg-stone-50/50 p-4 text-sm font-medium text-stone-600 flex flex-wrap gap-x-6 gap-y-2">
          <span>Account: <strong className="text-stone-900">{googleAdsSummary.account}</strong></span>
          <span>ID: <span className="font-mono text-stone-700">{googleAdsSummary.id}</span></span>
          <span>Date Range: <strong className="text-stone-900">{googleAdsSummary.dateRange}</strong></span>
        </div>
      </ScrollReveal>

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {googleAdsStats.map((stat, idx) => (
          <ScrollReveal key={stat.label} delay={idx * 70}>
            <StatCard {...stat} />
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <ChartCard
          title="Account Activity Trend"
          subtitle="Illustrative annual click activity — steady growth, accelerating from 2020 onwards."
          className="mb-8"
        >
          <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={googleAdsTrend} margin={{ left: -10, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="gAdsTrend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0eeec" vertical={false} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#78716c" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="clicks" name="Annual Clicks" stroke="#3b82f6" strokeWidth={2.5} fill="url(#gAdsTrend)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mb-12 rounded-3xl border border-stone-200 bg-white p-7 shadow-sm overflow-x-auto">
          <h3 className="font-display text-xl font-semibold text-ink mb-1.5">Campaign Breakdown</h3>
          <p className="text-sm text-stone-500 mb-6">All-time performance by campaign</p>
          <div className="min-w-[900px]">
            <div className="grid grid-cols-[2fr_1fr_1.5fr_1fr_1fr_1fr_1fr_1fr_1.2fr_1fr] gap-3 border-b border-stone-200 pb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
              <div>Campaign</div>
              <div>Budget</div>
              <div>Status</div>
              <div className="text-right">Clicks</div>
              <div className="text-right">Impr.</div>
              <div className="text-right">CTR</div>
              <div className="text-right">Cost</div>
              <div className="text-right">Conv.</div>
              <div className="text-right">Cost/Conv.</div>
              <div className="text-right">Conv. Rate</div>
            </div>
            <div className="mt-2 flex flex-col">
              {campaignBreakdown.map((row, idx) => (
                <div key={idx} className={cn("grid grid-cols-[2fr_1fr_1.5fr_1fr_1fr_1fr_1fr_1fr_1.2fr_1fr] items-center gap-3 border-b border-stone-100 last:border-0 p-3 text-sm transition-colors hover:bg-stone-50/80", row.highlighted ? "bg-emerald-50/40" : "bg-white")}>
                  <div className="font-bold text-stone-900 flex items-center gap-2">
                    {row.highlighted && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    )}
                    <EditableText id={`camp-row-${idx}-name`}>{row.name}</EditableText>
                  </div>
                  <div className="text-stone-600"><EditableText id={`camp-row-${idx}-budget`}>{row.budget}</EditableText></div>
                  <div>
                    <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider", 
                      row.statusColor === "amber" ? "bg-amber-50 text-amber-700 border-amber-200" :
                      row.statusColor === "emerald" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                      "bg-sky-50 text-sky-700 border-sky-200"
                    )}>
                      <EditableText id={`camp-row-${idx}-status`}>{row.status}</EditableText>
                    </span>
                  </div>
                  <div className="text-right text-stone-600"><EditableText id={`camp-row-${idx}-clicks`}>{row.clicks}</EditableText></div>
                  <div className="text-right text-stone-600"><EditableText id={`camp-row-${idx}-impr`}>{row.impr}</EditableText></div>
                  <div className="text-right text-stone-600"><EditableText id={`camp-row-${idx}-ctr`}>{row.ctr}</EditableText></div>
                  <div className="text-right text-stone-600"><EditableText id={`camp-row-${idx}-cost`}>{row.cost}</EditableText></div>
                  <div className="text-right font-semibold text-stone-900"><EditableText id={`camp-row-${idx}-conv`}>{row.conv}</EditableText></div>
                  <div className="text-right text-stone-600"><EditableText id={`camp-row-${idx}-costConv`}>{row.costConv}</EditableText></div>
                  <div className="text-right font-bold text-emerald-600"><EditableText id={`camp-row-${idx}-convRate`}>{row.convRate}</EditableText></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mt-12">
          <SectionHeader
            eyebrow="Key Highlights"
            title="What the numbers reveal"
          />
          <div className="grid gap-6 lg:grid-cols-2 mt-8">
            {googleAdsHighlights.map((hl, idx) => (
              <div key={idx} className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm flex gap-4 items-start">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-xl border border-stone-200/60">
                  {hl.icon}
                </div>
                <div>
                  <h4 className="text-base font-bold text-stone-900"><EditableText id={`hl-${idx}-title`}>{hl.title}</EditableText></h4>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    <EditableText id={`hl-${idx}-desc`}>{hl.desc}</EditableText>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}

// ==========================================
// COMPONENT: Paid Ads Audit (FK)
// ==========================================
function AdsAudit() {
  return (
    <SectionWrapper id="audit" className="bg-white">
      <SectionHeader
        eyebrow="Facebook Advertisement Audit"
        title="Ready to accelerate with paid ads"
        subtitle="The organic foundation built over three years provides the ideal launchpad for a paid social strategy — with proven creative, audience insights and brand recognition already in place."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <ScrollReveal>
          <div className="h-full rounded-3xl border border-stone-200 bg-stone-50 p-7">
            <h3 className="text-lg font-bold text-stone-900">
              <EditableText id="audit-audience-title">Target Audience</EditableText>
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-4">
              <AudienceItem icon="📍" label="Location" value={bu.location} />
              <AudienceItem icon="⚧" label="Gender" value={bu.gender} />
              <AudienceItem icon="🎂" label="Age" value={bu.age} />
              <AudienceItem icon="🎯" label="Objective" value={bu.objective} />
            </div>
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                <EditableText id="audit-interest-header">Interest Targeting</EditableText>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {bu.interests.map((interest) => (
                  <span key={interest} className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm font-medium text-sky-700">
                    <EditableText id={`interest-${slugify(interest)}`}>{interest}</EditableText>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="grid h-full gap-4">
            {rD.map((camp) => {
              const slug = `camp-${slugify(camp.name)}`;
              return (
                <div key={camp.name} className="rounded-3xl bg-gradient-to-br from-sky-500 to-blue-600 p-6 text-white shadow-lg flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold">
                      <EditableText id={`${slug}-name`}>{camp.name}</EditableText>
                    </h4>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
                      <EditableText id={`${slug}-spend`}>{camp.spend}</EditableText>
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                    <CampaignMetric id={`${slug}-reach`} label="Reach" value={camp.reach} />
                    <CampaignMetric id={`${slug}-leads`} label="Leads / Day" value={camp.leads} />
                    <CampaignMetric id={`${slug}-cpr`} label="Cost / Result" value={camp.cpr} />
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <div className="mt-6 rounded-3xl border border-stone-200 bg-stone-900 p-7 text-white">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold">
                <EditableText id="audit-web-title">Website Analysis</EditableText>
              </h3>
              <p className="text-sm text-stone-400">
                <EditableText id="audit-web-sub">GTmetrix performance audit of bravorepairs.com.au</EditableText>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-2xl font-black text-stone-900">
                <EditableText id="audit-web-grade">{$l.grade}</EditableText>
              </span>
              <span className="text-sm text-stone-300">
                <EditableText id="audit-web-grade-lbl">GTmetrix Grade</EditableText>
              </span>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
            <PerformanceMetric label="Performance" value={`${$l.performance}%`} good />
            <PerformanceMetric label="Structure" value={`${$l.structure}%`} good />
            <PerformanceMetric label="LCP" value={$l.lcp} good />
            <PerformanceMetric label="TBT" value={$l.tbt} good />
            <PerformanceMetric label="CLS" value={$l.cls} good />
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mt-6 rounded-3xl border border-gold-200 bg-gold-50 p-7">
          <h3 className="text-lg font-bold text-stone-900">
            <EditableText id="audit-sug-title">Suggestions</EditableText>
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            <EditableText id="audit-sug-sub">Highly recommended actions to strengthen ad performance.</EditableText>
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {aD.map((sug, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-stone-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500 text-[0.65rem] font-bold text-white">✓</span>
                <EditableText id={`audit-sug-item-${idx}`}>{sug}</EditableText>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 rounded-3xl border border-stone-200 bg-white p-7">
          <h3 className="w-full text-center text-lg font-bold text-stone-900">
            <EditableText id="audit-best-platform-title">Best Platforms For Your Business</EditableText>
          </h3>
          <PlatformBadge emoji="🔍" name="Google Ads" />
          <PlatformBadge emoji="📘" name="Facebook / Instagram" />
          <PlatformBadge emoji="🎵" name="TikTok" />
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}

// ==========================================
// COMPONENT: Growth Roadmap (QK)
// ==========================================
function GrowthRoadmap() {
  const months = [1, 2, 3, 4, 5, 6];
  return (
    <SectionWrapper id="roadmap" className="bg-gold-50/40">
      <SectionHeader
        eyebrow="Growth Roadmap"
        title="A 6-month plan to scale"
        subtitle="A phased approach moving from building foundations to full-scale, multi-platform growth."
      />

      <ScrollReveal>
        <div className="overflow-x-auto rounded-3xl border border-stone-200 bg-white p-2 shadow-sm">
          <div className="min-w-[720px]">
            <div className="grid grid-cols-[1.4fr_repeat(6,1fr)] gap-2 border-b border-stone-200 px-4 py-3 text-xs font-bold uppercase tracking-wider text-stone-500">
              <div>Initiative</div>
              {months.map((m) => (
                <div key={m} className="text-center">Month {m}</div>
              ))}
            </div>
            {iD.map((phase) => {
              const slug = `phase-${slugify(phase.title)}`;
              return (
                <div key={phase.title} className="grid grid-cols-[1.4fr_repeat(6,1fr)] items-center gap-2 border-b border-stone-100 px-4 py-4 last:border-0">
                  <div>
                    <p className="text-sm font-bold text-red-600">
                      <EditableText id={`${slug}-title`}>{phase.title}</EditableText>
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-stone-500">
                      <EditableText id={`${slug}-obj`}>{phase.objective}</EditableText>
                    </p>
                  </div>
                  {months.map((m) => {
                    const active = m >= phase.start && m < phase.start + phase.span;
                    return (
                      <div key={m} className="flex justify-center px-1">
                        {active && (
                          <div className="h-7 w-full rounded-md bg-gradient-to-r from-sky-500 to-blue-600 shadow-sm" />
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      <div className="mt-12">
        <SectionHeader
          eyebrow="Recommended Paid Ads Services"
          title="Where to invest next"
          subtitle="A focused, three-platform strategy — each channel paired with the ad objectives best suited to drive Bravo Repairs Centre's leads and sales."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {lD.map((serv, idx) => {
            const platformSlug = `platform-${slugify(serv.platform)}`;
            return (
              <ScrollReveal key={serv.platform} delay={idx * 100} className="flex flex-col">
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
                  <div className={cn("bg-gradient-to-br p-6 text-white", serv.accent)}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl backdrop-blur-sm">
                          {serv.emoji}
                        </span>
                        <h4 className="text-xl font-black">
                          <EditableText id={`${platformSlug}-name`}>{serv.platform}</EditableText>
                        </h4>
                      </div>
                      <div className="text-right">
                        <div className="flex items-baseline justify-end text-2xl font-black leading-none">
                          $<EditableNumber value={serv.fee} editId={`adfee-${slugify(serv.platform)}`} />
                        </div>
                        <div className="text-[0.6rem] font-semibold uppercase tracking-wide text-white/80">
                          <EditableText id={`adfee-${slugify(serv.platform)}-unit`}>/month mgmt</EditableText>
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-white/85">
                      <EditableText id={`${platformSlug}-tagline`}>{serv.tagline}</EditableText>
                    </p>
                  </div>
                  
                  <div className="flex flex-1 flex-col gap-3 p-5 bg-stone-50/50">
                    {serv.objectives.map((obj, oIdx) => {
                      const objSlug = `${platformSlug}-obj-${oIdx}`;
                      return (
                        <div key={obj.name} className="rounded-2xl border border-stone-200 bg-white p-4 transition-colors hover:border-stone-300">
                          <div className="flex items-start gap-2.5">
                            <span className={cn("inline-block shrink-0 rounded-full border px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide", serv.chip)}>
                              Objective
                            </span>
                          </div>
                          <h5 className="mt-2 text-sm font-bold text-stone-900">
                            <EditableText id={`${objSlug}-name`}>{obj.name}</EditableText>
                          </h5>
                          <p className="mt-1 text-sm font-medium text-stone-700">
                            <EditableText id={`${objSlug}-obj`}>{obj.objective}</EditableText>
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-stone-500">
                            <EditableText id={`${objSlug}-why`}>{obj.why}</EditableText>
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <ScrollReveal>
        <div className="relative mt-12 overflow-hidden rounded-3xl">
          <img
            src={mg.machine}
            alt="Coffee machine"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sky-700/95 to-blue-900/90" />
          <div className="relative px-8 py-12 text-center sm:px-12">
            <h3 className="mx-auto max-w-2xl text-2xl font-black text-white sm:text-3xl">
              <EditableText id="cta-headline">Want more coffee machine sales?</EditableText>
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-base text-sky-100">
              <EditableText id="cta-desc">
                Paid social media ads can put Bravo Repairs Centre in front of thousands of targeted Australian buyers — right when they’re searching, browsing, and ready to buy.
              </EditableText>
            </p>
          </div>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}

// ==========================================
// COMPONENT: Footer (WK)
// ==========================================
function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink px-5 py-24 sm:px-8 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,161,74,0.14),transparent_55%)]" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" />
      
      <div className="relative mx-auto max-w-4xl text-center">
        <ScrollReveal>
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-400/10 text-3xl ring-1 ring-gold-400/20">☕</span>
          <div className="mx-auto mt-7 h-px w-16 bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />
          <h2 className="mt-7 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            <EditableText id="footer-title">Thank You</EditableText>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-stone-400">
            <EditableText id="footer-p1">
              One Stop Digital is proud to have supported Bravo Repairs Centre’s digital growth journey over the past three years — from building an organic social presence from the ground up, to crafting over 1,000 pieces of content across Facebook, Instagram and LinkedIn.
            </EditableText>
          </p>
          <p className="mt-4 text-base leading-relaxed text-stone-400">
            <EditableText id="footer-p2">
              As Bravo Repairs Centre enters a new chapter with fresh ownership and ambitious goals around coffee machine sales, we stand ready to amplify this foundation through targeted paid advertising and continued organic management. We look forward to the next phase of growth — together.
            </EditableText>
          </p>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="mt-14 flex flex-col items-center justify-center gap-6 border-t border-white/10 pt-10 sm:flex-row sm:justify-between">
            <BravoLogo light className="text-base" />
            <div className="text-center sm:text-right">
              <AgencyCredits className="text-lg text-white" />
              <p className="mt-1 text-sm text-stone-500">
                <EditableText id="footer-agency-site">{Ru.agencySite}</EditableText>
              </p>
            </div>
          </div>
          <p className="mt-8 text-xs text-stone-600">
            Progress Report — <EditableText id="footer-client-name">{Ru.client}</EditableText> | Organic SMM, SEO & Paid Audit · <EditableText id="footer-reporting-period">{Ru.period}</EditableText>
          </p>
        </ScrollReveal>
      </div>
    </footer>
  );
}

// ==========================================
// COMPONENT: EditReportOverlay (JK)
// ==========================================
function EditReportOverlay() {
  const { editing, toggle, reset, hasEdits } = useEdit();

  return (
    <>
      {editing && (
        <div className="fixed inset-x-0 top-0 z-[60] bg-ink px-4 py-2.5 text-center text-sm font-medium text-gold-200 shadow-md ring-1 ring-gold-400/20">
          ✏️ Edit mode is on — click any highlighted text or number to change it. Changes save automatically in your browser.
        </div>
      )}
      
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-2">
        {editing && hasEdits && (
          <button
            onClick={() => {
              if (confirm("Reset all edits back to the original content?")) {
                reset();
              }
            }}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-700 shadow-lg ring-1 ring-stone-200 transition hover:bg-stone-50 focus:outline-none"
          >
            ↺ Reset edits
          </button>
        )}
        
        <button
          onClick={toggle}
          className={cn(
            "flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold shadow-luxe ring-1 transition focus:outline-none",
            editing 
              ? "bg-emerald-600 text-white ring-emerald-500 hover:bg-emerald-700" 
              : "bg-ink text-gold-200 ring-gold-400/30 hover:bg-stone-800"
          )}
        >
          {editing ? (
            <>
              <span>✓</span> Done
            </>
          ) : (
            <>
              <span>✏️</span> Edit Report
            </>
          )}
        </button>
      </div>
    </>
  );
}

// ==========================================
// COMPONENT: App Root
// ==========================================
function AppContent() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 antialiased selection:bg-gold-200 selection:text-ink">
      <Header />
      <main>
        <Hero />
        <Summary />
        <FacebookPerformance />
        <InstagramPerformance />
        <LinkedInPerformance />
        <ProjectSummary />
        <SEOPerformance />
        <LocalSEOPerformance />
        <GoogleAdsPerformance />
        <AdsAudit />
        <GrowthRoadmap />
      </main>
      <Footer />
      <EditReportOverlay />
    </div>
  );
}

export default function App() {
  return (
    <EditProvider>
      <AppContent />
    </EditProvider>
  );
}
