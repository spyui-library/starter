"use client"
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

import { motion } from "motion/react"

interface GraphCardProps {
  title?: string;
  value?: string;
  description?: string;
}

export const GraphCard = ({
  title = "Revenue Growth",
  value = "+150%",
  description = "Experience exponential growth with our advanced analytics and tracking features."
}: GraphCardProps) => (
  <div
    className={
      'group overflow-hidden rounded-3xl border border-neutral-200/50 dark:border-neutral-800/50 w-full h-full flex flex-col relative bg-white dark:bg-neutral-950 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2'
    }
  >
    <div className={'absolute z-10 top-0 left-0 p-8 dark:text-neutral-100 text-neutral-900 w-full'}>
      <div className={'font-medium text-muted-foreground text-sm mb-1 uppercase tracking-wider'}>{title}</div>
      <div className={'font-bold text-4xl mb-2'}>{value}</div>
      <p className="text-sm text-muted-foreground max-w-[240px] leading-relaxed opacity-90">
        {description}
      </p>
    </div>
    <div className={'flex-1 w-full h-full dark:bg-neutral-950 bg-white dark:bg-grid-neutral-700 bg-grid-neutral-200 flex items-end pt-20'}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 653 465" preserveAspectRatio="none" className="w-full h-full">
        {/* Fill underneath (animates second) */}
        <motion.path
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 1.6, ease: "easeOut" }}
          d="M0 460.694c6.6-3.13 19.8-11.272 33-15.654s19.8-2.814 33-6.257 19.8.365 33-10.955 19.8-32.07 33-45.643c13.2-13.572 19.8-16.08 33-22.22s19.8-5.647 33-8.48c13.2-2.832 19.8 5.901 33-5.68 13.2-11.582 19.8-37.759 33-52.226 13.2-14.468 19.8-28.263 33-20.112 13.2 8.15 19.8 59.038 33 60.863 13.2 1.824 19.8-43.269 33-51.741s19.8 24.488 33 9.38c13.2-15.11 19.8-81.825 33-84.923s19.8 54.76 33 69.432 19.8 34.912 33 3.931 19.8-148.752 33-158.837c13.2-10.086 19.8 111.943 33 108.409 13.2-3.535 19.8-97.635 33-126.082s19.8-7.562 33-16.152 26.4-21.438 33-26.798L653 465H0Z"
          className={'dark:fill-primary/80 fill-primary/80'}
        />
        {/* Stroke line (animates first) */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
          d="M0 460.694c6.6-3.13 19.8-11.272 33-15.654s19.8-2.814 33-6.257 19.8.365 33-10.955 19.8-32.07 33-45.643c13.2-13.572 19.8-16.08 33-22.22s19.8-5.647 33-8.48c13.2-2.832 19.8 5.901 33-5.68 13.2-11.582 19.8-37.759 33-52.226 13.2-14.468 19.8-28.263 33-20.112 13.2 8.15 19.8 59.038 33 60.863 13.2 1.824 19.8-43.269 33-51.741s19.8 24.488 33 9.38c13.2-15.11 19.8-81.825 33-84.923s19.8 54.76 33 69.432 19.8 34.912 33 3.931 19.8-148.752 33-158.837c13.2-10.086 19.8 111.943 33 108.409 13.2-3.535 19.8-97.635 33-126.082s19.8-7.562 33-16.152 26.4-21.438 33-26.798"
          fill="none"
          className={'dark:stroke-primary stroke-primary'}
          strokeWidth="4"
          style={{ filter: "drop-shadow(0 4px 12px hsl(var(--primary) / 0.5))" }}
        />
      </svg>
    </div>
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
  </div>
)


export default GraphCard;
