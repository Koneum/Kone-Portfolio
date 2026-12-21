"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useSite } from "@/lib/site";

type Category = "saas" | "ai" | "mobile";

type ProjectMeta = {
  key: "lega" | "tinygest" | "educwaly" | "sissan";
  num: string;
  url: string;
  domain: string;
  image: string;
  categories: Category[];
};

const PROJECTS: ProjectMeta[] = [
  { key: "lega", num: "01", url: "https://www.lega-app.com", domain: "lega-app.com", image: "/lega-ai.png", categories: ["ai", "saas"] },
  { key: "tinygest", num: "02", url: "https://tinygest.vercel.app", domain: "tinygest.vercel.app", image: "/tinygest.png", categories: ["saas", "mobile"] },
  { key: "educwaly", num: "03", url: "https://eduwaly.vercel.app/", domain: "eduwaly.vercel.app", image: "/educwaly.png", categories: ["saas", "ai"] },
  { key: "sissan", num: "04", url: "https://sissan-sissan.net", domain: "sissan-sissan.net", image: "/sissan-sissan.png", categories: ["mobile"] },
];

type Filter = "all" | Category;


function CaseStudyModal({
  project,
  onClose,
}: {
  project: ProjectMeta;
  onClose: () => void;
}) {
  const { t, lang } = useSite();
  const p = t.work.projects[project.key];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const categoryLabel = project.categories
    .map((c) => t.work.filters[c])
    .join(" · ");

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${p.name} — ${t.work.caseStudy}`}
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl p-7 sm:rounded-2xl sm:p-10"
        style={{ background: "var(--surface-card)", border: "1px solid var(--border-strong)" }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.work.caseFields.close}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          <X size={16} />
        </button>

        <p className="label-caps" style={{ color: "var(--accent-teal)" }}>
          {categoryLabel}
        </p>
        <h3 className="font-display mt-2 text-3xl font-semibold">{p.name}</h3>

        <dl className="mt-6 space-y-5 text-sm">
          <div>
            <dt className="label-caps mb-1" style={{ color: "var(--text-muted)" }}>
              {t.work.caseFields.role}
            </dt>
            <dd>{p.role}</dd>
          </div>
          <div>
            <dt className="label-caps mb-1" style={{ color: "var(--text-muted)" }}>
              {t.work.caseFields.problem}
            </dt>
            <dd style={{ color: "var(--text-muted)" }}>{p.problem}</dd>
          </div>
          <div>
            <dt className="label-caps mb-1" style={{ color: "var(--text-muted)" }}>
              {t.work.caseFields.solution}
            </dt>
            <dd style={{ color: "var(--text-muted)" }}>{p.solution}</dd>
          </div>
          <div>
            <dt className="label-caps mb-2" style={{ color: "var(--text-muted)" }}>
              {t.work.caseFields.stack}
            </dt>
            <dd className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border px-3 py-1 text-xs"
                  style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}
                >
                  {s}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-8"
        >
          {t.work.liveSite}
          <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
}

export default function Work() {
  const { t } = useSite();
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<ProjectMeta | null>(null);

  const visible = useMemo(
    () =>
      PROJECTS.filter(
        (p) => filter === "all" || p.categories.includes(filter)
      ),
    [filter]
  );

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: t.work.filters.all },
    { key: "saas", label: t.work.filters.saas },
    { key: "ai", label: t.work.filters.ai },
    { key: "mobile", label: t.work.filters.mobile },
  ];

  return (
    <section id="work" className="px-6 py-24 md:px-16 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow label-caps">— {t.work.eyebrow}</p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              {t.work.title}
            </h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.work.title}>
              {filters.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  aria-pressed={filter === f.key}
                  className="rounded-full border px-4 py-1.5 text-sm transition-colors"
                  style={{
                    borderColor: filter === f.key ? "var(--accent)" : "var(--border-strong)",
                    background: filter === f.key ? "var(--text-primary)" : "transparent",
                    color: filter === f.key ? "var(--bg)" : "var(--text-muted)",
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((p) => {
            const content = t.work.projects[p.key];
            return (
              <motion.article
                key={p.key}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="card-surface group flex flex-col overflow-hidden text-left transition-colors hover:border-[var(--accent)]"
                style={{ borderColor: "var(--border)" }}
              >
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  className="flex flex-1 flex-col text-left"
                  aria-label={`${content.name} — ${t.work.caseStudy}`}
                >
                  <div className="relative w-full overflow-hidden">
                    <Image
                      src={p.image}
                      alt={`${content.name} — ${p.domain}`}
                      width={1920}
                      height={910}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-auto w-full object-cover"
                    />
                    <span
                      className="label-caps absolute left-4 top-4 rounded-full px-3 py-1"
                      style={{
                        background: "rgba(0,0,0,0.55)",
                        color: "#F5F3EE",
                        backdropFilter: "blur(4px)",
                      }}
                    >
                      No. {p.num}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="label-caps" style={{ color: "var(--accent-teal)" }}>
                      {p.categories.map((c) => t.work.filters[c]).join(" · ")}
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-semibold">
                      {content.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {content.tagline}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: "var(--accent)" }}>
                      {t.work.caseStudy}
                      <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {selected && (
        <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
