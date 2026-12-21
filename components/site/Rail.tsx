"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Download,
  LayoutGrid,
  Mail,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from "lucide-react";
import { useSite } from "@/lib/site";
import { CV_URL } from "@/lib/i18n";

const SECTIONS = [
  { id: "home", key: "home" as const, Icon: null },
  { id: "work", key: "work" as const, Icon: LayoutGrid },
  { id: "about", key: "about" as const, Icon: User },
  { id: "experience", key: "experience" as const, Icon: Briefcase },
  { id: "contact", key: "contact" as const, Icon: Mail },
];

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState<string>("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const labelPill =
  "pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100";

function RailLink({
  href,
  label,
  active,
  Icon,
  onClick,
}: {
  href: string;
  label: string;
  active: boolean;
  Icon: React.ComponentType<{ size?: number | string; strokeWidth?: number | string }>;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={label}
      aria-current={active ? "true" : undefined}
      className={`group relative flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 ${
        active
          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
          : "text-[var(--text-muted)] hover:text-[var(--accent)]"
      }`}
    >
      <Icon size={20} strokeWidth={active ? 2.2 : 1.8} />
      <span
        className={labelPill}
        style={{
          background: "var(--surface-card)",
          borderColor: "var(--border-strong)",
          color: "var(--text-primary)",
        }}
      >
        {label}
      </span>
    </a>
  );
}

export default function Rail() {
  const { t, lang, toggleLang, theme, toggleTheme } = useSite();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const active = useScrollSpy(SECTIONS.map((s) => s.id));
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const first = drawerRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const navItems = SECTIONS.filter((s) => s.Icon);

  return (
    <>
      {/* ---------- Desktop rail ---------- */}
      <nav
        aria-label="Sections"
        className="fixed inset-y-0 left-0 z-40 hidden w-16 flex-col items-center border-r md:flex"
        style={{
          background: "var(--surface-rail)",
          borderColor: "var(--border)",
        }}
      >
        {/* Monogram */}
        <a
          href="#home"
          aria-label={t.nav.monogramLabel}
          className="mt-6 flex h-11 w-11 items-center justify-center rounded-full font-display text-sm font-semibold"
          style={{ background: "#F5F3EE", color: "#0B0D0E" }}
        >
          MK
        </a>

        {/* Section links */}
        <div className="mt-10 flex flex-col items-center gap-2">
          {navItems.map(({ id, key, Icon }) => (
            <RailLink
              key={id}
              href={`#${id}`}
              label={t.nav[key]}
              Icon={Icon!}
              active={active === id}
            />
          ))}
        </div>

        {/* Bottom controls */}
        <div className="mt-auto mb-6 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.rail.langToggle}
            className="label-caps rounded-full border px-3 py-1.5 transition-colors"
            style={{
              borderColor: "var(--border-strong)",
              color: "var(--text-muted)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "var(--accent)";
              e.currentTarget.style.borderColor = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--text-muted)";
              e.currentTarget.style.borderColor = "var(--border-strong)";
            }}
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>

          <a
            href={CV_URL}
            download
            aria-label={t.hero.socials.cv}
            className="group relative flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent)]"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            <Download size={15} />
            <span
              className={labelPill}
              style={{
                background: "var(--surface-card)",
                borderColor: "var(--border-strong)",
                color: "var(--text-primary)",
              }}
            >
              {t.rail.cv}
            </span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.rail.themeToLight : t.rail.themeToDark}
            className="group relative flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent)]"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            <span
              className={labelPill}
              style={{
                background: "var(--surface-card)",
                borderColor: "var(--border-strong)",
                color: "var(--text-primary)",
              }}
            >
              {theme === "dark" ? t.rail.themeToLight : t.rail.themeToDark}
            </span>
          </button>
        </div>
      </nav>

      {/* ---------- Mobile top bar + drawer ---------- */}
      <header
        className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b px-4 py-3 md:hidden"
        style={{
          background: "var(--surface-rail)",
          borderColor: "var(--border)",
        }}
      >
        <a
          href="#home"
          aria-label={t.nav.monogramLabel}
          className="flex h-9 w-9 items-center justify-center rounded-full font-display text-xs font-semibold"
          style={{ background: "#F5F3EE", color: "#0B0D0E" }}
        >
          MK
        </a>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.rail.langToggle}
            className="label-caps rounded-full border px-3 py-1.5"
            style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }}
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.rail.themeToLight : t.rail.themeToDark}
            className="flex h-9 w-9 items-center justify-center rounded-full border"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={t.nav.menu}
            aria-expanded={drawerOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            <Menu size={18} />
          </button>
        </div>
      </header>

      {/* Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0"
            style={{ background: "rgba(0,0,0,0.5)" }}
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            className="absolute inset-y-0 right-0 flex w-72 flex-col border-l p-6"
            style={{ background: "var(--surface-rail)", borderColor: "var(--border)" }}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-semibold">MK</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={t.nav.close}
                className="flex h-9 w-9 items-center justify-center rounded-full border"
                style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
              >
                <X size={18} />
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-1" aria-label="Sections">
              {SECTIONS.map(({ id, key, Icon }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={active === id ? "true" : undefined}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-base transition-colors"
                  style={{
                    color: active === id ? "var(--accent)" : "var(--text-primary)",
                    background: active === id ? "var(--surface-card)" : "transparent",
                  }}
                >
                  {Icon && <Icon size={18} />}
                  {t.nav[key]}
                </a>
              ))}
            </nav>
            <a
              href={CV_URL}
              download
              className="btn-outline mt-auto"
            >
              <Download size={16} /> {t.rail.cv}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
