"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { site } from "@/data/site";
import { Header } from "./Header";
import { Contact } from "./Contact";
import { TechIcon } from "./TechIcon";

type ThemeConfig = {
  bg: string;
  bgElevated: string;
  fg: string;
  fgMuted: string;
  fgSubtle: string;
  line: string;
};

const darkTheme: ThemeConfig = {
  bg: "#0e0e0e",
  bgElevated: "#181818",
  fg: "#f5f5f5",
  fgMuted: "rgba(245, 245, 245, 0.65)",
  fgSubtle: "rgba(245, 245, 245, 0.4)",
  line: "rgba(255, 255, 255, 0.12)",
};

const lightTheme: ThemeConfig = {
  bg: "#ffffff",
  bgElevated: "#f4f4f4",
  fg: "#111111",
  fgMuted: "rgba(17, 17, 17, 0.65)",
  fgSubtle: "rgba(17, 17, 17, 0.4)",
  line: "rgba(0, 0, 0, 0.12)",
};

const sectionThemes: Record<string, ThemeConfig> = {
  "pa-hero": lightTheme,
  "pa-list": lightTheme,
  "sc-contact": darkTheme,
};

function applyTheme(theme: ThemeConfig) {
  const root = document.documentElement;
  root.style.setProperty("--bg", theme.bg);
  root.style.setProperty("--bg-elevated", theme.bgElevated);
  root.style.setProperty("--fg", theme.fg);
  root.style.setProperty("--fg-muted", theme.fgMuted);
  root.style.setProperty("--fg-subtle", theme.fgSubtle);
  root.style.setProperty("--line", theme.line);
}

export function ProjectsArchiveView() {
  const { projects } = site;
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "showcase">("grid");

  useEffect(() => {
    applyTheme(lightTheme);

    const ids = Object.keys(sectionThemes);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId: string | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of ratios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          const theme = sectionThemes[bestId];
          if (theme) applyTheme(theme);
        }
      },
      { threshold: [0, 0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const years = useMemo(() => {
    const uniqueYears = Array.from(new Set(projects.items.map((item) => item.year))).sort(
      (a, b) => Number(b) - Number(a)
    );
    return ["All", ...uniqueYears];
  }, [projects.items]);

  const filteredProjects = useMemo(() => {
    if (selectedYear === "All") return projects.items;
    return projects.items.filter((item) => item.year === selectedYear);
  }, [projects.items, selectedYear]);

  return (
    <div className="min-h-[100dvh]">
      <Header />

      <main>
        {/* ── Hero ── */}
        <section id="pa-hero" className="pt-28 pb-14 md:pt-36 md:pb-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <Link
                href="/#projects"
                className="link-draw text-xs uppercase tracking-[0.2em] text-fg-muted hover:text-fg"
              >
                <span aria-hidden>←</span>
                <span>Back to Home</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-baseline justify-between gap-4"
            >
              <h1 className="font-display text-[clamp(3.5rem,11.5vw,11.5rem)] leading-[0.88] uppercase tracking-tight text-fg">
                All Projects
              </h1>
              <span className="font-mono text-sm uppercase tracking-[0.2em] text-fg-subtle sm:text-base">
                ({String(projects.items.length).padStart(2, "0")})
              </span>
            </motion.div>

            <div className="mt-10 grid gap-8 border-t border-line pt-8 md:mt-14 md:grid-cols-12 md:gap-10">
              <div className="grid grid-cols-3 gap-4 md:col-span-4 md:flex md:flex-col md:gap-6">
                <div>
                  <span className="block text-xs uppercase tracking-[0.2em] text-fg-subtle">
                    Total Works
                  </span>
                  <span className="mt-1 block text-sm font-medium uppercase tracking-[0.14em] text-fg md:text-base">
                    {String(projects.items.length).padStart(2, "0")} Projects
                  </span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-[0.2em] text-fg-subtle">
                    Timeline
                  </span>
                  <span className="mt-1 block text-sm font-medium uppercase tracking-[0.14em] text-fg md:text-base">
                    2024 — 2026
                  </span>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-[0.2em] text-fg-subtle">
                    Focus
                  </span>
                  <span className="mt-1 block text-sm font-medium uppercase tracking-[0.14em] text-fg md:text-base">
                    Fullstack · Mobile · Web3
                  </span>
                </div>
              </div>

              <div className="md:col-span-7 md:col-start-6">
                <motion.p
                  className="text-lg leading-relaxed text-fg-muted sm:text-xl md:text-2xl"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15 }}
                >
                  A complete index of production systems, offline-first POS ecosystems, interactive 2D RPG platforms, clinical simulators, and Web3 applications designed and engineered end-to-end.
                </motion.p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Filter Bar & Projects List ── */}
        <section id="pa-list" className="pb-24 md:pb-32">
          <div className="container">
            {/* Controls Bar */}
            <div className="mb-12 flex flex-col gap-4 border-y border-line py-5 sm:flex-row sm:items-center sm:justify-between md:mb-16">
              {/* Year Filter Pills */}
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by year">
                {years.map((year) => {
                  const isActive = selectedYear === year;
                  const count =
                    year === "All"
                      ? projects.items.length
                      : projects.items.filter((p) => p.year === year).length;

                  return (
                    <button
                      key={year}
                      type="button"
                      onClick={() => setSelectedYear(year)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] transition-all active:scale-[0.98] ${
                        isActive
                          ? "border-fg bg-fg text-bg"
                          : "border-line text-fg-muted hover:border-fg/40 hover:text-fg"
                      }`}
                    >
                      <span>{year}</span>
                      <span className={`font-mono text-[10px] ${isActive ? "text-bg/75" : "text-fg-subtle"}`}>
                        {String(count).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-2 self-start rounded-full border border-line bg-bg-elevated/50 p-1 sm:self-auto">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-all ${
                    viewMode === "grid"
                      ? "bg-fg text-bg shadow-sm"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                    />
                  </svg>
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("showcase")}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-all ${
                    viewMode === "showcase"
                      ? "bg-fg text-bg shadow-sm"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  <span>Showcase</span>
                </button>
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="border border-line py-20 text-center">
                <p className="font-display text-3xl uppercase text-fg">No projects found</p>
                <p className="mt-2 text-sm text-fg-muted">
                  No entries match the selected filter.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedYear("All")}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-fg px-5 py-2 text-xs uppercase tracking-[0.16em] text-fg transition-colors hover:bg-fg hover:text-bg"
                >
                  Reset Filter
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
                {filteredProjects.map((project, index) => {
                  const visibleTags = project.tags.slice(0, 6);
                  const remainingTags = project.tags.length - visibleTags.length;

                  return (
                    <motion.article
                      key={project.id}
                      className="group flex flex-col justify-between"
                      initial={{ opacity: 0, y: 32 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-8% 0px" }}
                      transition={{
                        duration: 0.65,
                        delay: (index % 2) * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <div>
                        {/* Card Meta Bar */}
                        <div className="mb-4 flex items-center justify-between gap-3 border-b border-line pb-3 text-xs font-medium uppercase tracking-[0.14em] text-fg-muted">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-fg-subtle">{project.id}</span>
                            <span aria-hidden>·</span>
                            <span>{project.role}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span>{project.year}</span>
                            <span aria-hidden>·</span>
                            <span className="text-fg-subtle">{project.status || "Completed"}</span>
                          </div>
                        </div>

                        {/* Image */}
                        <Link
                          href={project.href}
                          className="project-media relative mb-5 block aspect-[16/10] w-full overflow-hidden border border-line"
                        >
                          <div className="media-inner absolute inset-0">
                            <Image
                              src={project.image}
                              alt={project.imageAlt}
                              fill
                              sizes="(max-width: 768px) 100vw, 48vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                        </Link>

                        {/* Title & Subtitle */}
                        <Link href={project.href}>
                          <h2 className="font-display text-4xl leading-none text-fg transition-colors group-hover:text-fg-muted sm:text-5xl">
                            {project.title}
                          </h2>
                        </Link>

                        {project.subtitle ? (
                          <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-fg-muted sm:text-sm">
                            {project.subtitle}
                          </p>
                        ) : null}

                        {/* Tech Stack Pills */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {visibleTags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/5 px-2.5 py-1 text-[11px] uppercase tracking-[0.11em] text-fg-muted"
                            >
                              <TechIcon name={tag} className="h-3 w-3 text-fg" />
                              <span>{tag}</span>
                            </span>
                          ))}
                          {remainingTags > 0 && (
                            <span className="inline-flex items-center rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-fg-subtle">
                              +{remainingTags}
                            </span>
                          )}
                        </div>

                        {/* Description */}
                        <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
                          {project.description}
                        </p>
                      </div>

                      {/* Actions Footer */}
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line/60 pt-4">
                        <Link
                          href={project.href}
                          className="link-draw font-display text-2xl uppercase tracking-wider text-fg"
                        >
                          View Project
                          <span aria-hidden>→</span>
                        </Link>

                        <div className="flex items-center gap-4 text-xs uppercase tracking-[0.14em] text-fg-muted">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-draw hover:text-fg"
                            >
                              Live
                              <span aria-hidden>↗</span>
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link-draw hover:text-fg"
                            >
                              Code
                              <span aria-hidden>↗</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col gap-24 md:gap-32">
                {filteredProjects.map((project, index) => {
                  const isOdd = index % 2 === 1;

                  return (
                    <motion.article
                      key={project.id}
                      className="group"
                      initial={{ opacity: 0, y: 48 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium uppercase tracking-[0.14em] text-fg-muted sm:text-sm">
                          <span className="font-mono text-fg-subtle">{project.id}</span>
                          <span>{project.role}</span>
                        </div>
                        <span className="text-xs font-medium uppercase tracking-[0.14em] text-fg-muted sm:text-sm">
                          {project.year}
                        </span>
                      </div>

                      <div className="grid items-start gap-8 md:grid-cols-12 md:gap-12">
                        <div className={`md:col-span-7 ${isOdd ? "md:order-2 md:col-start-6" : ""}`}>
                          <Link
                            href={project.href}
                            className="project-media relative block aspect-[16/10] w-full overflow-hidden border border-line text-left"
                          >
                            <div className="media-inner absolute inset-0">
                              <Image
                                src={project.image}
                                alt={project.imageAlt}
                                fill
                                sizes="(max-width: 768px) 100vw, 55vw"
                                className="object-cover transition-transform duration-700 hover:scale-105"
                              />
                            </div>
                          </Link>
                        </div>

                        <div
                          className={`flex flex-col justify-center md:col-span-5 ${
                            isOdd ? "md:order-1 md:col-start-1" : "md:col-start-8"
                          }`}
                        >
                          <Link href={project.href}>
                            <h2 className="font-display text-5xl leading-none text-fg transition-colors hover:text-fg-muted sm:text-6xl md:text-7xl">
                              {project.title}
                            </h2>
                          </Link>

                          {project.subtitle ? (
                            <p className="mt-3 text-sm font-medium uppercase tracking-[0.14em] text-fg-muted">
                              {project.subtitle}
                            </p>
                          ) : null}

                          <div className="mt-4 flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.12em] text-fg-muted"
                              >
                                <TechIcon name={tag} className="h-3.5 w-3.5 text-fg" />
                                <span>{tag}</span>
                              </span>
                            ))}
                          </div>

                          <p className="mt-5 max-w-md text-base leading-relaxed text-fg-muted sm:text-lg">
                            {project.description}
                          </p>

                          <div className="mt-6 flex flex-wrap items-center gap-6">
                            <Link
                              href={project.href}
                              className="link-draw w-fit font-display text-2xl uppercase tracking-wider text-fg sm:text-3xl"
                            >
                              View Project
                              <span aria-hidden>→</span>
                            </Link>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-draw w-fit font-display text-2xl uppercase tracking-wider text-fg-muted hover:text-fg sm:text-3xl"
                              >
                                Live
                                <span aria-hidden>↗</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ── Contact & Footer ── */}
        <div id="sc-contact">
          <Contact />
        </div>
      </main>
    </div>
  );
}
