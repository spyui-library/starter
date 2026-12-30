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

export interface SpiralLoaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function SpiralLoader({ className, ...props }: SpiralLoaderProps) {
  return (
    <>
      <style>{`
        .ld-spiral{position:relative;width:48px;height:48px}
.ld-spiral i{position:absolute;top:0;left:50%;width:7px;height:7px;margin-left:-3.5px;border-radius:50%;background:currentColor;transform-origin:3.5px 24px;animation:spiral-loader-fade8 1.2s linear infinite}
.ld-spiral i:nth-child(1){transform:rotate(0);animation-delay:-1.05s}
.ld-spiral i:nth-child(2){transform:rotate(45deg);animation-delay:-.9s}
.ld-spiral i:nth-child(3){transform:rotate(90deg);animation-delay:-.75s}
.ld-spiral i:nth-child(4){transform:rotate(135deg);animation-delay:-.6s}
.ld-spiral i:nth-child(5){transform:rotate(180deg);animation-delay:-.45s}
.ld-spiral i:nth-child(6){transform:rotate(225deg);animation-delay:-.3s}
.ld-spiral i:nth-child(7){transform:rotate(270deg);animation-delay:-.15s}
.ld-spiral i:nth-child(8){transform:rotate(315deg);animation-delay:0s}
@keyframes spiral-loader-fade8{0%{opacity:1}to{opacity:.1}}
      `}</style>
      <div className={cn("", className)} {...props}>
        <div className="ld-spiral"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i></div>
      </div>
    </>
  )
}


export default SpiralLoader;
