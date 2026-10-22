"use client";

import React, { useState, useRef, useLayoutEffect, useMemo } from "react";
import { ContributionData, ContributionDay } from "@/lib/github";

const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-white/[0.04] border border-white/[0.02]",
  1: "bg-emerald-950/90 border border-emerald-800/40",
  2: "bg-emerald-700/90",
  3: "bg-emerald-500",
  4: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]",
};

interface Props {
  data: ContributionData;
}

export function GithubActivityClient({ data }: Props) {
  const { weeks, stats, username } = data;

  const [hovered, setHovered] = useState<{
    day: ContributionDay;
    left: number;
    top: number;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }),
    []
  );

  // Month labels with column indices (skip if too close to previous)
  const monthLabels = useMemo(() => {
    const labels: { index: number; label: string }[] = [];
    let lastMonth = -1;
    let lastIndex = -10;

    weeks.forEach((week, weekIdx) => {
      const firstValidDay = week.find((d) => d && d.date);
      if (firstValidDay) {
        const month = new Date(firstValidDay.date + "T00:00:00Z").getUTCMonth();
        if (month !== lastMonth && weekIdx - lastIndex >= 3) {
          lastMonth = month;
          lastIndex = weekIdx;
          const label = new Intl.DateTimeFormat("en-US", {
            month: "short",
            timeZone: "UTC",
          }).format(new Date(firstValidDay.date + "T00:00:00Z"));
          labels.push({ index: weekIdx, label });
        }
      }
    });

    return labels;
  }, [weeks]);

  useLayoutEffect(() => {
    const tooltip = tooltipRef.current;
    const container = containerRef.current;
    if (!tooltip || !container || !hovered) return;

    const halfWidth = tooltip.offsetWidth / 2;
    const leftPos = Math.min(Math.max(hovered.left, halfWidth), container.clientWidth - halfWidth);
    tooltip.style.left = `${leftPos}px`;
    tooltip.style.top = `${hovered.top}px`;
  }, [hovered]);

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Bento Card Shell — Pure Dark Glass Aesthetic */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121212]/80 p-6 backdrop-blur-md transition-all duration-300 md:rounded-3xl md:p-8">
        {/* Header Stats Bar */}
        <div className="mb-8 flex flex-col gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          {/* User profile identifier */}
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${username} on GitHub`}
            className="group flex items-center gap-3.5 transition-opacity hover:opacity-85"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-fg transition-colors group-hover:border-white/25 group-hover:bg-white/[0.08]">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl tracking-wider text-fg sm:text-2xl">
                @{username}
              </span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-fg-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
              >
                <path d="M5 11L11 5M11 5H6M11 5V10" />
              </svg>
            </div>
          </a>

          {/* Clean Numerical Stats */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <div>
              <p className="text-[0.68rem] font-mono uppercase tracking-widest text-fg-subtle">
                Yearly Output
              </p>
              <p className="font-display text-2xl tracking-wide text-fg sm:text-3xl">
                {stats.total.toLocaleString()}
                <span className="ml-1 text-xs font-mono font-normal text-fg-muted">
                  contributions
                </span>
              </p>
            </div>

            <div>
              <p className="text-[0.68rem] font-mono uppercase tracking-widest text-fg-subtle">
                Longest Streak
              </p>
              <p className="font-display text-2xl tracking-wide text-fg sm:text-3xl">
                {stats.longestStreak}
                <span className="ml-1 text-xs font-mono font-normal text-fg-muted">days</span>
              </p>
            </div>

            <div>
              <p className="text-[0.68rem] font-mono uppercase tracking-widest text-fg-subtle">
                Busiest Day
              </p>
              <p className="font-display text-2xl tracking-wide text-fg sm:text-3xl">
                {stats.busiest.count}
                <span className="ml-1 text-xs font-mono font-normal text-fg-muted">commits</span>
              </p>
            </div>
          </div>
        </div>

        {/* Heat Map Scrollable Area */}
        <div className="relative overflow-x-auto pb-2 scrollbar-none">
          <div
            ref={containerRef}
            onPointerOver={(e) => {
              const target = e.target as HTMLElement;
              const { date, count, level } = target.dataset;
              if (!date) return setHovered(null);

              setHovered({
                day: { date, count: Number(count), level: Number(level) },
                left: target.offsetLeft + target.offsetWidth / 2,
                top: target.offsetTop,
              });
            }}
            onPointerLeave={() => setHovered(null)}
            className="relative min-w-[720px] select-none"
          >
            {/* Non-truncated Month Labels Bar */}
            <div className="relative mb-2.5 h-4 text-[0.68rem] font-mono uppercase tracking-wider text-fg-subtle">
              {monthLabels.map((m) => (
                <span
                  key={m.label + m.index}
                  className="absolute"
                  style={{ left: `${(m.index / weeks.length) * 100}%` }}
                >
                  {m.label}
                </span>
              ))}
            </div>

            {/* Main Grid: 7 Rows x 53 Weeks */}
            <div className="flex gap-2">
              {/* Day Labels (Mon, Wed, Fri) */}
              <div className="flex flex-col justify-between py-0.5 text-[0.6rem] font-mono text-fg-subtle">
                <span className="h-2.5 leading-none sm:h-3">Mon</span>
                <span className="h-2.5 leading-none sm:h-3">Wed</span>
                <span className="h-2.5 leading-none sm:h-3">Fri</span>
              </div>

              {/* Day Cells */}
              <div
                className="grid flex-1 grid-flow-col grid-rows-7 gap-[2.5px] sm:gap-[3px]"
                style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
              >
                {weeks.flatMap((week, weekIdx) =>
                  Array.from({ length: 7 }, (_, dayIdx) => {
                    const day = weekIdx === 0 ? week[dayIdx - (7 - week.length)] : week[dayIdx];
                    const level = day ? day.level : 0;

                    return (
                      <div
                        key={`${weekIdx}-${dayIdx}`}
                        data-date={day?.date}
                        data-count={day?.count ?? 0}
                        data-level={level}
                        className={`aspect-square w-full rounded-[2px] transition-transform duration-100 ${
                          day ? LEVEL_CLASSES[level] || LEVEL_CLASSES[0] : "opacity-0"
                        } hover:scale-125 hover:ring-1 hover:ring-white/80 hover:z-20`}
                      />
                    );
                  })
                )}
              </div>
            </div>

            {/* Precision Tooltip */}
            <div
              ref={tooltipRef}
              className={`pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-[calc(100%+0.6rem)] rounded-xl border border-white/10 bg-[#18181b] px-3 py-1.5 text-xs whitespace-nowrap text-fg shadow-2xl transition-opacity duration-150 ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
            >
              {hovered && (
                <div className="flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      hovered.day.count > 0 ? "bg-emerald-400" : "bg-fg-subtle"
                    }`}
                  />
                  <span>
                    <strong className="font-semibold text-fg">
                      {hovered.day.count}{" "}
                      {hovered.day.count === 1 ? "contribution" : "contributions"}
                    </strong>{" "}
                    on {dateFormatter.format(new Date(`${hovered.day.date}T00:00:00Z`))}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legend */}
        <div className="mt-6 flex items-center justify-end border-t border-white/10 pt-4">
          <div className="flex items-center gap-2 text-[0.65rem] font-mono text-fg-subtle">
            <span>Less</span>
            <div className="flex items-center gap-1">
              <span className={`h-2.5 w-2.5 rounded-[2px] ${LEVEL_CLASSES[0]}`} />
              <span className={`h-2.5 w-2.5 rounded-[2px] ${LEVEL_CLASSES[1]}`} />
              <span className={`h-2.5 w-2.5 rounded-[2px] ${LEVEL_CLASSES[2]}`} />
              <span className={`h-2.5 w-2.5 rounded-[2px] ${LEVEL_CLASSES[3]}`} />
              <span className={`h-2.5 w-2.5 rounded-[2px] ${LEVEL_CLASSES[4]}`} />
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
