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

import * as React from "react"
import { cn } from "@/lib/utils"

export interface BarsLoaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function BarsLoader({ className, ...props }: BarsLoaderProps) {
  return (
    <>
      <style>{`
        .ld-bars-loader-bars{display:flex;gap:6px;align-items:center;height:40px}
.ld-bars-loader-bars i{width:6px;height:100%;border-radius:var(--r-pill);background:currentColor;animation:bars-loader-bars 1s ease-in-out infinite}
.ld-bars-loader-bars i:nth-child(1){animation-delay:0s}
.ld-bars-loader-bars i:nth-child(2){animation-delay:.12s}
.ld-bars-loader-bars i:nth-child(3){animation-delay:.24s}
.ld-bars-loader-bars i:nth-child(4){animation-delay:.36s}
.ld-bars-loader-bars i:nth-child(5){animation-delay:.48s}
@keyframes bars-loader-bars{0%,to{transform:scaleY(.3);opacity:.35}50%{transform:scaleY(1);opacity:1}}
      `}</style>
      <div className={cn("", className)} {...props}>
        <div className="ld-bars-loader-bars"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i></div>
      </div>
    </>
  )
}


export default BarsLoader;
