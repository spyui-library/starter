"use client";
/* SPDX-License-Identifier: MIT
 * License scope: this source file only.
 * MIT License
 *
 * Copyright (c) 2026 Yugha S. (Spy UI)
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
// Source: Spy UI – Animated React & Next.js UI Component Library | https://spyui.online

// TaskProgress — animated AI task progress indicator
// Shows a rotating SVG spinner with a scrolling log of task steps

import { useEffect, useRef, useState } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────

interface TaskStage {
  label: string;
  steps: string[];
}

const STAGES: TaskStage[] = [
  {
    label: "Searching the web",
    steps: [
      "Initializing search index...",
      "Querying knowledge base...",
      "Fetching 6 sources...",
      "Parsing page content...",
      "Ranking results by relevance...",
    ],
  },
  {
    label: "Processing results",
    steps: [
      "Extracting key data points...",
      "Cross-referencing sources...",
      "Filtering low-confidence entries...",
      "Aggregating findings...",
      "Preparing structured output...",
      "Running consistency checks...",
    ],
  },
  {
    label: "Generating response",
    steps: [
      "Drafting initial response...",
      "Checking tone and clarity...",
      "Injecting context snippets...",
      "Validating output format...",
      "Finalizing answer...",
    ],
  },
];

const ROW_H = 28;
const VISIBLE = 3;

// ─── Spinner ──────────────────────────────────────────────────────────────────

function RingSpinner({ pct }: { pct: number }) {
  const circumference = 2 * Math.PI * 44;
  const dash = (pct / 100) * circumference;

  return (
    <svg
      viewBox="0 0 100 100"
      className="h-7 w-7"
      aria-label={`Progress ${Math.round(pct)}%`}
      role="img"
    >
      <title>Task progress</title>
      {/* Track */}
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="8" className="text-zinc-200 dark:text-zinc-700" />
      {/* Progress arc */}
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke="#00bf63"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circumference}`}
        transform="rotate(-90 50 50)"
        style={{ transition: "stroke-dasharray 0.6s ease" }}
      />
      {/* Spin dots */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <circle
          key={deg}
          cx="50"
          cy="6"
          r="3"
          fill={i % 2 === 0 ? "#00bf63" : "#a3e635"}
          opacity="0.6"
          style={{
            transformOrigin: "50px 50px",
            animation: `spin${i % 2 === 0 ? "Cw" : "Ccw"} ${6 + i * 0.4}s linear infinite`,
            transform: `rotate(${deg}deg)`,
          }}
        />
      ))}
      <style>{`
        @keyframes spinCw  { to { transform: rotate(360deg);  } }
        @keyframes spinCcw { to { transform: rotate(-360deg); } }
      `}</style>
    </svg>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export interface TaskProgressProps {
  stages?: TaskStage[];
  stepIntervalMs?: number;
}

export function TaskProgress({
  stages = STAGES,
  stepIntervalMs = 1800,
}: TaskProgressProps) {
  const [stageIdx, setStageIdx] = useState(0);
  const [rows, setRows] = useState<{ text: string; line: number }[]>([]);
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const stage = stages[stageIdx];
  const totalSteps = stage.steps.length;
  const progress = ((stageIdx / stages.length) * 100);

  // Seed initial rows on stage change
  useEffect(() => {
    const initial = stage.steps
      .slice(0, Math.min(VISIBLE + 1, totalSteps))
      .map((text, i) => ({ text, line: i + 1 }));
    setRows(initial);
    setScrollTop(0);
  }, [stageIdx, stage.steps, totalSteps]);

  // Advance one step every interval
  useEffect(() => {
    const id = setInterval(() => {
      setScrollTop((prev) => {
        const firstIdx = Math.floor(prev / ROW_H);
        const nextIdx = firstIdx + VISIBLE;

        if (nextIdx >= totalSteps) {
          // Move to next stage
          setStageIdx((s) => (s + 1) % stages.length);
          return 0;
        }

        setRows((r) => {
          if (nextIdx < totalSteps && !r.find((x) => x.line === nextIdx + 1)) {
            return [...r, { text: stage.steps[nextIdx], line: nextIdx + 1 }];
          }
          return r;
        });

        return prev + ROW_H;
      });
    }, stepIntervalMs);

    return () => clearInterval(id);
  }, [stage.steps, stages.length, stageIdx, stepIntervalMs, totalSteps]);

  // Sync scroll
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = scrollTop;
    }
  }, [scrollTop]);

  return (
    <div className="flex flex-col gap-3 w-64">
      {/* Stage header */}
      <div className="flex items-center gap-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
        <RingSpinner pct={progress} />
        <span>{stage.label}…</span>
      </div>

      {/* Scrolling log */}
      <div className="relative overflow-hidden rounded-lg">
        <div
          ref={containerRef}
          className="h-[84px] overflow-hidden font-mono text-xs"
          style={{ scrollBehavior: "smooth" }}
        >
          {rows.map((row) => (
            <div
              key={`${stageIdx}-${row.line}`}
              className="flex h-[28px] items-center gap-3 px-2"
            >
              <span className="w-5 shrink-0 text-right tabular-nums text-zinc-400 dark:text-zinc-600">
                {row.line}
              </span>
              <span className="text-zinc-700 dark:text-zinc-300">{row.text}</span>
            </div>
          ))}
        </div>

        {/* Top fade mask */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-background to-transparent"
        />
        {/* Bottom fade mask */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-background to-transparent"
        />
      </div>
    </div>
  );
}

export default TaskProgress;
