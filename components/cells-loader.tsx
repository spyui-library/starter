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

export interface CellsLoaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function CellsLoader({ className, ...props }: CellsLoaderProps) {
  return (
    <>
      <style>{`
        .ld-cells-loader-cells{display:grid;grid-template-columns:repeat(3,12px);gap:5px}
.ld-cells-loader-cells i{width:12px;height:12px;border-radius:3px;background:currentColor;animation:cells-loader-cells 1.3s ease-in-out infinite}
.ld-cells-loader-cells i:nth-child(1){animation-delay:0s}
.ld-cells-loader-cells i:nth-child(2){animation-delay:.1s}
.ld-cells-loader-cells i:nth-child(3){animation-delay:.2s}
.ld-cells-loader-cells i:nth-child(4){animation-delay:.1s}
.ld-cells-loader-cells i:nth-child(5){animation-delay:.2s}
.ld-cells-loader-cells i:nth-child(6){animation-delay:.3s}
.ld-cells-loader-cells i:nth-child(7){animation-delay:.2s}
.ld-cells-loader-cells i:nth-child(8){animation-delay:.3s}
.ld-cells-loader-cells i:nth-child(9){animation-delay:.4s}
@keyframes cells-loader-cells{0%,70%,to{transform:scale(1);opacity:1}35%{transform:scale(.1);opacity:.3}}
      `}</style>
      <div className={cn("", className)} {...props}>
        <div className="ld-cells-loader-cells"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i></div>
      </div>
    </>
  )
}


export default CellsLoader;
