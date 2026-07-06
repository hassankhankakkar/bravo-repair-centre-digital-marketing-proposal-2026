import React, { useRef, useState, useEffect } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import { EditableText, EditableNumber } from '../context/EditContext';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function SectionWrapper({ id, children, className }) {
  return (
    <section id={id} className={cn("scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl">
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, light = false, align = "left" }) {
  const slug = slugify(title);
  return (
    <div className={cn("mb-12 max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <span className={cn("mb-4 inline-flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.28em]", light ? "text-gold-300" : "text-gold-600")}>
          <span className={cn("h-px w-7", light ? "bg-gold-400/60" : "bg-gold-500/50")} />
          <EditableText id={`${slug}-eyebrow`}>{eyebrow}</EditableText>
        </span>
      )}
      <h2 className={cn("font-display text-3xl font-semibold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.08] lg:text-5xl lg:leading-[1.05]", light ? "text-white" : "text-ink")}>
        <EditableText id={`${slug}-title`}>{title}</EditableText>
      </h2>
      {subtitle && (
        <p className={cn("mt-5 text-base leading-relaxed text-balance sm:text-lg", light ? "text-stone-300" : "text-stone-600")}>
          <EditableText id={`${slug}-sub`}>{subtitle}</EditableText>
        </p>
      )}
    </div>
  );
}

export function ScrollReveal({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("transition-all duration-700 ease-out", visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0", className)}
    >
      {children}
    </div>
  );
}

export function StatCard({ value, label, change, suffix, prefix, decimals, accent = "amber" }) {
  const gradientMap = {
    amber: "from-amber-500 to-orange-500",
    sky: "from-sky-500 to-blue-600",
    rose: "from-rose-500 to-red-600",
    emerald: "from-emerald-500 to-green-600"
  };
  const isPercentage = change?.includes("%");
  const slug = `stat-${slugify(label)}`;

  return (
    <div className="group relative h-full overflow-hidden rounded-2xl border border-stone-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(26,23,20,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-luxe">
      <div className={cn("absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r opacity-90", gradientMap[accent])} />
      <div className="flex items-start justify-between gap-2">
        <div className={cn("bg-gradient-to-br bg-clip-text font-display text-[2rem] font-semibold leading-none text-transparent sm:text-[2.2rem]", gradientMap[accent])}>
          <EditableNumber value={value} suffix={suffix} prefix={prefix} decimals={decimals} editId={slug} />

        </div>
        {change && (
          <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold", isPercentage ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100" : "bg-stone-100 text-stone-600")}>
            {isPercentage && "▲ "}
            <EditableText id={`${slug}-change`}>{change}</EditableText>
          </span>
        )}
      </div>
      <p className="mt-3 text-xs font-medium uppercase tracking-[0.1em] text-stone-500">
        <EditableText id={`${slug}-label`}>{label}</EditableText>
      </p>
    </div>
  );
}

export function ChartCard({ title, subtitle, children, className }) {
  return (
    <div className={cn("h-full rounded-3xl border border-stone-200/80 bg-white p-6 shadow-luxe sm:p-7", className)}>
      <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
      {subtitle && <p className="mt-1.5 text-sm leading-relaxed text-stone-500">{subtitle}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

export function PerformanceMetric({ label, value, good }) {
  return (
    <div className="rounded-2xl bg-stone-800 p-4 text-center">
      <p className={cn("text-xl font-black", good ? "text-emerald-400" : "text-amber-400")}>{value}</p>
      <p className="mt-1 text-[0.65rem] font-medium uppercase tracking-wide text-stone-400">{label}</p>
    </div>
  );
}

export function AudienceItem({ icon, label, value }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4">
      <div className="text-xl">{icon}</div>
      <p className="mt-2 text-xs font-bold uppercase tracking-wide text-stone-500">{label}</p>
      <p className="text-sm font-semibold text-stone-900">{value}</p>
    </div>
  );
}

export function CampaignMetric({ id, label, value }) {
  return (
    <div className="rounded-xl bg-white/15 px-2 py-3">
      <p className="text-base font-extrabold leading-tight">
        {id ? <EditableText id={id}>{value}</EditableText> : value}
      </p>
      <p className="mt-1 text-[0.65rem] font-medium uppercase tracking-wide text-sky-100">{label}</p>
    </div>
  );
}

export function PlatformBadge({ emoji, name }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-stone-100 text-3xl shadow-sm">{emoji}</span>
      <span className="text-sm font-bold text-stone-700">{name}</span>
    </div>
  );
}

export function BravoLogo({ className, light = false }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-extrabold tracking-tight", className)}>
      <span className="text-xl">☕</span>
      <span className={cn("leading-none", light ? "text-white" : "text-stone-900")}>
        <span>BRAVO</span> <span className="text-red-600">REPAIRS</span>
      </span>
    </span>
  );
}

export function AgencyCredits({ className }) {
  return (
    <span className={cn("font-extrabold tracking-tight", className)}>
      <span className="text-amber-500">One</span>
      <span className="text-sky-600"> Stop Digital</span>
    </span>
  );
}
