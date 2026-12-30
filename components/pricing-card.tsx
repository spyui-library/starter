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

// PricingCard — Feature-rich pricing tier card with CTA

import { useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useMotionTemplate, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

export interface PricingCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  radius?: string;
  tiltIntensity?: number;
  animDuration?: number;
  animEasing?: string;
  bgClassName?: string;
}

export function PricingCard({
  children,
  className,
  glowColor = "#00bf63",
  radius = "32px",
  tiltIntensity = 0.5,
  animDuration = 0.25,
  animEasing = "easeOut",
  bgClassName = "bg-background/80 backdrop-blur-xl",
}: PricingCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  
  const ptrX = useSpring(x, { stiffness: 300, damping: 30 });
  const ptrY = useSpring(y, { stiffness: 300, damping: 30 });

  const tiltX = useTransform(ptrY, [0, 1], [tiltIntensity * 18, -tiltIntensity * 18]);
  const tiltY = useTransform(ptrX, [0, 1], [-tiltIntensity * 18, tiltIntensity * 18]);

  const onPointerMove = (e: React.PointerEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    x.set(relX);
    y.set(relY);
  };
  
  const onPointerLeave = () => {
    setHovering(false);
    x.set(0.5);
    y.set(0.5);
  };

  const pctX = useTransform(ptrX, (v) => `${v * 100}%`);
  const pctY = useTransform(ptrY, (v) => `${v * 100}%`);

  const dynamicGlow = useMotionTemplate`radial-gradient(circle at ${pctX} ${pctY}, ${glowColor} 0%, transparent 75%)`;

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={onPointerMove}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={onPointerLeave}
      style={{
        perspective: 1200,
        borderRadius: radius,
      }}
      className={cn("relative w-full max-w-[340px] h-auto isolate", className)}
    >
      <motion.div
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full rounded-2xl overflow-hidden border border-border shadow-2xl"
      >
        <motion.div
          className="absolute inset-0 rounded-2xl z-0"
          style={{
            background: dynamicGlow,
            transition: `opacity ${animDuration}s ${animEasing}`,
            opacity: hovering ? 0.75 : 0,
            pointerEvents: "none",
          }}
        />

        <div
          className={cn(
            "relative z-10 w-full h-full p-6 text-foreground",
            bgClassName
          )}
          style={{ borderRadius: radius }}
        >
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}


export default PricingCard;
