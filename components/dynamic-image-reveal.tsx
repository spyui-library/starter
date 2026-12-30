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

// ImageReveal — Cursor-following image reveal with clip-path mask

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface RevealGalleryItem {
  id: string;
  imageSrc: string;
  title: string;
}

export function DynamicImageReveal({
  items = [],
  className,
}: {
  items?: RevealGalleryItem[];
  className?: string;
}) {
  const [activeItem, setActiveItem] = useState<RevealGalleryItem | null>(null);
  const [isDesktop, setIsDesktop] = useState(true);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const animatedX = useSpring(pointerX, { stiffness: 400, damping: 50 });
  const animatedY = useSpring(pointerY, { stiffness: 400, damping: 50 });

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setIsDesktop(entry.contentRect.width >= 600); // 600px is a good breakpoint for the container
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
  };

  const handlePointerEnter = (item: RevealGalleryItem) => {
    setActiveItem(item);
  };

  const handlePointerLeave = () => {
    setActiveItem(null);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative mx-auto w-full min-h-fit bg-background rounded-xl border border-border",
        className
      )}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      {items.map((item, index) => (
        <div
          key={item.id}
          className={cn(
            "px-6 py-4 md:py-6 cursor-pointer relative group",
            isDesktop ? "flex items-center justify-between" : "block"
          )}
          onMouseEnter={() => handlePointerEnter(item)}
        >
          {!isDesktop && (
            <img
              src={item.imageSrc}
              className="w-full h-40 object-cover rounded-xl mb-4 shadow-sm"
              alt={item.title}
            />
          )}
          <h3
            className={cn(
              "uppercase font-bold leading-none relative transition-colors duration-400 ease-out",
              isDesktop ? "text-3xl md:text-4xl" : "text-xl",
              activeItem?.id === item.id
                ? "mix-blend-difference z-20 text-white" // text-white creates perfect contrast with mix-blend-difference
                : "text-foreground"
            )}
          >
            {item.title}
          </h3>
          <div
            className={cn(
              "p-2 rounded-full transition-all duration-400 ease-out items-center justify-center",
              isDesktop ? "flex" : "hidden",
              activeItem?.id === item.id
                ? "mix-blend-difference z-20 bg-white text-black" // high contrast inversion
                : "text-muted-foreground"
            )}
          >
            <ArrowUpRight className="w-6 h-6" />
          </div>
          <div
            className={cn(
              "h-[1px] absolute bottom-0 left-0 transition-all duration-500 ease-out",
              activeItem?.id === item.id ? "w-full bg-foreground" : "w-full bg-border",
              index === items.length - 1 && "hidden"
            )}
          />
        </div>
      ))}

      {isDesktop && activeItem && (
        <motion.img
          src={activeItem.imageSrc}
          alt={activeItem.title}
          className="absolute z-30 object-cover w-[180px] h-[240px] md:w-[240px] md:h-[320px] rounded-2xl pointer-events-none shadow-xl border border-border"
          style={{
            left: animatedX,
            top: animatedY,
            x: "-50%",
            y: "-50%",
          }}
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
          transition={{ type: "spring", stiffness: 400, damping: 40 }}
        />
      )}
    </div>
  );
}

export default DynamicImageReveal;
