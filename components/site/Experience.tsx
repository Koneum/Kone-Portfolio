"use client";

import React from "react";
import { motion } from "framer-motion";
import { useSite } from "@/lib/site";

export default function Experience() {
  const { t } = useSite();

  return (
    <section id="experience" className="px-6 py-24 md:px-16 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow label-caps">— {t.experience.eyebrow}</p>
          <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            {t.experience.title}
          </h2>
        </motion.div>

        {/* Career */}
        <div className="mt-12">
          <h3 className="label-caps mb-5" style={{ color: "var(--text-muted)" }}>
            {t.experience.careerTitle}
          </h3>
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {t.experience.career.map((c, i) => (
              <motion.li
                key={`${c.org}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.06 }}
                className="card-surface flex flex-col gap-2 p-5 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="label-caps" style={{ color: "var(--accent-teal)" }}>
                    {c.period.replace("Present", t.experience.present)}
                  </span>
                </div>
                <h4 className="font-display text-lg font-semibold">{c.role}</h4>
                <p className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                  {c.org}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {c.desc}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Process */}
        <div className="mt-16">
          <h3 className="label-caps mb-5" style={{ color: "var(--text-muted)" }}>
            {t.experience.processTitle}
          </h3>
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.experience.process.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-surface flex flex-col gap-3 p-5 transition-colors hover:border-[var(--accent)]"
              >
                <span className="font-display text-3xl font-semibold" style={{ color: "var(--accent)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="text-sm font-semibold">{s.title}</h4>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {s.desc}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
