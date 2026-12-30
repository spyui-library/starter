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

import * as React from "react";

// OrbitButton — a button surrounded by orbiting dots that collapse inward on hover
// Dots scatter on mount, converge toward center on interaction

import { motion, useAnimation } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { Magnet } from "lucide-react";
import { cn } from "@/lib/utils";

export interface OrbitButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dotCount?: number;
  orbitRadius?: number;
  label?: string;
  activeLabel?: string;
}

interface OrbitDot {
  id: number;
  scatterX: number;
  scatterY: number;
}

function buildDots(count: number, radius: number): OrbitDot[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * 2 * Math.PI;
    const jitter = () => (Math.random() - 0.5) * radius * 0.4;
    return {
      id: i,
      scatterX: Math.cos(angle) * radius + jitter(),
      scatterY: Math.sin(angle) * radius + jitter(),
    };
  });
}

export function OrbitButton({
  dotCount = 12,
  orbitRadius = 48,
  label = "Hover me",
  activeLabel = "Attracting",
  className,
  ...rest
}: OrbitButtonProps) {
  const [active, setActive] = useState(false);
  const [dots, setDots] = useState<OrbitDot[]>([]);
  const controls = useAnimation();

  useEffect(() => {
    setDots(buildDots(dotCount, orbitRadius));
  }, [dotCount, orbitRadius]);

  const onEnter = useCallback(async () => {
    setActive(true);
    await controls.start({
      x: 0,
      y: 0,
      transition: { type: "spring", stiffness: 45, damping: 9 },
    });
  }, [controls]);

  const onLeave = useCallback(async () => {
    setActive(false);
    await controls.start((i: number) => ({
      x: dots[i]?.scatterX ?? 0,
      y: dots[i]?.scatterY ?? 0,
      transition: { type: "spring", stiffness: 90, damping: 14 },
    }));
  }, [controls, dots]);

  return (
    <button
      type="button"
      className={cn(
        "relative inline-flex min-w-40 touch-none select-none items-center justify-center gap-2",
        "rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors duration-300",
        "border-[#00bf63]/40 bg-[#00bf63]/10 text-[#00bf63]",
        "hover:bg-[#00bf63]/20",
        "dark:border-[#00bf63]/30 dark:bg-[#00bf63]/10 dark:hover:bg-[#00bf63]/20",
        className
      )}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onTouchStart={onEnter}
      onTouchEnd={onLeave}
      {...rest}
    >
      {/* Orbiting dots */}
      {dots.map((dot, idx) => (
        <motion.span
          key={dot.id}
          custom={idx}
          animate={controls}
          initial={{ x: dot.scatterX, y: dot.scatterY }}
          className={cn(
            "pointer-events-none absolute h-1.5 w-1.5 rounded-full transition-opacity duration-300",
            "bg-[#00bf63]",
            active ? "opacity-90" : "opacity-30"
          )}
        />
      ))}

      {/* Label */}
      <Magnet
        className={cn(
          "h-4 w-4 transition-transform duration-300",
          active && "scale-110"
        )}
      />
      {active ? activeLabel : label}
    </button>
  );
}

export default OrbitButton;
