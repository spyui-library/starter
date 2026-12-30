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
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { X, ChevronDown } from "lucide-react";

export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
}

export interface TeamDirectoryProps {
  title?: string;
  members: TeamMember[];
  className?: string;
}

export function TeamDirectory({
  title = "Team Members",
  members,
  className,
}: TeamDirectoryProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  // When closed, we show max 4 avatars
  const visibleMembers = isOpen ? members : members.slice(0, 4);
  const hiddenCount = members.length - 4;

  return (
    <motion.div
      layout
      className={cn(
        "relative overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-transparent flex flex-col",
        isOpen ? "rounded-[30px] p-6 w-full max-w-2xl" : "rounded-full p-2 pr-6 w-fit",
        className
      )}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      {/* Top Bar (only visible when open) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: "auto", marginBottom: 24 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            className="overflow-hidden"
          >
            <div className="flex items-center justify-between bg-white dark:bg-neutral-800 rounded-2xl px-6 py-4 shadow-sm dark:shadow-none">
              <span className="text-neutral-900 dark:text-white text-xl font-semibold">{title}</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors p-2"
                aria-label="Close directory"
              >
                <X size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex items-center">
        {/* Avatars Container */}
        <motion.ul
          layout
          className={cn(
            "grid gap-4",
            isOpen
              ? "grid-cols-3 sm:grid-cols-4 w-full"
              : "flex items-center -space-x-4"
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleMembers.map((member, i) => (
              <motion.li
                key={member.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                  mass: 0.8,
                }}
                className={cn(
                  "flex flex-col items-center justify-center cursor-pointer group",
                  !isOpen && "relative shadow-lg rounded-full"
                )}
                style={{ zIndex: visibleMembers.length - i }}
                onClick={() => !isOpen && setIsOpen(true)}
              >
                <div
                  className={cn(
                    "rounded-full border-2 overflow-hidden bg-white dark:bg-neutral-800 transition-all duration-300",
                    isOpen
                      ? "w-20 h-20 sm:w-24 sm:h-24 border-neutral-200 dark:border-neutral-700 group-hover:border-green-500"
                      : "w-12 h-12 border-white dark:border-neutral-800 group-hover:border-neutral-300 dark:group-hover:border-neutral-600 shadow-sm dark:shadow-none"
                  )}
                >
                  {/* Using standard img to avoid next/image requirement in generic components */}
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <AnimatePresence>
                  {isOpen && (
                    <motion.span
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: "auto", marginTop: 8 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      className="text-neutral-700 dark:text-neutral-300 text-sm font-medium"
                    >
                      {member.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* Closed state trigger button (Right side) */}
        <AnimatePresence>
          {!isOpen && hiddenCount > 0 && (
            <motion.button
              layout
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20, position: "absolute" }}
              onClick={() => setIsOpen(true)}
              className="ml-6 flex items-center gap-1 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
            >
              <span className="font-semibold text-lg">+{hiddenCount}</span>
              <ChevronDown size={16} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom CTA (only visible when open) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 24 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <button className="w-full py-3 bg-white hover:bg-neutral-50 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-900 dark:text-white shadow-sm dark:shadow-none rounded-xl font-medium transition-colors">
              View All
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default TeamDirectory;
