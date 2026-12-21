"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, GraduationCap, Languages, Users } from "lucide-react";
import { useSite } from "@/lib/site";

const BENTO_ICONS = [GraduationCap, Award, Users, Languages] as const;

export default function About() {
  const { t } = useSite();
  const bentoKeys = ["education", "certifications", "leadership", "languages"] as const;

  return (
    <section id="about" className="px-6 py-24 md:px-16 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow label-caps">— {t.about.eyebrow}</p>
        </motion.div>

        <div className="mt-8 grid items-start gap-12 lg:grid-cols-[340px_1fr]">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl"
            style={{ border: "1px solid var(--border)" }}
          >
            <Image
              src="/koneImg.png"
              alt="Moussa Koné"
              fill
              sizes="(max-width: 1024px) 100vw, 340px"
              className="object-cover object-top"
              priority={false}
            />
          </motion.div>

          {/* Narrative + bento */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="font-display text-4xl font-semibold tracking-tight md:text-5xl"
            >
              {t.about.title}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 space-y-4 text-base leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {bentoKeys.map((key, i) => {
                const Icon = BENTO_ICONS[i];
                const item = t.about.bento[key];
                return (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="card-surface p-5 transition-colors hover:border-[var(--accent)]"
                  >
                    <Icon size={20} style={{ color: "var(--accent)" }} aria-hidden="true" />
                    <h3 className="mt-3 text-sm font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Skill domains strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 border-y py-8"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="label-caps mb-5" style={{ color: "var(--accent)" }}>
            {t.about.skillsTitle}
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {t.about.skillGroups.map((g) => (
              <div key={g.label} className="min-w-[220px] flex-1">
                <p className="label-caps mb-2" style={{ color: "var(--text-muted)" }}>
                  {g.label}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>
                  {g.items}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
